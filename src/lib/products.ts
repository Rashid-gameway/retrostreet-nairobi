import gym from "@/assets/gym-set.jpg";
import socks from "@/assets/socks-striped.jpg";
import drop1 from "@/assets/drop-1.jpg";
import drop2 from "@/assets/drop-2.jpg";
import drop3 from "@/assets/drop-3.jpg";
import drop4 from "@/assets/drop-4.jpg";
import drop5 from "@/assets/drop-5.jpg";
import drop6 from "@/assets/drop-6.jpg";
import retroJackets from "@/assets/retro-jackets.jpg.asset.json";
import retroCaps from "@/assets/retro-caps.jpg.asset.json";
import retroFittedCaps from "@/assets/retro-fitted-caps.jpg.asset.json";
import nikeZoomRunners from "@/assets/nike-zoom-runners.jpg.asset.json";
import nikeAirMax90 from "@/assets/nike-air-max-90.jpg.asset.json";
import adidasSambaOgMaroon from "@/assets/adidas-samba-og-maroon.jpg.asset.json";
import interAdriano10 from "@/assets/inter-adriano-10.jpg.asset.json";

export const CATEGORIES = [
  { id: "jerseys", label: "Jerseys" },
  { id: "jackets", label: "Jackets" },
  { id: "gym-wear", label: "Gym Wear" },
  { id: "shoes", label: "Shoes" },
  { id: "caps", label: "Caps" },
  { id: "socks", label: "Socks" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export type Product = {
  id: string;
  name: string;
  price: number; // KSH
  category: CategoryId;
  image: string;
  featured?: boolean;
  badge?: string;
  // Custom WhatsApp order text for this product's ORDER ON WHATSAPP button.
  // Left out, the standard "I'd like to order:" wording is used.
  orderMessage?: string;
};

// Add new products here. They appear automatically on Shop and their category page.
export const PRODUCTS: Product[] = [
  { id: "new-season-jerseys", name: "New Season Jerseys", price: 3500, category: "jerseys", image: drop1, featured: true, badge: "NEW SEASON" },
  { id: "quality-jersey-1", name: "Quality Jersey", price: 3000, category: "jerseys", image: drop2, featured: true, badge: "RETRO" },
  { id: "quality-jersey-2", name: "Quality Jersey", price: 3000, category: "jerseys", image: drop3, featured: true, badge: "RETRO" },
  { id: "quality-jersey-3", name: "Quality Jersey", price: 3000, category: "jerseys", image: drop4, featured: true, badge: "RETRO" },
  { id: "quality-jersey-4", name: "Quality Jersey", price: 3000, category: "jerseys", image: drop5, featured: true, badge: "RETRO" },
  { id: "quality-jersey-5", name: "Quality Jersey", price: 3000, category: "jerseys", image: drop6, featured: true, badge: "RETRO" },
  { id: "retro-jackets-collection", name: "RETRO JACKETS COLLECTION", price: 5500, category: "jackets", image: retroJackets.url, featured: true, badge: "RETRO" },
  { id: "retro-caps-collection", name: "RETRO CAPS COLLECTION", price: 2000, category: "caps", image: retroCaps.url, featured: true, badge: "RETRO" },
  { id: "retro-fitted-caps-collection", name: "RETRO FITTED CAPS COLLECTION", price: 2500, category: "caps", image: retroFittedCaps.url, featured: true, badge: "RETRO" },
  { id: "nike-zoom-runners", name: "NIKE ZOOM RUNNERS", price: 3500, category: "shoes", image: nikeZoomRunners.url, featured: true, badge: "NEW SEASON" },
  { id: "nike-air-max-90", name: "NIKE AIR MAX 90", price: 6000, category: "shoes", image: nikeAirMax90.url, featured: true, badge: "BEST SELLER" },
  { id: "adidas-samba-og-maroon", name: "ADIDAS SAMBA OG MAROON", price: 5500, category: "shoes", image: adidasSambaOgMaroon.url, featured: true, badge: "BEST SELLER" },
  { id: "pro-gym-set", name: "Pro Compression Gym Set", price: 2800, category: "gym-wear", image: gym },
  { id: "stripe-socks-3", name: "Retro Stripe Socks (3 Pack)", price: 900, category: "socks", image: socks },
  {
    id: "inter-milan-adriano-10",
    name: "INTER MILAN ADRIANO 10 RETRO JERSEY",
    price: 3900,
    category: "jerseys",
    image: interAdriano10.url,
    featured: true,
    orderMessage: "Hi RetroStreet, I want INTER MILAN ADRIANO 10 RETRO JERSEY - KSH 3,900",
  },
];

export const byCategory = (c: CategoryId) => PRODUCTS.filter((p) => p.category === c);
export const categoryLabel = (c: string) => CATEGORIES.find((x) => x.id === c)?.label ?? c;
