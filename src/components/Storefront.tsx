"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { Sidebar } from "@/components/Sidebar";
import { products } from "@/data/products";
import {
  SORT_OPTIONS,
  countActiveFilters,
  filterProducts,
  parseFilters,
  updateUrlFilters,
  type CategoryFilter,
  type SortOption,
} from "@/utils/filters";
import { formatPrice } from "@/utils/format";

export function Storefront() {
  const searchParams = useSearchParams();
  const filters = parseFilters(searchParams);
  const filteredProducts = filterProducts(products, filters);
  const activeFilterCount = countActiveFilters(filters);
  const featuredProduct = products.find((p) => p.featured) ?? products[0];

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileFiltersOpen(false);
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileFiltersOpen]);

  function handleCategoryChange(category: CategoryFilter) {
    updateUrlFilters({ ...filters, category }, "push");
  }

  function handlePriceChange(maxPrice: number | null) {
    updateUrlFilters({ ...filters, maxPrice }, "replace");
  }

  function handleSaleChange(onSale: boolean) {
    updateUrlFilters({ ...filters, onSale }, "push");
  }

  function handleSortChange(sort: SortOption) {
    updateUrlFilters({ ...filters, sort }, "push");
  }

  function handleClearSearch() {
    updateUrlFilters({ ...filters, search: "" }, "push");
  }

  function handleResetFilters() {
    updateUrlFilters(
      { search: "", category: "All", maxPrice: null, sort: "featured", onSale: false },
      "push",
    );
  }

  const showHero = activeFilterCount === 0 && filters.sort === "featured";

  return (
    <div className="space-y-10">
      {showHero && featuredProduct && (
        <section className="grid grid-cols-1 items-center gap-8 rounded-lg bg-[#F4F5F7] px-6 py-8 sm:px-10 md:grid-cols-2 md:py-10">
          <div className="max-w-lg">
            <h1 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#14171A] sm:text-4xl lg:text-5xl">
              Everyday tech and carry
            </h1>
            <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-[#5B6470] sm:text-base">
              Twelve essentials across electronics, clothing, and home — picked
              for clean build and daily use.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href={`/product/${featuredProduct.id}`}
                className="inline-flex items-center justify-center rounded-md bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#272C32]"
              >
                Shop {featuredProduct.name}
              </Link>
              <a
                href="#catalog"
                className="text-sm font-medium text-[#0047AB] underline-offset-4 hover:underline"
              >
                Browse all
              </a>
            </div>
          </div>

          <Link
            href={`/product/${featuredProduct.id}`}
            className="flex items-center justify-center md:justify-end"
          >
            <Image
              src={featuredProduct.image}
              alt={featuredProduct.name}
              width={320}
              height={320}
              priority
              className="h-56 w-auto object-contain mix-blend-multiply sm:h-64 md:h-72"
            />
          </Link>
        </section>
      )}

      <div id="catalog" className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <aside className="hidden w-60 shrink-0 lg:sticky lg:top-24 lg:block">
          <Sidebar
            filters={filters}
            hasActiveFilters={activeFilterCount > 0}
            onCategoryChange={handleCategoryChange}
            onPriceChange={handlePriceChange}
            onSaleChange={handleSaleChange}
            onResetFilters={handleResetFilters}
          />
        </aside>

        <section className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-sm font-medium text-[#14171A] hover:bg-[#F4F5F7] lg:hidden"
              >
                <SlidersHorizontal
                  className="h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="inline-flex min-w-4 items-center justify-center rounded-full bg-[#0047AB] px-1 text-[11px] font-semibold leading-4 tabular-nums text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <h2 className="text-lg font-semibold tracking-tight text-[#14171A]">
                {filters.category === "All" ? "All products" : filters.category}
              </h2>
              <span className="text-sm tabular-nums text-[#5B6470]">
                {filteredProducts.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="text-xs font-medium text-[#5B6470]"
              >
                Sort
              </label>
              <select
                id="sort-select"
                value={filters.sort}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
                className="cursor-pointer rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-sm text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {activeFilterCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {filters.search.trim() && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F4F5F7] px-3 py-1 text-xs font-medium text-[#14171A] hover:bg-[#E5E7EB]"
                >
                  <span>Search: {filters.search.trim()}</span>
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
              {filters.category !== "All" && (
                <button
                  type="button"
                  onClick={() => handleCategoryChange("All")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F4F5F7] px-3 py-1 text-xs font-medium text-[#14171A] hover:bg-[#E5E7EB]"
                >
                  <span>{filters.category}</span>
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
              {filters.maxPrice !== null && (
                <button
                  type="button"
                  onClick={() => handlePriceChange(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F4F5F7] px-3 py-1 text-xs font-medium tabular-nums text-[#14171A] hover:bg-[#E5E7EB]"
                >
                  <span>Under {formatPrice(filters.maxPrice)}</span>
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
              {filters.onSale && (
                <button
                  type="button"
                  onClick={() => handleSaleChange(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F4F5F7] px-3 py-1 text-xs font-medium text-[#14171A] hover:bg-[#E5E7EB]"
                >
                  <span>On sale</span>
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={handleResetFilters}
                className="ml-1 cursor-pointer text-xs font-medium text-[#0047AB] hover:underline"
              >
                Reset all
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="mt-8 rounded-lg bg-[#F4F5F7] px-6 py-16 text-center">
              <p className="text-base font-semibold text-[#14171A]">
                No products match your filters
              </p>
              <p className="mt-1 text-sm text-[#5B6470]">
                Remove a filter or try a broader search term.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 cursor-pointer rounded-md bg-[#14171A] px-4 py-2 text-sm font-medium text-white hover:bg-[#272C32]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>

      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 cursor-pointer bg-[#14171A]/40"
          />
          <div className="relative z-10 flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-base font-semibold text-[#14171A]">
                Filter products
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filter drawer"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#5B6470] hover:bg-[#F4F5F7]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <Sidebar
              filters={filters}
              hasActiveFilters={activeFilterCount > 0}
              onCategoryChange={handleCategoryChange}
              onPriceChange={handlePriceChange}
              onSaleChange={handleSaleChange}
              onResetFilters={handleResetFilters}
            />
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full cursor-pointer rounded-md bg-[#14171A] px-4 py-2.5 text-sm font-medium text-white"
            >
              Show {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
