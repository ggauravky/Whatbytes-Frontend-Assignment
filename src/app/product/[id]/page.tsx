import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductPurchaseControls } from "@/components/ProductPurchaseControls";
import { StarRating } from "@/components/StarRating";
import { products } from "@/data/products";
import { formatPrice } from "@/utils/format";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C4166] hover:text-[#0758A8]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Products</span>
      </Link>

      <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
        <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-slate-50/70 p-6">
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            priority
            className="max-h-72 w-auto object-contain mix-blend-multiply sm:max-h-80"
          />
        </div>

        <div className="flex flex-col items-start">
          <span className="rounded-full bg-[#0758A8]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0758A8]">
            {product.category}
          </span>

          <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-[#1C4166] sm:text-3xl">
            {product.name}
          </h1>

          <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">
            {formatPrice(product.price)}
          </p>

          <div className="mt-3 flex items-center gap-2">
            <StarRating rating={product.rating} />
            <span className="text-xs font-medium text-slate-500">
              {product.rating} / 5
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>

          <div className="mt-6 w-full border-t border-slate-100 pt-2">
            <ProductPurchaseControls product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
