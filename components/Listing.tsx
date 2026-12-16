"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import FilterSidebar from "./FilterSidebar";
import ProductCard from "./ProductCard";
import { applyFilters, parseFilters, toQueryString, type Filters } from "@/lib/filters";

export default function Listing() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const filters = useMemo(() => parseFilters(params), [params]);
  const products = useMemo(() => applyFilters(filters), [filters]);

  const update = useCallback(
    (patch: Partial<Filters>) => {
      const qs = toQueryString({ ...filters, ...patch });
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [filters, pathname, router],
  );

  const reset = useCallback(() => router.replace(pathname, { scroll: false }), [pathname, router]);

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[272px_1fr] lg:gap-10 lg:px-12 lg:py-12">
      <FilterSidebar filters={filters} onChange={update} onReset={reset} />

      <section aria-labelledby="listing-title">
        <h1 id="listing-title" className="mb-5 text-3xl font-bold lg:text-4xl">Product Listing</h1>
        {filters.q && (
          <p className="mb-4 text-ink/70" aria-live="polite">
            {products.length} result{products.length === 1 ? "" : "s"} for “{filters.q}”
          </p>
        )}

        {products.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl bg-white px-6 py-16 text-center shadow-card" role="status">
            <SearchX size={44} className="text-brand" />
            <h2 className="mt-4 text-xl font-semibold">No products found</h2>
            <p className="mt-1 max-w-sm text-ink/70">Try a different search term or adjust the category, brand and price filters.</p>
            <button onClick={reset} className="mt-6 rounded-lg bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark" type="button">
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </div>
  );
}
