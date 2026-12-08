import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - POS', () => {
  test('dev: exibir um ponto de venda de um produto', async ({ page }) => {
    await page.goto('/');
    await page.locator('.pos-card').toBeVisible();
    await page.locator('.pos-label').toHaveText('Produto');
    await page.locator('.pos-value').toHaveText('R$ 50,00');
  });

  test('dev: exibir exibir a barra de progresso do ponto de venda', async ({ page }) => {
    await page.goto('/');
    await page.locator('.pos-progress').toBeVisible();
    await page.locator('.pos-progress-bar').toHaveCSS('width', '60%');
  });

  test('dev: exibir a barra de progresso do ponto de venda', async ({ page }) => {
    await page.goto('/');
    await page.locator('.pos-progress-text').toHaveText('60%');
  });
});