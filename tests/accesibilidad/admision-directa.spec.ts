import { expect, test } from '@playwright/test';

import muestra from '../../datos/ejemplos/carreras.json' with { type: 'json' };
import type { Carrera } from '../../lib/datos/carreras';
import { rutaDeCarrera } from '../../lib/datos/ruta';

const carreras = muestra.carreras as Carrera[];

for (const javaScriptEnabled of [true, false]) {
  test.describe(`admisión directa ${javaScriptEnabled ? 'con' : 'sin'} JavaScript`, () => {
    test.use({ javaScriptEnabled, viewport: { width: 360, height: 900 }, reducedMotion: 'reduce' });

    for (const tipo of ['instituto_profesional', 'centro_formacion_tecnica'] as const) {
      test(`la ficha de ${tipo} explica la ausencia de datos DEMRE (RF-18)`, async ({ page }) => {
        // La CI usa esta misma muestra con OFERTA_LOCAL=1; no depende de Supabase.
        const carrera = carreras.find((item) => item.institucion.tipo === tipo && item.admision_centralizada === false);
        expect(carrera, 'la muestra debe incluir una carrera de admisión directa').toBeDefined();
        await page.goto(rutaDeCarrera(carrera!));

        const explicacion = 'Esta carrera no entra por el sistema de admisión centralizado, el de la Prueba de Acceso a la Educación Superior (PAES): se ingresa directamente en la institución. Por eso no tiene ';
        const ausencias = [
          ['Ponderaciones para postular', 'ponderaciones.'],
          ['Vacantes', 'vacantes publicadas ahí. Consulta los cupos en la institución.'],
          ['Puntaje de corte del año anterior', 'puntaje de corte.'],
        ];

        for (const [titulo, motivo] of ausencias) {
          const tarjeta = page.getByRole('article').filter({
            has: page.getByRole('heading', { name: titulo, exact: true }),
          });
          await expect(tarjeta).toHaveAttribute('data-sin-dato', 'true');
          await expect(tarjeta.getByText('Sin datos suficientes', { exact: true })).toBeVisible();
          await expect(tarjeta.getByText(explicacion + motivo, { exact: true })).toBeVisible();
          await expect(tarjeta.locator('[data-cifra]')).toHaveCount(0);
        }
      });
    }
  });
}

test('una carrera de admisión centralizada conserva sus ponderaciones sin el aviso de admisión directa', async ({ page }) => {
  const carrera = carreras.find((item) => item.admision_centralizada === true && item.requisito_admision);
  expect(carrera, 'la muestra debe incluir ponderaciones de una carrera centralizada').toBeDefined();
  await page.goto(rutaDeCarrera(carrera!));
  const ponderaciones = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: 'Ponderaciones para postular', exact: true }),
  });
  await expect(ponderaciones).toBeVisible();
  await expect(ponderaciones.getByRole('definition')).not.toHaveCount(0);
  await expect(page.getByText(/Esta carrera no entra por el sistema de admisión centralizado/)).toHaveCount(0);
});
