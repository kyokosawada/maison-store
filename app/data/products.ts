export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  imageAlt: string;
  colors?: string[];
  badge?: string;
  collection?: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Luna Gold Pendant",
    price: 148,
    category: "Necklaces",
    image: "https://picsum.photos/seed/pendant1/600/800",
    imageAlt: "https://picsum.photos/seed/pendant1alt/600/800",
    colors: ["#D4AF37", "#C0C0C0", "#E8C4A0"],
    collection: "new-arrivals",
  },
  {
    id: "2",
    name: "Soleil Hoop Earrings",
    price: 98,
    category: "Earrings",
    image: "https://picsum.photos/seed/earring1/600/800",
    imageAlt: "https://picsum.photos/seed/earring1alt/600/800",
    colors: ["#D4AF37", "#C0C0C0"],
    collection: "new-arrivals",
  },
  {
    id: "3",
    name: "Aura Signet Ring",
    price: 128,
    originalPrice: 168,
    category: "Rings",
    image: "https://picsum.photos/seed/ring1/600/800",
    imageAlt: "https://picsum.photos/seed/ring1alt/600/800",
    colors: ["#D4AF37"],
    badge: "Sale",
    collection: "new-arrivals",
  },
  {
    id: "4",
    name: "Celeste Chain Bracelet",
    price: 88,
    category: "Bracelets",
    image: "https://picsum.photos/seed/bracelet1/600/800",
    imageAlt: "https://picsum.photos/seed/bracelet1alt/600/800",
    colors: ["#D4AF37", "#C0C0C0"],
    collection: "new-arrivals",
  },
  {
    id: "5",
    name: "Étoile Drop Earrings",
    price: 118,
    category: "Earrings",
    image: "https://picsum.photos/seed/earring2/600/800",
    imageAlt: "https://picsum.photos/seed/earring2alt/600/800",
    colors: ["#D4AF37", "#E8C4A0"],
    collection: "best-sellers",
  },
  {
    id: "6",
    name: "Reverie Pearl Necklace",
    price: 198,
    category: "Necklaces",
    image: "https://picsum.photos/seed/necklace2/600/800",
    imageAlt: "https://picsum.photos/seed/necklace2alt/600/800",
    colors: ["#FFFFFF", "#D4AF37"],
    collection: "best-sellers",
  },
  {
    id: "7",
    name: "Dusk Cuff Ring",
    price: 78,
    category: "Rings",
    image: "https://picsum.photos/seed/ring2/600/800",
    imageAlt: "https://picsum.photos/seed/ring2alt/600/800",
    colors: ["#D4AF37", "#C0C0C0"],
    collection: "best-sellers",
  },
  {
    id: "8",
    name: "Lumière Tennis Bracelet",
    price: 248,
    originalPrice: 298,
    category: "Bracelets",
    image: "https://picsum.photos/seed/bracelet2/600/800",
    imageAlt: "https://picsum.photos/seed/bracelet2alt/600/800",
    colors: ["#D4AF37"],
    badge: "Sale",
    collection: "best-sellers",
  },
  {
    id: "9",
    name: "Nova Layering Chain",
    price: 68,
    category: "Necklaces",
    image: "https://picsum.photos/seed/chain1/600/800",
    imageAlt: "https://picsum.photos/seed/chain1alt/600/800",
    colors: ["#D4AF37", "#C0C0C0"],
  },
  {
    id: "10",
    name: "Aria Ear Cuff",
    price: 58,
    category: "Earrings",
    image: "https://picsum.photos/seed/earcuff1/600/800",
    imageAlt: "https://picsum.photos/seed/earcuff1alt/600/800",
    colors: ["#D4AF37"],
  },
  {
    id: "11",
    name: "Belle Stacking Ring Set",
    price: 158,
    category: "Rings",
    image: "https://picsum.photos/seed/ringset1/600/800",
    imageAlt: "https://picsum.photos/seed/ringset1alt/600/800",
    colors: ["#D4AF37", "#C0C0C0", "#E8C4A0"],
  },
  {
    id: "12",
    name: "Clair Bangle",
    price: 138,
    category: "Bracelets",
    image: "https://picsum.photos/seed/bangle1/600/800",
    imageAlt: "https://picsum.photos/seed/bangle1alt/600/800",
    colors: ["#D4AF37", "#C0C0C0"],
  },
];

export const categories = [
  {
    name: "Necklaces",
    image: "https://picsum.photos/seed/cat-necklaces/800/600",
    slug: "necklaces",
  },
  {
    name: "Earrings",
    image: "https://picsum.photos/seed/cat-earrings/800/600",
    slug: "earrings",
  },
  {
    name: "Rings",
    image: "https://picsum.photos/seed/cat-rings/800/600",
    slug: "rings",
  },
];
