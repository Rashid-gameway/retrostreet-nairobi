import type { Product } from "@/lib/products";
import { formatKsh } from "@/lib/site";
import { useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <article className="group flex flex-col bg-card">
      <div className="overflow-hidden bg-muted">
        <img src={product.image} alt={product.name} loading="lazy" width={768} height={960}
          className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col gap-1 pt-3">
        <h3 className="font-bold uppercase leading-tight">{product.name}</h3>
        <p className="font-display text-xl text-brand">{formatKsh(product.price)}</p>
        <button onClick={() => add(product)}
          className="mt-auto bg-ink py-3 text-sm font-bold uppercase tracking-widest text-snow transition-colors hover:bg-brand">
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0)
    return <p className="py-20 text-center text-muted-foreground">New drops coming soon. Check back!</p>;
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
