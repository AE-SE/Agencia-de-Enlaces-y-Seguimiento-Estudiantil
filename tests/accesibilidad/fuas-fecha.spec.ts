import { expect, test } from '@playwright/test';

// /fuas y la portada son estáticas: el estado de los plazos se calcula en el navegador con la fecha de hoy.
// Sin JavaScript no deben afirmar un estado con la fecha de la compilación (ADR 0003, nota del 30-nov).
test.use({ viewport: { width: 360, height: 900 }, reducedMotion: 'reduce' });

test('con el primer período abierto, /fuas dice que todavía estás a tiempo y la portada no avisa el cierre', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-10-20T12:00:00-03:00'));
  await page.goto('/fuas');
  await expect(page.getByRole('status')).toContainText('todavía estás a tiempo');
  await page.goto('/');
  await expect(page.getByText('el primer período de postulación ya cerró')).toHaveCount(0);
});

test('después del cierre, /fuas lo dice y marca los pasos que ya pasaron', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-08-15T12:00:00-04:00'));
  await page.goto('/fuas');
  await expect(page.getByRole('status')).toContainText('cerró el 6 de noviembre de 2026');
  await expect(page.locator('ol li strong', { hasText: 'Próximo paso' })).toHaveCount(0);
  await expect(page.locator('ol li strong', { hasText: 'Ya pasó' }).first()).toBeVisible();
});

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('no afirma estados de plazos y enlaza al calendario', async ({ page }) => {
    await page.goto('/fuas');
    await expect(page.getByRole('status')).toContainText('Revisa en el calendario de plazos');
    const enlace = page.getByRole('status').getByRole('link', { name: 'calendario de plazos' });
    await expect(enlace).toHaveAttribute('href', '/beneficios#calendario-plazos');
    // Dentro de una frase, el enlace se distingue del texto por el subrayado, no solo por el color (WCAG 1.4.1).
    await expect(enlace).toHaveCSS('text-decoration-line', 'underline');
    await expect(page.locator('ol li strong')).toHaveCount(0);
    await page.goto('/beneficios');
    await expect(page.getByText(/^(Ya pasó|Próximo plazo|Está en curso)$/)).toHaveCount(0);
    await page.goto('/');
    await expect(page.getByText('el primer período de postulación ya cerró')).toHaveCount(0);
  });
});
