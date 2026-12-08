import { test } from '@playwright/test';
import page from '../../fixtures/app.html';

test.describe('Massafra Super Vendedor - Web - Schedule', () => {
  test('dev: exibir o calendário da agenda', async ({ page }) => {
    await page.goto('/');
    await page.locator('.schedule-calendar').toBeVisible();
    await page.locator('.schedule-day').toHaveCount(31);
  });

  test('dev: exibir um evento no calendário', async ({ page }) => {
    await page.goto('/');
    await page.locator('.schedule-event').toBeVisible();
    await page.locator('.schedule-event .title').toHaveText('Reunião');
  });
});