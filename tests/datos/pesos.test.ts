import assert from 'node:assert/strict';
import test from 'node:test';

import { montosParaLectura } from '../../lib/datos/pesos.ts';
import { formatoIndicador } from '../../lib/datos/indicadores-vista.ts';

test('un monto con «$» se lee como «número + pesos»', () => {
  assert.equal(montosParaLectura('$6.740.000'), '6.740.000 pesos');
  assert.equal(montosParaLectura('$ 1.150.000'), '1.150.000 pesos');
  assert.equal(montosParaLectura('Hasta $600.000 anuales en la modalidad general y hasta $860.000 en Nuevo Milenio II.'), 'Hasta 600.000 pesos anuales en la modalidad general y hasta 860.000 pesos en Nuevo Milenio II.');
});

test('el punto final de una frase no se toma como parte del monto', () => {
  assert.equal(montosParaLectura('Cuesta $1.150.000.'), 'Cuesta 1.150.000 pesos.');
});

test('los tramos que el SIES escribe en palabras se leen completos', () => {
  assert.equal(montosParaLectura('De $1 millón 600 mil a $1 millón 700 mil'), 'De 1 millón 600 mil pesos a 1 millón 700 mil pesos');
  assert.equal(montosParaLectura('De $2 millones a $2 millones 100 mil'), 'De 2 millones de pesos a 2 millones 100 mil pesos');
  assert.equal(montosParaLectura('De $700 mil a $800 mil'), 'De 700 mil pesos a 800 mil pesos');
  assert.equal(montosParaLectura('$5 mil millones'), '5 mil millones de pesos');
});

test('el valor de la UF con decimales se lee entero', () => {
  assert.equal(montosParaLectura('$39.123,45'), '39.123,45 pesos');
});

test('un texto sin «$» queda igual', () => {
  assert.equal(montosParaLectura('Sin datos suficientes'), 'Sin datos suficientes');
  assert.equal(montosParaLectura('87,5 %'), '87,5 %');
});

test('el formato que se ve sigue con «$» y se lee en pesos', () => {
  const texto = formatoIndicador({ tipo: 'arancel_anual', unidad: 'pesos', valor: 6740000 } as Parameters<typeof formatoIndicador>[0]);
  assert.match(texto, /^\$\s?6\.740\.000$/u);
  assert.equal(montosParaLectura(texto), '6.740.000 pesos');
});
