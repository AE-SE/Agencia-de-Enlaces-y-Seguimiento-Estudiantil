import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sugerirTerminos, unError } from '../../lib/datos/tolerancia.ts';

test('tolera una inserción, omisión, sustitución o inversión, pero no dos errores', () => {
  for (const palabra of ['ingenieriaa', 'ingenieri', 'ingenieriz', 'ingenierai']) {
    assert.equal(unError(palabra, 'ingenieria'), true, palabra);
  }
  assert.equal(unError('ingenieria', 'ingenieria'), false);
  assert.equal(unError('ignnieria', 'ingenieria'), false);
});

test('solo sugiere términos largos con una alternativa inequívoca', () => {
  assert.equal(sugerirTerminos(['ingenieriz', 'comercial']), 'ingenieria comercial');
  assert.equal(sugerirTerminos(['abc', 'uc', 'derecho']), null);
  assert.equal(sugerirTerminos(['universidad de chile']), null);
  assert.equal(sugerirTerminos(['palabraquenoexiste']), null);
  assert.equal(sugerirTerminos(['medicina']), null);
});
