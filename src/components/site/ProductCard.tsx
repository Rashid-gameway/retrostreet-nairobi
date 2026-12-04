import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { formatKsh, whatsappLink } from "@/lib/site";
import { useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add, setOpen } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const onClick = () => {
    if (justAdded) return setOpen(true);
    add(product);
    setJustAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 3000);
  };

  return (
    <article className="group flex flex-col bg-card">
      <div className="relative overflow-hidden bg-muted">
        <img src={product.image} alt={product.name} loading="lazy" width={864} height={1080}
          className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {product.badge && (
          <span className="absolute left-2 top-2 bg-brand px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-snow md:text-xs">{product.badge}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 pt-3">
        <h3 className="font-bold uppercase leading-tight">{product.name}</h3>
        <p className="font-display text-xl text-brand">{formatKsh(product.price)}</p>
        <div className="mt-auto flex flex-col gap-2 pt-2">
          <button onClick={onClick}
            className={`py-3 text-xs font-bold uppercase tracking-widest text-snow transition-colors md:text-sm ${justAdded ? "bg-brand" : "bg-ink hover:bg-brand"}`}>
            {justAdded ? "View Cart 🛒" : "Add to Cart"}
          </button>
          <a href={whatsappLink(`Hi RetroStreet, I'd like to order: ${product.name} - ${formatKsh(product.price)}`)} target="_blank" rel="noopener noreferrer"
            className="border-2 border-whatsapp py-2.5 text-center text-xs font-bold uppercase tracking-widest text-ink transition-colors hover:bg-whatsapp hover:text-snow md:text-sm">
            Order on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0)
    return <p className="py-20 text-center text-muted-foreground">New drops coming soon. Check back!</p>;
  return (
    <div data-product-grid className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
