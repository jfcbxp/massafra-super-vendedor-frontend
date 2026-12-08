import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - Modal', () => {
  test('dev: exibir um modal de mensagem de erro', async ({ page }) => {
    await page.goto('/');
    await page.locator('.modal-overlay').toBeVisible();
    await page.locator('.modal-title').toHaveText('Erro');
    await page.locator('.modal-message').toHaveText('Ocorreu um erro inesperado.');
    await page.locator('.modal-close').toHaveText('OK');
  });
});