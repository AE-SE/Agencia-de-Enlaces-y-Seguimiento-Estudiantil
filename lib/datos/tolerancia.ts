import errores from './errores-busqueda.json' with { type: 'json' };

// Vocabulario editorial: no contiene indicadores ni reemplaza nombres oficiales.
const palabras = [...new Set(Object.values(errores))].sort();

// Una inserción, omisión, sustitución o inversión de letras contiguas.
export function unError(a: string, b: string): boolean {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  if (a.length === b.length) {
    const distintos = [...a].flatMap((letra, i) => letra === b[i] ? [] : [i]);
    if (distintos.length === 1) return true;
    const [i, j] = distintos;
    return distintos.length === 2 && j === i + 1 && a[i] === b[j] && a[j] === b[i];
  }
  const corta = a.length < b.length ? a : b;
  const larga = a.length < b.length ? b : a;
  let i = 0;
  while (i < corta.length && corta[i] === larga[i]) i++;
  return corta.slice(i) === larga.slice(i + 1);
}

export function sugerirTerminos(terminos: readonly string[]): string | null {
  let cambio = false;
  const propuesta = terminos.map(termino => {
    // Evita corregir siglas, frases institucionales o palabras ya válidas.
    if (termino.length < 5 || termino.includes(' ') || palabras.includes(termino)) return termino;
    const candidatas = palabras.filter(palabra => unError(termino, palabra));
    if (candidatas.length !== 1) return termino;
    cambio = true;
    return candidatas[0];
  });
  return cambio ? propuesta.join(' ') : null;
}
