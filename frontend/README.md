# Aeris PDP — Frontend Coding Test

Product Detail Page built with **Next.js 15 + TypeScript + Tailwind CSS**.

## Setup & Run

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000.

## Features

| Requirement | Implementation |
|---|---|
| Product image, name, price, stock | `ProductDetail` component |
| 2 variant dimensions (Color × Battery Life) | `VariantSelector` component |
| Price & stock update on variant change | Derived from selected SKU |
| Quantity control (min 1, max stock) | `QuantityControl` component |
| Add-to-cart with success feedback | Toast notification + cart badge update |
| Loading state | Full-page spinner |
| API error state | Error screen with retry button |
| Out-of-stock state | Disabled button + Out-of-Stock badge |
| Product description | Static section |
| Mock Product API | `GET /api/product` |
| Mock Cart API | `POST /api/cart`, `GET /api/cart` |
| Lazy image loading | `loading="lazy"` + fade-in on load |
| Analytics event | `console.log("[analytics] add_to_cart", ...)` |

## Project Structure

```
app/
  page.tsx              — entry point
  api/product/route.ts  — mock product API
  api/cart/route.ts     — mock cart API
components/
  ProductDetail.tsx     — main page logic & layout
  ProductImage.tsx      — lazy-loaded image with skeleton
  VariantSelector.tsx   — color / capacity buttons
  QuantityControl.tsx   — +/- quantity stepper
  CartIcon.tsx          — header cart badge
data/
  product.ts            — mock product data (6 SKUs)
types/
  product.ts            — TypeScript interfaces
```
