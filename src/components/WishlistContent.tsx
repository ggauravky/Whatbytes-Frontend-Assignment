"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { getDefaultVariant } from "@/components/ProductCard";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import { useToastStore } from "@/store/toastStore";
import { useWishlistHydrated, useWishlistStore } from "@/store/wishlistStore";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/format";

export function WishlistContent() {
  const hydrated = useWishlistHydrated();
  const ids = useWishlistStore((state) => state.ids);
  const remove = useWishlistStore((state) => state.remove);
  const clear = useWishlistStore((state) => state.clear);
  const addItem = useCartStore((state) => state.addItem);
  const openDrawer = useCartStore((state) => state.openDrawer);
  const showToast = useToastStore((state) => state.show);

  if (!hydrated) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
          Wishlist
        </h1>
        <div className="h-48 animate-pulse rounded-lg bg-[#F4F5F7]" />
      </div>
    );
  }

  const savedProducts = products.filter((product) => ids.includes(product.id));

  function handleMoveToCart(product: Product) {
    addItem(product, 1, getDefaultVariant(product));
    remove(product.id);
    showToast(`Moved ${product.name} to cart`, {
      label: "View cart",
      href: "/cart",
    });
    openDrawer();
  }

  if (savedProducts.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
          Wishlist
        </h1>
        <div className="rounded-lg bg-[#F4F5F7] px-6 py-16 text-center">
          <Heart
            className="mx-auto h-10 w-10 text-[#CBD5E1]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <p className="mt-3 text-base font-semibold text-[#14171A]">
            No saved items yet
          </p>
          <p className="mt-1 text-sm text-[#5B6470]">
            Tap the heart icon on any product to keep it here for later.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-md bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#272C32]"
          >
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E5E7EB] pb-4">
        <div className="flex items-baseline gap-2.5">
          <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
            Wishlist
          </h1>
          <span className="text-sm tabular-nums text-[#5B6470]">
            {savedProducts.length}
          </span>
        </div>
        <button
          type="button"
          onClick={clear}
          className="cursor-pointer text-xs font-medium text-[#5B6470] hover:text-[#B91C1C]"
        >
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {savedProducts.map((product) => (
          <article key={product.id} className="flex flex-col">
            <Link
              href={`/product/${product.id}`}
              className="mb-3 flex aspect-square items-center justify-center rounded-lg bg-[#F4F5F7] p-6"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={320}
                height={320}
                className="h-full w-full object-contain mix-blend-multiply"
              />
            </Link>

            <p className="text-xs text-[#5B6470]">{product.category}</p>
            <Link
              href={`/product/${product.id}`}
              className="mt-0.5 text-sm font-medium text-[#14171A] hover:text-[#0047AB]"
            >
              {product.name}
            </Link>
            <p className="mt-1 text-sm font-semibold tabular-nums text-[#14171A]">
              {formatPrice(product.price)}
            </p>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => handleMoveToCart(product)}
                className="flex-1 cursor-pointer rounded-md bg-[#14171A] px-3 py-2 text-xs font-medium text-white hover:bg-[#272C32]"
              >
                Move to cart
              </button>
              <button
                type="button"
                onClick={() => remove(product.id)}
                aria-label={`Remove ${product.name} from wishlist`}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#E5E7EB] text-[#5B6470] hover:bg-[#F4F5F7] hover:text-[#B91C1C]"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
