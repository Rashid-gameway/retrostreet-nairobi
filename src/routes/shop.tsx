import { createFileRoute, Link } from "@tanstack/react-router";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductGrid } from "@/components/site/ProductCard";
import { pageHead } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): { category?: string } =>
    typeof s["category"] === "string" ? { category: s["category"] } : {},
  head: () => pageHead("Shop All", "Shop all RetroStreet jerseys, jackets, gym wear, caps, shoes and socks."),
  component: Shop,
});

function Shop() {
  const { category } = Route.useSearch();
  const products = category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
  const chip = (active: boolean) =>
    `border-2 px-4 py-2 text-sm font-bold uppercase tracking-widest ${active ? "border-brand bg-brand text-snow" : "border-ink hover:bg-ink hover:text-snow"}`;
  return (
    <>
      <PageHeader title="Shop All" subtitle="Every piece, every era." />
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="mb-10 flex flex-wrap gap-2">
          <Link to="/shop" search={{}} className={chip(!category)}>All</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} to="/shop" search={{ category: c.id }} className={chip(category === c.id)}>{c.label}</Link>
          ))}
        </div>
        <ProductGrid products={products} />
      </section>
    </>
  );
}
