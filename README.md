# Trove

Modern e-commerce storefront for curated tech, apparel, and home essentials built with Next.js App Router, TypeScript, Tailwind CSS v4, and Zustand.

## Live Demo

- Live URL: [https://trove-store-alpha.vercel.app](https://trove-store-alpha.vercel.app)

## Features

- **Curated Storefront (`/`)**: Compact hero spotlight, single consolidated filter sidebar (collapsible drawer on mobile), 12 products across `Electronics`, `Clothing`, and `Home`, studio image wells, sale badges, wishlist toggles, and quick-add buttons.
- **URL-Synced Search, Filters & Sorting**: Case-insensitive search (name and category), category filters with counts, unified catalog-derived max price slider and numeric input (`$0`–`$700`), on-sale filter, sort dropdown (*Featured*, *Price: Low to high*, *Price: High to low*, *Top rated*), dismissible filter chips, and reset.
- **Product Detail Page (`/product/[id]`)**: Breadcrumbs, gallery switcher, variant selection synced to cart item keys, stock indicator, highlights, specification tiles, related products, and branded 404 fallback.
- **Cart Drawer & Full Cart (`/cart`)**: Slide-over cart drawer, variant-aware quantity merging, free-shipping progress bar (`$150` threshold), promo codes (`SAVE10`, `WELCOME15`), itemized totals, and `localStorage` persistence.
- **Mock Checkout & Order History (`/checkout`)**: Client-side validated demo order form, confirmation view, and recent orders saved locally (no real payments processed).
- **Wishlist (`/wishlist`)**: Persistent saved items grid with move-to-cart and remove actions.
- **Company Pages & SEO**: `/about`, `/contact` (client-side demo form), OpenGraph/Twitter metadata, `sitemap.xml`, and `robots.txt`.

## Tech Stack

- Next.js 16 (App Router)
- React 19 & TypeScript
- Tailwind CSS v4
- Zustand (`persist` with `localStorage`)
- Lucide React
- ESLint

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint checks

## Deployment

Zero-config Vercel deployment (`npm run build`) with no required environment variables or external services. After renaming the GitHub repo to `trove-store`, update your remote and optionally enable Git auto-deploys:

```bash
git remote set-url origin https://github.com/ggauravky/trove-store.git
vercel git connect --project trove-store
```

## Project Structure

```text
public/images/          12 studio product photographs
src/
  app/
    about/              /about route
    cart/               /cart route
    checkout/           /checkout route with order history
    contact/            /contact route
    product/[id]/       /product/[id] route and not-found boundary
    wishlist/           /wishlist route
    globals.css         Theme tokens, typography, and slider styles
    icon.svg            Geometric Trove favicon
    layout.tsx          Root layout, metadata, Header, Footer, CartDrawer, Toaster
    page.tsx            Storefront route
    robots.ts           robots.txt route
    sitemap.ts          sitemap.xml route
  components/           Reusable storefront, drawer, filter, cart, checkout, and form UI
  data/                 Static 12-item product catalog
  store/                Zustand stores (cart, wishlist, orders, toast)
  types/                Shared TypeScript interfaces
  utils/                Filter, sorting, pricing, and currency helpers
```
