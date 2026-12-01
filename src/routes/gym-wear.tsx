import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage, pageHead } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/gym-wear")({
  head: () => pageHead("Gym Wear", "Train hard, look sharp."),
  component: () => <CategoryPage category="gym-wear" title="Gym Wear" subtitle="Train hard, look sharp." />,
});
