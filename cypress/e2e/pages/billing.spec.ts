import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - Billing', () => {
  test('dev: exibir um faturamento de uma nota fiscal do item', async ({ page }) => {
    await page.goto('/');
    await page.locator('.billing-card').toBeVisible();
    await page.locator('.billing-label').toHaveText('Faturamento');
    await page.locator('.billing-value').toHaveText('R$ 5.000,00');
  });

  test('dev: exibir a barra de progresso do faturamento', async ({ page }) => {
    await page.goto('/');
    await page.locator('.billing-progress').toBeVisible();
    await page.locator('.billing-progress-bar').toHaveCSS('width', '80%');
  });

  test('dev: exibir a barra de progresso do faturamento', async ({ page }) => {
    await page.goto('/');
    await page.locator('.billing-progress-text').toHaveText('80%');
  });
});
