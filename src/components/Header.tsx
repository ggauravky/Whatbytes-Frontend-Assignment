"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ShoppingCart, X } from "lucide-react";
import { useCartHydrated, useCartStore } from "@/store/cartStore";
import {
  buildFilterUrl,
  parseFilters,
  updateUrlFilters,
} from "@/utils/filters";

function SearchBarField() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = parseFilters(searchParams);

  const [draftSearch, setDraftSearch] = useState<string | null>(null);

  useEffect(() => {
    const clearDraft = () => setDraftSearch(null);
    window.addEventListener("popstate", clearDraft);
    return () => window.removeEventListener("popstate", clearDraft);
  }, []);

  const inputValue = draftSearch ?? filters.search;

  function handleChange(nextValue: string) {
    setDraftSearch(nextValue);
    const nextFilters = { ...filters, search: nextValue };

    if (pathname === "/") {
      updateUrlFilters(nextFilters, "replace");
    } else {
      router.replace(buildFilterUrl(nextFilters), { scroll: false });
    }
  }

  function handleClear() {
    setDraftSearch(null);
    const nextFilters = { ...filters, search: "" };

    if (pathname === "/") {
      updateUrlFilters(nextFilters, "replace");
    } else {
      router.replace(buildFilterUrl(nextFilters), { scroll: false });
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextFilters = { ...filters, search: inputValue };
    setDraftSearch(null);

    if (pathname === "/") {
      updateUrlFilters(nextFilters, "replace");
    } else {
      router.push(buildFilterUrl(nextFilters));
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="order-3 relative w-full sm:order-2 sm:max-w-md sm:flex-1"
    >
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/75"
        aria-hidden="true"
      />
      <input
        type="search"
        value={inputValue}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={() => setDraftSearch(null)}
        placeholder="Search for products..."
        aria-label="Search for products"
        className="w-full rounded-lg border border-white/25 bg-white/10 py-2 pl-10 pr-9 text-sm text-white placeholder:text-white/75 transition-colors focus:border-white/70 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/20"
      />
      {inputValue && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-white/75 transition-colors hover:text-white"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </form>
  );
}

function SearchBarFallback() {
  return (
    <div className="order-3 relative w-full sm:order-2 sm:max-w-md sm:flex-1">
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/75"
        aria-hidden="true"
      />
      <input
        type="search"
        readOnly
        placeholder="Search for products..."
        aria-label="Search for products"
        className="w-full rounded-lg border border-white/25 bg-white/10 py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/75 focus:outline-none"
      />
    </div>
  );
}

function HeaderCartLink() {
  const hydrated = useCartHydrated();
  const totalQuantity = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  return (
    <Link
      href="/cart"
      className="order-2 inline-flex items-center gap-2 rounded-lg bg-[#002B5A] px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 transition-colors hover:bg-[#002045] sm:order-3"
    >
      <ShoppingCart className="h-4 w-4" aria-hidden="true" />
      <span>Cart</span>
      {hydrated && totalQuantity > 0 && (
        <span
          aria-label={`${totalQuantity} items in cart`}
          className="inline-flex min-w-5 items-center justify-center rounded-full bg-white px-1.5 py-0.5 text-xs font-bold leading-none text-[#002B5A]"
        >
          {totalQuantity}
        </span>
      )}
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0758A8] text-white shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:flex-nowrap sm:gap-6 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
        >
          <svg
            viewBox="0 0 28 22"
            className="h-5 w-auto shrink-0"
            aria-hidden="true"
          >
            <polygon
              points="6.3,20 10.7,20 16.2,2 11.8,2"
              fill="#FFFFFF"
              fillOpacity="0.72"
            />
            <polygon
              points="17.3,20 21.7,20 27.2,2 22.8,2"
              fill="#FFFFFF"
              fillOpacity="0.72"
            />
            <polygon points="0.8,2 5.2,2 10.7,20 6.3,20" fill="#FFFFFF" />
            <polygon points="11.8,2 16.2,2 21.7,20 17.3,20" fill="#FFFFFF" />
          </svg>
          <span className="text-xl font-bold tracking-[-0.03em]">
            Whatbytes
          </span>
        </Link>

        <Suspense fallback={<SearchBarFallback />}>
          <SearchBarField />
        </Suspense>

        <HeaderCartLink />
      </div>
    </header>
  );
}
