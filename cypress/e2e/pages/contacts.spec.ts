import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - Contacts', () => {
  test('dev: exibir um contato', async ({ page }) => {
    await page.goto('/');
    await page.locator('.contact-card').toBeVisible();
    await page.locator('.contact-name').toHaveText('João Silva');
    await page.locator('.contact-phone').toHaveText('(11) 99999-9999');
  });

  test('dev: exibir o número de contatos', async ({ page }) => {
    await page.goto('/');
    await page.locator('.contact-count').toHaveText('15 contatos');
  });
});