import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - Navigation', () => {
  test('dev: exibir a navegação lateral', async ({ page }) => {
    await page.goto('/');
    await page.locator('.sidebar').toBeVisible();
    await page.locator('.nav-item').toHaveCount(10);
  });

  test('dev: clicar na navegação lateral e navegar', async ({ page }) => {
    await page.goto('/');
    await page.locator('.nav-item').click({ timeout: 5000 });
  });

  test('dev: exibir o botão de notificação', async ({ page }) => {
    await page.goto('/');
    await page.locator('.nav-notifications').toBeVisible();
    await page.locator('.nav-notifications .badge').toHaveText('3');
  });

  test('dev: exibir o botão de perfil', async ({ page }) => {
    await page.goto('/');
    await page.locator('.nav-profile').toBeVisible();
    await page.locator('.nav-profile .avatar').toHaveText('JD');
  });
});