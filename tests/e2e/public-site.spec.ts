import { expect, test } from '@playwright/test';

const PROJECT_DESCRIPTIONS = [
  'A complete software ecosystem for automotive workshops.',
  'A logistics solution for a major supermarket franchise in Fortaleza.',
  'Web system for remote production management at a vehicle products manufacturer in Fortaleza.',
  'A browser extension with over 6,000 daily active users.',
];

test.describe('navigation', () => {
  test('has no console errors on any route', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    for (const route of ['/', '/about', '/projects', '/contact', '/missing']) {
      await page.goto(route);
      await expect(page.locator('main')).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test('moves between every public route', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Lucas Pamplona');

    const primaryNav = page.getByRole('navigation', { name: 'Primary' });

    await primaryNav.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole('heading', { level: 1, name: 'About Me' })).toBeVisible();

    await primaryNav.getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.getByRole('heading', { level: 1, name: 'My Projects' })).toBeVisible();

    await primaryNav.getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Get in Touch' })).toBeVisible();

    await primaryNav.getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Lucas Pamplona');
  });

  test('shows a 404 view for an unknown route', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back home' })).toBeVisible();
  });

  test('switches language and survives a reload', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    const toggle = page.getByRole('button', { name: 'Change language' });
    await expect(toggle).toHaveAttribute('aria-label', /^PT/);
    await toggle.click();

    await expect(page.locator('html')).toHaveAttribute('lang', 'pt');
    await expect(page.getByRole('heading', { level: 1, name: 'Meus Projetos' })).toBeVisible();
    await expect(
      page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Sobre' })
    ).toBeVisible();

    await page.reload();

    await expect(page.locator('html')).toHaveAttribute('lang', 'pt');
    await expect(page.getByRole('heading', { level: 1, name: 'Meus Projetos' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Mudar idioma' })).toBeVisible();
  });
});

test.describe('projects', () => {
  test('the field reacts to project selection by pointer and keyboard', async ({ page }) => {
    await page.goto('/');

    const field = page.locator('#hero-field');
    await expect(field).toHaveAttribute('aria-hidden', 'true');
    await expect(field.locator('li')).toHaveCount(40);
    await expect(field.locator('li[data-active="true"]')).toHaveCount(0);
    await expect(page.locator('#hero-selection-title')).toHaveText('Choose a project');

    const switcher = page.getByRole('group', { name: 'Choose a project' });
    await switcher.getByRole('button', { name: 'Pinheiro Distribution Center' }).click();

    await expect(page.locator('#hero-selection-title')).toHaveText('Pinheiro Distribution Center');
    await expect(field.locator('[data-tech="React Native"]')).toHaveAttribute('data-active', 'true');
    await expect(field.locator('[data-tech="PostgreSQL"]')).toHaveAttribute('data-active', 'false');

    await switcher.getByRole('button', { name: 'Browser Extension' }).focus();

    await expect(page.locator('#hero-selection-title')).toHaveText('Browser Extension');
    await expect(field.locator('[data-tech="TypeScript"]')).toHaveAttribute('data-active', 'true');
    await expect(field.locator('[data-tech="Node.js"]')).toHaveAttribute('data-active', 'false');

    await page.locator('#work').getByRole('button', { name: 'MecaPlanning Ecosystem' }).click();

    await expect(page.locator('#hero-selection-title')).toHaveText('MecaPlanning Ecosystem');
    await expect(field.locator('[data-tech="PostgreSQL"]')).toHaveAttribute('data-active', 'true');
  });

  test('lists every project, its description and filters by stack', async ({ page }) => {
    await page.goto('/projects');

    for (const description of PROJECT_DESCRIPTIONS) {
      await expect(page.getByText(description, { exact: false })).toBeVisible();
    }

    const rows = page.locator('ol li');
    await expect(rows).toHaveCount(4);

    await page.getByRole('button', { name: 'React Native', exact: true }).click();

    await expect(rows).toHaveCount(1);
    await expect(page.getByText('A logistics solution for a major supermarket franchise in Fortaleza.', { exact: false })).toBeVisible();
    await expect(page.getByRole('button', { name: 'React Native', exact: true })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: 'All', exact: true }).click();
    await expect(rows).toHaveCount(4);
  });
});

test.describe('contact form', () => {
  test('rejects empty input and builds an honest email draft', async ({ page }) => {
    await page.goto('/contact');

    await page.getByRole('button', { name: 'Open email draft' }).click();

    await expect(page.getByText('Name must be at least 2 characters.')).toBeVisible();
    await expect(page.getByText('Please enter a valid email.')).toBeVisible();
    await expect(page.getByText('Message must be at least 10 characters.')).toBeVisible();
    await expect(page.getByLabel('Name')).toHaveAttribute('aria-invalid', 'true');

    await page.getByLabel('Name').fill('Test Person');
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Message').fill('Hello, I would like to talk about a project.');

    await page.getByRole('button', { name: 'Open email draft' }).click();

    const heading = page.getByRole('heading', { name: 'Your draft is ready' });
    await expect(heading).toBeVisible();
    await expect(heading).toBeFocused();
    await expect(page.getByText('Nothing has been sent yet.')).toBeVisible();

    const draftLink = page.getByRole('link', { name: 'Open email app' });
    await expect(draftLink).toHaveAttribute('href', /^mailto:pamplona\.developer@gmail\.com\?subject=/);
    await expect(draftLink).toHaveAttribute('href', /body=/);

    await page.getByRole('button', { name: 'Edit message' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Get in Touch' })).toBeFocused();
    await expect(page.getByLabel('Name')).toHaveValue('Test Person');
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('renders every section without reveals', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Work index' })).toBeVisible();
    await page.getByRole('heading', { name: 'Capabilities' }).scrollIntoViewIfNeeded();
    await expect(page.getByRole('heading', { name: 'Capabilities' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Get in Touch' })).toBeVisible();
  });
});
