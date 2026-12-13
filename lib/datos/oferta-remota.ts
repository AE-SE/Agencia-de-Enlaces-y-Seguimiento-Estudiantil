import { terminosDeBusqueda } from './buscar.ts';
import { sugerirTerminos } from './tolerancia.ts';
import { getCloudflareContext } from '@opennextjs/cloudflare';
// Lectura en vivo de la oferta desde Supabase (solo en el servidor).
// Usa la clave pública de lectura (SUPABASE_ANON_KEY). RLS da SELECT a anon en estas tablas.
// Cada visita hace pocas consultas y trae solo una página: no se carga la oferta completa.
import type { Carrera } from './carreras.ts';
import { conCache } from './cache-consultas.ts';
import { paginar } from './paginar.ts';
import { construirOferta, esAdmisionPorConfirmar, SIGLA_POR_ORGANISMO, type DatosBase } from './oferta-mapeo.ts';
import { AREA_POR_GENERICA } from './areas-sies.ts';
import { rutaDeCarrera } from './ruta.ts';
import { aComparable } from '../calculos/alternativas.ts';
import { armarRespuesta, type Candidata, type RespuestaAlternativas } from '../meta/alternativas.ts';
import { parametrosBusqueda, parametrosPorCodigos, parametrosPorGrupos, totalDesdeRango, ventanaGrupoB, type FiltrosBusqueda, POR_PAGINA, listaPostgrest } from './consultas.ts';

type Fila = Record<string, unknown>;

// En Cloudflare, las variables de ejecución se leen del contexto del Worker
// (no de process.env). En desarrollo, process.env sirve de respaldo.
async function configuracion(): Promise<{ url: string; clave: string }> {
  let env: Record<string, unknown> = {};
  let errorContexto = '';
  try {
    env = (await getCloudflareContext({ async: true })).env as unknown as Record<string, unknown>;
  } catch (e) {
    // Fuera de Cloudflare (desarrollo o pruebas): se usa process.env.
    errorContexto = e instanceof Error ? e.message : String(e);
  }
  const url = (env.SUPABASE_URL ?? process.env.SUPABASE_URL) as string | undefined;
  const clave = (env.SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY) as string | undefined;
  if (!url || !clave) {
    // Diagnóstico: solo nombres de variables, nunca valores.
    console.error(
      `diagnóstico oferta: contexto=${errorContexto || 'ok'}; variables=${Object.keys(env).join(',') || 'ninguna'}; process.env_supabase=${Object.keys(process.env).filter((k) => k.startsWith('SUPABASE')).join(',') || 'ninguna'}`,
    );
    throw new Error('Faltan SUPABASE_URL o SUPABASE_ANON_KEY en el entorno.');
  }
  return { url: url.replace(/\/$/, ''), clave };
}

// Caché en memoria de cada proceso del Worker (detalle y motivo en cache-consultas.ts).
const consultar = conCache<[string, URLSearchParams, { contar?: boolean }?], { filas: Fila[]; total: number }>(
  (tabla: string, params: URLSearchParams, opciones?: { contar?: boolean }) => consultarSinCache(tabla, params, opciones),
  (tabla, params, opciones) => `${tabla}?${params.toString()}|${opciones?.contar ? 'contar' : ''}`,
);

async function consultarSinCache(
  tabla: string,
  params: URLSearchParams,
  { contar = false }: { contar?: boolean } = {},
): Promise<{ filas: Fila[]; total: number }> {
  const { url, clave } = await configuracion();
  const cabeceras: Record<string, string> = { apikey: clave, Authorization: `Bearer ${clave}` };
  if (contar) cabeceras.Prefer = 'count=exact';

  const r = await fetch(`${url}/rest/v1/${tabla}?${params.toString()}`, { headers: cabeceras });
  // 416 (PGRST103): el offset pasa el total. Pasa con el grupo A de la búsqueda en páginas que ya solo
  // tienen grupo B, o con una página fuera de rango en la dirección. No es un error: página vacía, y el
  // total viene igual en content-range («*/3124», comprobado contra Supabase el 2026-11-20). Sin ese
  // total no se inventa un 0: se trata como cualquier otro error.
  const rango416 = r.status === 416 ? r.headers.get('content-range') : null;
  if (rango416?.includes('/')) return { filas: [], total: totalDesdeRango(rango416, 0) };
  if (!r.ok) throw new Error(`${tabla}: HTTP ${r.status}`);
  const filas = (await r.json()) as Fila[];
  const rango = r.headers.get('content-range');
  return { filas, total: totalDesdeRango(rango, filas.length) };
}

// Fuentes: tabla pequeña; queda en la caché de consultar() como cualquier otra (antes guardaba un error para siempre).
function fuentes(): Promise<Fila[]> {
  return consultar('fuente', new URLSearchParams({ select: 'id,organismo,nombre' })).then((r) => r.filas);
}

// Dado un conjunto de variantes (filas de programa_variante con su programa embebido),
// trae sus aranceles, cupos e indicadores SIES y arma las carreras del portal.
async function cargarCarreras(variantes: Fila[], conRequisitos: boolean): Promise<Carrera[]> {
  if (variantes.length === 0) return [];

  const idsVariantes = variantes.map((v) => String(v.id));
  const idsGenericos = [...new Set(variantes.map((v) => String(v.programa_generico_id)))];

  const idsInstituciones = [...new Set(variantes.map((v) => String(((v.programa as Fila).institucion as Fila).id)))];

  const [aranceles, cupos, indicadores, indicadoresVariante, acreditaciones, tramos, fuentesFilas] = await Promise.all([
    consultar(
      'arancel_variante',
      new URLSearchParams({
        select: 'variante_id,valor_pesos,periodo,fuente_id,url,fecha_consulta,motivo_sin_dato',
        variante_id: listaPostgrest(idsVariantes),
      }),
    ),
    consultar(
      'vacante_admision',
      new URLSearchParams({
        select: 'variante_id,via,cupos,periodo,fuente_id,url,fecha_consulta,motivo_sin_dato',
        variante_id: listaPostgrest(idsVariantes),
        via: 'eq.regular',
      }),
    ),
    consultar(
      'indicador',
      new URLSearchParams({
        select: 'programa_generico_id,tipo,valor,unidad,periodo,fuente_id,url,fecha_consulta,motivo_sin_dato,nota',
        programa_generico_id: listaPostgrest(idsGenericos),
      }),
    ),
    // Indicadores de variante (puntaje del último seleccionado): filas de `indicador` con variante_id.
    consultar(
      'indicador',
      new URLSearchParams({
        select: 'variante_id,tipo,valor,unidad,periodo,fuente_id,url,fecha_consulta,motivo_sin_dato',
        variante_id: listaPostgrest(idsVariantes),
      }),
    ),
    consultar(
      'acreditacion_institucion',
      new URLSearchParams({
        select: 'institucion_id,estado,en_proceso,anios,desde,hasta,situacion_al,periodo,fuente_id,url,fecha_consulta',
        institucion_id: listaPostgrest(idsInstituciones),
      }),
    ),
    consultar(
      'tramo_ingreso_sies',
      new URLSearchParams({
        select: 'programa_generico_id,tramo_publicado,periodo,fuente_id,url,fecha_consulta,motivo_sin_dato,nota',
        programa_generico_id: listaPostgrest(idsGenericos),
      }),
    ),
    fuentes(),
  ]);
  const requisitos = conRequisitos ? await consultar(
    'requisito_admision',
    new URLSearchParams({
      select: 'variante_id,nem,ranking,competencia_lectora,matematica_1,matematica_2,historia_cs_sociales,ciencias,historia_o_ciencias,prueba_especial,asignacion_especial_pedagogia,puntaje_ponderado_minimo,puntaje_promedio_minimo,periodo,fuente_id,url,fecha_consulta',
      variante_id: listaPostgrest(idsVariantes),
    }),
  ) : { filas: [] };

  // Instituciones y programas, sin repetir.
  const instituciones = new Map<string, Fila>();
  const programas = new Map<string, Fila>();
  for (const v of variantes) {
    const prog = v.programa as Fila;
    const inst = prog.institucion as Fila;
    instituciones.set(String(inst.id), { id: inst.id, nombre: inst.nombre, tipo: inst.tipo });
    programas.set(String(prog.id), { id: prog.id, institucion_id: inst.id, nombre: prog.nombre });
  }

  const datos: DatosBase = {
    instituciones: [...instituciones.values()] as DatosBase['instituciones'],
    programas: [...programas.values()] as DatosBase['programas'],
    variantes: variantes.map((v) => ({
      id: String(v.id),
      programa_id: String((v.programa as Fila).id),
      programa_generico_id: String(v.programa_generico_id),
      generica_normalizada: ((v.programa_generico as Fila | null)?.nombre_normalizado as string | undefined) ?? null,
      codigo_sies: String(v.codigo_sies),
      codigo_demre: (v.codigo_demre as string | null) ?? null,
      recibe_estudiantes_nuevos: v.recibe_estudiantes_nuevos as boolean | null | undefined,
      sede: (v.sede as string | null) ?? null,
      comuna: (v.comuna as string | null) ?? null,
      region: (v.region as string | null) ?? null,
      jornada: (v.jornada as string | null) ?? null,
      duracion_semestres: (v.duracion_semestres as number | null) ?? null,
      fuente_id: String(v.fuente_id),
    })) as DatosBase['variantes'],
    aranceles: aranceles.filas as unknown as DatosBase['aranceles'],
    vacantes: cupos.filas as unknown as DatosBase['vacantes'],
    indicadores: indicadores.filas as unknown as DatosBase['indicadores'],
    tramos_ingreso: tramos.filas as unknown as DatosBase['tramos_ingreso'],
    requisitos: requisitos.filas as unknown as DatosBase['requisitos'],
    indicadores_variante: indicadoresVariante.filas as unknown as DatosBase['indicadores_variante'],
    acreditaciones: acreditaciones.filas as unknown as DatosBase['acreditaciones'],
    fuentes: fuentesFilas as unknown as DatosBase['fuentes'],
  };

  return construirOferta(datos);
}

// Modo sin red, solo para la prueba de accesibilidad de la CI (OFERTA_LOCAL=1 en el
// flujo de GitHub). Lee la muestra que copia `datos:ejemplo-si-falta`. Existe porque la
// CI no tiene las claves de Supabase y los PR desde copias del repositorio no reciben
// secretos. En Cloudflare la variable no está definida: el sitio siempre lee la base.
function modoLocal(): boolean {
  return process.env.OFERTA_LOCAL === '1';
}

async function carrerasLocales(): Promise<Carrera[]> {
  const { listarCarreras } = await import('./carreras.ts');
  return listarCarreras();
}

export type ResultadoBusqueda = { carreras: Carrera[]; total: number; sugerencia?: string };

async function buscarExactas(filtros: FiltrosBusqueda, pagina: number, conRequisitos = false): Promise<ResultadoBusqueda> {
  if (modoLocal()) {
    const { filtrarCarreras } = await import('./buscar.ts');
    const todas = filtrarCarreras(await carrerasLocales(), filtros as Parameters<typeof filtrarCarreras>[1]);
    const desde = Math.max(0, pagina - 1) * POR_PAGINA;
    return { carreras: todas.slice(desde, desde + POR_PAGINA), total: todas.length };
  }
  const grupos = parametrosPorGrupos(filtros, pagina);
  if (!grupos) {
    const { filas, total } = await consultar('variante_busqueda', parametrosBusqueda(filtros, pagina), { contar: true });
    return { carreras: await cargarCarreras(filas, conRequisitos), total };
  }
  const a = await consultar('variante_busqueda', grupos.a, { contar: true });
  const ventana = ventanaGrupoB(pagina, a.total, a.filas.length);
  grupos.b.set('offset', String(ventana.offset));
  grupos.b.set('limit', String(ventana.limit));
  const b = await consultar('variante_busqueda', grupos.b, { contar: true });
  return { carreras: await cargarCarreras([...a.filas, ...b.filas], conRequisitos), total: a.total + b.total };
}

// Solo se intenta una alternativa cuando no existe ninguna coincidencia literal.
export async function buscarCarreras(filtros: FiltrosBusqueda, pagina: number, conRequisitos = false): Promise<ResultadoBusqueda> {
  const exactas = await buscarExactas(filtros, pagina, conRequisitos);
  if (exactas.total || !filtros.texto) return exactas;
  const sugerencia = sugerirTerminos(terminosDeBusqueda(filtros.texto));
  if (!sugerencia) return exactas;
  const alternativas = await buscarExactas({ ...filtros, texto: sugerencia }, pagina, conRequisitos);
  return alternativas.total ? { ...alternativas, sugerencia } : exactas;
}

export async function carrerasPorCodigos(codigos: readonly string[], conRequisitos = false): Promise<Carrera[]> {
  if (codigos.length === 0) return [];
  if (modoLocal()) {
    const porCodigo = new Map((await carrerasLocales()).map((c) => [c.codigo_sies, c]));
    return codigos.flatMap((codigo) => (porCodigo.has(codigo) ? [porCodigo.get(codigo)!] : []));
  }
  const { filas } = await consultar('programa_variante', parametrosPorCodigos(codigos));
  // Respeta el orden en que se pidieron.
  const porCodigo = new Map((await cargarCarreras(filas, conRequisitos)).map((c) => [c.codigo_sies, c]));
  return codigos.flatMap((codigo) => (porCodigo.has(codigo) ? [porCodigo.get(codigo)!] : []));
}

// Candidatas a «alternativas cercanas»: carreras de un área del SIES en una región. Dos consultas livianas
// (con corte del sistema centralizado, y sin él) para no gastar tráfico de la base. Solo recibe área y
// región: la comparación con el corte de la meta ocurre en el dispositivo.
const VIGENCIA_ALTERNATIVAS_MS = 6 * 60 * 60 * 1000;
const alternativasCache = new Map<string, { vence: number; datos: RespuestaAlternativas }>();
const SELECT_CANDIDATAS = 'codigo_sies,sede,region,programa:programa_id!inner(nombre,institucion:institucion_id!inner(nombre))';

// Supabase entrega a lo más 1000 filas por respuesta (max_rows): un área grande en la Metropolitana puede pasarse
// y se perderían candidatas sin aviso. Se pide por páginas, en orden fijo, hasta que una venga incompleta.
const FILAS_POR_PAGINA = 1000;
function todasLasPaginas(tabla: string, params: URLSearchParams): Promise<{ filas: Fila[] }> {
  return paginar<Fila>((desde, porPagina) => {
    const p = new URLSearchParams(params);
    p.set('limit', String(porPagina));
    p.set('offset', String(desde));
    return consultar(tabla, p);
  }, FILAS_POR_PAGINA);
}

const NOMBRES_POR_TANDA = 20;
// Sin puntaje centralizado se muestra una carrera por institución: se traen todas y se dejan dos por institución
// (la segunda por si la persona ya eligió la primera; el dispositivo deja una). Así la respuesta sigue siendo chica.
const POR_INSTITUCION_SIN_CORTE = 2;
export async function candidatasAlternativas(area: string, region: string): Promise<RespuestaAlternativas> {
  if (modoLocal()) {
    const carreras = (await carrerasLocales()).filter((c) => c.area === area && c.region === region && c.recibe_estudiantes_nuevos !== false && !c.admision_por_confirmar);
    const candidatas: Candidata[] = carreras.map((c) => ({
      ...aComparable(c),
      carrera: c.carrera,
      institucion: c.institucion.nombre,
      sede: c.sede,
      href: rutaDeCarrera(c),
      admision_centralizada: c.admision_centralizada !== false,
    }));
    const corte = carreras.flatMap((c) => c.indicadores).find((i) => i.tipo === 'puntaje_corte' && i.valor !== null);
    return {
      carreras: candidatas,
      corte: corte ? { periodo: corte.periodo, fuente: corte.fuente, url: corte.url, fecha_consulta: corte.fecha_consulta } : null,
    };
  }

  const clave = `${area}|${region}`;
  const guardada = alternativasCache.get(clave);
  if (guardada && guardada.vence > Date.now()) return guardada.datos;

  // `programa_generico` tiene una fila por institución: filtrar por sus ids juntaba cientos en la URL (Tecnología
  // daba 502). Se filtra por el nombre de la genérica con un embebido !inner, en tandas de pocos nombres, para que
  // la dirección sea corta y las subconsultas no pasen el límite de Cloudflare (50 por petición).
  const nombres = Object.entries(AREA_POR_GENERICA).filter(([, a]) => a === area).map(([k]) => k);
  if (nombres.length === 0) return { carreras: [], corte: null };
  const tandas: string[][] = [];
  for (let i = 0; i < nombres.length; i += NOMBRES_POR_TANDA) tandas.push(nombres.slice(i, i + NOMBRES_POR_TANDA));
  const base = (select: string, tanda: string[]) => new URLSearchParams({
    select: `${select},programa_generico:programa_generico_id!inner(nombre_normalizado)`,
    'programa_generico.nombre_normalizado': listaPostgrest(tanda),
    region: `eq.${region}`,
    // Sin estudiantes nuevos en 2026 no se puede postular; nulo se muestra (ADR 0041).
    recibe_estudiantes_nuevos: 'not.is.false',
  });
  const consultaA = (tanda: string[]) => {
    const a = base(`${SELECT_CANDIDATAS},indicador!inner(valor,periodo,fuente_id,url,fecha_consulta)`, tanda);
    a.set('codigo_demre', 'not.is.null');
    a.set('indicador.tipo', 'eq.puntaje_corte');
    a.set('indicador.valor', 'not.is.null');
    a.set('order', 'codigo_sies.asc');
    return todasLasPaginas('programa_variante', a);
  };
  const consultaB = (tanda: string[]) => {
    const b = base(SELECT_CANDIDATAS, tanda);
    b.set('codigo_demre', 'is.null');
    b.set('order', 'codigo_sies.asc');
    return todasLasPaginas('programa_variante', b);
  };

  const [respuestasA, respuestasB, fuentesFilas] = await Promise.all([
    Promise.all(tandas.map(consultaA)),
    Promise.all(tandas.map(consultaB)),
    fuentes(),
  ]);
  const filasA = { filas: respuestasA.flatMap((r) => r.filas) };
  const porInstitucion = new Map<string, number>();
  const filasB = {
    filas: respuestasB
      .flatMap((r) => r.filas)
      // El grupo B es «no usa el sistema centralizado»: de las por confirmar no se sabe, así que no entran (ADR 0041).
      .filter((f) => !esAdmisionPorConfirmar(String(f.codigo_sies)))
      .sort((x, y) => String(x.codigo_sies).localeCompare(String(y.codigo_sies)))
      .filter((f) => {
        const nombre = String(((f.programa as Fila).institucion as Fila).nombre);
        const n = porInstitucion.get(nombre) ?? 0;
        porInstitucion.set(nombre, n + 1);
        return n < POR_INSTITUCION_SIN_CORTE;
      }),
  };
  const siglas = new Map(fuentesFilas.map((f) => [String(f.id), SIGLA_POR_ORGANISMO[f.organismo as string] ?? String(f.organismo)]));
  // Un error sale antes de este punto: no queda en caché.
  const datos = armarRespuesta(filasA.filas, filasB.filas, area, siglas);
  alternativasCache.set(clave, { vence: Date.now() + VIGENCIA_ALTERNATIVAS_MS, datos });
  return datos;
}

export { POR_PAGINA };

// Lista breve de nombres oficiales; comparte la caché de consultas existente.
export async function listarInstituciones(): Promise<string[]> {
  if (modoLocal()) return [...new Set((await carrerasLocales()).map(c => c.institucion.nombre))].sort((a, b) => a.localeCompare(b, 'es'));
  const { filas } = await todasLasPaginas('institucion', new URLSearchParams({ select: 'nombre', order: 'nombre.asc' }));
  return [...new Set(filas.flatMap(fila => typeof fila.nombre === 'string' ? [fila.nombre] : []))];
}
