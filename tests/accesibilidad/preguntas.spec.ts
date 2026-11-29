import { expect, test } from "@playwright/test";

test("preguntas frecuentes conservan sus títulos a 360 px y no se desbordan al 200 %", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto("/preguntas");

  expect(await page.evaluate(() => {
    const referencia = document.createElement("span");
    referencia.style.fontSize = "var(--texto-2)";
    document.body.append(referencia);
    const tamanio = getComputedStyle(referencia).fontSize;
    referencia.remove();
    return getComputedStyle(document.querySelector("section[aria-labelledby^='grupo-'] h2")!).fontSize === tamanio;
  })).toBe(true);

  await page.locator("html").evaluate((elemento) => { elemento.style.fontSize = "200%"; });

  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await page.locator("nav[aria-labelledby='indice'] h2, nav[aria-labelledby='indice'] h3, section[aria-labelledby^='grupo-'] > h2, #glosario h2").evaluateAll((titulos) => titulos.every((titulo) => {
    const rectangulo = titulo.getBoundingClientRect();
    return rectangulo.left >= 0 && rectangulo.right <= innerWidth;
  }))).toBe(true);
  expect(await page.locator("nav[aria-labelledby='indice'] a").evaluateAll((enlaces) => enlaces.every((enlace) => {
    const rango = document.createRange();
    rango.selectNodeContents(enlace);
    const finDelTexto = Math.max(...Array.from(rango.getClientRects(), (rectangulo) => rectangulo.right));
    const limite = enlace.getBoundingClientRect().right - parseFloat(getComputedStyle(enlace).paddingInlineEnd);
    return finDelTexto <= limite + 1;
  }))).toBe(true);
  const elementosFuera = await page.locator("article[id] h3, article[id] p, article[id] a[target='_blank'] > span:first-child, article[id] svg[aria-hidden='true']").evaluateAll((elementos) => elementos.flatMap((elemento) => {
    const tarjeta = elemento.closest("article");
    if (!tarjeta) return [elemento.textContent];

    const limite = tarjeta.getBoundingClientRect().right - parseFloat(getComputedStyle(tarjeta).paddingInlineEnd);
    if (elemento instanceof SVGElement) return elemento.getBoundingClientRect().right <= limite + 1 ? [] : [elemento.outerHTML];

    const rango = document.createRange();
    rango.selectNodeContents(elemento);
    return Array.from(rango.getClientRects()).some((rectangulo) => rectangulo.right > limite + 1) ? [elemento.textContent] : [];
  }));
  expect(elementosFuera).toEqual([]);
});
