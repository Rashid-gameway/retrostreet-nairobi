import { createContext, useContext, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { Product } from "./products";

type CartCtx = { items: Product[]; add: (p: Product) => void };
const Ctx = createContext<CartCtx>({ items: [], add: () => {} });

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const add = (p: Product) => {
    setItems((s) => [...s, p]);
    toast.success(`${p.name} added to cart`);
  };
  return <Ctx.Provider value={{ items, add }}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
