import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/waiky/pages";
import { sectionHead } from "@/data/seo";
export const Route = createFileRoute("/")({
  head: () => sectionHead("es", "home"),
  component: Index,
});
function Index() {
  return <HomePage locale="es" />;
}
