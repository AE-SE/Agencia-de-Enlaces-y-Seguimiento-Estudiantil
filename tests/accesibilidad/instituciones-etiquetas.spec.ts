import { expect, test } from '@playwright/test';

for (const ruta of ['/carreras', '/comparador']) {
  test(`${ruta}: fija varias instituciones, quita etiquetas y baja a los resultados`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(ruta);
    await page.locator('form summary').click();
    const nombres = await page.locator('datalist option').evaluateAll(opciones => opciones.slice(0, 2).map(opcion => (opcion as HTMLOptionElement).value));
    expect(nombres).toHaveLength(2);
    const entrada = page.getByRole('combobox', { name: 'Institución', exact: true });
    for (const nombre of nombres) {
      await entrada.fill(nombre);
      await expect(page.getByRole('button', { name: `Quitar ${nombre}`, exact: true })).toBeVisible();
      await expect(entrada).toHaveValue('');
    }
    await entrada.fill(nombres[0]);
    await expect(page.locator('input[type="hidden"][name="institucion"]')).toHaveCount(2);
    await page.getByRole('button', { name: `Quitar ${nombres[0]}`, exact: true }).click();
    await expect(entrada).toBeFocused();
    await expect(page.locator('input[type="hidden"][name="institucion"]')).toHaveCount(1);
    await entrada.fill(nombres[0]);
    await entrada.press('Tab');
    await page.getByRole('button', { name: 'Buscar', exact: true }).click();
    await expect(page).toHaveURL(/ver=resultados/);
    expect(new URL(page.url()).searchParams.getAll('institucion').filter(Boolean).sort()).toEqual([...nombres].sort());
    const destino = page.locator(ruta === '/carreras' ? '#resultados' : '#resultados-busqueda');
    await expect(destino).toBeFocused();
    await expect.poll(async () => (await destino.boundingBox())!.y).toBeGreaterThanOrEqual(0);
    expect((await destino.boundingBox())!.y).toBeLessThan(900);
    for (const nombre of nombres) await expect(page.getByRole('button', { name: `Quitar ${nombre}`, exact: true })).toBeAttached();
  });
}
