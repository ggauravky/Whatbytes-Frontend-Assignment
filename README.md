# Whatbytes Frontend Assignment

Responsive e-commerce storefront built with Next.js App Router, TypeScript, Tailwind CSS, and Zustand for the Whatbytes Frontend Developer Intern assignment.

## Live Demo

- Live URL: [https://your-vercel-deployment-url.vercel.app](https://your-vercel-deployment-url.vercel.app) *(placeholder — update after deploying to Vercel)*

## Features

- **Product Listing UI**: Responsive storefront grid (3 columns on desktop, 2 on tablet, 1 on mobile) with a featured 2-column `Smartphone` card matching the reference design.
- **Search & Filtering**: Case-insensitive product title search, synchronized category radio filters (`All`, `Electronics`, `Clothing`, `Home`), synchronized price slider (`0`–`1000`) and price input (`0`–`5000`), URL query persistence (`?search=...&category=...&maxPrice=...`), and empty-state reset.
- **Product Detail Page (`/product/[id]`)**: Displays product image, category, title, price, rating, description, quantity selector, `Add to Cart`, and `notFound()` handling for invalid IDs.
- **Shopping Cart (`/cart`)**: Persistent Zustand cart backed by `localStorage` with quantity merging, item increment/decrement, removal, clear cart, live header count badge, and order summary totals.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [Lucide React](https://lucide.dev/)
- [ESLint](https://eslint.org/)

## Local Setup

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint checks

## Deployment

Ready for zero-config deployment on Vercel (`npm run build`). No environment variables, database, or external API keys are required.

## Project Structure

```text
docs/
  reference.png         Official assignment UI reference
public/
  images/               Studio product images
src/
  app/
    cart/               /cart route
    product/[id]/       /product/[id] route and not-found boundary
    globals.css         Global theme tokens and Tailwind setup
    icon.svg            App favicon
    layout.tsx          Root layout with Header and Footer
    page.tsx            Homepage route
  components/           Header, Sidebar, Storefront, ProductCard, CartContent, Footer, etc.
  data/                 Static product catalog and categories
  store/                Zustand cart store with localStorage persistence
  types/                Shared TypeScript interfaces
  utils/                Filter URL helpers and currency formatting
```
