import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - Realtime', () => {
  test('dev: exibir uma atualização em tempo real', async ({ page }) => {
    await page.goto('/');
    await page.locator('.realtime-card').toBeVisible();
    await page.locator('.realtime-label').toHaveText('Vendas Atuais');
    await page.locator('.realtime-value').toHaveText('R$ 1.250,00');
  });

  test('dev: exibir o gráfico de tempo real', async ({ page }) => {
    await page.goto('/');
    await page.locator('.realtime-chart').toBeVisible();
    await page.locator('.realtime-chart .bar').toHaveCount(10);
  });
});