import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage, pageHead } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/shoes")({
  head: () => pageHead("Shoes", "Retro kicks for the streets of Nairobi."),
  component: () => <CategoryPage category="shoes" title="Shoes" subtitle="Retro kicks for the streets of Nairobi." />,
});
