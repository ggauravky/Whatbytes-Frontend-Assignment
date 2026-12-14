"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
      <article className="flex flex-col gap-6 rounded-xl border border-slate-100 bg-white p-6 shadow-sm sm:col-span-2 sm:flex-row sm:items-center">
        <Link
          href={`/product/${product.id}`}
          className="flex items-center justify-center rounded-lg bg-white sm:w-1/2"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={360}
            className="h-56 w-auto object-contain mix-blend-multiply sm:h-64"
          />
        </Link>

        <div className="flex flex-1 flex-col items-start">
          <Link
            href={`/product/${product.id}`}
            className="text-xl font-bold text-slate-900 hover:text-[#0758A8]"
          >
            {product.name}
          </Link>
          <p className="mt-1 text-lg font-bold text-slate-900">
            {formatPrice(product.price)}
          </p>

          <div className="mt-2">
            <StarRating rating={product.rating} />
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
            className="mt-5 w-full cursor-pointer rounded-lg bg-[#0758A8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#054A8F] sm:w-auto sm:min-w-[180px]"
          >
            {added ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
      <Link
        href={`/product/${product.id}`}
        className="mb-3 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-white p-2"
      >
        <Image
          src={product.image}
          alt={product.name}
          width={280}
          height={210}
          className="h-full w-full object-contain mix-blend-multiply"
        />
      </Link>

      <Link
        href={`/product/${product.id}`}
        className="min-h-[2.5rem] text-sm font-semibold leading-snug text-slate-900 hover:text-[#0758A8]"
      >
        {product.name}
      </Link>

      <p className="mt-1 mb-3 text-sm font-bold text-slate-900">
        {formatPrice(product.price)}
      </p>

      <button
        type="button"
        onClick={handleAddToCart}
        className="mt-auto w-full cursor-pointer rounded-lg bg-[#0758A8] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#054A8F]"
      >
        {added ? "Added!" : "Add to Cart"}
      </button>
    </article>
  );
}
