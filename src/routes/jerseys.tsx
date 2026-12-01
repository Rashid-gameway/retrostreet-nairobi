import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage, pageHead } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/jerseys")({
  head: () => pageHead("Jerseys", "Retro football jerseys from the golden era."),
  component: () => <CategoryPage category="jerseys" title="Jerseys" subtitle="Retro football jerseys from the golden era." />,
});
