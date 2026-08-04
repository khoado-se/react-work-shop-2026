import { create } from "zustand";
import type { Product } from "../api";
import {
  createCartItemFromProduct,
  createEmptyCart,
  type CartStoreData,
  type CartStoreItem,
} from "../features/cart/types";

type CartStoreState = {
  cart: CartStoreData;
  isSyncing: boolean;
  error: string | null;
  lastSyncedAt: number | null;
  setCart: (cart: CartStoreData) => void;
  setSyncing: (isSyncing: boolean) => void;
  setError: (error: string | null) => void;
  addLocalItem: (product: Product, quantity?: number) => void;
  updateLocalQuantity: (productId: number, quantity: number) => void;
  removeLocalItem: (productId: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartStoreState>((set) => ({
  cart: createEmptyCart(),
  isSyncing: false,
  error: null,
  lastSyncedAt: null,
  setCart: (cart) =>
    set({
      cart: recomputeCartTotals(cart.items),
      error: null,
      lastSyncedAt: Date.now(),
    }),
  setSyncing: (isSyncing) => set({ isSyncing }),
  setError: (error) => set({ error }),
  addLocalItem: (product, quantity = 1) =>
    set((state) => {
      const existingItem = state.cart.items.find((item) => item.productId === product.id);

      const updatedItems = existingItem
        ? state.cart.items.map((item) =>
            item.productId === product.id
              ? {
                  ...item,
                  quantity: item.quantity + quantity,
                  subtotal: (item.quantity + quantity) * item.price,
                }
              : item,
          )
        : [...state.cart.items, createCartItemFromProduct(product, quantity)];

      return {
        cart: recomputeCartTotals(updatedItems),
      };
    }),
  updateLocalQuantity: (productId, quantity) =>
    set((state) => {
      const updatedItems = state.cart.items
        .map((item) =>
          item.productId === productId
            ? {
                ...item,
                quantity,
                subtotal: quantity * item.price,
              }
            : item,
        )
        .filter((item) => item.quantity > 0);

      return {
        cart: recomputeCartTotals(updatedItems),
      };
    }),
  removeLocalItem: (productId) =>
    set((state) => {
      const updatedItems = state.cart.items.filter((item) => item.productId !== productId);
      return {
        cart: recomputeCartTotals(updatedItems),
      };
    }),
  clearCart: () => set({ cart: createEmptyCart(), error: null }),
}));

function recomputeCartTotals(items: CartStoreItem[]): CartStoreData {
  const subtotal = items.reduce((total, item) => total + item.subtotal, 0);

  return {
    items,
    subtotal,
    shipping: 0,
    tax: 0,
    discount: 0,
    total: subtotal,
  };
}
