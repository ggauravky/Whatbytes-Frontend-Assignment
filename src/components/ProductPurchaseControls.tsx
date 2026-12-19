"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Minus, Plus } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";

interface ProductPurchaseControlsProps {
  product: Product;
}

export function ProductPurchaseControls({
  product,
}: ProductPurchaseControlsProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1200);
    return () => window.clearTimeout(timer);
  }, [added]);

  function handleAddToCart() {
    addItem(product, quantity);
    setAdded(true);
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="cursor-pointer p-2.5 text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>

        <span
          aria-live="polite"
          className="min-w-10 text-center text-sm font-semibold text-slate-900"
        >
          {quantity}
        </span>

        <button
          type="button"
          onClick={() => setQuantity((q) => Math.min(99, q + 1))}
          aria-label="Increase quantity"
          className="cursor-pointer p-2.5 text-slate-700 transition-colors hover:bg-slate-50"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-6 py-2.5 text-sm font-medium text-white transition-colors sm:flex-none sm:min-w-[180px] ${
          added
            ? "bg-emerald-600 hover:bg-emerald-700"
            : "bg-[#0758A8] hover:bg-[#054A8F]"
        }`}
      >
        {added && <Check className="h-4 w-4" aria-hidden="true" />}
        <span>{added ? "Added to Cart" : "Add to Cart"}</span>
      </button>

      {added && (
        <Link
          href="/cart"
          className="text-sm font-medium text-[#0758A8] underline-offset-4 hover:underline"
        >
          View Cart
        </Link>
      )}
    </div>
  );
}
