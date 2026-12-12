import { createFileRoute, notFound } from "@tanstack/react-router";
import { getLocale } from "@/data/site";
import { pageHead } from "@/data/seo";
import { dictionary } from "@/data/i18n";
import { DestinationsPage } from "@/components/waiky/pages";
export const Route = createFileRoute("/$locale/destinos/$destination")({
  beforeLoad: ({ params }) => {
    if (params.destination !== "arequipa") throw notFound();
  },
  head: ({ params }) =>
    pageHead(
      getLocale(params.locale),
      "Arequipa",
      dictionary(getLocale(params.locale)).content.destinationDesc,
      "/destinos/arequipa",
    ),
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <DestinationsPage locale={getLocale(locale)} detail />;
}
