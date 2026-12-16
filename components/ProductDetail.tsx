"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Minus, Plus, ShoppingCart } from "lucide-react";
import Stars from "./Stars";
import { useCart } from "@/lib/cart-context";
import { formatPrice, type Product } from "@/lib/products";

const BACKDROPS = ["bg-[#eef4fc]", "bg-[#f4f6f9]", "bg-[#e3edfa]"];

const REVIEWS = [
  { name: "Aarav S.", rating: 5, text: "Exactly as described and arrived quickly. Very happy with the quality." },
  { name: "Priya M.", rating: 4, text: "Great value for the price. Would buy again." },
  { name: "Daniel K.", rating: 4, text: "Solid build and looks even better in person." },
];

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [slide, setSlide] = useState(0);
  const [added, setAdded] = useState(false);

  const go = (d: number) => setSlide((s) => (s + d + BACKDROPS.length) % BACKDROPS.length);

  function add() {
    addItem(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-12 lg:py-12">
      <Link href="/" className="mb-6 inline-flex items-center gap-1 text-brand hover:underline">
        <ChevronLeft size={18} /> Back to products
      </Link>

      <div className="grid gap-8 rounded-2xl bg-white p-5 shadow-card sm:p-8 lg:grid-cols-2 lg:gap-14">
        {/* Image carousel */}
        <div>
          <div className={`relative aspect-square overflow-hidden rounded-xl ${BACKDROPS[slide]} transition-colors`} aria-roledescription="carousel" aria-label="Product images">
            <Image src={product.image} alt={`${product.title} – view ${slide + 1}`} fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-contain p-8" />
            <button onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white" type="button"><ChevronLeft size={20} /></button>
            <button onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white" type="button"><ChevronRight size={20} /></button>
          </div>
          <div className="mt-4 flex gap-3">
            {BACKDROPS.map((bg, i) => (
              <button
                key={i} onClick={() => setSlide(i)} type="button" aria-label={`Show image ${i + 1}`} aria-current={i === slide}
                className={`relative h-20 w-20 overflow-hidden rounded-lg border-2 ${bg} ${i === slide ? "border-brand" : "border-transparent"}`}
              >
                <Image src={product.image} alt="" fill sizes="80px" className="object-contain p-2" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold sm:text-4xl">{product.title}</h1>
          <div className="mt-3 flex items-center gap-3">
            <Stars rating={product.rating} size={20} />
            <span className="text-sm text-ink/70">{product.rating} · {product.reviewCount} reviews</span>
          </div>
          <p className="mt-4 text-3xl font-bold">{formatPrice(product.price)}</p>
          <p className="mt-4 text-lg leading-relaxed text-ink/85">{product.description}</p>

          <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
            <dt className="text-ink/60">Category</dt>
            <dd className="font-medium capitalize">{product.category}</dd>
            <dt className="text-ink/60">Brand</dt>
            <dd className="font-medium">{product.brand}</dd>
          </dl>

          <div className="mt-6">
            <span className="mb-2 block font-semibold" id="qty-label">Quantity</span>
            <div role="group" aria-labelledby="qty-label" className="inline-flex items-center rounded-lg border border-slate-300">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity" className="p-3 hover:bg-brand-soft disabled:opacity-40" type="button"><Minus size={18} /></button>
              <span className="w-12 text-center text-lg font-semibold" aria-live="polite">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity" className="p-3 hover:bg-brand-soft" type="button"><Plus size={18} /></button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={add} type="button" className="flex h-12 min-w-48 items-center justify-center gap-2 rounded-lg bg-brand px-8 text-lg font-semibold text-white hover:bg-brand-dark active:scale-[.98]">
              {added ? <><Check size={20} /> Added to cart</> : <><ShoppingCart size={20} /> Add to Cart</>}
            </button>
            <Link href="/cart" className="flex h-12 items-center rounded-lg border-2 border-brand px-6 font-semibold text-brand hover:bg-brand-soft">View cart</Link>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-8 rounded-2xl bg-white p-5 shadow-card sm:p-8" aria-labelledby="reviews-title">
        <h2 id="reviews-title" className="text-2xl font-bold">Customer reviews</h2>
        <ul className="mt-4 divide-y divide-slate-100">
          {REVIEWS.map((r) => (
            <li key={r.name} className="py-4">
              <div className="flex items-center gap-3"><span className="font-semibold">{r.name}</span><Stars rating={r.rating} size={14} /></div>
              <p className="mt-1 text-ink/80">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
