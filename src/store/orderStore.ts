import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { OrderRecord } from "@/types";

interface OrderState {
  orders: OrderRecord[];
  addOrder: (order: OrderRecord) => void;
  clearOrders: () => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders].slice(0, 20),
        })),
      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: "trove-orders",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ orders: state.orders }),
    },
  ),
);

const subscribeNoop = () => () => {};

export function useOrdersHydrated(): boolean {
  return useSyncExternalStore(
    (onStoreChange) =>
      useOrderStore.persist
        ? useOrderStore.persist.onFinishHydration(onStoreChange)
        : subscribeNoop(),
    () => useOrderStore.persist?.hasHydrated() ?? true,
    () => false,
  );
}
