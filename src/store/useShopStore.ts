import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import products from '../data/products.json';
import type { Product, CartItem } from '../types/shop';

interface ShopState {
  products: Product[];
  cart: CartItem[];

  addItem: (productId: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      products,
      cart: [],
      addItem: (productId) =>
        set((state) => {
          if (!state.products.some((product) => product.id === productId)) {
            return state;
          }

          const existing = state.cart.find((item) => item.productId === productId);

          return {
            cart: existing
              ? state.cart.map((item) =>
                  item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
                )
              : [...state.cart, { productId, quantity: 1 }],
          };
        }),
      removeItem: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.productId !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => {
          if (!Number.isSafeInteger(quantity) || quantity < 0) {
            return state;
          }

          return {
            cart:
              quantity === 0
                ? state.cart.filter((item) => item.productId !== productId)
                : state.cart.map((item) =>
                    item.productId === productId ? { ...item, quantity } : item,
                  ),
          };
        }),
      clearCart: () => set({ cart: [] }),
    }),
    {
      name: 'mini-shop-cart',
      partialize: (state) => ({ cart: state.cart }),
    },
  ),
);

export const selectTotalQuantity = (state: ShopState): number =>
  state.cart.reduce((total, item) => total + item.quantity, 0);

export const selectTotalPrice = (state: ShopState): number =>
  state.cart.reduce((total, item) => {
    const product = state.products.find((entry) => entry.id === item.productId);

    return total + (product?.price ?? 0) * item.quantity;
  }, 0);
