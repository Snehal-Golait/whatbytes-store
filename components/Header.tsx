"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { count, ready } = useCart();
  const urlQuery = params.get("q") ?? "";
  const [value, setValue] = useState(urlQuery);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // keep the box in sync when the URL changes (back/forward, reset filters)
  useEffect(() => setValue(urlQuery), [urlQuery]);

  function onChange(next: string) {
    setValue(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const sp = new URLSearchParams(pathname === "/" ? params.toString() : "");
      if (next.trim()) sp.set("q", next);
      else sp.delete("q");
      const qs = sp.toString();
      const url = qs ? `/?${qs}` : "/";
      pathname === "/" ? router.replace(url, { scroll: false }) : router.push(url);
    }, 200);
  }

  return (
    <header className="bg-brand text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-4 sm:px-6 lg:px-12 lg:py-5">
        <Link href="/" className="text-3xl font-bold tracking-tight lg:text-4xl" aria-label="WhatBytes home">
          Logo
        </Link>

        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="order-3 w-full sm:order-none sm:ml-6 sm:w-auto sm:flex-1 lg:ml-[7%] lg:max-w-[480px]"
        >
          <label className="relative block">
            <span className="sr-only">Search for products</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-90" size={20} />
            <input
              type="search"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Search for products..."
              className="h-12 w-full rounded-xl border border-white/50 bg-transparent pl-12 pr-4 text-[15px] text-white placeholder:text-white/90 outline-none transition focus:border-white focus:bg-white/10 [&::-webkit-search-cancel-button]:hidden"
            />
          </label>
        </form>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/cart"
            className="relative flex h-12 items-center gap-2.5 rounded-xl bg-navy px-5 font-semibold transition hover:bg-navy-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ShoppingCart size={20} />
            Cart
            {ready && count > 0 && (
              <span
                aria-label={`${count} items in cart`}
                className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-brand shadow"
              >
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            aria-label="Profile"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
          >
            <User size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
