import { expect, test } from '@playwright/test';

test.describe('mobile shell', () => {
  test('opens the menu, closes on Escape and returns focus to the trigger', async ({ page }) => {
    await page.goto('/');

    const menuButton = page.getByRole('button', { name: 'Open menu' });
    await expect(menuButton).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden();

    await menuButton.click();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#site-menu').getByRole('link', { name: 'Projects' })).toBeVisible();

    await page.keyboard.press('Escape');

    await expect(page.locator('#site-menu').getByRole('link', { name: 'Projects' })).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });

  test('skip link reaches the main landmark', async ({ page }) => {
    await page.goto('/');

    await page.keyboard.press('Tab');

    const skipLink = page.getByRole('link', { name: 'Skip to content' });
    await expect(skipLink).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeFocused();
  });

  test('selects a project and brings its stack forward on mobile', async ({ page }) => {
    await page.goto('/');

    const field = page.locator('#hero-field');
    await expect(field.locator('li')).toHaveCount(40);

    await page.getByRole('group', { name: 'Choose a project' }).getByRole('button', { name: 'Pinheiro Distribution Center' }).click();

    await expect(page.locator('#hero-selection-title')).toHaveText('Pinheiro Distribution Center');
    await expect(field.locator('[data-tech="React Native"]')).toHaveAttribute('data-active', 'true');
    await expect(field.locator('[data-tech="PostgreSQL"]')).toHaveAttribute('data-active', 'false');
  });

  test('shows every project description at 390px without horizontal overflow', async ({ page }) => {
    await page.goto('/projects');

    await expect(page.getByText('A complete software ecosystem for automotive workshops.', { exact: false })).toBeVisible();
    await expect(page.getByText('A logistics solution for a major supermarket franchise in Fortaleza.', { exact: false })).toBeVisible();
    await expect(page.getByText('Web system for remote production management at a vehicle products manufacturer in Fortaleza.', { exact: false })).toBeVisible();
    await expect(page.getByText('A browser extension with over 6,000 daily active users.', { exact: false })).toBeVisible();

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));

    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth + 1);
  });
});
