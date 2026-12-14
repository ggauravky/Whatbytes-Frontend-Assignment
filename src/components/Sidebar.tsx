"use client";

import { useEffect, useState } from "react";
import { CATEGORIES } from "@/data/products";
import {
  PRICE_INPUT_MAX,
  SLIDER_MAX,
  SLIDER_MIN,
  type CategoryFilter,
} from "@/utils/filters";

interface SidebarProps {
  category: CategoryFilter;
  maxPrice: number | null;
  onCategoryChange: (category: CategoryFilter) => void;
  onPriceChange: (maxPrice: number | null, mode?: "push" | "replace") => void;
}

export function Sidebar({
  category,
  maxPrice,
  onCategoryChange,
  onPriceChange,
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
    <aside className="w-full shrink-0 space-y-5 md:w-56 lg:w-64">
      <div className="rounded-xl bg-[#0758A8] p-5 text-white shadow-sm">
        <h2 className="text-xl font-semibold tracking-tight">Filters</h2>

        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">Category</legend>
          <div className="mt-2.5 space-y-2">
            {CATEGORIES.map((item) => (
              <label
                key={item}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-white/95"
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
          <label
            htmlFor="price-range"
            className="block text-sm font-semibold"
          >
            Price
          </label>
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
          <div className="mt-1.5 flex items-center justify-between text-xs text-white/90">
            <span>{SLIDER_MIN}</span>
            <span>{SLIDER_MAX}</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200/70 bg-white p-5 shadow-sm">
        <fieldset>
          <legend className="text-lg font-bold text-[#1C4166]">Category</legend>
          <div className="mt-3 space-y-2.5">
            {CATEGORIES.map((item) => (
              <label
                key={item}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"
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
          <input
            id="price-input"
            type="number"
            min={SLIDER_MIN}
            max={PRICE_INPUT_MAX}
            value={priceInputValue}
            onChange={(e) => handlePriceInputChange(e.target.value)}
            onBlur={() => setPriceDraft(null)}
            className="mt-2.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0758A8] focus:outline-none"
          />
        </div>
      </div>
    </aside>
  );
}
