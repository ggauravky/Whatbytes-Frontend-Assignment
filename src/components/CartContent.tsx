"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useCartHydrated, useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/utils/format";

export function CartContent() {
  const hydrated = useCartHydrated();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const getTotalQuantity = useCartStore((state) => state.getTotalQuantity);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);

  if (!hydrated) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight text-[#1C4166]">
          Shopping Cart
        </h1>
        <div className="rounded-xl border border-slate-100 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
          Loading cart...
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight text-[#1C4166]">
          Shopping Cart
        </h1>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-10 text-center shadow-sm">
          <ShoppingCart
            className="mx-auto h-10 w-10 text-slate-300"
            aria-hidden="true"
          />
          <p className="mt-3 text-base font-semibold text-[#1C4166]">
            Your cart is empty
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Browse our products and add items to your cart.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-lg bg-[#0758A8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#054A8F]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const totalQuantity = getTotalQuantity();
  const totalPrice = getTotalPrice();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#1C4166]">
          Shopping Cart
        </h1>
        <button
          type="button"
          onClick={clearCart}
          className="cursor-pointer text-sm font-medium text-slate-500 transition-colors hover:text-red-600"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
        <div className="space-y-4 lg:col-span-2">
          {items.map(({ product, quantity }) => (
            <article
              key={product.id}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <Link
                  href={`/product/${product.id}`}
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-50/70 p-2"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={80}
                    height={80}
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </Link>

                <div>
                  <Link
                    href={`/product/${product.id}`}
                    className="text-base font-semibold text-slate-900 hover:text-[#0758A8]"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {product.category}
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    disabled={quantity <= 1}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="cursor-pointer p-2 text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <span className="min-w-8 text-center text-sm font-semibold text-slate-900">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="cursor-pointer p-2 text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <p className="min-w-16 text-right text-sm font-bold text-slate-900">
                  {formatPrice(product.price * quantity)}
                </p>

                <button
                  type="button"
                  onClick={() => removeItem(product.id)}
                  aria-label={`Remove ${product.name} from cart`}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span className="sm:hidden">Remove</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 className="text-lg font-bold text-[#1C4166]">Order Summary</h2>

          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Total Quantity</span>
              <span className="font-medium text-slate-900">
                {totalQuantity}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-medium text-slate-900">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-[#1C4166]">
              <span>Total Price</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
          </div>

          <Link
            href="/"
            className="mt-6 block w-full rounded-lg bg-[#0758A8] px-4 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#054A8F]"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
