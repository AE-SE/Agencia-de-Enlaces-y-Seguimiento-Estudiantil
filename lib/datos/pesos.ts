// Un lector de pantalla (TalkBack) dice «dólares» ante «$6.740.000». Para la voz, cada monto con «$» pasa a «6.740.000 pesos».
// Solo es para lectura: el texto que se ve, se copia o se exporta sigue con «$».
// Cubre las cifras en número («$1.150.000») y las que el SIES publica en palabras («$1 millón 100 mil», «$700 mil», «$2 millones»).
const MONTO = /\$\s?(\d+(?:\.\d{3})*(?:,\d+)?(?:\s+mil\s+millones|\s+mill(?:ón|ones)(?:\s+\d+\s+mil)?|\s+mil)?)(?!\p{L})/gu;

export function montosParaLectura(texto: string): string {
  // «2 millones de pesos», pero «2 millones 100 mil pesos»: tras «millón» o «millones» solos va «de».
  return texto.replace(MONTO, (_, cifra: string) => `${cifra}${/mill(?:ón|ones)$/u.test(cifra) ? ' de' : ''} pesos`);
}
