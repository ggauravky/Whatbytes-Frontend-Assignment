"use client";

import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { Sidebar } from "@/components/Sidebar";
import { products } from "@/data/products";
import {
  filterProducts,
  parseFilters,
  updateUrlFilters,
  type CategoryFilter,
} from "@/utils/filters";

export function Storefront() {
  const searchParams = useSearchParams();
  const filters = parseFilters(searchParams);
  const filteredProducts = filterProducts(products, filters);

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.category !== "All" ||
    filters.maxPrice !== null;

  function handleCategoryChange(category: CategoryFilter) {
    updateUrlFilters({ ...filters, category }, "push");
  }

  function handlePriceChange(
    maxPrice: number | null,
    mode: "push" | "replace" = "replace",
  ) {
    updateUrlFilters({ ...filters, maxPrice }, mode);
  }

  function handleResetFilters() {
    updateUrlFilters({ search: "", category: "All", maxPrice: null }, "push");
  }

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-start lg:gap-8">
      <Sidebar
        category={filters.category}
        maxPrice={filters.maxPrice}
        hasActiveFilters={hasActiveFilters}
        onCategoryChange={handleCategoryChange}
        onPriceChange={handlePriceChange}
        onResetFilters={handleResetFilters}
      />

      <section className="flex-1">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-[#1C4166]">
            Product Listing
          </h1>
          <p className="text-xs font-medium text-slate-500">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-10 text-center shadow-sm">
            <p className="text-base font-semibold text-[#1C4166]">
              No products found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try adjusting your search or filter criteria.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 cursor-pointer rounded-lg bg-[#0758A8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#054A8F]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
