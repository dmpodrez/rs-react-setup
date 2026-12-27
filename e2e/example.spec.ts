import { test, expect } from '@playwright/test';

test.use({ colorScheme: 'light' });

test('displays the catalog and adds products to the cart', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Discover our products' })).toBeVisible();

  await expect(page.getByRole('article')).toHaveCount(9);

  const product = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: 'Studio Pro' }),
  });

  await product.getByRole('button', { name: 'Add to cart' }).click();

  const cart = page.getByRole('banner').getByRole('link', {
    name: /^cart/iu,
  });

  await expect(cart.getByText('1', { exact: true })).toBeVisible();
  await expect(cart.getByText('$79.99', { exact: true })).toBeVisible();
});

test('changes quantity and removes a product', async ({ page }) => {
  await page.goto('/');

  await page
    .getByRole('article')
    .filter({
      has: page.getByRole('heading', { name: 'Studio Pro' }),
    })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  const cart = page.getByRole('banner').getByRole('link', {
    name: /^cart/iu,
  });

  await cart.click();

  await expect(page.getByRole('heading', { name: 'Shopping cart' })).toBeVisible();

  await page.getByRole('button', { name: 'Increase quantity of Studio Pro' }).click();

  await expect(cart.getByText('$159.98', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Decrease quantity of Studio Pro' }).click();

  await expect(cart.getByText('$79.99', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Remove Studio Pro' }).click();

  await expect(page.getByText('Your cart is empty')).toBeVisible();
});

test('preserves the cart across navigation', async ({ page }) => {
  await page.goto('/');

  await page
    .getByRole('article')
    .filter({
      has: page.getByRole('heading', { name: 'Nova Watch' }),
    })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  const cart = page.getByRole('banner').getByRole('link', {
    name: /^cart/iu,
  });

  await cart.click();

  await expect(page.getByRole('heading', { name: 'Nova Watch' })).toBeVisible();

  await page.getByRole('link', { name: 'Continue shopping' }).click();

  await expect(cart.getByText('$129.99', { exact: true })).toBeVisible();
  await expect(page.getByText('In cart: 1')).toBeVisible();
});

test('persists cart data after page reload', async ({ page }) => {
  await page.goto('/');

  await page
    .getByRole('article')
    .filter({
      has: page.getByRole('heading', { name: 'Studio Pro' }),
    })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  await page
    .getByRole('banner')
    .getByRole('link', {
      name: /^cart/iu,
    })
    .click();

  await page.reload();

  await expect(page.getByRole('heading', { name: 'Studio Pro' })).toBeVisible();

  const cart = page.getByRole('banner').getByRole('link', {
    name: /^cart/iu,
  });

  await expect(cart.getByText('$79.99', { exact: true })).toBeVisible();
});

test('switches theme and preserves it across reload', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: 'Switch to dark mode' }).click();

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await expect(page.getByAltText('Studio Pro')).toHaveAttribute(
    'src',
    '/products/dark/headphones.jpg',
  );

  await page.reload();

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('button', { name: 'Switch to light mode' }).click();

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
