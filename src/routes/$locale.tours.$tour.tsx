import { createFileRoute, notFound } from "@tanstack/react-router";
import { findTour, getLocale } from "@/data/site";
import { pageHead } from "@/data/seo";
import { dictionary } from "@/data/i18n";
import { TourPage } from "@/components/waiky/pages";
export const Route = createFileRoute("/$locale/tours/$tour")({
  loader: ({ params }) => {
    const tour = findTour(params.tour);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ params, loaderData }) => {
    const locale = getLocale(params.locale);
    const t = loaderData ? dictionary(locale).tours[loaderData.tour.id] : undefined;
    return t
      ? pageHead(locale, t.name, t.description, `/tours/${params.tour}`)
      : pageHead(locale, dictionary(locale).ui.missing, "");
  },
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  const { tour } = Route.useLoaderData();
  return <TourPage locale={getLocale(locale)} tour={tour} />;
}
