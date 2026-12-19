"use client";

import { useEffect, useState } from "react";
import { CATEGORIES, products } from "@/data/products";
import {
  PRICE_MAX,
  PRICE_MIN,
  type CategoryFilter,
  type FilterState,
} from "@/utils/filters";
import { formatPrice } from "@/utils/format";

interface SidebarProps {
  filters: FilterState;
  hasActiveFilters: boolean;
  onCategoryChange: (category: CategoryFilter) => void;
  onPriceChange: (maxPrice: number | null) => void;
  onSaleChange: (onSale: boolean) => void;
  onResetFilters: () => void;
}

const CATEGORY_COUNTS: Record<string, number> = CATEGORIES.reduce<
  Record<string, number>
>((acc, cat) => {
  acc[cat] =
    cat === "All"
      ? products.length
      : products.filter((p) => p.category === cat).length;
  return acc;
}, {});

export function Sidebar({
  filters,
  hasActiveFilters,
  onCategoryChange,
  onPriceChange,
  onSaleChange,
  onResetFilters,
}: SidebarProps) {
  const [priceDraft, setPriceDraft] = useState<string | null>(null);

  useEffect(() => {
    const clearDraft = () => setPriceDraft(null);
    window.addEventListener("popstate", clearDraft);
    return () => window.removeEventListener("popstate", clearDraft);
  }, []);

  const currentMax = filters.maxPrice ?? PRICE_MAX;
  const sliderPercent = ((currentMax - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const priceInputValue = priceDraft ?? String(currentMax);

  function handleSliderChange(nextValue: number) {
    setPriceDraft(null);
    onPriceChange(nextValue >= PRICE_MAX ? null : nextValue);
  }

  function handlePriceInputChange(rawValue: string) {
    setPriceDraft(rawValue);

    if (rawValue.trim() === "") {
      onPriceChange(null);
      return;
    }

    const parsed = Number(rawValue);
    if (!Number.isFinite(parsed) || parsed < PRICE_MIN) return;

    const clamped = Math.min(Math.round(parsed), PRICE_MAX);
    onPriceChange(clamped >= PRICE_MAX ? null : clamped);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
        <h2 className="text-sm font-semibold text-[#14171A]">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="cursor-pointer text-xs font-medium text-[#0047AB] hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <fieldset className="border-b border-[#E5E7EB] pb-6">
        <legend className="text-sm font-medium text-[#14171A]">Category</legend>
        <div className="mt-3 space-y-1">
          {CATEGORIES.map((item) => {
            const active = filters.category === item;
            return (
              <label
                key={item}
                className={`-mx-2 flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-sm transition-colors ${
                  active
                    ? "bg-[#F4F5F7] font-medium text-[#0047AB]"
                    : "text-[#5B6470] hover:bg-[#F4F5F7] hover:text-[#14171A]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="sidebar-category"
                    value={item}
                    checked={active}
                    onChange={() => onCategoryChange(item)}
                    className="peer sr-only"
                  />
                  <span
                    className={`h-3.5 w-3.5 rounded-full border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#0047AB]/30 ${
                      active
                        ? "border-[4px] border-[#0047AB] bg-white"
                        : "border-[#CBD5E1] bg-white"
                    }`}
                  />
                  <span>{item}</span>
                </span>
                <span className="text-xs tabular-nums text-[#5B6470]">
                  {CATEGORY_COUNTS[item]}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="border-b border-[#E5E7EB] pb-6">
        <div className="flex items-center justify-between">
          <label
            htmlFor="price-range"
            className="text-sm font-medium text-[#14171A]"
          >
            Max price
          </label>
          <span className="text-xs font-medium tabular-nums text-[#14171A]">
            {formatPrice(currentMax)}
          </span>
        </div>

        <input
          id="price-range"
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={1}
          value={currentMax}
          onChange={(e) => handleSliderChange(Number(e.target.value))}
          style={{
            background: `linear-gradient(to right, #0047AB ${sliderPercent}%, #E5E7EB ${sliderPercent}%)`,
          }}
          className="price-slider mt-3"
        />

        <div className="mt-2 flex items-center justify-between text-xs tabular-nums text-[#5B6470]">
          <span>{formatPrice(PRICE_MIN)}</span>
          <span>{formatPrice(PRICE_MAX)}</span>
        </div>

        <div className="relative mt-3">
          <span
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#5B6470]"
            aria-hidden="true"
          >
            $
          </span>
          <input
            id="price-input"
            type="number"
            min={PRICE_MIN}
            max={PRICE_MAX}
            value={priceInputValue}
            onChange={(e) => handlePriceInputChange(e.target.value)}
            onBlur={() => setPriceDraft(null)}
            aria-label="Maximum price in dollars"
            className="w-full rounded-md border border-[#E5E7EB] bg-white py-2 pl-7 pr-3 text-sm tabular-nums text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
          />
        </div>
      </div>

      <div>
        <label className="flex cursor-pointer items-center justify-between text-sm text-[#14171A]">
          <span className="font-medium">On sale only</span>
          <input
            type="checkbox"
            checked={filters.onSale}
            onChange={(e) => onSaleChange(e.target.checked)}
            className="h-4 w-4 cursor-pointer rounded border-[#E5E7EB] accent-[#0047AB]"
          />
        </label>
        <p className="mt-1 text-xs text-[#5B6470]">
          Show items with active price reductions.
        </p>
      </div>
    </div>
  );
}
