import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - Home', () => {
  test('dev: exibir a página inicial', async ({ page }) => {
    await page.goto('/');
    await page.locator('.header-title').toHaveText('Massafra Super Vendedor');
    await page.locator('.header-subtitle').toHaveText('Gerencie sua empresa de forma simples.');
  });

  test('dev: exibir o resumo do faturamento', async ({ page }) => {
    await page.goto('/');
    await page.locator('.revenue-summary').toBeVisible();
    await page.locator('.revenue-label').toHaveText('Faturamento');
    await page.locator('.revenue-value').toHaveText('R$ 5.000,00');
  });

  test('dev: exibir o resumo das vendas', async ({ page }) => {
    await page.goto('/');
    await page.locator('.sales-summary').toBeVisible();
    await page.locator('.sales-label').toHaveText('Vendas');
    await page.locator('.sales-value').toHaveText('R$ 1.250,00');
  });

  test('dev: exibir o resumo dos clientes', async ({ page }) => {
    await page.goto('/');
    await page.locator('.clients-summary').toBeVisible();
    await page.locator('.clients-label').toHaveText('Clientes');
    await page.locator('.clients-value').toHaveText('120');
  });
});