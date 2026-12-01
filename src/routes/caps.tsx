import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage, pageHead } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/caps")({
  head: () => pageHead("Caps", "Snapbacks and caps to finish the fit."),
  component: () => <CategoryPage category="caps" title="Caps" subtitle="Snapbacks and caps to finish the fit." />,
});
