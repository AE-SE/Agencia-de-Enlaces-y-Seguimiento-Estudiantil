import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calcularPuntajePonderado, cumpleRequisitosMinimos } from '../../../lib/calculos/2027/puntaje-ponderado.ts';
import { validarPuntajeRanking } from '../../../lib/calculos/2027/puntaje-ranking.ts';

// Casos y resultados: Entregable Parte II, tablas 13.9 a 13.12b.
test('CP-26: valida números interiores próximos al límite y rechaza valores alejados', () => {
  for (const valor of [101, 999]) assert.equal(validarPuntajeRanking(valor), valor);
  for (const valor of [50, 1200]) {
    assert.throws(() => validarPuntajeRanking(valor), /entre 100 y 1000/i);
  }
});

test('CP-25: rechaza factores y ponderaciones inválidos', () => {
  assert.throws(() => calcularPuntajePonderado([]), /al menos un factor/i);
  assert.throws(() => calcularPuntajePonderado([
    { puntaje: 700, ponderacion: 60 }, { puntaje: 700, ponderacion: 41 },
  ]), /suman 101/i);
  for (const ponderacion of [-1, 33.5, 101]) {
    assert.throws(() => calcularPuntajePonderado([{ puntaje: 700, ponderacion }]), /porcentaje entero/i);
  }
  for (const puntaje of [99, 1001]) {
    assert.throws(() => calcularPuntajePonderado([{ puntaje, ponderacion: 100 }]), /puntaje.*entre 100 y 1000/i);
  }
});

test('CP-25: acepta las fronteras de puntajes y ponderaciones', () => {
  assert.equal(calcularPuntajePonderado([
    { puntaje: 700, ponderacion: 60 }, { puntaje: 800, ponderacion: 40 },
  ]), 740);
  assert.equal(calcularPuntajePonderado([
    { puntaje: 700, ponderacion: 0 }, { puntaje: 800, ponderacion: 100 },
  ]), 800);
  for (const puntaje of [100, 700, 1000]) {
    assert.equal(calcularPuntajePonderado([{ puntaje, ponderacion: 100 }]), puntaje);
  }
});

test('CP-25: comprueba los mínimos ponderado y promedio por separado', () => {
  const obligatorias = { competenciaLectora: 600, matematica1: 600 };
  assert.equal(cumpleRequisitosMinimos(651, obligatorias, { puntajePonderadoMinimo: 650 }), true);
  assert.equal(cumpleRequisitosMinimos(700, { competenciaLectora: 600, matematica1: 599 }, { puntajePromedioMinimo: 600 }), false);
  assert.equal(cumpleRequisitosMinimos(700, obligatorias, { puntajePromedioMinimo: 600 }), true);
});
