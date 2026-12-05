import { nombreDeRegion } from '@/lib/datos/consultas';
import { Fragment, type ReactNode } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Boton } from '@/app/_componentes/Boton';
import { Aviso } from '@/app/_componentes/Aviso';
import { DatoOficial } from '@/app/_componentes/DatoOficial';
import { Enlace } from '@/app/_componentes/Enlace';
import { Acreditacion } from '../../_componentes/Acreditacion';
import { Ponderaciones } from '../../_componentes/Ponderaciones';
import { IngresoTramo } from '../../_componentes/IngresoTramo';
import { Duracion } from '../../_componentes/Duracion';
import { ComparacionEmpleabilidad } from '../../_componentes/ComparacionEmpleabilidad';
import type { Carrera, Indicador } from '@/lib/datos/carreras';
import { comparacionDeEmpleabilidad } from '@/lib/datos/comparaciones';
import { filasDePonderaciones } from '@/lib/datos/ponderaciones';
import { carrerasPorCodigos } from '@/lib/datos/oferta-remota';
import { COMO_SE_CALCULA, costoPrimerAnio } from '@/lib/datos/costo';
import { fechaLarga } from '@/lib/datos/fechas';
import { nombreDeFuente, urlDeFuente } from '@/lib/datos/fuentes';
import { rutaDelComparador } from '@/lib/datos/comparador';
import { hoyEnChile } from '../../../beneficios/beneficios';
import { codigoDeSegmento, rutaDeCarrera } from '@/lib/datos/ruta';
import { nombrePropio, textoParaLectura } from '@/lib/datos/texto';
import { textoDeVersion } from '@/lib/datos/version-plan';
import { aPreferencia } from '@/lib/meta/preferencias';
import { BotonesMeta } from '@/app/_componentes/meta/BotonesMeta';

import estilos from './FichaCarrera.module.css';
import { CabeceraInterior } from '@/app/_componentes/CabeceraInterior';

// Se atiende en vivo: consulta Supabase por el código SIES de la ruta.
export const dynamic = 'force-dynamic';

type Params = { institucion: string; carrera: string };
type Fuente = Pick<Indicador, 'fuente' | 'url' | 'fecha_consulta'>;
const CLAVES_COMPARACIONES = new Set(['ponderaciones', 'empleabilidad', 'comparacion', 'duracion', 'vacantes', 'arancel']);

// La ruta termina en el código SIES: se consulta la base por ese código y se verifica la ruta.
async function encontrarCarrera(params: Params): Promise<Carrera | undefined> {
  const codigo = codigoDeSegmento(params.carrera).toUpperCase();
  // El segundo argumento pide también las ponderaciones del DEMRE (tabla requisito_admision).
  const [carrera] = await carrerasPorCodigos([codigo], true);
  if (!carrera) return undefined;
  return rutaDeCarrera(carrera) === `/carreras/${params.institucion}/${params.carrera}` ? carrera : undefined;
}

function indicador(carrera: Carrera, tipo: Indicador['tipo']) {
  return carrera.indicadores.find((item) => item.tipo === tipo);
}

function formatoNumero(valor: number, unidad: Indicador['unidad']) {
  if (unidad === 'pesos') return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(valor);
  if (unidad === 'porcentaje') return `${new Intl.NumberFormat('es-CL', { maximumFractionDigits: 2 }).format(valor)} %`;
  return `${new Intl.NumberFormat('es-CL', { maximumFractionDigits: 2 }).format(valor)} ${unidad}`;
}

function valorTexto(item: Indicador | undefined) {
  return item && item.valor !== null ? formatoNumero(item.valor, item.unidad) : undefined;
}

function Fuentes({ carrera }: { carrera: Carrera }) {
  // Las ponderaciones del DEMRE, la acreditación de Mineduc y el tramo de ingreso del SIES también son fuentes de la ficha, aunque no sean indicadores.
  const origenes: Fuente[] = [
    ...carrera.indicadores,
    ...(carrera.requisito_admision ? [carrera.requisito_admision] : []),
    ...(carrera.institucion.acreditacion ? [carrera.institucion.acreditacion] : []),
    ...(carrera.ingreso_tramo?.tramo ? [carrera.ingreso_tramo] : []),
  ];
  const fuentes = origenes.reduce<Fuente[]>((acumuladas, item) => {
    if (!acumuladas.some((fuente) => fuente.url === item.url)) acumuladas.push(item);
    return acumuladas;
  }, []);

  return (
    <section className={estilos.fuentes} aria-labelledby="fuentes">
      <h2 id="fuentes">¿De dónde salen estos datos?</h2>
      <ul>
        {fuentes.map((fuente) => (
          <li key={fuente.url}>
            <a href={urlDeFuente(fuente.url)}>{nombreDeFuente(fuente.fuente)}</a> · Consultada el {fechaLarga(fuente.fecha_consulta)}
          </li>
        ))}
      </ul>
    </section>
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const carrera = await encontrarCarrera(await params);
  if (!carrera) return {};
  // La pestaña y los buscadores la muestran como título: carrera con mayúscula inicial e institución como nombre propio.
  const carreraTitulo = textoParaLectura(carrera.carrera);
  return {
    title: `${carreraTitulo.charAt(0).toLocaleUpperCase('es-CL')}${carreraTitulo.slice(1)} en ${nombrePropio(carrera.institucion.nombre)}`,
    description: `Datos oficiales de ${textoParaLectura(carrera.carrera)} en ${textoParaLectura(carrera.institucion.nombre)}, sede ${textoParaLectura(carrera.sede)}.`,
  };
}

export default async function PaginaCarrera({ params }: { params: Promise<Params> }) {
  const carrera = await encontrarCarrera(await params);
  if (!carrera) notFound();

  const empleabilidad = indicador(carrera, 'empleabilidad_1er_anio');
  const retencion = indicador(carrera, 'retencion_1er_anio');
  const continuidad = indicador(carrera, 'continuidad_estudios');
  const duracionFormal = indicador(carrera, 'duracion_formal_semestres');
  // Una carrera sin código DEMRE no se postula por el sistema de admisión centralizado: se dice, en vez de dejar un hueco.
  const fueraDelSistema = carrera.admision_centralizada === false;
  // Sin estudiantes nuevos en 2026 (ADR 0041): tampoco hay admisión directa, y decirlo sería falso.
  const sinAdmision = carrera.recibe_estudiantes_nuevos === false;
  // Sin código DEMRE en 2026, pero con una de igual nombre en la oferta DEMRE 2027 (ADR 0041): no se afirma ninguna vía.
  const porConfirmar = carrera.admision_por_confirmar;
  const sinSistema = (dato: string, datoSinAdmision = dato) => sinAdmision
    ? `Esta carrera no tuvo admisión de estudiantes nuevos en 2026, según el Mineduc. Por eso no tiene ${datoSinAdmision}.`
    : porConfirmar
    ? 'No tenemos un dato oficial de cómo se postula a esta carrera en 2027: lee el aviso al comienzo de esta página.'
    : fueraDelSistema
    ? `Esta carrera no entra por el sistema de admisión centralizado, el de la Prueba de Acceso a la Educación Superior (PAES): se ingresa directamente en la institución. Por eso no tiene ${dato}.`
    : undefined;
  const sinSies = 'Mi Futuro no publica este dato para esta carrera, o no pudimos asociarla con seguridad a sus cifras.';
  const arancel = indicador(carrera, 'arancel_anual');
  const matriculaInscripcion = indicador(carrera, 'matricula_inscripcion');
  const costo = costoPrimerAnio(carrera);
  const duracionReal = indicador(carrera, 'duracion_real_semestres');
  const vacantes = indicador(carrera, 'vacantes');
  const matricula = indicador(carrera, 'matricula');
  const nombreCarrera = textoParaLectura(carrera.carrera);
  const sede = textoParaLectura(carrera.sede);
  const comuna = textoParaLectura(carrera.comuna);
  const corte = indicador(carrera, 'puntaje_corte');
  const conValor = (item?: Indicador) => item !== undefined && item.valor !== null;
  const comparacion = comparacionDeEmpleabilidad(carrera);

  // Las tarjetas con dato van primero y las «Sin datos suficientes» después, cada grupo en su orden de siempre.
  // En un instituto profesional o un CFT las cuatro cifras de Mi Futuro suelen faltar: en teléfono eran casi una
  // pantalla de tarjetas vacías antes del primer costo. Las ausencias siguen a la vista, con su motivo.
  const tarjetas: { clave: string; conDato: boolean; nodo: ReactNode }[] = [
    { clave: 'ponderaciones', conDato: carrera.requisito_admision !== undefined && filasDePonderaciones(carrera.requisito_admision).length > 0, nodo: <Ponderaciones requisito={carrera.requisito_admision} sinSistema={sinSistema('ponderaciones')} /> },
    { clave: 'empleabilidad', conDato: conValor(empleabilidad), nodo: <DatoOficial titulo="Empleabilidad al 1.er año" queMide="Porcentaje de personas tituladas que ganaron al menos el sueldo mínimo durante el primer año después de titularse. Solo considera a quienes registran ingresos." indicador={empleabilidad} valor={valorTexto(empleabilidad)} motivo={sinSies} /> },
    { clave: 'comparacion', conDato: comparacion !== null && (comparacion.otras !== null || comparacion.area !== null), nodo: <ComparacionEmpleabilidad comparacion={comparacion} /> },
    { clave: 'ingreso', conDato: Boolean(carrera.ingreso_tramo?.tramo), nodo: <IngresoTramo ingreso={carrera.ingreso_tramo} /> },
    { clave: 'retencion', conDato: conValor(retencion), nodo: <DatoOficial titulo="Retención de primer año" queMide="Porcentaje de estudiantes de primer año que siguen matriculados al año siguiente." indicador={retencion} valor={valorTexto(retencion)} motivo={sinSies} /> },
    { clave: 'continuidad', conDato: conValor(continuidad), nodo: <DatoOficial titulo="Continuidad de estudios" queMide="Porcentaje de personas tituladas que se matriculan al año siguiente de titularse." indicador={continuidad} valor={valorTexto(continuidad)} motivo={sinSies} /> },
    { clave: 'arancel', conDato: conValor(arancel), nodo: <DatoOficial titulo="Costo del arancel anual" queMide="Precio de un año de la carrera, antes de aplicar beneficios." indicador={arancel} valor={valorTexto(arancel)} /> },
    { clave: 'matricula-inscripcion', conDato: conValor(matriculaInscripcion), nodo: <DatoOficial titulo="Costo de matrícula" queMide="Valor en pesos que se paga para hacer efectiva la matrícula, aparte del arancel anual." indicador={matriculaInscripcion} valor={valorTexto(matriculaInscripcion)} /> },
    { clave: 'costo', conDato: costo.total !== null, nodo: <DatoOficial titulo="Costo del primer año" queMide={`Arancel anual más costo de matrícula, antes de aplicar beneficios. ${COMO_SE_CALCULA}`} indicador={costo.total === null ? undefined : costo.arancel} valor={costo.total === null ? undefined : formatoNumero(costo.total, 'pesos')} motivo={costo.total === null ? costo.motivo : undefined} /> },
    { clave: 'duracion', conDato: conValor(duracionFormal) || conValor(duracionReal), nodo: <Duracion formal={duracionFormal} real={duracionReal} /> },
    { clave: 'vacantes', conDato: conValor(vacantes), nodo: <DatoOficial titulo="Vacantes" queMide="Cupos disponibles para postular" indicador={vacantes} valor={valorTexto(vacantes)} motivo={sinSistema('vacantes publicadas ahí. Consulta los cupos en la institución', 'vacantes de ingreso')} /> },
    { clave: 'acreditacion', conDato: carrera.institucion.acreditacion !== undefined, nodo: <Acreditacion acreditacion={carrera.institucion.acreditacion} tipo={carrera.institucion.tipo} hoy={hoyEnChile()} /> },
    { clave: 'corte', conDato: conValor(corte), nodo: <DatoOficial titulo="Puntaje de corte del año anterior" queMide="Puntaje ponderado de la última persona seleccionada por la vía regular. Elaboración propia con Datos abiertos DEMRE 2026." indicador={corte} valor={valorTexto(corte)} motivo={sinSistema('puntaje de corte') ?? 'El DEMRE solo publica datos de las carreras que se postulan por su sistema de admisión.'} /> },
  ];
  const ordenadas = [...tarjetas.filter((t) => t.conDato), ...tarjetas.filter((t) => !t.conDato)];

  // TODO(fuente): la duración formal (campo duracion_semestres) no se muestra: el dato no registra fuente ni período
  // y AGENTS.md 2.1 prohíbe publicar lo que no se puede verificar. Vuelve cuando C3 documente su origen.
  return (
    <div className={estilos.ficha} data-pagina-interior>
      <CabeceraInterior pagina="ficha" titulo={nombreCarrera}>
        <p className={estilos.institucion}>{textoParaLectura(carrera.institucion.nombre)}</p>
        {/* Si la sede se llama como la comuna («Santiago · Santiago») se dice una vez. La jornada distingue
            ofertas que, si no, se ven iguales (misma carrera, sede y comuna). */}
        <p className={estilos.ubicacion}><span className={estilos.mayusculas}>{sede === comuna ? comuna : `${sede} · ${comuna}`}</span> · Región: {nombreDeRegion(carrera.region)}{carrera.jornada ? ` · Jornada: ${carrera.jornada.toLocaleLowerCase('es-CL')}` : ''}</p>
        {/* Siempre en la ficha: dos versiones del mismo plan tienen fichas que, sin esto, se ven idénticas. */}
        {textoDeVersion(carrera.codigo_sies) ? <p className={estilos.ubicacion}>{textoDeVersion(carrera.codigo_sies)}</p> : null}
      </CabeceraInterior>
      <main id="contenido" tabIndex={-1} aria-labelledby="titulo-pagina">
        <div className={estilos.contenido}>

          {/* Sin fuente no se publica (AGENTS.md 2.1): el lote 15 da matrícula a toda variante, así que no debería faltar. */}
          {sinAdmision && matricula ? (
            <Aviso tipo="informacion" titulo="Esta carrera no recibió estudiantes nuevos en 2026">
              <p>En su base de matrícula 2026, el Ministerio de Educación (Mineduc) la registra como “vigente sin alumnos nuevos”: siguen en ella quienes ya la estudiaban. Pregunta en la institución si abrirá admisión para 2027.</p>
              {/* La fuente es la de la matrícula: la vigencia viene de la misma base y la misma consulta (lote 16). */}
              <p>
                Fuente: <Enlace href={matricula.url}>{nombreDeFuente(matricula.fuente)}</Enlace> · Consultada el <time dateTime={matricula.fecha_consulta}>{fechaLarga(matricula.fecha_consulta)}</time>
              </p>
            </Aviso>
          ) : null}

          {porConfirmar ? (
            <Aviso tipo="informacion" titulo="Confirma cómo se postula a esta carrera">
              <p>No tenemos un dato oficial que diga si para 2027 se postula con la Prueba de Acceso a la Educación Superior (PAES) o directamente en la institución. El Departamento de Evaluación, Medición y Registro Educacional (DEMRE) ofrece para 2027 una carrera con el mismo nombre en esta institución y ciudad (código {porConfirmar.codigo_demre}, página {porConfirmar.pagina} de su oferta), pero no sabemos si es esta misma. Pregúntalo en la institución antes de postular.</p>
              <p>
                Fuente: <Enlace href={porConfirmar.url}>{porConfirmar.fuente}</Enlace> · Consultada el <time dateTime={porConfirmar.fecha_consulta}>{fechaLarga(porConfirmar.fecha_consulta)}</time>
              </p>
            </Aviso>
          ) : null}

          <section className={estilos.seccion} aria-labelledby="comparaciones">
            <h2 id="comparaciones">Comparaciones</h2>
            <div className={estilos.datos}>
              {ordenadas.filter(({ clave }) => CLAVES_COMPARACIONES.has(clave)).map((tarjeta) => <Fragment key={tarjeta.clave}>{tarjeta.nodo}</Fragment>)}
            </div>
          </section>

          <section className={estilos.seccion} aria-labelledby="otros-datos">
            <h2 id="otros-datos">Otros datos de la carrera</h2>
            <div className={estilos.datos}>
              {ordenadas.filter(({ clave }) => !CLAVES_COMPARACIONES.has(clave)).map((tarjeta) => <Fragment key={tarjeta.clave}>{tarjeta.nodo}</Fragment>)}
            </div>
          </section>

          <section className={estilos.seccion} aria-labelledby="matricula">
            <h2 id="matricula">Cuántas personas estudian aquí</h2>
            <div className={estilos.datos}>
              <DatoOficial titulo="Matrícula total" queMide="Personas matriculadas en esta carrera, sumando todos sus años." indicador={matricula} valor={valorTexto(matricula)} />
            </div>
          </section>

          <section className={estilos.acciones} aria-label="Próximas acciones">
            <Boton variante="principal" href={rutaDelComparador([carrera])}>Comparar con otra carrera</Boton>
            <Boton variante="secundario" href={`/simulador?carrera=${encodeURIComponent(carrera.codigo_sies)}`}>Simular mi puntaje para esta carrera</Boton>
            <BotonesMeta item={aPreferencia(carrera)} />
          </section>

          <Fuentes carrera={carrera} />
        </div>
      </main>
    </div>
  );
}
