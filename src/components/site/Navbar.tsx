import { Link, useLocation } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/jerseys", label: "Jerseys" },
  { to: "/jackets", label: "Jackets" },
  { to: "/gym-wear", label: "Gym Wear" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const { pathname } = useLocation();
  const { items, setOpen: openCart } = useCart();
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/";

  return (
    <header className={`${overHero ? "absolute bg-transparent" : "sticky bg-ink"} top-0 z-40 w-full text-snow`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link to="/" className="font-display text-2xl tracking-wider">
          RETRO<span className="text-brand">STREET</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm font-bold uppercase tracking-widest hover:text-brand" activeProps={{ className: "text-brand" }} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={() => openCart(true)} className="relative flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-brand" aria-label={`Cart (${items.length})`}>
            <ShoppingBag className="size-6" />
            <span className="hidden sm:inline">Cart ({items.length})</span>
            {items.length > 0 && (
              <span className="absolute -left-2 -top-2 flex size-5 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-snow">{items.length}</span>
            )}
          </button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 bg-ink px-4 pb-4 md:hidden">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 font-bold uppercase tracking-widest" activeProps={{ className: "text-brand" }} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
