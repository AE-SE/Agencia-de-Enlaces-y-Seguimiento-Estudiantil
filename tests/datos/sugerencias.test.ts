import assert from 'node:assert/strict';
import { test } from 'node:test';

import { pistaDeBusqueda } from '../../lib/datos/sugerencias.ts';

test('una profesión propone buscar la carrera con su nombre, conservando lo demás', () => {
  assert.deepEqual(pistaDeBusqueda('Médico'), { tipo: 'profesion', profesion: 'médico', carrera: 'Medicina', texto: 'medicina' });
  assert.equal(pistaDeBusqueda('abogado temuco')?.texto, 'derecho temuco');
  assert.equal(pistaDeBusqueda('TENS')?.texto, 'técnico de enfermería');
});

test('reconoce profesiones de dos palabras', () => {
  assert.equal(pistaDeBusqueda('asistente social concepción')?.texto, 'trabajo social concepción');
});

test('una jornada en el texto propone usar el filtro', () => {
  assert.deepEqual(pistaDeBusqueda('psicología a distancia'), { tipo: 'jornada', jornada: 'A Distancia', texto: 'psicología' });
  assert.deepEqual(pistaDeBusqueda('derecho vespertino'), { tipo: 'jornada', jornada: 'Vespertina', texto: 'derecho' });
});

test('el nombre de una carrera no genera pista', () => {
  assert.equal(pistaDeBusqueda('enfermería u de chile'), null);
  assert.equal(pistaDeBusqueda(''), null);
});

test('las propiedades heredadas de Object no son profesiones ni jornadas', () => {
  assert.equal(pistaDeBusqueda('constructor'), null);
  assert.equal(pistaDeBusqueda('constructor civil'), null);
  assert.equal(pistaDeBusqueda('toString'), null);
});

test('médico veterinario propone Medicina veterinaria, no Medicina', () => {
  assert.equal(pistaDeBusqueda('médico veterinario')?.texto, 'medicina veterinaria');
});

test('los signos de lo escrito pasan a espacio, como en la búsqueda', () => {
  assert.equal(pistaDeBusqueda("abogado O'Higgins")?.texto, 'derecho o higgins');
  assert.equal(pistaDeBusqueda('medico u.de chile')?.texto, 'medicina u de chile');
});
