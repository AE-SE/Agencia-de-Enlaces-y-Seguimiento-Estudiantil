import { expect, test } from '@playwright/test';

for (const reducir of [false, true]) {
  test(`el metro espera al explorador y se retira; movimiento reducido: ${reducir}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: reducir ? 'reduce' : 'no-preference', colorScheme: 'dark' });
    // Una respuesta lenta permite comprobar la espera sin demorar la aplicación real.
    await page.route('**/*', async route => {
      if (new URL(route.request().url()).pathname === '/carreras') await new Promise(resolve => setTimeout(resolve, 1000));
      await route.continue();
    });
    await page.goto('/');
    await expect(page.locator('header[data-medida]')).toBeVisible();
    await page.getByRole('link', { name: 'Explorar carreras', exact: true }).first().click();
    const espera = page.locator('[data-transicion-explorador]');
    await expect(espera).toBeVisible();
    await expect(espera.getByRole('status')).toContainText('Cargando');
    if (reducir) expect(await espera.locator('svg').first().evaluate(svg => getComputedStyle(svg.parentElement!).animationName)).toBe('none');
    await expect(espera).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1, name: 'Explora carreras' })).toBeVisible();
    await expect(page.locator('[inert]')).toHaveCount(0);
  });
}

test('permite omitir la transición sin bloquear el contenido', async ({ page }) => {
  await page.route('**/*', async route => {
    if (new URL(route.request().url()).pathname === '/carreras') await new Promise(resolve => setTimeout(resolve, 1000));
    await route.continue();
  });
  await page.goto('/');
  await expect(page.locator('header[data-medida]')).toBeVisible();
  await page.getByRole('link', { name: 'Explorar carreras', exact: true }).first().click();
  await page.getByRole('button', { name: 'Omitir animación' }).click();
  await expect(page.locator('[data-transicion-explorador]')).toHaveCount(0);
  await expect(page.locator('[inert]')).toHaveCount(0);
});
