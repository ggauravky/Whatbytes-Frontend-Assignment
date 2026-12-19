"use client";

import { useEffect, useState } from "react";
import { CATEGORIES } from "@/data/products";
import {
  PRICE_INPUT_MAX,
  SLIDER_MAX,
  SLIDER_MIN,
  type CategoryFilter,
} from "@/utils/filters";
import { formatPrice } from "@/utils/format";

interface SidebarProps {
  category: CategoryFilter;
  maxPrice: number | null;
  hasActiveFilters: boolean;
  onCategoryChange: (category: CategoryFilter) => void;
  onPriceChange: (maxPrice: number | null, mode?: "push" | "replace") => void;
  onResetFilters: () => void;
}

export function Sidebar({
  category,
  maxPrice,
  hasActiveFilters,
  onCategoryChange,
  onPriceChange,
  onResetFilters,
}: SidebarProps) {
  const [priceDraft, setPriceDraft] = useState<string | null>(null);

  useEffect(() => {
    const clearDraft = () => setPriceDraft(null);
    window.addEventListener("popstate", clearDraft);
    return () => window.removeEventListener("popstate", clearDraft);
  }, []);

  const sliderValue =
    maxPrice === null ? SLIDER_MAX : Math.min(maxPrice, SLIDER_MAX);
  const sliderPercent = (sliderValue / SLIDER_MAX) * 100;
  const priceInputValue = priceDraft ?? String(maxPrice ?? PRICE_INPUT_MAX);

  function handleSliderChange(nextValue: number) {
    setPriceDraft(null);
    onPriceChange(nextValue, "replace");
  }

  function handlePriceInputChange(rawValue: string) {
    setPriceDraft(rawValue);

    if (rawValue.trim() === "") {
      onPriceChange(null, "replace");
      return;
    }

    const parsed = Number(rawValue);
    if (!Number.isFinite(parsed) || parsed < SLIDER_MIN) {
      return;
    }

    const clamped = Math.min(Math.round(parsed), PRICE_INPUT_MAX);
    onPriceChange(clamped === PRICE_INPUT_MAX ? null : clamped, "replace");
  }

  return (
    <aside className="w-full shrink-0 space-y-5 md:w-60 lg:w-64">
      <div className="rounded-2xl bg-[#0758A8] p-5 text-white shadow-md ring-1 ring-black/5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-tight">Filters</h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="cursor-pointer rounded-md bg-white/15 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/25"
            >
              Reset
            </button>
          )}
        </div>

        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">Category</legend>
          <div className="mt-2 space-y-1">
            {CATEGORIES.map((item) => (
              <label
                key={item}
                className="-mx-2 flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-white/95 transition-colors hover:bg-white/10"
              >
                <input
                  type="radio"
                  name="filter-category"
                  value={item}
                  checked={category === item}
                  onChange={() => onCategoryChange(item)}
                  className="peer sr-only"
                />
                <span className="h-3.5 w-3.5 rounded-full border border-white/80 bg-transparent peer-checked:border-[4px] peer-checked:border-white peer-checked:bg-[#0758A8] peer-focus-visible:ring-2 peer-focus-visible:ring-white/70" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="price-range"
              className="text-sm font-semibold"
            >
              Price
            </label>
            <span className="rounded-md bg-white/15 px-2 py-0.5 text-xs font-semibold tabular-nums">
              {maxPrice === null ? `Up to ${formatPrice(SLIDER_MAX)}` : formatPrice(maxPrice)}
            </span>
          </div>
          <input
            id="price-range"
            type="range"
            min={SLIDER_MIN}
            max={SLIDER_MAX}
            value={sliderValue}
            onChange={(e) => handleSliderChange(Number(e.target.value))}
            style={{
              background: `linear-gradient(to right, #ffffff ${sliderPercent}%, rgba(255, 255, 255, 0.35) ${sliderPercent}%)`,
            }}
            className="price-slider mt-3"
          />
          <div className="mt-1.5 flex items-center justify-between text-xs text-white/85 tabular-nums">
            <span>{formatPrice(SLIDER_MIN)}</span>
            <span>{formatPrice(SLIDER_MAX)}</span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <fieldset>
          <legend className="text-lg font-bold text-[#1C4166]">Category</legend>
          <div className="mt-2.5 space-y-1">
            {CATEGORIES.map((item) => (
              <label
                key={item}
                className="-mx-2 flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-50"
              >
                <input
                  type="radio"
                  name="secondary-category"
                  value={item}
                  checked={category === item}
                  onChange={() => onCategoryChange(item)}
                  className="peer sr-only"
                />
                <span className="h-3.5 w-3.5 rounded-full border border-slate-300 bg-white peer-checked:border-[5px] peer-checked:border-[#0758A8] peer-focus-visible:ring-2 peer-focus-visible:ring-[#0758A8]/40" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-5">
          <label
            htmlFor="price-input"
            className="block text-sm font-bold text-[#1C4166]"
          >
            Price
          </label>
          <div className="relative mt-2.5">
            <span
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400"
              aria-hidden="true"
            >
              $
            </span>
            <input
              id="price-input"
              type="number"
              min={SLIDER_MIN}
              max={PRICE_INPUT_MAX}
              value={priceInputValue}
              onChange={(e) => handlePriceInputChange(e.target.value)}
              onBlur={() => setPriceDraft(null)}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-7 pr-3 text-sm tabular-nums text-slate-800 transition-colors focus:border-[#0758A8] focus:outline-none focus:ring-2 focus:ring-[#0758A8]/15"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
