import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { useShopStore } from './store/useShopStore';

function getProductCard(name: string) {
  const card = screen
    .getAllByRole('article')
    .find((article) => within(article).queryByRole('heading', { name }));

  if (!card) {
    throw new Error(`Product card not found: ${name}`);
  }

  return within(card);
}

function getCartLink() {
  return within(screen.getByRole('banner')).getByRole('link', {
    name: /^cart/iu,
  });
}

beforeEach(() => {
  window.history.replaceState({}, '', '/');
  useShopStore.getState().clearCart();
  localStorage.setItem('nova-theme', 'light');
});

afterEach(() => {
  cleanup();
  useShopStore.getState().clearCart();
  localStorage.clear();
});

describe('Catalog and cart summary', () => {
  it('renders the product catalog', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Discover our products' })).toBeInTheDocument();

    expect(screen.getAllByRole('article')).toHaveLength(9);
  });

  it('adds a product and updates the cart summary', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      getProductCard('Studio Pro').getByRole('button', {
        name: 'Add to cart',
      }),
    );

    expect(screen.getByText('In cart: 1')).toBeInTheDocument();
    expect(within(getCartLink()).getByText('1')).toBeInTheDocument();
    expect(within(getCartLink()).getByText('$79.99')).toBeInTheDocument();
  });
});

describe('Cart quantity', () => {
  it('opens the cart and changes product quantity', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      getProductCard('Studio Pro').getByRole('button', {
        name: 'Add to cart',
      }),
    );

    await user.click(getCartLink());

    expect(screen.getByRole('heading', { name: 'Shopping cart' })).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: 'Increase quantity of Studio Pro',
      }),
    );

    expect(within(getCartLink()).getByText('$159.98')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: 'Decrease quantity of Studio Pro',
      }),
    );

    expect(within(getCartLink()).getByText('$79.99')).toBeInTheDocument();
  });
});

describe('Cart removal', () => {
  it('removes products from the cart', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      getProductCard('Studio Pro').getByRole('button', {
        name: 'Add to cart',
      }),
    );

    await user.click(getCartLink());

    await user.click(screen.getByRole('button', { name: 'Remove Studio Pro' }));

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    expect(within(getCartLink()).getByText('$0.00')).toBeInTheDocument();
  });

  it('clears the shopping cart', async () => {
    const user = userEvent.setup();

    render(<App />);

    for (const name of ['Studio Pro', 'Nova Watch']) {
      await user.click(
        getProductCard(name).getByRole('button', {
          name: 'Add to cart',
        }),
      );
    }

    await user.click(getCartLink());

    await user.click(screen.getByRole('button', { name: 'Clear cart' }));

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });
});

describe('Navigation and filters', () => {
  it('preserves the cart across navigation', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      getProductCard('Studio Pro').getByRole('button', {
        name: 'Add to cart',
      }),
    );

    await user.click(getCartLink());

    await user.click(screen.getByRole('link', { name: 'Continue shopping' }));

    expect(screen.getByText('In cart: 1')).toBeInTheDocument();
    expect(within(getCartLink()).getByText('$79.99')).toBeInTheDocument();
  });

  it('filters products by category', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: /^audio$/iu }));

    expect(screen.getByRole('heading', { name: 'Studio Pro' })).toBeInTheDocument();

    expect(screen.queryByRole('heading', { name: 'Nova Watch' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'All products' }));

    expect(screen.getAllByRole('article')).toHaveLength(9);
  });
});

describe('Theme switching', () => {
  it('switches the theme and product images', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole('button', {
        name: 'Switch to dark mode',
      }),
    );

    expect(document.documentElement.dataset.theme).toBe('dark');

    expect(screen.getByAltText('Studio Pro')).toHaveAttribute(
      'src',
      '/products/dark/headphones.jpg',
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Switch to light mode',
      }),
    );

    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
