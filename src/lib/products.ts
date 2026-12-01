import jerseyRed from "@/assets/jersey-red-black.jpg";
import jerseyWhite from "@/assets/jersey-white-pattern.jpg";
import jerseyBlue from "@/assets/jersey-blue.jpg";
import jacket from "@/assets/jacket-track.jpg";
import cap from "@/assets/cap-black.jpg";
import shoes from "@/assets/shoes-white.jpg";
import gym from "@/assets/gym-set.jpg";
import socks from "@/assets/socks-striped.jpg";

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
};

// Add new products here. They appear automatically on Shop and their category page.
export const PRODUCTS: Product[] = [
  { id: "rossoneri-93", name: "Rossoneri '93 Home Jersey", price: 3500, category: "jerseys", image: jerseyRed, featured: true },
  { id: "safari-94", name: "Safari '94 Away Jersey", price: 3800, category: "jerseys", image: jerseyWhite, featured: true },
  { id: "classic-blue-88", name: "Classic Blue '88 Jersey", price: 3200, category: "jerseys", image: jerseyBlue, featured: true },
  { id: "windbreaker-90", name: "'90s Windbreaker Track Jacket", price: 5500, category: "jackets", image: jacket, featured: true },
  { id: "street-snapback", name: "Street Snapback Cap", price: 1500, category: "caps", image: cap, featured: true },
  { id: "court-low", name: "Court Low Retro Sneakers", price: 6500, category: "shoes", image: shoes, featured: true },
  { id: "pro-gym-set", name: "Pro Compression Gym Set", price: 2800, category: "gym-wear", image: gym, featured: true },
  { id: "stripe-socks-3", name: "Retro Stripe Socks (3 Pack)", price: 900, category: "socks", image: socks, featured: true },
];

export const byCategory = (c: CategoryId) => PRODUCTS.filter((p) => p.category === c);
export const categoryLabel = (c: string) => CATEGORIES.find((x) => x.id === c)?.label ?? c;
