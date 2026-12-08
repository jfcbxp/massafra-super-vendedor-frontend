import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - Profile', () => {
  test('dev: exibir um perfil de usuário', async ({ page }) => {
    await page.goto('/');
    await page.locator('.profile-card').toBeVisible();
    await page.locator('.profile-avatar').toHaveText('JD');
    await page.locator('.profile-name').toHaveText('João Silva');
  });

  test('dev: exibir o nível do perfil', async ({ page }) => {
    await page.goto('/');
    await page.locator('.profile-level').toHaveText('Nível 5');
  });

  test('dev: exibir a barra de progresso do nível do perfil', async ({ page }) => {
    await page.goto('/');
    await page.locator('.profile-progress').toBeVisible();
    await page.locator('.profile-progress-bar').toHaveCSS('width', '75%');
    await page.locator('.profile-progress-text').toHaveText('75%');
  });
});