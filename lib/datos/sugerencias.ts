// Pistas para búsquedas que el explorador no puede responder solo con el nombre de las carreras.
// Es vocabulario, no un dato oficial: no cambia con los períodos y no ordena ni filtra resultados.
import { normalizar } from './buscar.ts';

// Quien egresa suele buscar la profesión («médico») y las carreras se llaman de otra forma («Medicina»):
// «medico», «abogado», «matrona» o «tens» no encontraban nada. Clave: profesión normalizada (también frases).
const CARRERA_DE_PROFESION: Record<string, { profesion: string; carrera: string }> = {
  medico: { profesion: 'médico', carrera: 'Medicina' },
  medica: { profesion: 'médica', carrera: 'Medicina' },
  abogado: { profesion: 'abogado', carrera: 'Derecho' },
  abogada: { profesion: 'abogada', carrera: 'Derecho' },
  enfermero: { profesion: 'enfermero', carrera: 'Enfermería' },
  enfermera: { profesion: 'enfermera', carrera: 'Enfermería' },
  tens: { profesion: 'técnico en enfermería de nivel superior (TENS)', carrera: 'Técnico de enfermería' },
  matrona: { profesion: 'matrona', carrera: 'Obstetricia' },
  matron: { profesion: 'matrón', carrera: 'Obstetricia' },
  dentista: { profesion: 'dentista', carrera: 'Odontología' },
  odontologo: { profesion: 'odontólogo', carrera: 'Odontología' },
  odontologa: { profesion: 'odontóloga', carrera: 'Odontología' },
  psicologo: { profesion: 'psicólogo', carrera: 'Psicología' },
  psicologa: { profesion: 'psicóloga', carrera: 'Psicología' },
  sicologo: { profesion: 'psicólogo', carrera: 'Psicología' },
  sicologa: { profesion: 'psicóloga', carrera: 'Psicología' },
  kinesiologo: { profesion: 'kinesiólogo', carrera: 'Kinesiología' },
  kinesiologa: { profesion: 'kinesióloga', carrera: 'Kinesiología' },
  fonoaudiologo: { profesion: 'fonoaudiólogo', carrera: 'Fonoaudiología' },
  fonoaudiologa: { profesion: 'fonoaudióloga', carrera: 'Fonoaudiología' },
  nutricionista: { profesion: 'nutricionista', carrera: 'Nutrición' },
  veterinario: { profesion: 'veterinario', carrera: 'Medicina veterinaria' },
  'medico veterinario': { profesion: 'médico veterinario', carrera: 'Medicina veterinaria' },
  'medica veterinaria': { profesion: 'médica veterinaria', carrera: 'Medicina veterinaria' },
  profesor: { profesion: 'profesor', carrera: 'Pedagogía' },
  profesora: { profesion: 'profesora', carrera: 'Pedagogía' },
  educadora: { profesion: 'educadora', carrera: 'Educación parvularia' },
  periodista: { profesion: 'periodista', carrera: 'Periodismo' },
  arquitecto: { profesion: 'arquitecto', carrera: 'Arquitectura' },
  arquitecta: { profesion: 'arquitecta', carrera: 'Arquitectura' },
  ingeniero: { profesion: 'ingeniero', carrera: 'Ingeniería' },
  ingeniera: { profesion: 'ingeniera', carrera: 'Ingeniería' },
  sociologo: { profesion: 'sociólogo', carrera: 'Sociología' },
  sociologa: { profesion: 'socióloga', carrera: 'Sociología' },
  chef: { profesion: 'chef', carrera: 'Gastronomía' },
  cocinero: { profesion: 'cocinero', carrera: 'Gastronomía' },
  cocinera: { profesion: 'cocinera', carrera: 'Gastronomía' },
  disenador: { profesion: 'diseñador', carrera: 'Diseño' },
  disenadora: { profesion: 'diseñadora', carrera: 'Diseño' },
  programador: { profesion: 'programador', carrera: 'Programación' },
  programadora: { profesion: 'programadora', carrera: 'Programación' },
  actor: { profesion: 'actor', carrera: 'Actuación' },
  actriz: { profesion: 'actriz', carrera: 'Actuación' },
  'asistente social': { profesion: 'asistente social', carrera: 'Trabajo social' },
  'tecnologo medico': { profesion: 'tecnólogo médico', carrera: 'Tecnología médica' },
  'quimico farmaceutico': { profesion: 'químico farmacéutico', carrera: 'Química y farmacia' },
};

// La jornada no está en el texto que se busca: «vespertino» o «a distancia» casi no encontraban nada.
const JORNADA_DE_PALABRA: Record<string, string> = {
  vespertino: 'Vespertina',
  vespertina: 'Vespertina',
  diurno: 'Diurna',
  diurna: 'Diurna',
  online: 'A Distancia',
  distancia: 'A Distancia',
  semipresencial: 'Semipresencial',
};

// Solo claves propias: «constructor» u otra propiedad heredada de Object no es una profesión.
const tiene = (diccionario: object, clave: string) => Object.hasOwn(diccionario, clave);

export type Pista =
  | { tipo: 'profesion'; profesion: string; carrera: string; texto: string }
  | { tipo: 'jornada'; jornada: string; texto: string };

// `texto` es la búsqueda que propone el enlace de la pista.
export function pistaDeBusqueda(busqueda: string): Pista | null {
  // Cada palabra se compara normalizada, pero lo que se propone conserva cómo la escribió la persona
  // («psicología», no «psicologia»).
  // Los signos pasan a espacio, como en normalizar: «u.de» → «u de», «O'Higgins» → «o higgins».
  const escritas = busqueda.replace(/[^\p{L}\p{N}\s]+/gu, ' ').split(/\s+/).map((palabra) => palabra.toLocaleLowerCase('es-CL')).filter((palabra) => normalizar(palabra));
  const palabras = escritas.map((palabra) => normalizar(palabra));
  for (let i = 0; i < palabras.length; i += 1) {
    const dos = palabras.slice(i, i + 2).join(' ');
    const clave = tiene(CARRERA_DE_PROFESION, dos) ? dos : palabras[i];
    if (!tiene(CARRERA_DE_PROFESION, clave)) continue;
    const encontrada = CARRERA_DE_PROFESION[clave];
    const largo = clave.split(' ').length;
    const resto = [...escritas.slice(0, i), ...escritas.slice(i + largo)];
    return { tipo: 'profesion', ...encontrada, texto: [encontrada.carrera.toLocaleLowerCase('es-CL'), ...resto].join(' ') };
  }
  const indice = palabras.findIndex((palabra) => tiene(JORNADA_DE_PALABRA, palabra));
  if (indice === -1) return null;
  // «a distancia»: la «a» se va con la jornada.
  const desde = palabras[indice] === 'distancia' && palabras[indice - 1] === 'a' ? indice - 1 : indice;
  const resto = [...escritas.slice(0, desde), ...escritas.slice(indice + 1)];
  return { tipo: 'jornada', jornada: JORNADA_DE_PALABRA[palabras[indice]], texto: resto.join(' ') };
}
