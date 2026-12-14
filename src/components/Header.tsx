import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";

export function Header() {
  return (
    <header className="bg-[#0758A8] text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:flex-nowrap sm:gap-6 sm:px-6">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-white"
        >
          Logo
        </Link>

        <div className="order-3 relative w-full sm:order-2 sm:max-w-md sm:flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/75"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search for products..."
            aria-label="Search for products"
            className="w-full rounded-lg border border-white/35 bg-[#0758A8] py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/75 focus:border-white/70 focus:outline-none"
          />
        </div>

        <Link
          href="/cart"
          className="order-2 inline-flex items-center gap-2 rounded-lg bg-[#002B5A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#002045] sm:order-3"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          <span>Cart</span>
        </Link>
      </div>
    </header>
  );
}
