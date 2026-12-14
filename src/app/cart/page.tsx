import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cart",
};

export default function CartPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Shopping Cart</h1>
      <p className="text-sm text-gray-600">
        Placeholder route for shopping cart.
      </p>
      <Link
        href="/"
        className="inline-block text-sm text-primary underline-offset-4 hover:underline"
      >
        Continue Shopping
      </Link>
    </section>
  );
}
