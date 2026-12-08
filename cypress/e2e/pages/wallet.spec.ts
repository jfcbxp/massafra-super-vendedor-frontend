import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - Wallet', () => {
  test('dev: exibir um saldo de carteira digital', async ({ page }) => {
    await page.goto('/');
    await page.locator('.wallet-card').toBeVisible();
    await page.locator('.wallet-balance').toHaveText('R$ 1.250,00');
  });

  test('dev: exibir o histórico de transações', async ({ page }) => {
    await page.goto('/');
    await page.locator('.wallet-history').toBeVisible();
    await page.locator('.wallet-item').toHaveCount(5);
  });
});