import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <Link href={`/catalog/${product.slug}`} className="product-image-wrap" aria-label={product.name}>
        <Image src={product.image} alt={product.name} width={540} height={360} />
      </Link>
      <div className="stack-sm">
        <p className="product-meta">
          {product.category} | {product.origin}
        </p>
        <h3>
          <Link href={`/catalog/${product.slug}`}>{product.name}</Link>
        </h3>
        <p>{product.tagline}</p>
      </div>
      <div className="product-footer">
        <span className="price">A${product.priceAud.toFixed(2)}</span>
        <span className="stock">{product.inventory > 0 ? `${product.inventory} in stock` : "Out of stock"}</span>
      </div>
    </article>
  );
}
