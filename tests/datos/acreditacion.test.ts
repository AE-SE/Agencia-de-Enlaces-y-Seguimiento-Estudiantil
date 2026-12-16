import assert from 'node:assert/strict';
import test from 'node:test';

import { obtenerCarrera, type AcreditacionInstitucion } from '../../lib/datos/carreras.ts';
import { describirAcreditacion, ENLACE_CNA, ENLACE_LEY_20129, ENLACE_LEY_20910 } from '../../lib/datos/acreditacion.ts';

// La muestra (datos/ejemplos) trae la acreditación real de sus instituciones, tomada del archivo de Mineduc.
process.env.OFERTA_RUTA = new URL('../../datos/ejemplos/carreras.json', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

const BASE: AcreditacionInstitucion = {
  estado: 'acreditada',
  anios: 7,
  desde: '2025-12-23',
  hasta: '2032-12-23',
  situacion_al: '2026-11-05',
  periodo: 'matrícula 2026',
  fuente: 'Datos Abiertos Mineduc',
  url: 'https://datosabiertos.mineduc.cl/wp-content/uploads/2026/09/Matricula-Ed-Superior-2026.rar',
  fecha_consulta: '2026-11-05',
};

// Universidad de Chile, según el archivo de Mineduc de la matrícula 2026 (descargado el 2026-11-05).
test('una institución acreditada muestra sus años y sus fechas', () => {
  const vista = describirAcreditacion(BASE, 'universidad', '2026-11-16');
  assert.equal(vista.valor, '7 años');
  assert.deepEqual(vista.detalles, [
    'Acreditada desde el 23 de diciembre de 2025 hasta el 23 de diciembre de 2032.',
    'La acreditación puede cambiar.',
  ]);
  assert.equal(vista.aviso, undefined);
  assert.deepEqual(vista.enlaces, [ENLACE_CNA]);
});

test('un año de acreditación va en singular', () => {
  assert.equal(describirAcreditacion({ ...BASE, anios: 1 }, 'universidad', '2026-11-16').valor, '1 año');
});

// Ley 20.129, art. 16 bis: si la renovación empezó a tiempo, la acreditación sigue vigente aunque su fecha haya pasado.
// El 12-dic-2026 la CNA informaba acreditadas a las 21 instituciones cuya fecha ya había pasado en la matrícula 2026.
test('una fecha de término ya pasada no se muestra como terminada ni como vigente', () => {
  const vista = describirAcreditacion({ ...BASE, anios: 4, desde: '2022-01-10', hasta: '2026-01-10' }, 'universidad', '2026-11-16');
  assert.equal(vista.valor, 'Por confirmar');
  assert.equal(vista.detalles[0], 'Según esta fuente, acreditada por 4 años desde el 10 de enero de 2022 hasta el 10 de enero de 2026.');
  assert.match(vista.aviso!, /^Esa fecha de término ya pasó\..*confírmalo en la CNA\.$/);
  assert.doesNotMatch([vista.valor, ...vista.detalles, vista.aviso].join(' '), /termin(ó|ada)/);
});

// Universidad San Sebastián en el buscador de la CNA, 2026-12-12: «ACREDITADA (EN PROCESO)», sin años ni fechas.
test('una acreditación en proceso de renovación lo explica, cita la ley y no inventa años ni fechas', () => {
  const vista = describirAcreditacion(
    { ...BASE, en_proceso: true, anios: null, desde: null, hasta: null, situacion_al: '2026-12-12', periodo: 'estado al 2026-12-12', fuente: 'CNA', url: 'https://www.cnachile.cl/buscador-de-acreditaciones/', fecha_consulta: '2026-12-12' },
    'universidad',
    '2026-12-12',
  );
  assert.equal(vista.valor, 'En renovación');
  assert.match(vista.detalles[0], /sigue vigente hasta que la CNA decida \(Ley 20\.129, artículo 16 bis\)/);
  assert.doesNotMatch(vista.detalles.join(' '), /\d+ años|desde el|hasta el/);
  assert.equal(vista.aviso, undefined);
  assert.deepEqual(vista.enlaces, [ENLACE_CNA, ENLACE_LEY_20129]);
});

// Universidad de Talca en el buscador de la CNA, 2026-12-12: 7 años, del 11-jun-2026 al 11-jun-2033.
test('una acreditación renovada que viene de la CNA se muestra vigente con sus años', () => {
  const vista = describirAcreditacion({ ...BASE, desde: '2026-06-11', hasta: '2033-06-11', fuente: 'CNA' }, 'universidad', '2026-12-12');
  assert.equal(vista.valor, '7 años');
  assert.equal(vista.detalles[0], 'Acreditada desde el 11 de junio de 2026 hasta el 11 de junio de 2033.');
});

test('el mismo día del término todavía no cuenta como terminada', () => {
  assert.equal(describirAcreditacion({ ...BASE, hasta: '2026-11-16' }, 'universidad', '2026-11-16').valor, '7 años');
  assert.equal(describirAcreditacion({ ...BASE, hasta: '2026-11-15' }, 'universidad', '2026-11-16').valor, 'Por confirmar');
});

test('sin fecha de inicio solo se dice hasta cuándo, y sin ninguna fecha no se inventa ninguna', () => {
  assert.equal(describirAcreditacion({ ...BASE, desde: null }, 'universidad', '2026-11-16').detalles[0], 'Acreditada hasta el 23 de diciembre de 2032.');
  const sinFechas = describirAcreditacion({ ...BASE, desde: null, hasta: null }, 'universidad', '2026-11-16');
  assert.equal(sinFechas.detalles.length, 1);
  assert.equal(sinFechas.detalles[0], 'La acreditación puede cambiar.');
  assert.equal(sinFechas.aviso, undefined);
});

test('una institución no acreditada lo dice sin años ni fechas', () => {
  const vista = describirAcreditacion({ ...BASE, estado: 'no_acreditada', anios: null, desde: null, hasta: null }, 'instituto_profesional', '2026-11-16');
  assert.equal(vista.valor, 'No acreditada');
  assert.equal(vista.detalles[0], 'Mineduc informa que la institución no está acreditada.');
  assert.doesNotMatch(vista.detalles.join(' '), /desde|hasta/);
});

// Ley 20.910, artículo tercero: cada centro de formación técnica estatal es tutelado y acompañado por una universidad del Estado.
test('un centro de formación técnica bajo tutela explica qué significa y enlaza la ley', () => {
  const vista = describirAcreditacion({ ...BASE, estado: 'bajo_tutela', anios: null, desde: null, hasta: null }, 'centro_formacion_tecnica', '2026-11-16');
  assert.equal(vista.valor, 'Bajo tutela');
  assert.match(vista.detalles.join(' '), /tutelados y acompañados por una universidad del Estado/);
  assert.deepEqual(vista.enlaces, [ENLACE_CNA, ENLACE_LEY_20910]);
});

test('«bajo tutela» en otro tipo de institución no afirma nada que la fuente no diga', () => {
  const vista = describirAcreditacion({ ...BASE, estado: 'bajo_tutela', anios: null, desde: null, hasta: null }, 'universidad', '2026-11-16');
  assert.doesNotMatch(vista.detalles.join(' '), /centros de formación técnica/);
  assert.deepEqual(vista.enlaces, [ENLACE_CNA]);
});

test('la muestra cubre una acreditación vigente, una bajo tutela y una con su fecha de término ya pasada', () => {
  const hoy = '2026-11-16';
  const vigente = obtenerCarrera('I70S1C41J1V1')!;
  const bajoTutela = obtenerCarrera('I915S4C10J1V2')!;
  const vencida = obtenerCarrera('I456S2C14J1V1')!;

  assert.equal(describirAcreditacion(vigente.institucion.acreditacion!, vigente.institucion.tipo, hoy).valor, '7 años');
  assert.equal(describirAcreditacion(bajoTutela.institucion.acreditacion!, bajoTutela.institucion.tipo, hoy).valor, 'Bajo tutela');
  const vista = describirAcreditacion(vencida.institucion.acreditacion!, vencida.institucion.tipo, hoy);
  assert.equal(vista.valor, 'Por confirmar');
  assert.match(vista.detalles[0], /hasta el 4 de noviembre de 2026/);
});
