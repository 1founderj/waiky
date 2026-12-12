import { createFileRoute } from "@tanstack/react-router";
import { getLocale } from "@/data/site";
import { sectionHead } from "@/data/seo";
import { SchoolsPage } from "@/components/waiky/pages";
export const Route = createFileRoute("/$locale/viajes-escolares")({
  head: ({ params }) => sectionHead(getLocale(params.locale), "schools", "/viajes-escolares"),
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <SchoolsPage locale={getLocale(locale)} />;
}
