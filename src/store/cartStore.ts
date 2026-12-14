import { create } from "zustand";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

// Minimal cart store scaffold; full cart logic will be implemented later.
export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (product) =>
    set((state) => ({
      items: [...state.items, { product, quantity: 1 }],
    })),
  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    })),
  clearCart: () => set({ items: [] }),
}));
