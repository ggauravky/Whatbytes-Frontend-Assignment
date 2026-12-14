import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/format";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const filledStars = Math.round(product.rating);

  if (product.featured) {
    return (
      <article className="flex flex-col gap-6 rounded-xl border border-slate-100 bg-white p-6 shadow-sm sm:col-span-2 sm:flex-row sm:items-center">
        <Link
          href={`/product/${product.id}`}
          className="flex items-center justify-center sm:w-1/2"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={220}
            height={320}
            className="h-56 w-auto object-contain sm:h-64"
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

          <div
            className="mt-2 flex items-center gap-1"
            aria-label={`Rated ${product.rating} out of 5`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={
                  star <= filledStars
                    ? "h-4 w-4 fill-[#1C4166] text-[#1C4166]"
                    : "h-4 w-4 fill-slate-200 text-slate-200"
                }
                aria-hidden="true"
              />
            ))}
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
            className="mt-5 w-full cursor-pointer rounded-lg bg-[#0758A8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#054A8F] sm:w-auto sm:min-w-[180px]"
          >
            Add to Cart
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
          width={240}
          height={180}
          className="h-full w-full object-contain"
        />
      </Link>

      <Link
        href={`/product/${product.id}`}
        className="text-sm font-semibold leading-snug text-slate-900 hover:text-[#0758A8]"
      >
        {product.name}
      </Link>

      <p className="mt-1 mb-3 text-sm font-bold text-slate-900">
        {formatPrice(product.price)}
      </p>

      <button
        type="button"
        className="mt-auto w-full cursor-pointer rounded-lg bg-[#0758A8] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#054A8F]"
      >
        Add to Cart
      </button>
    </article>
  );
}
