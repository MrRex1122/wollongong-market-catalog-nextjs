import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/products";

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product not found"
    };
  }

  return {
    title: product.name,
    description: product.tagline
  };
}

export default async function ProductPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug, product.category);

  return (
    <div className="stack-xl">
      <Link href="/catalog" className="text-link">
        Back to catalog
      </Link>

      <section className="product-layout">
        <div className="product-visual">
          <Image src={product.image} alt={product.name} width={720} height={480} priority />
        </div>

        <div className="stack-md">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <div className="price-line">A${product.priceAud.toFixed(2)}</div>

          <dl className="stats-grid">
            <div>
              <dt>Origin</dt>
              <dd>{product.origin}</dd>
            </div>
            <div>
              <dt>Rating</dt>
              <dd>{product.rating.toFixed(1)} / 5</dd>
            </div>
            <div>
              <dt>Available</dt>
              <dd>{product.inventory} units</dd>
            </div>
            <div>
              <dt>Pickup</dt>
              <dd>{product.pickupPoint}</dd>
            </div>
            <div>
              <dt>Lead time</dt>
              <dd>{product.leadTime}</dd>
            </div>
          </dl>

          <div className="spec-box">
            <h2>Specs</h2>
            <ul>
              {product.specs.map((spec) => (
                <li key={spec.label}>
                  <span>{spec.label}</span>
                  <strong>{spec.value}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="stack-md">
          <div className="section-head">
            <h2>Related products</h2>
          </div>
          <div className="product-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
