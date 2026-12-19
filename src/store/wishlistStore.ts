import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface WishlistState {
  ids: string[];
  toggle: (productId: string) => boolean;
  remove: (productId: string) => void;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (productId) => {
        const exists = get().ids.includes(productId);
        set((state) => ({
          ids: exists
            ? state.ids.filter((id) => id !== productId)
            : [...state.ids, productId],
        }));
        return !exists;
      },
      remove: (productId) =>
        set((state) => ({
          ids: state.ids.filter((id) => id !== productId),
        })),
      clear: () => set({ ids: [] }),
    }),
    {
      name: "trove-wishlist",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ ids: state.ids }),
    },
  ),
);

const subscribeNoop = () => () => {};

export function useWishlistHydrated(): boolean {
  return useSyncExternalStore(
    (onStoreChange) =>
      useWishlistStore.persist
        ? useWishlistStore.persist.onFinishHydration(onStoreChange)
        : subscribeNoop(),
    () => useWishlistStore.persist?.hasHydrated() ?? true,
    () => false,
  );
}
