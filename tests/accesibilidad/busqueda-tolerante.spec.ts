import { expect, test } from '@playwright/test';

for (const ruta of ['/carreras', '/comparador']) {
  test(`${ruta}: propone una corrección sin perder filtros y prioriza las coincidencias exactas`, async ({ page }) => {
    await page.goto(`${ruta}?q=ingenieriz&tipo=universidad`);
    const aviso = page.getByRole('status').filter({ hasText: 'Buscabas' });
    await expect(aviso).toBeVisible();
    const enlace = aviso.getByRole('link');
    const params = new URL(await enlace.getAttribute('href') ?? '', 'http://local').searchParams;
    expect(params.get('tipo')).toBe('universidad');
    expect(params.get('q')).toBe('ingenieria');
    await expect(page.locator('main')).toContainText(/ingeniería/i);
    await enlace.click();
    await expect(page.getByRole('status').filter({ hasText: 'Buscabas' })).toHaveCount(0);
    await page.goto(`${ruta}?q=enfermeria`);
    await expect(page.getByRole('status').filter({ hasText: 'Buscabas' })).toHaveCount(0);
  });
}

test('la sugerencia del comparador conserva las carreras elegidas', async ({ page }) => {
  await page.goto('/comparador?q=ingenieriz&carreras=I70S1C41J1V1');
  const aviso = page.getByRole('status').filter({ hasText: 'Buscabas' });
  const href = await aviso.getByRole('link').getAttribute('href');
  expect(new URL(href ?? '', 'http://local').searchParams.get('carreras')).toBe('I70S1C41J1V1');
});
