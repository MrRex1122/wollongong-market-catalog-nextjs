import Link from "next/link";
import { Sora, Space_Grotesk } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";

const displayFont = Sora({
  subsets: ["latin"],
  variable: "--font-display"
});

const bodyFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wollongong-market.example"),
  title: {
    default: "Wollongong Market Catalog",
    template: "%s | Wollongong Market Catalog"
  },
  description:
    "A product showcase for the Australian market with local pickup in Wollongong, NSW.",
  openGraph: {
    title: "Wollongong Market Catalog",
    description:
      "A product showcase for the Australian market with local pickup in Wollongong, NSW.",
    type: "website",
    locale: "en_AU"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <header className="site-shell">
          <div className="site-nav">
            <Link href="/" className="brand-link">
              South Coast Supply
            </Link>
            <nav className="nav-links" aria-label="Main navigation">
              <Link href="/">Home</Link>
              <Link href="/catalog">Catalog</Link>
            </nav>
            <div className="location-pill">Wollongong, NSW</div>
          </div>
        </header>
        <main className="site-shell">{children}</main>
        <footer className="site-shell footer">
          <p>Built with Next.js App Router. Market focus: Australia.</p>
        </footer>
      </body>
    </html>
  );
}
