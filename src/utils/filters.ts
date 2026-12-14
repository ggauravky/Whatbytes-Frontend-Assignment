import { CATEGORIES } from "@/data/products";
import type { Product, ProductCategory } from "@/types";

export type CategoryFilter = "All" | ProductCategory;

export interface FilterState {
  search: string;
  category: CategoryFilter;
  maxPrice: number | null;
}

export const SLIDER_MIN = 0;
export const SLIDER_MAX = 1000;
export const PRICE_INPUT_MAX = 5000;

const validCategories = new Set<string>(CATEGORIES);

export function parseCategory(
  value: string | null | undefined,
): CategoryFilter {
  if (value && validCategories.has(value)) {
    return value as CategoryFilter;
  }
  return "All";
}

export function parseMaxPrice(
  value: string | null | undefined,
): number | null {
  if (value === null || value === undefined || value.trim() === "") {
    return null;
  }
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < SLIDER_MIN) {
    return null;
  }
  return Math.min(Math.round(parsed), PRICE_INPUT_MAX);
}

export function parseFilters(
  params: Pick<URLSearchParams, "get">,
): FilterState {
  return {
    search: params.get("search") ?? "",
    category: parseCategory(params.get("category")),
    maxPrice: parseMaxPrice(params.get("maxPrice")),
  };
}

export function buildFilterUrl(filters: FilterState): string {
  const params = new URLSearchParams();
  const trimmedSearch = filters.search.trim();

  if (trimmedSearch) {
    params.set("search", trimmedSearch);
  }
  if (filters.category !== "All") {
    params.set("category", filters.category);
  }
  if (filters.maxPrice !== null) {
    params.set("maxPrice", String(filters.maxPrice));
  }

  const query = params.toString();
  return query ? `/?${query}` : "/";
}

export function updateUrlFilters(
  filters: FilterState,
  mode: "push" | "replace" = "replace",
): void {
  const nextUrl = buildFilterUrl(filters);
  if (mode === "push") {
    window.history.pushState(null, "", nextUrl);
  } else {
    window.history.replaceState(null, "", nextUrl);
  }
}

export function filterProducts(
  items: Product[],
  filters: FilterState,
): Product[] {
  const query = filters.search.trim().toLowerCase();

  return items.filter((product) => {
    if (filters.category !== "All" && product.category !== filters.category) {
      return false;
    }
    if (filters.maxPrice !== null && product.price > filters.maxPrice) {
      return false;
    }
    if (query && !product.name.toLowerCase().includes(query)) {
      return false;
    }
    return true;
  });
}
