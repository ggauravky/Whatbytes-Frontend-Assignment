import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { products } from "@/data/products";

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
    openGraph: {
      title: `${product.name} | Trove`,
      description: product.description,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <div className="space-y-12">
      <nav aria-label="Breadcrumb" className="text-xs text-[#5B6470]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[#14171A]">
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/?category=${encodeURIComponent(product.category)}`}
              className="hover:text-[#14171A]"
            >
              {product.category}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-[#14171A]">{product.name}</li>
        </ol>
      </nav>

      <ProductDetailClient product={product} />

      {related.length > 0 && (
        <section className="border-t border-[#E5E7EB] pt-10">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="text-lg font-semibold tracking-tight text-[#14171A]">
              More in {product.category}
            </h2>
            <Link
              href={`/?category=${encodeURIComponent(product.category)}`}
              className="text-sm font-medium text-[#0047AB] hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
