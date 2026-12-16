"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice, getProduct } from "@/lib/products";

const SHIPPING_FREE_OVER = 100;
const SHIPPING_FEE = 9;

export default function CartPage() {
  const { items, ready, setQuantity, removeItem, clear } = useCart();

  const lines = items.flatMap((i) => {
    const product = getProduct(i.id);
    return product ? [{ product, quantity: i.quantity }] : [];
  });
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= SHIPPING_FREE_OVER ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  if (!ready) return <div className="mx-auto max-w-7xl px-6 py-12 text-ink/60">Loading cart…</div>;

  if (lines.length === 0)
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
        <ShoppingBag size={56} className="text-brand" />
        <h1 className="mt-4 text-3xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-ink/70">Looks like you haven’t added anything yet.</p>
        <Link href="/" className="mt-6 rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">Continue shopping</Link>
      </div>
    );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-12 lg:py-12">
      <div className="mb-6 flex items-end justify-between">
        <h1 className="text-3xl font-bold lg:text-4xl">Shopping Cart</h1>
        <button onClick={clear} type="button" className="text-sm text-ink/60 hover:text-red-600 hover:underline">Clear cart</button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {lines.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-4 rounded-2xl bg-white p-4 shadow-card sm:gap-6 sm:p-5">
              <Link href={`/product/${product.id}`} className="relative h-24 w-24 shrink-0 rounded-xl bg-brand-soft sm:h-28 sm:w-28">
                <Image src={product.image} alt={product.title} fill sizes="112px" className="object-contain p-2" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link href={`/product/${product.id}`} className="text-lg font-semibold hover:underline">{product.title}</Link>
                    <p className="text-sm capitalize text-ink/60">{product.category} · {formatPrice(product.price)} each</p>
                  </div>
                  <p className="text-lg font-bold">{formatPrice(product.price * quantity)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="inline-flex items-center rounded-lg border border-slate-300">
                    <button onClick={() => setQuantity(product.id, quantity - 1)} aria-label={`Decrease quantity of ${product.title}`} className="p-2 hover:bg-brand-soft" type="button"><Minus size={16} /></button>
                    <span className="w-10 text-center font-semibold" aria-live="polite">{quantity}</span>
                    <button onClick={() => setQuantity(product.id, quantity + 1)} aria-label={`Increase quantity of ${product.title}`} className="p-2 hover:bg-brand-soft" type="button"><Plus size={16} /></button>
                  </div>
                  <button onClick={() => removeItem(product.id)} className="flex items-center gap-1.5 text-sm text-red-600 hover:underline" type="button">
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl bg-brand p-6 text-white shadow-card lg:sticky lg:top-6" aria-label="Order summary">
          <h2 className="text-2xl font-bold">Order Summary</h2>
          <dl className="mt-5 space-y-3">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
            <div className="flex justify-between border-t border-white/30 pt-3 text-xl font-bold"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
          </dl>
          {shipping > 0 && <p className="mt-3 text-sm text-white/80">Add {formatPrice(SHIPPING_FREE_OVER - subtotal)} more for free shipping.</p>}
          <button type="button" className="mt-6 h-12 w-full rounded-lg bg-navy font-semibold hover:bg-navy-deep" onClick={() => alert("Checkout is outside the scope of this assignment.")}>
            Checkout
          </button>
          <Link href="/" className="mt-3 block text-center text-sm text-white/90 hover:underline">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
