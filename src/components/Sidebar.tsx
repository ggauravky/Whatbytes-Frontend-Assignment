import { CATEGORIES } from "@/data/products";

export function Sidebar() {
  return (
    <aside className="w-full shrink-0 space-y-5 md:w-56 lg:w-64">
      <div className="rounded-xl bg-[#0758A8] p-5 text-white shadow-sm">
        <h2 className="text-xl font-semibold tracking-tight">Filters</h2>

        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">Category</legend>
          <div className="mt-2.5 space-y-2">
            {CATEGORIES.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-white/95"
              >
                <input
                  type="radio"
                  name="filter-category"
                  value={category}
                  defaultChecked={category === "All"}
                  className="peer sr-only"
                />
                <span className="h-3.5 w-3.5 rounded-full border border-white/80 bg-transparent peer-checked:border-[4px] peer-checked:border-white peer-checked:bg-[#0758A8] peer-focus-visible:ring-2 peer-focus-visible:ring-white/70" />
                <span>{category}</span>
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
            min={0}
            max={1000}
            defaultValue={1000}
            className="price-slider mt-3"
          />
          <div className="mt-1.5 flex items-center justify-between text-xs text-white/90">
            <span>0</span>
            <span>1000</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200/70 bg-white p-5 shadow-sm">
        <fieldset>
          <legend className="text-lg font-bold text-[#1C4166]">Category</legend>
          <div className="mt-3 space-y-2.5">
            {CATEGORIES.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  name="secondary-category"
                  value={category}
                  defaultChecked={category === "All"}
                  className="peer sr-only"
                />
                <span className="h-3.5 w-3.5 rounded-full border border-slate-300 bg-white peer-checked:border-[5px] peer-checked:border-[#0758A8] peer-focus-visible:ring-2 peer-focus-visible:ring-[#0758A8]/40" />
                <span>{category}</span>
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
            min={0}
            max={5000}
            defaultValue={5000}
            className="mt-2.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0758A8] focus:outline-none"
          />
        </div>
      </div>
    </aside>
  );
}
