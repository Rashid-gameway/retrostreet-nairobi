import { byCategory, type CategoryId } from "@/lib/products";
import { PageHeader } from "./PageHeader";
import { ProductGrid } from "./ProductCard";

export function CategoryPage({ category, title, subtitle }: { category: CategoryId; title: string; subtitle: string }) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <ProductGrid products={byCategory(category)} />
      </section>
    </>
  );
}

export const pageHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} | RETROSTREET Nairobi` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | RETROSTREET Nairobi` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
