import { PRICE_MAX, PRICE_MIN, PRODUCTS, CATEGORIES, BRANDS, type Category, type Product } from "./products";

export interface Filters {
  category: Category | "all";
  brand: string | "all";
  min: number;
  max: number;
  q: string;
}

const clamp = (n: number) => Math.min(PRICE_MAX, Math.max(PRICE_MIN, n));

/** Parse URL search params, e.g. ?category=electronics&price=0-500&brand=Nova&q=watch */
export function parseFilters(sp: { get(name: string): string | null }): Filters {
  const cat = (sp.get("category") ?? "").toLowerCase();
  const category = CATEGORIES.some((c) => c.value === cat) ? (cat as Category) : "all";

  const brandRaw = sp.get("brand") ?? "";
  const brand = BRANDS.find((b) => b.toLowerCase() === brandRaw.toLowerCase()) ?? "all";

  let min = PRICE_MIN;
  let max = PRICE_MAX;
  const price = sp.get("price");
  const m = price?.match(/^(\d+)-(\d+)$/);
  if (m) {
    min = clamp(+m[1]);
    max = clamp(+m[2]);
    if (min > max) [min, max] = [max, min];
  }
  return { category, brand, min, max, q: (sp.get("q") ?? "").trim() };
}

/** Serialise filters back to a query string (defaults are omitted). */
export function toQueryString(f: Filters): string {
  const sp = new URLSearchParams();
  if (f.category !== "all") sp.set("category", f.category);
  if (f.brand !== "all") sp.set("brand", f.brand);
  if (f.min !== PRICE_MIN || f.max !== PRICE_MAX) sp.set("price", `${f.min}-${f.max}`);
  if (f.q) sp.set("q", f.q);
  return sp.toString();
}

export function applyFilters(f: Filters, products: Product[] = PRODUCTS): Product[] {
  const q = f.q.toLowerCase();
  return products.filter(
    (p) =>
      (f.category === "all" || p.category === f.category) &&
      (f.brand === "all" || p.brand === f.brand) &&
      p.price >= f.min &&
      p.price <= f.max &&
      (!q || p.title.toLowerCase().includes(q) || p.category.includes(q) || p.brand.toLowerCase().includes(q)),
  );
}
