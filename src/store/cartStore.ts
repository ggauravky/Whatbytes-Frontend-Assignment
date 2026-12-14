import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalQuantity: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) => {
        if (!Number.isFinite(quantity)) return;
        const safeQuantity = Math.max(1, Math.floor(quantity));

        set((state) => {
          const existing = state.items.find(
            (item) => item.product.id === product.id,
          );
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + safeQuantity }
                  : item,
              ),
            };
          }
          return {
            items: [...state.items, { product, quantity: safeQuantity }],
          };
        });
      },
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),
      updateQuantity: (productId, quantity) => {
        if (!Number.isFinite(quantity)) return;
        const safeQuantity = Math.floor(quantity);

        set((state) => {
          if (safeQuantity <= 0) {
            return {
              items: state.items.filter(
                (item) => item.product.id !== productId,
              ),
            };
          }
          return {
            items: state.items.map((item) =>
              item.product.id === productId
                ? { ...item, quantity: safeQuantity }
                : item,
            ),
          };
        });
      },
      clearCart: () => set({ items: [] }),
      getTotalQuantity: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
      getTotalPrice: () =>
        get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0,
        ),
    }),
    {
      name: "whatbytes-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

const subscribeNoop = () => () => {};

export function useCartHydrated(): boolean {
  return useSyncExternalStore(
    (onStoreChange) =>
      useCartStore.persist
        ? useCartStore.persist.onFinishHydration(onStoreChange)
        : subscribeNoop(),
    () => useCartStore.persist?.hasHydrated() ?? true,
    () => false,
  );
}
