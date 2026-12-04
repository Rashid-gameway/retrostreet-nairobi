import jacket from "@/assets/jacket-track.jpg";
import cap from "@/assets/cap-black.jpg";
import shoes from "@/assets/shoes-white.jpg";
import gym from "@/assets/gym-set.jpg";
import socks from "@/assets/socks-striped.jpg";
import drop1 from "@/assets/drop-1.jpg";
import drop2 from "@/assets/drop-2.jpg";
import drop3 from "@/assets/drop-3.jpg";
import drop4 from "@/assets/drop-4.jpg";
import drop5 from "@/assets/drop-5.jpg";
import drop6 from "@/assets/drop-6.jpg";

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
};

// Add new products here. They appear automatically on Shop and their category page.
export const PRODUCTS: Product[] = [
  { id: "new-season-jerseys", name: "New Season Jerseys", price: 3500, category: "jerseys", image: drop1, featured: true, badge: "NEW SEASON" },
  { id: "quality-jersey-1", name: "Quality Jersey", price: 3000, category: "jerseys", image: drop2, featured: true, badge: "RETRO" },
  { id: "quality-jersey-2", name: "Quality Jersey", price: 3000, category: "jerseys", image: drop3, featured: true, badge: "RETRO" },
  { id: "quality-jersey-3", name: "Quality Jersey", price: 3000, category: "jerseys", image: drop4, featured: true, badge: "RETRO" },
  { id: "quality-jersey-4", name: "Quality Jersey", price: 3000, category: "jerseys", image: drop5, featured: true, badge: "RETRO" },
  { id: "quality-jersey-5", name: "Quality Jersey", price: 3000, category: "jerseys", image: drop6, featured: true, badge: "RETRO" },
  { id: "windbreaker-90", name: "'90s Windbreaker Track Jacket", price: 5500, category: "jackets", image: jacket },
  { id: "street-snapback", name: "Street Snapback Cap", price: 1500, category: "caps", image: cap },
  { id: "court-low", name: "Court Low Retro Sneakers", price: 6500, category: "shoes", image: shoes },
  { id: "pro-gym-set", name: "Pro Compression Gym Set", price: 2800, category: "gym-wear", image: gym },
  { id: "stripe-socks-3", name: "Retro Stripe Socks (3 Pack)", price: 900, category: "socks", image: socks },
];

export const byCategory = (c: CategoryId) => PRODUCTS.filter((p) => p.category === c);
export const categoryLabel = (c: string) => CATEGORIES.find((x) => x.id === c)?.label ?? c;
