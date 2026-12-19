import { create } from "zustand";

interface ToastItem {
  id: number;
  message: string;
  actionLabel?: string;
  actionHref?: string;
}

interface ToastState {
  toast: ToastItem | null;
  show: (message: string, action?: { label: string; href: string }) => void;
  dismiss: () => void;
}

let nextToastId = 1;

export const useToastStore = create<ToastState>((set) => ({
  toast: null,
  show: (message, action) =>
    set({
      toast: {
        id: nextToastId++,
        message,
        actionLabel: action?.label,
        actionHref: action?.href,
      },
    }),
  dismiss: () => set({ toast: null }),
}));
