import type { Carrera } from './carreras.ts';
import type { TipoInstitucion } from './tipos.ts';
import erroresBusqueda from './errores-busqueda.json' with { type: 'json' };

export type FiltrosCarreras = {
  instituciones?: readonly string[];
  texto?: string;
  regiones?: readonly string[];
  tipos?: readonly TipoInstitucion[];
  jornadas?: readonly string[];
};

export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Palabras de enlace: solas aparecen en casi cualquier nombre y no acotan nada («la serena» dejaba primero
// «laboratorista»). Se quitan, salvo que la búsqueda tenga solo eso.
const ENLACES = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'en', 'y', 'e', 'a']);

// Siglas con que se conoce a cada institución. Sin esto, «usach» o «udec» no encontraban nada y «puc» traía
// el CFT PUCV. Cada valor es el nombre oficial normalizado, tal como está en la oferta de Mineduc.
const SIGLAS: Record<string, string> = {
  uchile: 'universidad de chile',
  usach: 'universidad de santiago de chile',
  udec: 'universidad de concepcion',
  puc: 'pontificia universidad catolica de chile',
  uc: 'pontificia universidad catolica de chile',
  pucv: 'pontificia universidad catolica de valparaiso',
  utfsm: 'universidad tecnica federico santa maria',
  usm: 'universidad tecnica federico santa maria',
  uach: 'universidad austral de chile',
  unab: 'universidad andres bello',
  udp: 'universidad diego portales',
  uai: 'universidad adolfo ibanez',
  udd: 'universidad del desarrollo',
  uandes: 'universidad de los andes',
  ufro: 'universidad de la frontera',
  uv: 'universidad de valparaiso',
  utem: 'universidad tecnologica metropolitana',
  umce: 'universidad metropolitana de ciencias de la educacion',
  ubb: 'universidad del bio bio',
  uct: 'universidad catolica de temuco',
  ucsc: 'universidad catolica de la santisima concepcion',
  ucm: 'universidad catolica del maule',
  ucn: 'universidad catolica del norte',
  uss: 'universidad san sebastian',
  ust: 'universidad santo tomas',
  udla: 'universidad de las americas',
  ucen: 'universidad central de chile',
  unap: 'universidad arturo prat',
  userena: 'universidad de la serena',
  uls: 'universidad de la serena',
  ulagos: 'universidad de los lagos',
  umag: 'universidad de magallanes',
  uda: 'universidad de atacama',
  uta: 'universidad de tarapaca',
  utalca: 'universidad de talca',
  uoh: 'universidad de o higgins',
  upla: 'universidad de playa ancha',
  uvm: 'universidad de vina del mar',
  uah: 'universidad alberto hurtado',
  uahc: 'universidad academia de humanismo cristiano',
  ucsh: 'universidad catolica cardenal raul silva henriquez',
  ugm: 'universidad gabriela mistral',
  ubo: 'universidad bernardo o higgins',
  uft: 'universidad finis terrae',
  umayor: 'universidad mayor',
};
// Siglas que también son parte del nombre de otra institución: «duoc uc», «cft pucv», «cft ceduc ucn».
const ANTES_DE_SIGLA_AJENA = new Set(['duoc', 'cft', 'ip', 'ceduc']);
const UNIVERSIDAD = new Set(['u', 'universidad', 'univ']);
export const MAXIMO_TERMINOS = 5;

// Lo que se busca, ya normalizado: palabras sueltas o frases. Todas deben aparecer (Y lógico).
// «u de chile» se busca como la frase «universidad de chile»: palabra por palabra coincidía con la Austral,
// la Católica y toda institución con «chile» en el nombre. Sin palabra de enlace («u chile») no se arma frase.
export function terminosDeBusqueda(texto: string): string[] {
  // Solo equivalencias explícitas: nunca se adivina una carrera por parecido ni se cambia el dato oficial.
  const correcciones: Readonly<Record<string, string>> = erroresBusqueda;
  const palabras = normalizar(texto).split(' ').filter(Boolean)
    .map((palabra) => Object.hasOwn(correcciones, palabra) ? correcciones[palabra] : palabra);
  const terminos: string[] = [];
  for (let i = 0; i < palabras.length; i += 1) {
    const palabra = palabras[i];
    // Object.hasOwn: «constructor» u otra propiedad heredada no es una sigla.
    if (Object.hasOwn(SIGLAS, palabra) && !ANTES_DE_SIGLA_AJENA.has(palabras[i - 1] ?? '')) {
      terminos.push(SIGLAS[palabra]);
      continue;
    }
    if (UNIVERSIDAD.has(palabra)) {
      let j = i + 1;
      while (j < palabras.length && ENLACES.has(palabras[j])) j += 1;
      if (j > i + 1 && j < palabras.length) {
        terminos.push(['universidad', ...palabras.slice(i + 1, j + 1)].join(' '));
        i = j;
      } else {
        terminos.push('universidad');
      }
      continue;
    }
    if (!ENLACES.has(palabra)) terminos.push(palabra);
  }
  return (terminos.length ? terminos : palabras).slice(0, MAXIMO_TERMINOS);
}

// El largo del nombre de la institución solo ordena si la búsqueda nombra una universidad («enfermería u chile»
// deja primero a la U. de Chile y no a la Austral). Si todas las palabras son de la carrera, ese criterio dejaba
// primero a una institución cualquiera: «ingeniería comercial» ponía arriba a la Universidad SEK.
export function ordenaPorLargoDeInstitucion(terminos: readonly string[]): boolean {
  return terminos.length >= 2 && terminos.some((termino) => termino.includes('universidad'));
}

export function ordenarAlfabetico(carreras: readonly Carrera[]): Carrera[] {
  return [...carreras].sort(
    (a, b) => a.carrera.localeCompare(b.carrera, 'es') || a.institucion.nombre.localeCompare(b.institucion.nombre, 'es'),
  );
}

export function filtrarCarreras(carreras: readonly Carrera[], filtros: FiltrosCarreras): Carrera[] {
  const palabras = terminosDeBusqueda(filtros.texto ?? '');
  const coincide = (seleccion: readonly string[] | undefined, valor: string) => !seleccion?.length || seleccion.includes(valor);

  const filtradas = carreras.filter((carrera) => {
    const texto = normalizar(`${carrera.carrera} ${carrera.institucion.nombre} ${carrera.sede} ${carrera.comuna}`);
    return carrera.recibe_estudiantes_nuevos !== false
      && palabras.every((palabra) => texto.includes(palabra))
      && (!filtros.instituciones?.length || filtros.instituciones.includes(carrera.institucion.nombre))
      && coincide(filtros.regiones, carrera.region)
      && coincide(filtros.tipos, carrera.institucion.tipo)
      && coincide(filtros.jornadas, carrera.jornada);
  });
  // Primero las carreras cuyo nombre empieza con la primera palabra (igual que la consulta en línea).
  const empieza = (c: Carrera) => (palabras[0] && normalizar(c.carrera).startsWith(palabras[0]) ? 0 : 1);
  const porPrefijo = (lista: Carrera[]) => [...lista].sort((a, b) => empieza(a) - empieza(b));
  if (!ordenaPorLargoDeInstitucion(palabras)) return porPrefijo(ordenarAlfabetico(filtradas));
  // Mismo orden que la consulta en línea (usaOrdenPorRelevancia en lib/datos/consultas.ts): si se nombra una
  // universidad, dentro de cada carrera va primero la institución de nombre más corto.
  return porPrefijo([...filtradas].sort(
    (a, b) => a.carrera.localeCompare(b.carrera, 'es')
      || a.institucion.nombre.length - b.institucion.nombre.length
      || a.institucion.nombre.localeCompare(b.institucion.nombre, 'es')
      // Mismo desempate final que en línea (codigo_sies), para que el orden sea siempre el mismo.
      || a.codigo_sies.localeCompare(b.codigo_sies),
  ));
}
