"use client";

import { FormEvent, useEffect, useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { FilterOptions } from "@/lib/products";

type CatalogFiltersProps = {
  options: FilterOptions;
};

function toParamValue(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function CatalogFilters({ options }: CatalogFiltersProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [queryDraft, setQueryDraft] = useState(searchParams.get("q") ?? "");
  const queryValue = searchParams.get("q") ?? "";

  useEffect(() => {
    setQueryDraft(queryValue);
  }, [queryValue]);

  const maxPriceSelected = Number(searchParams.get("maxPrice") ?? options.maxPrice);
  const normalizedPrice = Number.isFinite(maxPriceSelected)
    ? Math.min(Math.max(maxPriceSelected, 20), options.maxPrice)
    : options.maxPrice;

  const hasFilters = useMemo(
    () =>
      ["category", "origin", "stock", "q", "sort", "maxPrice"].some((key) => {
        const value = searchParams.get(key);
        return value !== null && value !== "";
      }),
    [searchParams]
  );

  const updateSearch = (next: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === "all") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    const queryString = params.toString();

    startTransition(() => {
      router.replace(queryString.length > 0 ? `${pathname}?${queryString}` : pathname);
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateSearch({ q: toParamValue(queryDraft) });
  };

  return (
    <section className="filter-panel" aria-label="Catalog filters">
      <form onSubmit={onSubmit} className="filter-grid">
        <label>
          Search
          <input
            type="search"
            placeholder="Try: cooler, surf, ceramic"
            value={queryDraft}
            onChange={(event) => setQueryDraft(event.target.value)}
          />
        </label>

        <label>
          Category
          <select
            value={searchParams.get("category") ?? "all"}
            onChange={(event) => updateSearch({ category: event.target.value })}
          >
            <option value="all">All categories</option>
            {options.categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          Origin
          <select
            value={searchParams.get("origin") ?? "all"}
            onChange={(event) => updateSearch({ origin: event.target.value })}
          >
            <option value="all">All origins</option>
            {options.origins.map((origin) => (
              <option key={origin} value={origin}>
                {origin}
              </option>
            ))}
          </select>
        </label>

        <label>
          Sort
          <select
            value={searchParams.get("sort") ?? "featured"}
            onChange={(event) => updateSearch({ sort: event.target.value })}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price low to high</option>
            <option value="price-desc">Price high to low</option>
            <option value="rating">Highest rating</option>
          </select>
        </label>

        <label>
          Stock
          <select
            value={searchParams.get("stock") ?? "all"}
            onChange={(event) => updateSearch({ stock: event.target.value })}
          >
            <option value="all">All stock states</option>
            <option value="in">In stock only</option>
          </select>
        </label>

        <label>
          Max price: A${normalizedPrice}
          <input
            type="range"
            min={20}
            max={options.maxPrice}
            step={5}
            value={normalizedPrice}
            onChange={(event) => updateSearch({ maxPrice: event.target.value })}
          />
        </label>

        <div className="filter-actions">
          <button type="submit" className="button button-primary" disabled={isPending}>
            Apply search
          </button>
          <button
            type="button"
            className="button button-secondary"
            disabled={!hasFilters || isPending}
            onClick={() => {
              setQueryDraft("");
              startTransition(() => router.replace(pathname));
            }}
          >
            Reset filters
          </button>
        </div>
      </form>
    </section>
  );
}
