"use client";

import { RotateCcw } from "lucide-react";
import { BRANDS, CATEGORIES, PRICE_MAX, PRICE_MIN } from "@/lib/products";
import type { Filters } from "@/lib/filters";

interface Props {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
}

function Radio({ name, label, checked, onChange, light }: { name: string; label: string; checked: boolean; onChange: () => void; light?: boolean }) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 py-1.5">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={
          "flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 transition peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 " +
          (light
            ? "border-white/60 peer-checked:border-white peer-focus-visible:ring-white peer-focus-visible:ring-offset-brand [&>span]:peer-checked:scale-100 "
            : "border-slate-300 peer-checked:border-brand peer-focus-visible:ring-brand [&>span]:peer-checked:scale-100 ")
        }
      >
        <span className={"h-2.5 w-2.5 scale-0 rounded-full transition " + (light ? "bg-white" : "bg-brand")} />
      </span>
      <span className={checked ? (light ? "font-semibold" : "font-medium") : light ? "text-white/90" : "text-ink/80"}>{label}</span>
    </label>
  );
}

export default function FilterSidebar({ filters, onChange, onReset }: Props) {
  const { min, max } = filters;
  const pct = (v: number) => ((v - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const dirty = filters.category !== "all" || filters.brand !== "all" || min !== PRICE_MIN || max !== PRICE_MAX || filters.q;

  return (
    <aside className="space-y-6" aria-label="Product filters">
      <section className="rounded-2xl bg-brand p-6 text-white shadow-card">
        <div className="flex items-start justify-between">
          <h2 className="text-2xl font-bold">Filters</h2>
          {dirty && (
            <button onClick={onReset} className="flex items-center gap-1 rounded-md px-2 py-1 text-sm text-white/90 hover:bg-white/15" type="button">
              <RotateCcw size={14} /> Reset
            </button>
          )}
        </div>

        <fieldset className="mt-5">
          <legend className="mb-1 text-xl font-semibold">Category</legend>
          <Radio light name="category" label="All" checked={filters.category === "all"} onChange={() => onChange({ category: "all" })} />
          {CATEGORIES.map((c) => (
            <Radio light key={c.value} name="category" label={c.label} checked={filters.category === c.value} onChange={() => onChange({ category: c.value })} />
          ))}
        </fieldset>

        <div className="mt-7">
          <h3 className="mb-3 text-xl font-semibold">Price</h3>
          <div className="dual-range">
            <div className="track" />
            <div className="fill" style={{ left: `${pct(min)}%`, right: `${100 - pct(max)}%` }} />
            <input
              type="range" aria-label="Minimum price" min={PRICE_MIN} max={PRICE_MAX} step={10} value={min}
              onChange={(e) => onChange({ min: Math.min(+e.target.value, max) })}
              style={{ zIndex: min > PRICE_MAX - 50 ? 5 : 3 }}
            />
            <input
              type="range" aria-label="Maximum price" min={PRICE_MIN} max={PRICE_MAX} step={10} value={max}
              onChange={(e) => onChange({ max: Math.max(+e.target.value, min) })}
              style={{ zIndex: 4 }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[15px]">
            <span>{min}</span>
            <span>{max}</span>
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-card">
        <fieldset>
          <legend className="mb-2 text-xl font-bold">Brand</legend>
          <Radio name="brand" label="All" checked={filters.brand === "all"} onChange={() => onChange({ brand: "all" })} />
          {BRANDS.map((b) => (
            <Radio key={b} name="brand" label={b} checked={filters.brand === b} onChange={() => onChange({ brand: b })} />
          ))}
        </fieldset>

        <div className="mt-6">
          <label htmlFor="max-price" className="mb-2 block text-xl font-bold">Price</label>
          <input
            id="max-price" type="number" min={PRICE_MIN} max={PRICE_MAX} step={10} value={max}
            onChange={(e) => {
              const v = Math.max(PRICE_MIN, Math.min(PRICE_MAX, Number(e.target.value) || 0));
              onChange({ max: v, min: Math.min(min, v) });
            }}
            className="h-11 w-full rounded-lg border border-slate-300 px-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
          />
          <p className="mt-1 text-xs text-ink/60">Maximum price (0–{PRICE_MAX})</p>
        </div>
      </section>
    </aside>
  );
}
