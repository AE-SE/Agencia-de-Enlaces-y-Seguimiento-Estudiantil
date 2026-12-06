import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('el enlace de carreras anuncia la espera y permite completar la navegación', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto('/');
  let continuar!: () => void;
  const espera = new Promise<void>(resolve => { continuar = resolve; });
  await page.route('**/carreras?*', async ruta => {
    await espera;
    await ruta.continue();
  });
  try {
    await page.getByText('Menú', { exact: true }).click();
    const enlace = page.getByRole('navigation', { name: 'Navegación móvil' }).getByRole('link', { name: 'Carreras', exact: true });
    await enlace.focus();
    await enlace.press('Enter');
    await expect(page.getByRole('status').filter({ hasText: 'Cargando carreras…' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  } finally {
    continuar();
  }
  await expect(page).toHaveURL(/\/carreras$/);
  await expect(page.getByRole('heading', { name: 'Resultados', exact: true })).toBeVisible();
});

test('el formulario GET conserva búsqueda y filtros sin JavaScript', async ({ browser, baseURL }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false });
  const pagina = await contexto.newPage();
  await pagina.goto(`${baseURL}/carreras`);
  const formulario = pagina.getByRole('form', { name: 'Buscar y filtrar carreras' });
  await expect(formulario).toHaveAttribute('method', 'get');
  await formulario.getByRole('textbox').fill('Enfermería');
  await formulario.locator('summary').click();
  const region = formulario.locator('select[name="region"]').first();
  const tipo = formulario.locator('select[name="tipo"]').first();
  const jornada = formulario.locator('select[name="jornada"]').first();
  const valores = await Promise.all([region, tipo, jornada].map(control => control.locator('option').nth(1).getAttribute('value')));
  await region.selectOption(valores[0]!);
  await tipo.selectOption(valores[1]!);
  await jornada.selectOption(valores[2]!);
  await formulario.getByRole('button', { name: 'Aplicar filtros' }).click();
  await expect(pagina).toHaveURL(/q=/);
  const parametros = new URL(pagina.url()).searchParams;
  expect(parametros.get('q')).toBe('Enfermería');
  expect(parametros.get('region')).toBe(valores[0]);
  expect(parametros.get('tipo')).toBe(valores[1]);
  expect(parametros.get('jornada')).toBe(valores[2]);
  await expect(pagina.getByRole('textbox')).toHaveValue('Enfermería');
  await expect(pagina.locator('form details')).toHaveAttribute('open', '');
  await expect(pagina.locator('select[name="region"]')).toHaveValue(valores[0]!);
  await expect(pagina.locator('select[name="tipo"]')).toHaveValue(valores[1]!);
  await expect(pagina.locator('select[name="jornada"]')).toHaveValue(valores[2]!);
  await pagina.getByRole('link', { name: 'Quitar filtros' }).click();
  await expect(pagina).toHaveURL(`${baseURL}/carreras`);
  await contexto.close();
});

test('los filtros se abren con teclado y el foco es visible', async ({ page }) => {
  await page.goto('/carreras');
  const resumen = page.locator('form summary');
  await resumen.focus();
  await expect(resumen).toBeFocused();
  expect(await resumen.evaluate(elemento => getComputedStyle(elemento).outlineStyle)).toBe('solid');
  await resumen.press('Enter');
  await expect(page.locator('form details')).toHaveAttribute('open', '');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('combobox', { name: 'Institución', exact: true })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('combobox', { name: 'Tipo de institución', exact: true })).toBeFocused();
});

test('la espera de la búsqueda muestra tarjetas y respeta movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/carreras');
  await page.waitForLoadState('networkidle');
  await page.getByRole('textbox').fill('Enfermería');
  // Un destino aparte permite inspeccionar la espera sin que Playwright espere la navegación principal.
  await page.locator('form').evaluate(formulario => {
    const destino = document.createElement('iframe');
    destino.name = 'busqueda-de-prueba';
    destino.hidden = true;
    document.body.append(destino);
    formulario.setAttribute('target', destino.name);
  });
  await page.getByRole('button', { name: 'Buscar', exact: true }).click();
  await expect(page.getByRole('main').getByRole('status')).toHaveText('Buscando carreras…');
  const tarjetas = page.locator('[data-espera-resultados] > div');
  // Son tres tarjetas decorativas de espera, no la cantidad de resultados.
  await expect(tarjetas).toHaveCount(3);
  await expect(tarjetas.first()).toBeVisible();
  expect(await tarjetas.first().locator('span').first().evaluate(elemento => getComputedStyle(elemento).animationName)).toBe('none');
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
  await expect(page.locator('[data-cargando]')).toHaveCount(0);
});

test('volver tras una búsqueda recupera resultados sin dejar la espera activa', async ({ page }) => {
  await page.goto('/carreras');
  await page.waitForLoadState('networkidle');
  await page.getByRole('textbox').fill('Enfermería');
  await page.getByRole('button', { name: 'Buscar', exact: true }).click();
  await expect(page).toHaveURL(/q=/);
  await expect(page.getByRole('heading', { name: 'Resultados', exact: true })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/carreras$/);
  await expect(page.locator('[data-cargando]')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Resultados', exact: true })).toBeVisible();
});

for (const tema of ['light', 'dark'] as const) {
  test(`el explorador se adapta y cumple accesibilidad en tema ${tema}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' });
    await page.goto('/carreras');
    await expect(page.getByRole('main')).toHaveAccessibleName('Explora carreras');
    for (const ancho of [360, 375, 768, 1280]) {
      await page.setViewportSize({ width: ancho, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.getByRole('heading', { name: 'Explora carreras', exact: true })).toBeVisible();
    }
    await page.locator('form summary').click();
    const informe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(informe.violations).toEqual([]);
    if (await page.locator('main').getByRole('alert').count()) {
      await expect(page.getByRole('heading', { name: 'Resultados', exact: true })).toHaveCount(0);
      await expect(page.getByText('No encontramos carreras con esa búsqueda', { exact: true })).toHaveCount(0);
    } else {
      await expect(page.getByRole('heading', { name: 'Resultados', exact: true })).toBeVisible();
    }
  });
}

test('sin resultados sugiere otra palabra y una página fuera de rango no se contradice', async ({ page }) => {
  await page.goto('/carreras?q=zzqxwv');
  await expect(page.getByRole('heading', { name: 'No encontramos carreras con esa búsqueda' })).toBeVisible();
  await expect(page.getByText('Prueba con otra palabra o revisa cómo está escrita.')).toBeVisible();
  await expect(page.getByText(/Mostramos 0 por página/)).toHaveCount(0);

  await page.goto('/carreras?pagina=9999');
  await expect(page.getByRole('heading', { name: 'Esta página no tiene resultados' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'No encontramos carreras con esa búsqueda' })).toHaveCount(0);
  await expect(page.getByText(/Página 9999 de/)).toHaveCount(0);
  await page.getByRole('link', { name: /^Ir a la página \d+$/ }).click();
  await expect(page.locator('article').first()).toBeVisible();
});

test('el filtro de institución usa nombres del catálogo y mantiene la selección', async ({ page }) => {
  await page.goto('/carreras');
  await page.locator('form summary').click();
  const nombre = await page.locator('datalist option').first().getAttribute('value');
  expect(nombre).toBeTruthy();
  await page.getByRole('combobox', { name: 'Institución', exact: true }).fill(nombre!);
  await page.getByRole('combobox', { name: 'Institución', exact: true }).press('Tab');
  await page.getByRole('button', { name: 'Aplicar filtros', exact: true }).click();
  await expect(page).toHaveURL(/institucion=/);
  expect(new URL(page.url()).searchParams.get('institucion')).toBe(nombre);
  await expect(page.getByRole('button', { name: `Quitar ${nombre}`, exact: true })).toBeVisible();
  await expect(page.getByRole('combobox', { name: 'Institución', exact: true })).toHaveValue('');
});
