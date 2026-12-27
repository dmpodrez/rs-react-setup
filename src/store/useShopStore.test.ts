import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useShopStore, selectTotalQuantity, selectTotalPrice } from './useShopStore';

beforeEach(() => {
  useShopStore.getState().clearCart();
});

afterEach(() => {
  useShopStore.getState().clearCart();
  localStorage.removeItem('mini-shop-cart');
});

describe('Initial state and adding items', () => {
  it('starts with an empty cart', () => {
    expect(useShopStore.getState().cart).toEqual([]);
  });

  it('contains products', () => {
    expect(useShopStore.getState().products.length).toBeGreaterThan(0);
  });

  it('adds a product to the cart', () => {
    useShopStore.getState().addItem(1);

    expect(useShopStore.getState().cart).toEqual([{ productId: 1, quantity: 1 }]);
  });

  it('increases quantity when adding the same product', () => {
    useShopStore.getState().addItem(1);
    useShopStore.getState().addItem(1);

    expect(useShopStore.getState().cart).toEqual([{ productId: 1, quantity: 2 }]);
  });

  it('does not add an unknown product', () => {
    useShopStore.getState().addItem(-1);

    expect(useShopStore.getState().cart).toEqual([]);
  });
});

describe('Removal and quantity', () => {
  it('removes a product', () => {
    useShopStore.getState().addItem(1);
    useShopStore.getState().removeItem(1);

    expect(useShopStore.getState().cart).toEqual([]);
  });

  it('updates product quantity', () => {
    useShopStore.getState().addItem(1);
    useShopStore.getState().updateQuantity(1, 5);

    expect(useShopStore.getState().cart).toEqual([{ productId: 1, quantity: 5 }]);
  });

  it('removes a product when quantity becomes zero', () => {
    useShopStore.getState().addItem(1);
    useShopStore.getState().updateQuantity(1, 0);

    expect(useShopStore.getState().cart).toEqual([]);
  });

  it.each([-1, 1.5, NaN])('rejects invalid quantity %s', (quantity) => {
    useShopStore.getState().addItem(1);
    useShopStore.getState().updateQuantity(1, quantity);

    expect(useShopStore.getState().cart).toEqual([{ productId: 1, quantity: 1 }]);
  });
});

describe('Totals and clearing', () => {
  it('calculates total quantity', () => {
    useShopStore.getState().addItem(1);
    useShopStore.getState().addItem(1);
    useShopStore.getState().addItem(2);

    expect(selectTotalQuantity(useShopStore.getState())).toBe(3);
  });

  it('calculates total price', () => {
    useShopStore.getState().addItem(1);
    useShopStore.getState().addItem(1);
    useShopStore.getState().addItem(2);

    expect(selectTotalPrice(useShopStore.getState())).toBeCloseTo(289.97);
  });

  it('clears the cart', () => {
    useShopStore.getState().addItem(1);
    useShopStore.getState().addItem(2);
    useShopStore.getState().clearCart();

    expect(useShopStore.getState().cart).toEqual([]);
    expect(selectTotalQuantity(useShopStore.getState())).toBe(0);
    expect(selectTotalPrice(useShopStore.getState())).toBe(0);
  });
});

describe('Immutability and persistence', () => {
  it('does not mutate previous cart state', () => {
    useShopStore.getState().addItem(1);

    const previousCart = useShopStore.getState().cart;

    useShopStore.getState().updateQuantity(1, 3);

    expect(previousCart).toEqual([{ productId: 1, quantity: 1 }]);
  });

  it('restores persisted cart from localStorage', async () => {
    useShopStore.getState().addItem(1);

    const savedCart = localStorage.getItem('mini-shop-cart');

    if (!savedCart) {
      throw new Error('Cart was not persisted');
    }

    useShopStore.getState().clearCart();
    localStorage.setItem('mini-shop-cart', savedCart);

    await useShopStore.persist.rehydrate();

    expect(useShopStore.getState().cart).toEqual([{ productId: 1, quantity: 1 }]);
  });
});
