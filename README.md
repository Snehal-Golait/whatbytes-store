# WhatBytes Store – Frontend Assignment

A responsive e-commerce storefront built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS**.

**Live demo:** https://whatbytes-store-git-master-snehal-golaits-projects.vercel.app/
**Repository:** https://github.com/Snehal-Golait/whatbytes-store

## Features

| Page | Route | What it does |
| --- | --- | --- |
| Product listing | `/` | Header with search + cart badge, filter sidebar, responsive grid (3 / 2 / 1 columns), footer |
| Product detail | `/product/[id]` | Image carousel with thumbnails, price, description, category, quantity selector, add to cart, reviews |
| Cart (bonus) | `/cart` | Quantity controls, remove item, clear cart, price summary |

**Logic**
- Category, brand and price-range filtering (dual-handle slider + max-price input)
- Case-insensitive search across title, category and brand (debounced)
- **URL-based filters**, e.g. `/?category=electronics&price=0-500&brand=Nova&q=watch` — shareable, and works with back/forward
- Cart state with **React Context + useReducer**, persisted to **localStorage** (hydrated after mount to avoid SSR mismatches)
- Dynamic routing with static generation (`generateStaticParams`) and a custom 404
- Conditional rendering: "No products found" state and empty-cart state
- Accessible controls (labelled radios/sliders, focus rings, `aria-live` quantities)

## Tech stack
Next.js 15 · React 19 · TypeScript · Tailwind CSS 3 · lucide-react · self-hosted Inter font

## Getting started
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Project structure
```
app/            routes (/, /product/[id], /cart) and layout
components/     Header, Footer, FilterSidebar, Listing, ProductCard, ProductDetail, Stars
lib/            products data, filter parsing/logic, cart context
public/products product illustrations (SVG)
```

## Notes
- Product images are original SVG illustrations so the project has no external image dependencies.
- The assignment's reference mockup has only three categories, so the backpack is filed under **Home** to keep every category populated.
- The brand filter (optional in the brief) is placed in the white card shown in the mockup.
