import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { getFeaturedProducts } from "@/lib/products";

const marketHighlights = [
  "AUD pricing and local stock visibility",
  "Pickup hubs across Wollongong",
  "Built for coastal lifestyle and weekend use"
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts(6);

  return (
    <div className="stack-xl">
      <section className="hero">
        <p className="eyebrow">AUS Market Catalog</p>
        <h1>Product showcase for the Wollongong region</h1>
        <p className="hero-copy">
          Demo storefront focused on local NSW makers, practical outdoor gear and fast pickup options
          around Wollongong.
        </p>
        <div className="hero-actions">
          <Link href="/catalog" className="button button-primary">
            Explore catalog
          </Link>
          <Link href="/catalog?stock=in" className="button button-secondary">
            In-stock only
          </Link>
        </div>
        <ul className="highlight-list">
          {marketHighlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="stack-md">
        <div className="section-head">
          <h2>Featured this week</h2>
          <Link href="/catalog" className="text-link">
            View all products
          </Link>
        </div>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
