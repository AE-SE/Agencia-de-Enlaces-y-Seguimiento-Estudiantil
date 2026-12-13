// La oferta completa NO se importa en el código del sitio: pesa decenas de MB y no cabe
// en el Worker. Todas las pantallas consultan Supabase en vivo (lib/datos/oferta-remota.ts);
// este archivo solo se lee con OFERTA_LOCAL=1 (CI y pruebas locales), con fs.
// Lo escribe scripts/exportar-oferta.ts: `npm run datos:exportar` (base real) o la muestra.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import type { TipoIndicador, TipoInstitucion, UnidadIndicador } from './tipos.ts';

export type IndicadorConDato = {
  tipo: TipoIndicador;
  // ADR 0011: "programa" = carrera completa en la institución; "variante" = una sede y jornada (código SIES).
  nivel: 'programa' | 'variante';
  valor: number;
  unidad: UnidadIndicador;
  periodo: string;
  fuente: string;
  url: string;
  fecha_consulta: string;
  // ADR 0038: lo que hay que saber para leer la cifra (por ejemplo, que es de la institución anterior de la carrera).
  nota?: string;
};

export type IndicadorSinDato = Omit<IndicadorConDato, 'valor'> & {
  valor: null;
  motivo_sin_dato: string;
};

export type Indicador = IndicadorConDato | IndicadorSinDato;

// Ponderaciones oficiales de una variante para un proceso de admisión. No se
// calculan ni se completan en la interfaz: llegan desde la carga DEMRE.
export type RequisitoAdmision = {
  nem: number | null;
  ranking: number | null;
  competencia_lectora: number | null;
  matematica_1: number | null;
  matematica_2: number | null;
  historia_cs_sociales: number | null;
  ciencias: number | null;
  historia_o_ciencias: boolean;
  prueba_especial: number | null;
  asignacion_especial_pedagogia: number | null;
  puntaje_ponderado_minimo: number | null;
  puntaje_promedio_minimo: number | null;
  periodo: string;
  fuente: string;
  url: string;
  fecha_consulta: string;
};

// Acreditación institucional, tal como la informa la fuente en una fecha: es una situación fechada,
// no una promesa de vigencia actual. «hasta» y «desde» vienen vacíos si la fuente no los informa.
export type AcreditacionInstitucion = {
  estado: 'acreditada' | 'no_acreditada' | 'bajo_tutela';
  // La CNA la publica «acreditada (en proceso)»: pidió renovarla a tiempo y sigue vigente hasta la nueva decisión (Ley 20.129, art. 16 bis).
  en_proceso?: boolean;
  anios: number | null;
  desde: string | null;
  hasta: string | null;
  situacion_al: string;
  periodo: string;
  fuente: string;
  url: string;
  fecha_consulta: string;
};

// Ingreso al 4.º año según el SIES: es un tramo en palabras («De $1 millón 600 mil a $1 millón 700 mil»), no un promedio.
// «tramo» viene vacío cuando el SIES no lo publica, y entonces «motivo_sin_dato» dice por qué.
export type TramoIngreso = {
  tramo: string | null;
  motivo_sin_dato: string | null;
  periodo: string;
  fuente: string;
  url: string;
  fecha_consulta: string;
  nota?: string;
};

// Pista del DEMRE para confirmar la vía de admisión: el código y la página de su oferta, con su fuente.
export type AdmisionPorConfirmar = { codigo_demre: string; pagina: number; fuente: string; url: string; fecha_consulta: string };

export type Carrera = {
  codigo_sies: string;
  carrera: string;
  institucion: { nombre: string; tipo: TipoInstitucion; acreditacion?: AcreditacionInstitucion };
  sede: string;
  comuna: string;
  region: string;
  jornada: string;
  duracion_semestres: number;
  indicadores: Indicador[];
  requisito_admision?: RequisitoAdmision;
  ingreso_tramo?: TramoIngreso;
  // Verdadero si la carrera tiene código DEMRE (se postula por el sistema de admisión centralizado). Ausente si no se sabe.
  admision_centralizada?: boolean;
  // Falso si Mineduc la marca «vigente sin alumnos nuevos» en su matrícula 2026 (ADR 0041). Ausente si no se sabe.
  recibe_estudiantes_nuevos?: boolean;
  // Sin código DEMRE en 2026, pero el DEMRE ofrece en 2027 una carrera de igual nombre, institución y ciudad
  // (lib/datos/admision-por-confirmar.json). No se sabe si es esta: admision_centralizada queda ausente.
  admision_por_confirmar?: AdmisionPorConfirmar;
  // Área de conocimiento del SIES de su carrera genérica (fuente en lib/datos/areas-sies.ts). Ausente si el SIES no la publica.
  area?: string;
  // Carrera genérica normalizada (programa_generico.nombre_normalizado): la clave de las comparaciones de empleabilidad.
  generica?: string;
};

let cache: Carrera[] | null = null;

// Solo para compilar y para pruebas. No llamar desde una página que se atiende en vivo.
function leerCarreras(): Carrera[] {
  if (!cache) {
    // OFERTA_RUTA permite a las pruebas usar la muestra; en el sitio es la oferta exportada.
    const ruta = process.env.OFERTA_RUTA ?? resolve(process.cwd(), 'lib/datos/oferta-generada.json');
    cache = (JSON.parse(readFileSync(ruta, 'utf8')) as { carreras: Carrera[] }).carreras;
  }
  return cache;
}

export function listarCarreras(): Carrera[] {
  return leerCarreras();
}

export function obtenerCarrera(codigoSies: string): Carrera | null {
  return leerCarreras().find((carrera) => carrera.codigo_sies === codigoSies) ?? null;
}
