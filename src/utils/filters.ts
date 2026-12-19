import { CATEGORIES, MAX_CATALOG_PRICE } from "@/data/products";
import type { Product, ProductCategory } from "@/types";

export type CategoryFilter = "All" | ProductCategory;
export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating-desc";

export interface FilterState {
  search: string;
  category: CategoryFilter;
  maxPrice: number | null;
  sort: SortOption;
  onSale: boolean;
}

export const PRICE_MIN = 0;
export const PRICE_MAX = MAX_CATALOG_PRICE;

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to high" },
  { value: "price-desc", label: "Price: High to low" },
  { value: "rating-desc", label: "Top rated" },
];

const validCategories = new Set<string>(CATEGORIES);
const validSorts = new Set<string>(SORT_OPTIONS.map((opt) => opt.value));

export function parseCategory(
  value: string | null | undefined,
): CategoryFilter {
  if (value && validCategories.has(value)) {
    return value as CategoryFilter;
  }
  return "All";
}

export function parseSort(value: string | null | undefined): SortOption {
  if (value && validSorts.has(value)) {
    return value as SortOption;
  }
  return "featured";
}

export function parseMaxPrice(
  value: string | null | undefined,
): number | null {
  if (value === null || value === undefined || value.trim() === "") {
    return null;
  }
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < PRICE_MIN) {
    return null;
  }
  const clamped = Math.min(Math.round(parsed), PRICE_MAX);
  return clamped >= PRICE_MAX ? null : clamped;
}

export function parseFilters(
  params: Pick<URLSearchParams, "get">,
): FilterState {
  return {
    search: params.get("search") ?? "",
    category: parseCategory(params.get("category")),
    maxPrice: parseMaxPrice(params.get("maxPrice")),
    sort: parseSort(params.get("sort")),
    onSale: params.get("sale") === "1",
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
  if (filters.sort !== "featured") {
    params.set("sort", filters.sort);
  }
  if (filters.onSale) {
    params.set("sale", "1");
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

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.search.trim()) count++;
  if (filters.category !== "All") count++;
  if (filters.maxPrice !== null) count++;
  if (filters.onSale) count++;
  return count;
}

export function filterProducts(
  items: Product[],
  filters: FilterState,
): Product[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = items.filter((product) => {
    if (filters.category !== "All" && product.category !== filters.category) {
      return false;
    }
    if (filters.maxPrice !== null && product.price > filters.maxPrice) {
      return false;
    }
    if (filters.onSale && !product.originalPrice) {
      return false;
    }
    if (
      query &&
      !product.name.toLowerCase().includes(query) &&
      !product.category.toLowerCase().includes(query)
    ) {
      return false;
    }
    return true;
  });

  switch (filters.sort) {
    case "price-asc":
      return [...filtered].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...filtered].sort((a, b) => b.price - a.price);
    case "rating-desc":
      return [...filtered].sort((a, b) => b.rating - a.rating);
    default:
      return [...filtered].sort(
        (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
      );
  }
}
