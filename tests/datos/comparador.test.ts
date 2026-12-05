import assert from 'node:assert/strict';
import { test } from 'node:test';

import { carrerasDesdeCodigos, rutaDelComparador, rutaDelComparadorConBusqueda } from '../../lib/datos/comparador.ts';
import { listarCarreras } from '../../lib/datos/carreras.ts';

// Las pruebas usan la muestra, no la oferta exportada.
process.env.OFERTA_RUTA = new URL('../../datos/ejemplos/carreras.json', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

const carreras = listarCarreras();

test('lee hasta tres carreras únicas desde el enlace compartible', () => {
  const seleccionadas = carrerasDesdeCodigos(
    `${carreras[0].codigo_sies},${carreras[1].codigo_sies},${carreras[0].codigo_sies},${carreras[2].codigo_sies}`,
    carreras,
  );

  assert.deepEqual(seleccionadas.map((carrera) => carrera.codigo_sies), carreras.slice(0, 3).map((carrera) => carrera.codigo_sies));
});

test('descarta códigos que no están en los datos de ejemplo', () => {
  assert.deepEqual(carrerasDesdeCodigos('no-existe', carreras), []);
});

test('crea un enlace sin datos personales', () => {
  assert.equal(
    rutaDelComparador(carreras.slice(0, 2)),
    `/comparador?carreras=${carreras[0].codigo_sies},${carreras[1].codigo_sies}`,
  );
});

test('el enlace con búsqueda conserva el texto y los filtros', () => {
  const sinFiltros = { texto: '', regiones: [], tipos: [], jornadas: [] };
  assert.equal(rutaDelComparadorConBusqueda([], sinFiltros), '/comparador');
  assert.equal(
    rutaDelComparadorConBusqueda(carreras.slice(0, 1), sinFiltros),
    `/comparador?carreras=${carreras[0].codigo_sies}`,
  );
  const ruta = rutaDelComparadorConBusqueda(carreras.slice(0, 2), {
    texto: 'enfermería',
    regiones: ['Región Metropolitana de Santiago'],
    tipos: ['universidad'],
    jornadas: ['Diurno', 'Vespertino'],
  });
  const params = new URL(ruta, 'http://x').searchParams;
  assert.equal(params.get('carreras'), `${carreras[0].codigo_sies},${carreras[1].codigo_sies}`);
  assert.equal(params.get('q'), 'enfermería');
  assert.deepEqual(params.getAll('region'), ['Región Metropolitana de Santiago']);
  assert.deepEqual(params.getAll('tipo'), ['universidad']);
  assert.deepEqual(params.getAll('jornada'), ['Diurno', 'Vespertino']);
  // La coma entre carreras queda literal, igual que en rutaDelComparador.
  assert.ok(ruta.startsWith(`/comparador?carreras=${carreras[0].codigo_sies},${carreras[1].codigo_sies}&`));
});

test('el enlace con búsqueda escapa signos del texto sin romper la dirección', () => {
  const ruta = rutaDelComparadorConBusqueda(carreras.slice(0, 1), { texto: 'a&b #c 100% d+e', regiones: [], tipos: [], jornadas: [] });
  const params = new URL(ruta, 'http://x').searchParams;
  assert.equal(params.get('q'), 'a&b #c 100% d+e');
  assert.equal(params.get('carreras'), carreras[0].codigo_sies);
  assert.equal([...params.keys()].length, 2);
});

test('la paginación conserva selección y filtros y reinicia al agregar una carrera', () => {
  const filtros = { texto: 'derecho', regiones: ['Metropolitana'], tipos: ['universidad'], jornadas: ['Diurna'] };
  const seleccion = carreras.slice(0, 1);
  const ruta = new URL(rutaDelComparadorConBusqueda(seleccion, filtros, 2), 'http://local');
  assert.equal(ruta.searchParams.get('pagina'), '2');
  assert.equal(ruta.searchParams.get('carreras'), seleccion[0].codigo_sies);
  assert.equal(ruta.searchParams.get('q'), filtros.texto);
  assert.deepEqual(ruta.searchParams.getAll('region'), filtros.regiones);
  assert.deepEqual(ruta.searchParams.getAll('tipo'), filtros.tipos);
  assert.deepEqual(ruta.searchParams.getAll('jornada'), filtros.jornadas);
  const alAgregar = new URL(rutaDelComparadorConBusqueda(carreras.slice(0, 2), filtros), 'http://local');
  assert.equal(alAgregar.searchParams.has('pagina'), false);
  assert.equal(new URL(rutaDelComparadorConBusqueda([], filtros, 0), 'http://local').searchParams.has('pagina'), false);
});

test('agregar o quitar carreras conserva la institución elegida', () => {
  const filtros = { texto: '', regiones: [], tipos: [], jornadas: [], instituciones: ['IP Duoc UC', 'IP INACAP'] };
  for (const seleccion of [[], carreras.slice(0, 1)]) {
    const params = new URL(rutaDelComparadorConBusqueda(seleccion, filtros), 'http://local').searchParams;
    assert.deepEqual(params.getAll('institucion'), ['IP Duoc UC', 'IP INACAP']);
  }
});
