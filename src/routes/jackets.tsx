import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage, pageHead } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/jackets")({
  head: () => pageHead("Jackets", "Vintage track tops, windbreakers and more."),
  component: () => <CategoryPage category="jackets" title="Jackets" subtitle="Vintage track tops, windbreakers and more." />,
});
