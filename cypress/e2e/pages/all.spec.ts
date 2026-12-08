import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - All', () => {
  test('dev: exibir uma home com logo e título', async ({ page }) => {
    await page.goto('/');
    await page.locator('.page-activ').toBeVisible();
    await page.locator('.header').toBeVisible();
    await page.locator('.logo').toHaveText('Massafra Super Vendedor');
    await page.locator('.hero').toBeVisible();
  });

  test('dev: exibir barra de progresso do período', async ({ page }) => {
    await page.goto('/');
    await page.locator('.progress-bar').toBeVisible();
    await page.locator('.progress-text').toBeVisible();
    await page.locator('.progress-value').toHaveText('80%');
  });

  test('dev: exibir cards de estatísticas', async ({ page }) => {
    await page.goto('/');
    await page.locator('.stat-card').toBeVisible();
    await page.locator('.stat-label').toHaveText('Vendas');
    await page.locator('.stat-value').toHaveText('R$ 1.250,00');
  });

  test('dev: exibir a navegação lateral', async ({ page }) => {
    await page.goto('/');
    await page.locator('.sidebar').toBeVisible();
    await page.locator('.main-content').toBeVisible();
    await page.locator('.nav-item').toHaveCount(10);
  });

  test('dev: exibir um avatares de contatos', async ({ page }) => {
    await page.goto('/');
    await page.locator('.contact-card').toBeVisible();
    await page.locator('.contact-avatar').toHaveText('WH');
  });

  test('dev: exibir a barra de progresso do faturamento', async ({ page }) => {
    await page.goto('/');
    await page.locator('.billing-card').toBeVisible();
    await page.locator('.billing-progress').toBeVisible();
  });

  test('dev: exibir um card de nota fiscal', async ({ page }) => {
    await page.goto('/');
    await page.locator('.note-card').toBeVisible();
    await page.locator('.note-label').toHaveText('Nota Fiscal');
  });

  test('dev: exibir um card de produto POS', async ({ page }) => {
    await page.goto('/');
    await page.locator('.pos-card').toBeVisible();
    await page.locator('.pos-label').toHaveText('Produto');
  });

  test('dev: exibir um card de perfil', async ({ page }) => {
    await page.goto('/');
    await page.locator('.profile-card').toBeVisible();
    await page.locator('.profile-avatar').toHaveText('JD');
  });

  test('dev: exibir uma atualização em tempo real', async ({ page }) => {
    await page.goto('/');
    await page.locator('.realtime-card').toBeVisible();
  });
});