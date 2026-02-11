# Wollongong Market Catalog (Next.js)

Demo storefront catalog built for the Australian market with a local focus on Wollongong, NSW.

## What this project demonstrates

- Next.js App Router architecture (`app/`)
- Static and dynamic routes (`/catalog`, `/catalog/[slug]`)
- Dynamic metadata and SEO via `generateMetadata`
- Build-time path generation via `generateStaticParams`
- Server-side filtering and sorting from URL search params
- Client-side interactive filter panel with `useSearchParams` and `router.replace`
- Optimized image rendering with `next/image`

## Product story

- Market: Australia (AUD pricing)
- Region: Wollongong and nearby NSW suburbs
- Data source: local TypeScript dataset (`data/products.ts`)

## Run locally

1. Install Node.js 20+.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.

## Main routes

- `/` home with featured products
- `/catalog` searchable and filterable catalog
- `/catalog/[slug]` product details page

## Structure

- `app/layout.tsx` app shell and global metadata
- `app/page.tsx` homepage
- `app/catalog/page.tsx` catalog listing and filter integration
- `app/catalog/[slug]/page.tsx` product detail page
- `components/CatalogFilters.tsx` interactive filters
- `components/ProductCard.tsx` shared card component
- `data/products.ts` local product records
- `lib/products.ts` filtering, sorting, helper selectors
