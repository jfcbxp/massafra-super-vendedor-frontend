import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - App', () => {
  test('dev: exibir a navegação lateral e o conteúdo principal', async ({ page }) => {
    await page.goto('/');
    await page.locator('.sidebar').toBeVisible();
    await page.locator('.main-content').toBeVisible();
    await page.locator('.nav-item').toBeVisible();
    await page.locator('.nav-item.active').toHaveText('Home');
  });

  test('dev: exibir a navegação lateral completa', async ({ page }) => {
    await page.goto('/');
    await page.locator('.nav-item').toHaveCount(10);
    await page.locator('.nav-item[data-label="Home"]').toBeVisible();
    await page.locator('.nav-item[data-label="App"]').toBeVisible();
    await page.locator('.nav-item[data-label="Faturamento"]').toBeVisible();
    await page.locator('.nav-item[data-label="Contatos"]').toBeVisible();
    await page.locator('.nav-item[data-label="Notas"]').toBeVisible();
    await page.locator('.nav-item[data-label="POS"]').toBeVisible();
    await page.locator('.nav-item[data-label="Agenda"]').toBeVisible();
    await page.locator('.nav-item[data-label="Perfil"]').toBeVisible();
  });

  test('dev: exibir o conteúdo do app principal', async ({ page }) => {
    await page.goto('/');
    await page.locator('.main-content').toBeVisible();
    await page.locator('.app-title').toHaveText('Dashboard');
  });
});