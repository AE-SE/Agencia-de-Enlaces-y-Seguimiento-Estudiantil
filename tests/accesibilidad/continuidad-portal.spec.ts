import { expect, test } from '@playwright/test';

for (const ancho of [360, 1280]) {
  test(`navegación estable entre herramientas a ${ancho}px`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 900 });
    for (const ruta of ['/carreras', '/comparador', '/simulador', '/meta', '/beneficios']) {
      await page.goto(ruta);
      const cabecera = page.locator('header[data-cabecera-portal]');
      if (ancho === 360) await cabecera.getByText('Menú', { exact: true }).click();
      const nav = cabecera.getByRole('navigation', { name: ancho === 360 ? 'Navegación móvil' : 'Navegación principal', exact: true });
      await expect(nav.getByRole('link')).toHaveText(['Simulador de puntaje', 'Carreras', 'Comparador', 'Beneficios y plazos', 'Mi meta']);
      await expect(nav.locator('[aria-current="page"]')).toHaveAttribute('href', ruta);
      expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
      await nav.getByRole('link', { name: 'Mi meta', exact: true }).focus();
      await expect(nav.getByRole('link', { name: 'Mi meta', exact: true })).toBeFocused();
    }
  });
}
