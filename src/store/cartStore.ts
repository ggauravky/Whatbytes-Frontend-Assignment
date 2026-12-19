import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";
import {
  PROMO_CODES,
  calculateTotals,
  normalizePromoCode,
  type OrderTotals,
} from "@/utils/pricing";

export function makeCartKey(productId: string, variant?: string): string {
  const cleanVariant = variant?.trim();
  return cleanVariant ? `${productId}::${cleanVariant}` : `${productId}::default`;
}

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  isDrawerOpen: boolean;
  addItem: (product: Product, quantity?: number, variant?: string) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  applyPromo: (code: string) => { ok: boolean; error?: string; label?: string };
  clearPromo: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  getTotalQuantity: () => number;
  getTotals: () => OrderTotals;
}

interface LegacyCartItem {
  key?: string;
  product: Product;
  quantity: number;
  variant?: string;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      promoCode: null,
      isDrawerOpen: false,
      addItem: (product, quantity = 1, variant) => {
        if (!Number.isFinite(quantity)) return;
        const safeQuantity = Math.max(1, Math.floor(quantity));
        const key = makeCartKey(product.id, variant);
        const maxStock = product.stock > 0 ? product.stock : 99;

        set((state) => {
          const existing = state.items.find((item) => item.key === key);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.key === key
                  ? {
                      ...item,
                      quantity: Math.min(maxStock, item.quantity + safeQuantity),
                    }
                  : item,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                key,
                product,
                quantity: Math.min(maxStock, safeQuantity),
                variant: variant?.trim() || undefined,
              },
            ],
          };
        });
      },
      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
        })),
      updateQuantity: (key, quantity) => {
        if (!Number.isFinite(quantity)) return;
        const safeQuantity = Math.floor(quantity);

        set((state) => {
          if (safeQuantity <= 0) {
            return {
              items: state.items.filter((item) => item.key !== key),
            };
          }
          return {
            items: state.items.map((item) => {
              if (item.key !== key) return item;
              const maxStock = item.product.stock > 0 ? item.product.stock : 99;
              return {
                ...item,
                quantity: Math.min(maxStock, safeQuantity),
              };
            }),
          };
        });
      },
      clearCart: () => set({ items: [], promoCode: null }),
      applyPromo: (code) => {
        const normalized = normalizePromoCode(code);
        if (!normalized) {
          return {
            ok: false,
            error: "Try SAVE10 or WELCOME15 for a discount.",
          };
        }
        set({ promoCode: normalized });
        return { ok: true, label: PROMO_CODES[normalized].label };
      },
      clearPromo: () => set({ promoCode: null }),
      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      getTotalQuantity: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
      getTotals: () => calculateTotals(get().items, get().promoCode),
    }),
    {
      name: "trove-cart",
      version: 2,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        promoCode: state.promoCode,
      }),
      migrate: (persisted) => {
        const data = (persisted as {
          items?: LegacyCartItem[];
          promoCode?: string | null;
        }) ?? { items: [], promoCode: null };
        const migratedItems: CartItem[] = (data.items ?? []).map((item) => ({
          key: item.key ?? makeCartKey(item.product.id, item.variant),
          product: item.product,
          quantity: item.quantity,
          variant: item.variant,
        }));
        return {
          items: migratedItems,
          promoCode: normalizePromoCode(data.promoCode),
        };
      },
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
