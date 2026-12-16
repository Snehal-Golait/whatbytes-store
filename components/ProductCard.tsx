"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import Stars from "./Stars";
import { useCart } from "@/lib/cart-context";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function add() {
    addItem(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  const button = (
    <button
      type="button"
      onClick={add}
      className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand font-semibold text-white transition hover:bg-brand-dark active:scale-[.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      {added ? (<><Check size={18} /> Added</>) : "Add to Cart"}
    </button>
  );

  if (product.featured) {
    return (
      <article className="rounded-2xl bg-white p-5 shadow-card sm:col-span-2 sm:p-6">
        <div className="grid h-full items-center gap-5 sm:grid-cols-2">
          <Link href={`/product/${product.id}`} className="relative block aspect-[4/3] w-full sm:aspect-[3/4] sm:max-h-[420px]">
            <Image src={product.image} alt={product.title} fill sizes="(min-width:1024px) 20vw, 50vw" className="object-contain" />
          </Link>
          <div className="flex flex-col">
            <h3 className="text-2xl font-bold sm:text-3xl">
              <Link href={`/product/${product.id}`} className="hover:underline">{product.title}</Link>
            </h3>
            <p className="mt-2 text-2xl font-bold">{formatPrice(product.price)}</p>
            <div className="mt-2 flex items-center gap-2"><Stars rating={product.rating} size={18} /></div>
            <p className="mt-4 text-[17px] leading-snug text-ink/90">{product.description}</p>
            <dl className="mt-4 space-y-1 text-ink/90">
              <dt>Category</dt>
              <dd className="capitalize">{product.category}</dd>
            </dl>
            <div className="mt-5 sm:mt-auto sm:pt-5 sm:self-end sm:w-3/4">{button}</div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col rounded-2xl bg-white p-4 shadow-card transition hover:shadow-lg">
      <Link href={`/product/${product.id}`} className="relative block aspect-[4/3] w-full">
        <Image src={product.image} alt={product.title} fill sizes="(min-width:1024px) 20vw, (min-width:640px) 40vw, 90vw" className="object-contain p-2" />
      </Link>
      <h3 className="mt-3 text-lg font-semibold leading-snug">
        <Link href={`/product/${product.id}`} className="hover:underline">{product.title}</Link>
      </h3>
      <div className="mt-1 flex items-center justify-between">
        <p className="text-lg font-semibold">{formatPrice(product.price)}</p>
        <Stars rating={product.rating} size={14} />
      </div>
      <div className="mt-auto pt-3">{button}</div>
    </article>
  );
}
