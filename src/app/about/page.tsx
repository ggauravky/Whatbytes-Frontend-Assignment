import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "How Trove selects everyday electronics, apparel, and home goods.",
};

const PRINCIPLES = [
  {
    title: "Small, considered catalog",
    body: "Instead of hundreds of near-duplicate listings, Trove keeps twelve core essentials chosen for build quality and everyday usefulness.",
  },
  {
    title: "Clear pricing",
    body: "Shipping thresholds, active discounts, and stock status stay visible before you ever open the cart.",
  },
  {
    title: "Built to last",
    body: "Every product favors durable materials, repairable components, and quiet aesthetics that outlive seasonal trends.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <section className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#14171A] sm:text-4xl">
          Fewer things, chosen well
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5B6470]">
          Trove is a modern storefront focused on daily-use electronics,
          apparel, and home objects. Everything is organized for quick browsing,
          honest specifications, and frictionless ordering.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-md bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#272C32]"
        >
          Browse catalog
        </Link>
      </section>

      <section className="grid grid-cols-1 gap-8 border-t border-[#E5E7EB] pt-10 md:grid-cols-3">
        {PRINCIPLES.map((item) => (
          <div key={item.title}>
            <h2 className="text-base font-semibold text-[#14171A]">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5B6470]">
              {item.body}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
