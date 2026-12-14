import type { Metadata } from "next";
import Link from "next/link";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "Product Details",
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">
        Product #{id}
      </h1>
      <p className="text-sm text-gray-600">
        Placeholder route for product details.
      </p>
      <Link
        href="/"
        className="inline-block text-sm text-primary underline-offset-4 hover:underline"
      >
        Back to Storefront
      </Link>
    </section>
  );
}
