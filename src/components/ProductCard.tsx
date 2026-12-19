"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Star } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/format";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1200);
    return () => window.clearTimeout(timer);
  }, [added]);

  function handleAddToCart() {
    addItem(product);
    setAdded(true);
  }

  if (product.featured) {
    return (
      <article className="group flex flex-col gap-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0758A8]/30 hover:shadow-md sm:col-span-2 sm:flex-row sm:items-center">
        <Link
          href={`/product/${product.id}`}
          className="flex items-center justify-center overflow-hidden rounded-xl bg-slate-50/70 p-4 sm:w-1/2"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={360}
            className="h-56 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03] sm:h-64"
          />
        </Link>

        <div className="flex flex-1 flex-col items-start">
          <span className="rounded-full bg-[#0758A8]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#0758A8]">
            Featured
          </span>

          <Link
            href={`/product/${product.id}`}
            className="mt-2 text-xl font-bold text-slate-900 transition-colors hover:text-[#0758A8]"
          >
            {product.name}
          </Link>
          <p className="mt-1 text-lg font-bold tabular-nums text-slate-900">
            {formatPrice(product.price)}
          </p>

          <div className="mt-2 flex items-center gap-2">
            <StarRating rating={product.rating} />
            <span className="text-xs font-medium text-slate-500">
              {product.rating}
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {product.description}
          </p>

          <div className="mt-3 text-xs">
            <p className="text-slate-500">Category</p>
            <p className="mt-0.5 font-medium text-slate-800">
              {product.category}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-medium text-white transition-colors sm:w-auto sm:min-w-[180px] ${
              added
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-[#0758A8] hover:bg-[#054A8F]"
            }`}
          >
            {added && <Check className="h-4 w-4" aria-hidden="true" />}
            <span>{added ? "Added to Cart" : "Add to Cart"}</span>
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0758A8]/30 hover:shadow-md">
      <Link
        href={`/product/${product.id}`}
        className="mb-3 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-slate-50/70 p-3"
      >
        <Image
          src={product.image}
          alt={product.name}
          width={280}
          height={210}
          className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </Link>

      <Link
        href={`/product/${product.id}`}
        className="min-h-[2.5rem] text-sm font-semibold leading-snug text-slate-900 transition-colors hover:text-[#0758A8]"
      >
        {product.name}
      </Link>

      <div className="mt-1 mb-3 flex items-center justify-between gap-2">
        <p className="text-sm font-bold tabular-nums text-slate-900">
          {formatPrice(product.price)}
        </p>
        <span
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500"
          aria-label={`Rated ${product.rating} out of 5`}
        >
          <Star
            className="h-3.5 w-3.5 fill-[#1C4166] text-[#1C4166]"
            aria-hidden="true"
          />
          <span>{product.rating}</span>
        </span>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        className={`mt-auto inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium text-white transition-colors ${
          added
            ? "bg-emerald-600 hover:bg-emerald-700"
            : "bg-[#0758A8] hover:bg-[#054A8F]"
        }`}
      >
        {added && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
        <span>{added ? "Added!" : "Add to Cart"}</span>
      </button>
    </article>
  );
}
