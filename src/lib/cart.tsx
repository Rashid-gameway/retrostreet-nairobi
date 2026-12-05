import { createContext, useContext, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { Product } from "./products";
import { formatKsh } from "./site";

type CartCtx = {
  items: Product[];
  add: (p: Product) => void;
  remove: (index: number) => void;
  open: boolean;
  setOpen: (o: boolean) => void;
};
const Ctx = createContext<CartCtx>({ items: [], add: () => {}, remove: () => {}, open: false, setOpen: () => {} });

export function cartTotal(items: Product[]) {
  return items.reduce((t, p) => t + p.price, 0);
}

export function cartOrderMessage(items: Product[]) {
  const lines = items.map((p, i) => `${i + 1}. ${p.name} - ${formatKsh(p.price)}`);
  return `Hi RetroStreet, I'd like to order:\n${lines.join("\n")}\nTotal: ${formatKsh(cartTotal(items))}`;
}

// The message a single product's ORDER ON WHATSAPP button sends. Products can
// carry their own wording via orderMessage; otherwise the standard one is used.
export function productOrderMessage(p: Product) {
  return p.orderMessage ?? `Hi RetroStreet, I'd like to order: ${p.name} - ${formatKsh(p.price)}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const add = (p: Product) => {
    setItems((s) => [...s, p]);
    toast(`✅ Added to Cart - ${p.name}`);
  };
  const remove = (index: number) => setItems((s) => s.filter((_, i) => i !== index));
  return <Ctx.Provider value={{ items, add, remove, open, setOpen }}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
