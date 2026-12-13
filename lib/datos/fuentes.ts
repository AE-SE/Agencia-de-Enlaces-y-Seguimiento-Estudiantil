// Nombre completo de las fuentes oficiales, para explicar la sigla la primera vez
// que la ve el estudiante (AGENTS.md 2.6). Si aparece una fuente nueva sin nombre
// aquí, se muestra solo su sigla en vez de inventar el nombre.
const NOMBRES: Record<string, string> = {
  'Mi Futuro': 'Mi Futuro, del Servicio de Información de Educación Superior (SIES)',
  DEMRE: 'Departamento de Evaluación, Medición y Registro Educacional (DEMRE)',
  'Datos Abiertos Mineduc': 'Datos Abiertos del Ministerio de Educación (Mineduc)',
  // Así exigen citarla las condiciones de uso del DEMRE: «Datos abiertos DEMRE XXXXX».
  'Datos abiertos DEMRE': 'Datos abiertos DEMRE 2026',
  CNA: 'Comisión Nacional de Acreditación (CNA)',
};

export function nombreDeFuente(sigla: string): string {
  return NOMBRES[sigla] ?? sigla;
}

// La ruta sin www devuelve una página de fuera de servicio; con www entrega
// el mismo XLSX verificado en C12 el 4-dic-2026. No cambia el dato de origen.
export function urlDeFuente(url: string): string {
  const buscador = 'https://mifuturo.cl/wp-content/uploads/2026/11/Buscador_Empleabilidad_Ingresos_2026_2027_SIES.xlsx';
  return url === buscador || url.startsWith(`${buscador}?`) || url.startsWith(`${buscador}#`)
    ? url.replace('https://mifuturo.cl/', 'https://www.mifuturo.cl/')
    : url;
}
