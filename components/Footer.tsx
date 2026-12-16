import Link from "next/link";
import { CATEGORIES } from "@/lib/products";

const Facebook = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z" /></svg>
);
const Twitter = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><path d="M22 5.9c-.7.3-1.5.5-2.4.6.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7C8.4 8.7 5.4 7.1 3.4 4.6c-1.1 1.9-.5 4.2 1.2 5.4-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.300 4.1-.6.2-1.2.2-1.9.1.5 1.600 2 2.8 3.8 2.8A8.3 8.3 0 0 1 2 18.2 11.7 11.7 0 0 0 8.3 20c7.600 0 11.8-6.300 11.8-11.8v-.5c.8-.6 1.5-1.300 1.9-1.8z" /></svg>
);
const Instagram = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>
);

const socials = [
  { label: "Facebook", icon: <Facebook /> },
  { label: "Twitter", icon: <Twitter /> },
  { label: "Instagram", icon: <Instagram /> },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-12">
        <div>
          <h2 className="mb-5 text-xl font-semibold">Filters</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-white/90">
            <li><Link href="/" className="hover:underline">All</Link></li>
            {CATEGORIES.map((c) => (
              <li key={c.value}>
                <Link href={`/?category=${c.value}`} className="hover:underline">{c.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-5 text-xl font-semibold">About Us</h2>
          <ul className="space-y-3 text-white/90">
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-5 text-xl font-semibold">Follow Us</h2>
          <ul className="flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href="#"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand transition hover:bg-white hover:text-brand"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-8 text-sm text-white/80 sm:px-6 lg:px-12">
        © {new Date().getFullYear()} WhatBytes Store. All rights reserved.
      </div>
    </footer>
  );
}
