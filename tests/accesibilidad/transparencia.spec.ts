import { expect, test } from "@playwright/test";

// La accesibilidad con axe y el desborde a 360 px ya los cubre accesibilidad.spec.ts, porque /transparencia está en rutas.ts.
test("transparencia tiene su título y sus cuatro secciones, con datos de las fuentes y sin nombres de instituciones", async ({ page }) => {
  const respuesta = await page.goto("/transparencia");
  expect(respuesta?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveText("Transparencia");
  await expect(page.locator("main h2")).toHaveText(["Fuentes", "Proceso", "Verificación", "Límites"]);
  await expect(page.locator("section[aria-labelledby='fuentes'] article").first().getByText("Descargado el")).toBeVisible();
  await expect(page.locator("#proceso-oferta")).toBeVisible();
  await expect(page.locator("main")).not.toContainText(/UNIVERSIDAD|INSTITUTO PROFESIONAL/i);
});

test("transparencia no se desborda a 360 px con el texto al 200 %", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto("/transparencia");
  await page.locator("html").evaluate((elemento) => { elemento.style.fontSize = "200%"; });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
