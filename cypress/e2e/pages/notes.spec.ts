import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - Notes', () => {
  test('dev: exibir uma nota do caderno', async ({ page }) => {
    await page.goto('/');
    await page.locator('.note-card').toBeVisible();
    await page.locator('.note-title').toHaveText('Nota de Teste');
    await page.locator('.note-content').toHaveText('Esta é uma nota de teste.');
  });

  test('dev: exibir o número de notas', async ({ page }) => {
    await page.goto('/');
    await page.locator('.note-count').toHaveText('3 notas');
  });
});