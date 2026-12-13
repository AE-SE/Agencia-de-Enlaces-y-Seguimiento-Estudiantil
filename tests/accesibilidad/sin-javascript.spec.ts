import { expect, test } from '@playwright/test';

// /meta, el simulador y los botones de /hoja dependen de JavaScript. Sin él, cada página debe decirlo
// y ofrecer un camino que sí funciona, en vez de quedarse en «Cargando» o con botones que no hacen nada.
// La hoja usa un código de la muestra local de CI (OFERTA_LOCAL=1), el mismo de comparador.spec.ts.
const CASOS = [
  { ruta: '/meta', texto: 'Sin él no podemos mostrar ni borrar tu meta', enlace: 'explorador' },
  { ruta: '/simulador', texto: 'Sin él no podemos calcular tu puntaje', enlace: 'explorador' },
  { ruta: '/hoja?carreras=I70S1C41J1V1', texto: 'Sin él, estos botones no funcionan', enlace: null },
];

for (const { ruta, texto, enlace } of CASOS) {
  test(`sin JavaScript, ${ruta} avisa qué no funciona`, async ({ browser, baseURL }) => {
    const contexto = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const pagina = await contexto.newPage();
    await pagina.goto(ruta);
    const aviso = pagina.locator('main p', { hasText: texto });
    await expect(aviso).toBeVisible();
    if (enlace) await expect(aviso.getByRole('link', { name: enlace, exact: true })).toHaveAttribute('href', '/carreras');
    await contexto.close();
  });
}

test('con JavaScript, los avisos no aparecen', async ({ page }) => {
  for (const ruta of ['/meta', '/simulador', '/hoja?carreras=I70S1C41J1V1']) {
    await page.goto(ruta);
    await expect(page.locator('main')).not.toContainText('JavaScript desactivado');
  }
});
