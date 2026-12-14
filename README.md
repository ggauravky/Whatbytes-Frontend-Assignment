# Whatbytes Frontend Assignment

Minimal Next.js project scaffold for the Whatbytes Frontend Developer Intern assignment.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Zustand
- Lucide React
- ESLint

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

## Project Structure

```text
public/
  images/         Static product and storefront images
  logo.svg        Temporary brand logo placeholder
src/
  app/            App Router pages, layout, global styles, and favicon
    cart/         /cart route
    product/[id]/ /product/[id] route
  components/     Reusable UI components
  data/           Static product catalog data
  store/          Zustand state stores
  types/          Shared TypeScript types
  utils/          Helper utilities
```
