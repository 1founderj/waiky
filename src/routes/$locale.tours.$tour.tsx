import { createFileRoute, notFound } from "@tanstack/react-router";
import { findTour, getLocale } from "@/data/site";
import { pageHead, tourHead } from "@/data/seo";
import { dictionary } from "@/data/i18n";
import { tourMedia } from "@/data/media";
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
    if (!t || !loaderData) return pageHead(locale, dictionary(locale).ui.missing, "");
    const cover = tourMedia[loaderData.tour.id]?.cover?.url;
    return tourHead({
      locale,
      tour: loaderData.tour,
      name: t.name,
      description: t.description,
      ...(cover ? { image: cover } : {}),
    });
  },
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  const { tour } = Route.useLoaderData();
  return <TourPage locale={getLocale(locale)} tour={tour} />;
}
