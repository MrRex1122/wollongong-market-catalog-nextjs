import type { Metadata } from "next";
import { CatalogFilters } from "@/components/CatalogFilters";
import { ProductCard } from "@/components/ProductCard";
import { getFilterOptions, getFilteredProducts, type CatalogSearchParams } from "@/lib/products";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Browse local products for the Wollongong, NSW market."
};

export default async function CatalogPage({
  searchParams
}: {
  searchParams: Promise<CatalogSearchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const filterOptions = getFilterOptions();
  const products = getFilteredProducts(resolvedSearchParams);

  return (
    <div className="stack-lg">
      <section className="catalog-header">
        <p className="eyebrow">Inventory board</p>
        <h1>Wollongong catalog</h1>
        <p>
          Browse local products priced in AUD. Use filters to narrow by category, origin suburb and stock
          status.
        </p>
      </section>

      <CatalogFilters options={filterOptions} />

      <section className="stack-md">
        <div className="section-head">
          <h2>{products.length} products found</h2>
        </div>
        {products.length === 0 ? (
          <div className="empty-state">
            <h3>No products match this filter set.</h3>
            <p>Try widening price range or clearing category/origin filters.</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
