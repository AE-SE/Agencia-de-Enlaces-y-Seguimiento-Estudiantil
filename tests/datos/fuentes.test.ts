import assert from 'node:assert/strict';
import test from 'node:test';

import { nombreDeFuente, urlDeFuente } from '../../lib/datos/fuentes.ts';

test('explica la sigla de las fuentes conocidas', () => {
  assert.match(nombreDeFuente('Mi Futuro'), /Servicio de Información de Educación Superior/);
  assert.match(nombreDeFuente('DEMRE'), /Departamento de Evaluación, Medición y Registro Educacional/);
  assert.match(nombreDeFuente('Datos Abiertos Mineduc'), /Ministerio de Educación/);
});

test('una fuente desconocida se muestra tal cual, sin inventar su nombre', () => {
  assert.equal(nombreDeFuente('Otra'), 'Otra');
});

test('el archivo SIES usa la dirección verificada y conserva parámetros y fragmentos', () => {
  const original = 'https://mifuturo.cl/wp-content/uploads/2025/12/Buscador_Empleabilidad_ingresos_2025_2026_SIES.xlsx';
  const destino = original.replace('https://mifuturo.cl/', 'https://www.mifuturo.cl/');
  for (const sufijo of ['', '#hoja', '?descarga=1']) {
    assert.equal(urlDeFuente(original + sufijo), destino + sufijo);
    assert.equal(urlDeFuente(destino + sufijo), destino + sufijo);
  }
  for (const otra of ['/carreras', 'https://demre.cl/publicaciones', original + '.otro', original.replace('mifuturo.cl/', 'mifuturo.cl.ejemplo.com/')]) {
    assert.equal(urlDeFuente(otra), otra);
  }
});
