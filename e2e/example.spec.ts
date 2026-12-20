import { test, expect } from '@playwright/test';

import { mockCharacter } from '../src/test/fixtures';

test.beforeEach(async ({ page }) => {
  await page.route('https://rickandmortyapi.com/api/character**', async (route) => {
    const url = new URL(route.request().url());

    if (url.pathname === '/api/character/1') {
      await route.fulfill({ json: mockCharacter });
      return;
    }

    const currentPage = Number(url.searchParams.get('page') ?? '1');
    const search = (url.searchParams.get('name') ?? '').toLowerCase();

    const characters = [mockCharacter, { ...mockCharacter, id: 2, name: 'Morty Smith' }].filter(
      (character) => character.name.toLowerCase().includes(search),
    );

    const pages = characters.length;

    if (currentPage > pages || pages === 0) {
      await route.fulfill({
        status: 404,
        json: { error: 'There is nothing here' },
      });
      return;
    }

    await route.fulfill({
      json: {
        info: {
          count: characters.length,
          pages,
          next: currentPage < pages ? '?page=2' : null,
          prev: currentPage > 1 ? '?page=1' : null,
        },
        results: characters.slice(currentPage - 1, currentPage),
      },
    });
  });
});

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\?page=1$/u);
  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});

test('searches for a character', async ({ page }) => {
  await page.goto('/?page=1');

  await page.getByRole('searchbox').fill('Rick Sanchez');

  await expect(page).toHaveURL(/search=Rick/iu);

  await expect(
    page.locator('a[href^="/character/1?"]').filter({ hasText: 'Rick Sanchez' }),
  ).toBeVisible();
});

test('navigates between catalog pages', async ({ page }) => {
  await page.goto('/?page=1');

  const next = page.getByRole('button', { name: 'Next' });
  const previous = page.getByRole('button', { name: 'Previous' });

  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();

  await next.click();

  await expect(page).toHaveURL(/page=2/iu);
  await expect(previous).toBeEnabled();

  await previous.click();

  await expect(page).toHaveURL(/page=1/iu);
  await expect(previous).toBeDisabled();
});

test('opens and closes character details', async ({ page }) => {
  await page.goto('/?page=1&search=Rick');

  const character = page.locator('a[href^="/character/1?"]');

  await character.click();

  await expect(page).toHaveURL(/character\/1\?/u);
  await expect(page.getByText('Gender: Male')).toBeVisible();

  await page.getByRole('link', { name: 'Close' }).click();

  await expect(page.getByText('Gender: Male')).toHaveCount(0);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page).toHaveURL(/search=Rick/u);
});

test('shows the 404 page for an unknown route', async ({ page }) => {
  await page.goto('/unknown-route');

  await expect(page.getByRole('heading', { name: /404.*page not found/iu })).toBeVisible();
});
