import type { CartItem } from "@/types";

export const FREE_SHIPPING_THRESHOLD = 150;
export const STANDARD_SHIPPING_COST = 12;

export const PROMO_CODES: Record<string, { percent: number; label: string }> = {
  SAVE10: { percent: 10, label: "10% off order" },
  WELCOME15: { percent: 15, label: "15% off welcome discount" },
};

export interface OrderTotals {
  totalQuantity: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  remainingForFreeShipping: number;
  appliedPromoLabel: string | null;
}

export function normalizePromoCode(code: string | null | undefined): string | null {
  if (!code) return null;
  const normalized = code.trim().toUpperCase();
  return Object.hasOwn(PROMO_CODES, normalized) ? normalized : null;
}

export function calculateTotals(
  items: CartItem[],
  promoCode: string | null,
): OrderTotals {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const validPromo = normalizePromoCode(promoCode);
  const promo = validPromo ? PROMO_CODES[validPromo] : null;
  const discount = promo
    ? Math.round(subtotal * (promo.percent / 100) * 100) / 100
    : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping =
    items.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_COST;
  const total = Math.round((afterDiscount + shipping) * 100) / 100;
  const remainingForFreeShipping = Math.max(
    0,
    Math.round((FREE_SHIPPING_THRESHOLD - afterDiscount) * 100) / 100,
  );

  return {
    totalQuantity,
    subtotal,
    discount,
    shipping,
    total,
    remainingForFreeShipping,
    appliedPromoLabel: promo?.label ?? null,
  };
}
