import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty-state">
      <h1>Product not found</h1>
      <p>The link may be outdated or the item may have been removed from this demo catalog.</p>
      <Link href="/catalog" className="button button-primary">
        Return to catalog
      </Link>
    </div>
  );
}
