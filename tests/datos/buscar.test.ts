import assert from 'node:assert/strict';
import { test } from 'node:test';

import { filtrarCarreras, normalizar, ordenarAlfabetico, terminosDeBusqueda } from '../../lib/datos/buscar.ts';
import { listarCarreras } from '../../lib/datos/carreras.ts';
import { rutaDeCarrera } from '../../lib/datos/ruta.ts';
import erroresBusqueda from '../../lib/datos/errores-busqueda.json' with { type: 'json' };

// Las pruebas usan la muestra, no la oferta exportada.
process.env.OFERTA_RUTA = new URL('../../datos/ejemplos/carreras.json', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

const carreras = listarCarreras();

test('cada equivalencia es normalizada, directa y produce los mismos términos que su destino', () => {
  for (const [error, correcto] of Object.entries(erroresBusqueda)) {
    assert.equal(normalizar(error), error);
    assert.equal(normalizar(correcto), correcto);
    assert.notEqual(error, correcto);
    assert.equal(Object.hasOwn(erroresBusqueda, correcto), false, `Corrección encadenada: ${error}`);
    assert.deepEqual(terminosDeBusqueda(error), terminosDeBusqueda(correcto), error);
  }
});

test('combina varios errores con filtros y conserva los nombres de las carreras', () => {
  for (const [error, correcto] of [
    ['tecncio enfemeRIA', 'tecnico enfermeria'],
    ['ingeneria infromatica', 'ingenieria informatica'],
    ['diseon graifco', 'diseno grafico'],
    ['gastronmia internacinoal', 'gastronomia internacional'],
    ['trabajo soical', 'trabajo social'],
  ]) {
    const filtros = { texto: error, regiones: [] as string[], tipos: [] as const };
    const encontrados = filtrarCarreras(carreras, filtros);
    assert.ok(encontrados.length > 0, error);
    assert.deepEqual(encontrados, filtrarCarreras(carreras, { ...filtros, texto: correcto }));
  }
});

test('normaliza tildes, mayusculas y signos', () => {
  assert.equal(normalizar('Enfermería: ¡TÉCNICA!'), 'enfermeria tecnica');
  assert.equal(filtrarCarreras(carreras, { texto: 'ENFERMERIA' })[0]?.carrera, 'Enfermería');
});

test('la búsqueda local excluye las carreras sin estudiantes nuevos; sin dato se muestran', () => {
  const sinNuevos = { ...carreras[0], recibe_estudiantes_nuevos: false };
  const conNuevos = { ...carreras[1], recibe_estudiantes_nuevos: true };
  const sinDato = carreras[2];
  assert.deepEqual(filtrarCarreras([sinNuevos, conNuevos, sinDato], {}).map((c) => c.codigo_sies).sort(), [conNuevos.codigo_sies, sinDato.codigo_sies].sort());
});

test('encuentra todas las palabras en carrera, institucion, sede o comuna', () => {
  const resultados = filtrarCarreras(carreras, { texto: 'enfermeria concepcion' });
  assert.equal(resultados.length, 1);
  assert.ok(resultados.every((carrera) => carrera.comuna === 'Concepción'));
});

test('combina los filtros de region, tipo y jornada sin aplicar seleccion vacia', () => {
  const resultados = filtrarCarreras(carreras, {
    regiones: ['Biobío'],
    tipos: ['centro_formacion_tecnica'],
    jornadas: ['diurna'],
  });
  assert.equal(resultados.length, 2);
  assert.equal(filtrarCarreras(carreras, { regiones: [], tipos: [], jornadas: [] }).length, carreras.length);
});

test('devuelve una lista vacia cuando no hay coincidencias', () => {
  assert.deepEqual(filtrarCarreras(carreras, { texto: 'carrera inexistente' }), []);
});

test('ordena solo por carrera y luego institucion en espanol', () => {
  const ordenadas = ordenarAlfabetico(carreras);
  for (let indice = 1; indice < ordenadas.length; indice += 1) {
    const anterior = ordenadas[indice - 1];
    const actual = ordenadas[indice];
    assert.ok(
      anterior.carrera.localeCompare(actual.carrera, 'es') < 0
        || (anterior.carrera === actual.carrera
          && anterior.institucion.nombre.localeCompare(actual.institucion.nombre, 'es') <= 0),
    );
  }
});

test('con texto, dentro de la misma carrera va primero la institución de nombre más corto', () => {
  const base = carreras.find((item) => item.codigo_sies === 'I70S1C41J1V1')!;
  const austral = { ...base, codigo_sies: 'X1', institucion: { ...base.institucion, nombre: 'Universidad Austral de Chile' } };
  const chile = { ...base, codigo_sies: 'X2', institucion: { ...base.institucion, nombre: 'Universidad de Chile' } };
  const resultados = filtrarCarreras([austral, chile], { texto: 'enfermeria u chile' });
  assert.deepEqual(resultados.map((carrera) => carrera.codigo_sies), ['X2', 'X1']);
  // Sin texto se mantiene el orden alfabético.
  assert.deepEqual(filtrarCarreras([chile, austral], {}).map((carrera) => carrera.codigo_sies), ['X1', 'X2']);
});

test('crea la misma ruta que usa la ficha de carrera', () => {
  const carrera = carreras.find((item) => item.codigo_sies === 'I70S1C41J1V1');
  assert.equal(rutaDeCarrera(carrera!), '/carreras/universidad-de-chile/enfermeria-santiago-i70s1c41j1v1');
});

test('con una palabra, primero las carreras que empiezan con ella y luego las que la contienen', () => {
  const base = carreras[0];
  const con = (carrera: string, codigo: string) => ({ ...base, carrera, codigo_sies: codigo });
  const lista = [con('Auditoría e Ingeniería en Control de Gestión', 'X1'), con('Ingeniería Civil', 'X2'), con('Advance Ingeniería Comercial', 'X3')];
  assert.deepEqual(filtrarCarreras(lista, { texto: 'inge' }).map((c) => c.codigo_sies), ['X2', 'X3', 'X1']);
});

test('las siglas de las instituciones se buscan por su nombre oficial', () => {
  assert.deepEqual(terminosDeBusqueda('USACH'), ['universidad de santiago de chile']);
  assert.deepEqual(terminosDeBusqueda('derecho udec'), ['derecho', 'universidad de concepcion']);
  assert.deepEqual(terminosDeBusqueda('enfermería UC'), ['enfermeria', 'pontificia universidad catolica de chile']);
});

test('una sigla que es parte del nombre de otra institución queda como palabra', () => {
  assert.deepEqual(terminosDeBusqueda('duoc uc'), ['duoc', 'uc']);
  assert.deepEqual(terminosDeBusqueda('cft pucv'), ['cft', 'pucv']);
  assert.deepEqual(terminosDeBusqueda('ceduc ucn'), ['ceduc', 'ucn']);
});

test('«u de …» y «universidad de …» se buscan como frase', () => {
  assert.deepEqual(terminosDeBusqueda('u de chile'), ['universidad de chile']);
  assert.deepEqual(terminosDeBusqueda('Universidad de los Andes'), ['universidad de los andes']);
  assert.deepEqual(terminosDeBusqueda('universidad de santiago de chile'), ['universidad de santiago', 'chile']);
  assert.deepEqual(terminosDeBusqueda('psicología u. de la frontera'), ['psicologia', 'universidad de la frontera']);
  assert.deepEqual(terminosDeBusqueda('universidad catolica'), ['universidad', 'catolica']);
});

test('las palabras de enlace se quitan, salvo que no haya otra', () => {
  assert.deepEqual(terminosDeBusqueda('la serena'), ['serena']);
  assert.deepEqual(terminosDeBusqueda('técnico en enfermería'), ['tecnico', 'enfermeria']);
  assert.deepEqual(terminosDeBusqueda('de la'), ['de', 'la']);
});

test('la frase de la institución distingue a la Universidad de Chile de la Austral de Chile', () => {
  const base = carreras.find((item) => item.codigo_sies === 'I70S1C41J1V1')!;
  const austral = { ...base, codigo_sies: 'X1', institucion: { ...base.institucion, nombre: 'Universidad Austral de Chile' } };
  const chile = { ...base, codigo_sies: 'X2', institucion: { ...base.institucion, nombre: 'Universidad de Chile' } };
  assert.deepEqual(filtrarCarreras([austral, chile], { texto: 'enfermeria u de chile' }).map((c) => c.codigo_sies), ['X2']);
  assert.deepEqual(filtrarCarreras([austral, chile], { texto: 'uchile' }).map((c) => c.codigo_sies), ['X2']);
});

test('una propiedad heredada de Object no es una sigla', () => {
  assert.deepEqual(terminosDeBusqueda('constructor civil'), ['constructor', 'civil']);
});

test('corrige errores frecuentes sin alterar nombres oficiales ni palabras desconocidas', () => {
  assert.deepEqual(terminosDeBusqueda('Ingéneria comercial USACH'), terminosDeBusqueda('ingeniería comercial USACH'));
  assert.deepEqual(terminosDeBusqueda('enfemeria'), ['enfermeria']);
  assert.deepEqual(terminosDeBusqueda('derehco'), ['derecho']);
  assert.deepEqual(terminosDeBusqueda('ingeniera constructor palabraquenoexiste'), ['ingeniera', 'constructor', 'palabraquenoexiste']);
  for (const [error, correcto] of [['ingeneria', 'ingenieria'], ['enfemeria', 'enfermeria'], ['derehco', 'derecho']]) {
    const encontrados = filtrarCarreras(carreras, { texto: error });
    assert.ok(encontrados.length > 0);
    assert.deepEqual(encontrados, filtrarCarreras(carreras, { texto: correcto }));
  }
});

test('el filtro de institución es exacto y se combina con la búsqueda', () => {
  const institucion = carreras[0].institucion.nombre;
  const resultados = filtrarCarreras(carreras, { instituciones: [institucion] });
  assert.ok(resultados.length > 0);
  assert.ok(resultados.every(c => c.institucion.nombre === institucion));
  assert.equal(filtrarCarreras(carreras, { instituciones: ['No existe'] }).length, 0);
});


test('varias instituciones se combinan como alternativas, sin duplicar carreras', () => {
  const instituciones = [...new Set(carreras.map(c => c.institucion.nombre))].slice(0, 2);
  const resultados = filtrarCarreras(carreras, { instituciones });
  assert.ok(instituciones.every(nombre => resultados.some(c => c.institucion.nombre === nombre)));
  assert.ok(resultados.every(c => instituciones.includes(c.institucion.nombre)));
  assert.equal(new Set(resultados.map(c => c.codigo_sies)).size, resultados.length);
});
