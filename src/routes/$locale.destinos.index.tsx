import { createFileRoute } from "@tanstack/react-router";
import { getLocale } from "@/data/site";
import { sectionHead } from "@/data/seo";
import { DestinationsPage } from "@/components/waiky/pages";
export const Route = createFileRoute("/$locale/destinos/")({
  head: ({ params }) => sectionHead(getLocale(params.locale), "destinations", "/destinos"),
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <DestinationsPage locale={getLocale(locale)} />;
}
