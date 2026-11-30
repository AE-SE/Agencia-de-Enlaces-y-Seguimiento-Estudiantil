import tildes from './tildes.json' with { type: 'json' };

// El Map se crea una vez. El diccionario (datos/generar_tildes.py) sale solo de DEMRE y SIES: es presentación.
const TILDES = new Map<string, string>(Object.entries(tildes.palabras));
const PALABRA = /[\p{L}]+/gu;

// El HTML usa minúsculas para que lectores de pantalla anuncien palabras, no letras.
// Mineduc guarda los nombres sin tildes; aquí se les devuelve la que el DEMRE y el SIES publican.
// Lo que no está en el diccionario se deja tal cual (no se adivina una tilde).
export function textoParaLectura(texto: string): string {
  return texto.toLocaleLowerCase('es-CL').replace(PALABRA, (palabra) => TILDES.get(palabra) ?? palabra);
}

// Siglas que forman parte del nombre oficial de una institución (lista de Mineduc): van en mayúsculas.
const SIGLAS_EN_NOMBRES = new Set(['ip', 'cft', 'uc', 'ucn', 'sek', 'aiep', 'duoc', 'inacap', 'iacc', 'ipg', 'icce', 'enac', 'pucv', 'uniacc', 'iplacex', 'insalco', 'iprosec', 'ceduc', 'eatri', 'dr']);
const ENLACES_EN_NOMBRES = new Set(['de', 'del', 'la', 'las', 'los', 'y', 'e', 'en']);

// Para textos que no pasan por el CSS en mayúsculas (título de la pestaña): «Universidad Austral de Chile».
export function nombrePropio(texto: string): string {
  // Se separa también por apóstrofe y guion: «O'Higgins», «Bío-Bío».
  return textoParaLectura(texto)
    .split(/([ '-])/)
    .map((palabra, i) => {
      if (/^[ '-]$/.test(palabra)) return palabra;
      if (SIGLAS_EN_NOMBRES.has(palabra)) return palabra.toLocaleUpperCase('es-CL');
      if (i > 0 && ENLACES_EN_NOMBRES.has(palabra)) return palabra;
      return palabra.charAt(0).toLocaleUpperCase('es-CL') + palabra.slice(1);
    })
    .join('');
}
