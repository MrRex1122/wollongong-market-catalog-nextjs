export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  origin: string;
  priceAud: number;
  rating: number;
  inventory: number;
  featured: boolean;
  image: string;
  pickupPoint: string;
  leadTime: string;
  specs: ProductSpec[];
};

export const PRODUCTS: Product[] = [
  {
    id: "prd-001",
    slug: "harbourline-soft-cooler-24l",
    name: "Harbourline Soft Cooler 24L",
    tagline: "Beach-day cooler for ice, fruit and meal prep",
    description:
      "Leak-resistant insulated cooler designed for quick trips around Wollongong beaches and weekend markets.",
    category: "Outdoor Gear",
    origin: "Wollongong, NSW",
    priceAud: 119,
    rating: 4.7,
    inventory: 22,
    featured: true,
    image: "/products/outdoor.svg",
    pickupPoint: "Crown Street Mall pickup hub",
    leadTime: "Ready in 1 business day",
    specs: [
      { label: "Capacity", value: "24L" },
      { label: "Material", value: "Recycled polyester shell" },
      { label: "Weight", value: "1.1 kg" }
    ]
  },
  {
    id: "prd-002",
    slug: "south-coast-ceramic-brew-set",
    name: "South Coast Ceramic Brew Set",
    tagline: "Hand-finished dripper set for home espresso corners",
    description:
      "A six-piece ceramic brew set built by local makers in Bulli, balanced for small-batch morning brews.",
    category: "Home and Kitchen",
    origin: "Bulli, NSW",
    priceAud: 149,
    rating: 4.8,
    inventory: 9,
    featured: true,
    image: "/products/home.svg",
    pickupPoint: "North Wollongong collection locker",
    leadTime: "Ships in 2 business days",
    specs: [
      { label: "Pieces", value: "6" },
      { label: "Finish", value: "Matte sand glaze" },
      { label: "Dishwasher", value: "Safe" }
    ]
  },
  {
    id: "prd-003",
    slug: "escarpment-trail-daypack-28l",
    name: "Escarpment Trail Daypack 28L",
    tagline: "Compact hiking pack for coastal escarpment tracks",
    description:
      "Breathable daypack with weather-resistant base and modular pockets for full-day trail sessions.",
    category: "Outdoor Gear",
    origin: "Thirroul, NSW",
    priceAud: 179,
    rating: 4.6,
    inventory: 15,
    featured: false,
    image: "/products/outdoor.svg",
    pickupPoint: "Wollongong central warehouse",
    leadTime: "Ready in 1 business day",
    specs: [
      { label: "Capacity", value: "28L" },
      { label: "Water resistance", value: "IPX4" },
      { label: "Laptop sleeve", value: "Up to 14 inch" }
    ]
  },
  {
    id: "prd-004",
    slug: "wavesmith-surf-wax-kit",
    name: "Wavesmith Surf Wax Kit",
    tagline: "Seasonal wax kit tuned for Illawarra water temps",
    description:
      "Three wax blends for summer, shoulder season and winter, bundled with scraper and carry tin.",
    category: "Surf Essentials",
    origin: "North Wollongong, NSW",
    priceAud: 39,
    rating: 4.5,
    inventory: 41,
    featured: true,
    image: "/products/surf.svg",
    pickupPoint: "Belmore Basin micro-store",
    leadTime: "Same-day pickup",
    specs: [
      { label: "Wax bars", value: "3" },
      { label: "Temperature range", value: "14C to 27C" },
      { label: "Package", value: "Aluminium carry tin" }
    ]
  },
  {
    id: "prd-005",
    slug: "salt-air-picnic-throw",
    name: "Salt Air Picnic Throw",
    tagline: "Large sand-resistant throw for parks and headlands",
    description:
      "A quick-dry throw with reinforced corners and weighted edges for windy coastal afternoons.",
    category: "Lifestyle",
    origin: "Kiama, NSW",
    priceAud: 89,
    rating: 4.4,
    inventory: 18,
    featured: false,
    image: "/products/lifestyle.svg",
    pickupPoint: "Wollongong pickup hub",
    leadTime: "Ships in 2 business days",
    specs: [
      { label: "Size", value: "200 x 200 cm" },
      { label: "Fabric", value: "Recycled ripstop" },
      { label: "Wash", value: "Machine cold" }
    ]
  },
  {
    id: "prd-006",
    slug: "blue-mile-recovery-roller",
    name: "Blue Mile Recovery Roller",
    tagline: "Targeted muscle roller for runners and surfers",
    description:
      "Dual-density recovery roller with grip rings for calves, shoulders and lower back mobility work.",
    category: "Wellness",
    origin: "Figtree, NSW",
    priceAud: 69,
    rating: 4.6,
    inventory: 27,
    featured: false,
    image: "/products/wellness.svg",
    pickupPoint: "Crown Street Mall pickup hub",
    leadTime: "Ready in 1 business day",
    specs: [
      { label: "Length", value: "45 cm" },
      { label: "Material", value: "EVA foam core" },
      { label: "Density", value: "Dual" }
    ]
  },
  {
    id: "prd-007",
    slug: "coal-coast-led-camp-lantern",
    name: "Coal Coast LED Camp Lantern",
    tagline: "Rechargeable lantern with storm mode for campsites",
    description:
      "USB-C rechargeable lantern with warm and cool modes, plus sealed housing for wet weather.",
    category: "Outdoor Gear",
    origin: "Port Kembla, NSW",
    priceAud: 99,
    rating: 4.3,
    inventory: 33,
    featured: false,
    image: "/products/outdoor.svg",
    pickupPoint: "Wollongong central warehouse",
    leadTime: "Ready in 1 business day",
    specs: [
      { label: "Runtime", value: "Up to 36 hours" },
      { label: "Charging", value: "USB-C" },
      { label: "Weatherproof", value: "IP65" }
    ]
  },
  {
    id: "prd-008",
    slug: "beachloop-stainless-bottle-1l",
    name: "Beachloop Stainless Bottle 1L",
    tagline: "Insulated bottle for all-day hydration on the coast",
    description:
      "Double-wall stainless bottle with powder coating and loop cap, built for daily commutes and beach runs.",
    category: "Lifestyle",
    origin: "Wollongong, NSW",
    priceAud: 54,
    rating: 4.8,
    inventory: 60,
    featured: true,
    image: "/products/lifestyle.svg",
    pickupPoint: "North Wollongong collection locker",
    leadTime: "Same-day pickup",
    specs: [
      { label: "Capacity", value: "1L" },
      { label: "Cold retention", value: "24 hours" },
      { label: "Hot retention", value: "12 hours" }
    ]
  },
  {
    id: "prd-009",
    slug: "wolli-market-espresso-beans-1kg",
    name: "Wolli Market Espresso Beans 1kg",
    tagline: "Balanced house roast for home and office grinders",
    description:
      "Freshly roasted blend with cocoa and citrus notes, sourced for medium to dark espresso profiles.",
    category: "Local Pantry",
    origin: "Wollongong, NSW",
    priceAud: 46,
    rating: 4.9,
    inventory: 52,
    featured: true,
    image: "/products/pantry.svg",
    pickupPoint: "Belmore Basin micro-store",
    leadTime: "Roasted to order in 48 hours",
    specs: [
      { label: "Roast level", value: "Medium-dark" },
      { label: "Process", value: "Washed and natural blend" },
      { label: "Best for", value: "Espresso and stovetop" }
    ]
  },
  {
    id: "prd-010",
    slug: "sandstone-modular-storage-crate",
    name: "Sandstone Modular Storage Crate",
    tagline: "Stackable crate system for garage and van setups",
    description:
      "Impact-resistant crate with lock points and tie-down slots for tools, beach gear and market stock.",
    category: "Home and Kitchen",
    origin: "Unanderra, NSW",
    priceAud: 129,
    rating: 4.2,
    inventory: 13,
    featured: false,
    image: "/products/home.svg",
    pickupPoint: "Wollongong central warehouse",
    leadTime: "Ships in 2 business days",
    specs: [
      { label: "Volume", value: "52L" },
      { label: "Load", value: "Up to 35 kg" },
      { label: "Stacking", value: "Interlock tabs" }
    ]
  },
  {
    id: "prd-011",
    slug: "shoreline-compact-first-aid-kit",
    name: "Shoreline Compact First Aid Kit",
    tagline: "Travel-size first aid kit for surf checks and road trips",
    description:
      "Compact medical essentials kit in a waterproof pouch, organized for quick access during outdoor sessions.",
    category: "Wellness",
    origin: "Warrawong, NSW",
    priceAud: 59,
    rating: 4.7,
    inventory: 36,
    featured: false,
    image: "/products/wellness.svg",
    pickupPoint: "Crown Street Mall pickup hub",
    leadTime: "Ready in 1 business day",
    specs: [
      { label: "Items", value: "48" },
      { label: "Case", value: "Waterproof zip pouch" },
      { label: "Weight", value: "480 g" }
    ]
  },
  {
    id: "prd-012",
    slug: "coastline-all-weather-beach-chair",
    name: "Coastline All Weather Beach Chair",
    tagline: "Fold-flat chair with anti-rust frame for sea air",
    description:
      "Low-profile beach chair with five recline positions and anti-sink feet for soft sand.",
    category: "Surf Essentials",
    origin: "Shellharbour, NSW",
    priceAud: 139,
    rating: 4.4,
    inventory: 19,
    featured: false,
    image: "/products/surf.svg",
    pickupPoint: "North Wollongong collection locker",
    leadTime: "Ships in 2 business days",
    specs: [
      { label: "Frame", value: "Powder-coated aluminium" },
      { label: "Weight", value: "2.8 kg" },
      { label: "Recline", value: "5 positions" }
    ]
  }
];
