import { createFileRoute } from "@tanstack/react-router";
import { getLocale } from "@/data/site";
import { sectionHead } from "@/data/seo";
import { ExperiencesPage } from "@/components/waiky/pages";
export const Route = createFileRoute("/$locale/experiencias/")({
  head: ({ params }) => sectionHead(getLocale(params.locale), "experiences", "/experiencias"),
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <ExperiencesPage locale={getLocale(locale)} />;
}
