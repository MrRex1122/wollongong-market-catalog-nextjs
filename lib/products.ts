import { PRODUCTS, type Product } from "@/data/products";

export type CatalogSearchParams = {
  q?: string;
  category?: string;
  origin?: string;
  sort?: string;
  stock?: string;
  maxPrice?: string;
};

export type FilterOptions = {
  categories: string[];
  origins: string[];
  maxPrice: number;
};

const DEFAULT_SORT = "featured";

function normalize(value?: string): string {
  return (value ?? "").trim().toLowerCase();
}

function toPriceLimit(value?: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : Number.POSITIVE_INFINITY;
}

export function getAllProducts(): Product[] {
  return [...PRODUCTS];
}

export function getFeaturedProducts(limit = 4): Product[] {
  return PRODUCTS.filter((product) => product.featured).slice(0, limit);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getFilterOptions(): FilterOptions {
  const categories = [...new Set(PRODUCTS.map((product) => product.category))].sort();
  const origins = [...new Set(PRODUCTS.map((product) => product.origin))].sort();
  const maxPrice = Math.max(...PRODUCTS.map((product) => product.priceAud));

  return { categories, origins, maxPrice };
}

export function getFilteredProducts(params: CatalogSearchParams): Product[] {
  const query = normalize(params.q);
  const category = normalize(params.category);
  const origin = normalize(params.origin);
  const stock = normalize(params.stock);
  const maxPrice = toPriceLimit(params.maxPrice);

  const filtered = PRODUCTS.filter((product) => {
    const matchesQuery =
      query.length === 0 ||
      normalize(product.name).includes(query) ||
      normalize(product.tagline).includes(query) ||
      normalize(product.description).includes(query);

    const matchesCategory = category.length === 0 || normalize(product.category) === category;
    const matchesOrigin = origin.length === 0 || normalize(product.origin) === origin;
    const matchesStock = stock !== "in" || product.inventory > 0;
    const matchesPrice = product.priceAud <= maxPrice;

    return matchesQuery && matchesCategory && matchesOrigin && matchesStock && matchesPrice;
  });

  return sortProducts(filtered, params.sort ?? DEFAULT_SORT);
}

export function sortProducts(products: Product[], sort: string): Product[] {
  const input = [...products];

  if (sort === "price-asc") {
    return input.sort((a, b) => a.priceAud - b.priceAud);
  }

  if (sort === "price-desc") {
    return input.sort((a, b) => b.priceAud - a.priceAud);
  }

  if (sort === "rating") {
    return input.sort((a, b) => b.rating - a.rating);
  }

  return input.sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }

    return b.rating - a.rating;
  });
}

export function getRelatedProducts(slug: string, category: string, count = 3): Product[] {
  return PRODUCTS.filter((product) => product.slug !== slug && product.category === category)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, count);
}
