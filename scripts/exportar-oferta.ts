// Exporta la oferta oficial desde Supabase a lib/datos/oferta-generada.json.
//
// Se corre a mano (`npm run datos:exportar`). La compilación (prebuild) solo copia la muestra si
// falta: el sitio publicado lee Supabase en vivo, y exportar en cada compilación gastaba unos
// 33 MB de tráfico de salida de Supabase por despliegue (registros del 24-nov-2026). Lee solo con la clave pública de lectura
// (RLS da SELECT a anon en estas tablas). No escribe nada en la base.
//
// Variables: SUPABASE_URL y SUPABASE_ANON_KEY (en Cloudflare, en la compilación).
// Sin variables, el script se detiene: no se publica la muestra por error.
// Para desarrollo local: `node scripts/exportar-oferta.ts --ejemplo` copia la muestra.
//
// Decisiones (ver docs/datos/portal.md):
// - Una carrera del portal es una variante (sede y jornada), como en la muestra.
// - Cupos: solo la vía regular. Las demás vías no tienen campo en la ficha todavía.
// - Ingreso al 4.º año: es un tramo (tramo_ingreso_sies), no un promedio; la ficha lo muestra tal como lo publica el SIES.
// - Matrícula total: no está en los lotes cargados; queda fuera.
// - Área: la del SIES por carrera genérica (lib/datos/areas-sies.json), cruzada por programa_generico.nombre_normalizado.

import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { construirOferta, type DatosBase } from '../lib/datos/oferta-mapeo.ts';

// ---------------------------------------------------------------------------
// Lectura de la base (solo SELECT, con paginación de 1.000 filas por página).
// ---------------------------------------------------------------------------

async function leerTabla<T>(url: string, clave: string, tabla: string, select: string, filtro = ''): Promise<T[]> {
  const filas: T[] = [];
  const pagina = 1000;
  for (let desde = 0; ; desde += pagina) {
    const r = await fetch(`${url}/rest/v1/${tabla}?select=${encodeURIComponent(select)}${filtro ? `&${filtro}` : ''}`, {
      headers: {
        apikey: clave,
        Authorization: `Bearer ${clave}`,
        Range: `${desde}-${desde + pagina - 1}`,
        'Range-Unit': 'items',
      },
    });
    if (!r.ok) throw new Error(`${tabla}: HTTP ${r.status} ${await r.text()}`);
    const lote = (await r.json()) as T[];
    filas.push(...lote);
    if (lote.length < pagina) break;
  }
  return filas;
}

async function leerBase(url: string, clave: string): Promise<DatosBase> {
  const genericas = await leerTabla<{ id: string; nombre_normalizado: string }>(url, clave, 'programa_generico', 'id,nombre_normalizado');
  const normalizadaPorId = new Map(genericas.map((g) => [g.id, g.nombre_normalizado]));
  const variantes = await leerTabla<DatosBase['variantes'][number]>(
    url,
    clave,
    'programa_variante',
    'id,programa_id,programa_generico_id,codigo_sies,codigo_demre,recibe_estudiantes_nuevos,sede,comuna,region,jornada,duracion_semestres,fuente_id',
  );
  return {
    instituciones: await leerTabla(url, clave, 'institucion', 'id,nombre,tipo'),
    programas: await leerTabla(url, clave, 'programa', 'id,institucion_id,nombre'),
    variantes: variantes.map((v) => ({ ...v, generica_normalizada: normalizadaPorId.get(v.programa_generico_id) ?? null })),
    aranceles: await leerTabla(
      url,
      clave,
      'arancel_variante',
      'variante_id,valor_pesos,periodo,fuente_id,url,fecha_consulta,motivo_sin_dato',
    ),
    vacantes: await leerTabla(
      url,
      clave,
      'vacante_admision',
      'variante_id,via,cupos,periodo,fuente_id,url,fecha_consulta,motivo_sin_dato',
    ),
    indicadores: await leerTabla(
      url,
      clave,
      'indicador',
      'programa_generico_id,tipo,valor,unidad,periodo,fuente_id,url,fecha_consulta,motivo_sin_dato,nota',
    ),
    indicadores_variante: await leerTabla(
      url,
      clave,
      'indicador',
      'variante_id,tipo,valor,unidad,periodo,fuente_id,url,fecha_consulta,motivo_sin_dato',
      'variante_id=not.is.null',
    ),
    tramos_ingreso: await leerTabla(
      url,
      clave,
      'tramo_ingreso_sies',
      'programa_generico_id,tramo_publicado,periodo,fuente_id,url,fecha_consulta,motivo_sin_dato,nota',
    ),
    requisitos: await leerTabla(
      url,
      clave,
      'requisito_admision',
      'variante_id,nem,ranking,competencia_lectora,matematica_1,matematica_2,historia_cs_sociales,ciencias,historia_o_ciencias,prueba_especial,asignacion_especial_pedagogia,puntaje_ponderado_minimo,puntaje_promedio_minimo,periodo,fuente_id,url,fecha_consulta',
    ),
    acreditaciones: await leerTabla(
      url,
      clave,
      'acreditacion_institucion',
      'institucion_id,estado,en_proceso,anios,desde,hasta,situacion_al,periodo,fuente_id,url,fecha_consulta',
    ),
    fuentes: await leerTabla(url, clave, 'fuente', 'id,organismo,nombre'),
  };
}

// ---------------------------------------------------------------------------
// Punto de entrada
// ---------------------------------------------------------------------------

const DESTINO = resolve(import.meta.dirname, '..', 'lib', 'datos', 'oferta-generada.json');
const EJEMPLO = resolve(import.meta.dirname, '..', 'datos', 'ejemplos', 'carreras.json');

async function main(): Promise<void> {
  if (process.argv.includes('--ejemplo')) {
    copyFileSync(EJEMPLO, DESTINO);
    console.log('Oferta de ejemplo copiada (solo desarrollo).');
    return;
  }
  if (process.argv.includes('--ejemplo-si-falta')) {
    if (!existsSync(DESTINO)) copyFileSync(EJEMPLO, DESTINO);
    console.log('Oferta de desarrollo lista.');
    return;
  }

  const url = process.env.SUPABASE_URL;
  const clave = process.env.SUPABASE_ANON_KEY;
  if (!url || !clave) {
    console.error('Faltan SUPABASE_URL o SUPABASE_ANON_KEY. No se publica la muestra por error.');
    process.exit(1);
  }

  const datos = await leerBase(url.replace(/\/$/, ''), clave);
  const carreras = construirOferta(datos);
  if (carreras.length === 0) {
    console.error('La base no devolvió carreras. Revisa que el lote 1 esté cargado.');
    process.exit(1);
  }
  const regiones = new Set(carreras.map((c) => c.region));
  writeFileSync(
    DESTINO,
    JSON.stringify({ generado: new Date().toISOString().slice(0, 10), carreras }),
    'utf8',
  );
  console.log(`Oferta exportada: ${carreras.length} carreras, ${regiones.size} regiones.`);
}

if (process.argv[1]?.endsWith('exportar-oferta.ts')) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
