import { createFileRoute } from "@tanstack/react-router";
import { getLocale } from "@/data/site";
import { sectionHead } from "@/data/seo";
import { AboutPage } from "@/components/waiky/pages";
export const Route = createFileRoute("/$locale/nosotros")({
  head: ({ params }) => sectionHead(getLocale(params.locale), "about", "/nosotros"),
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <AboutPage locale={getLocale(locale)} />;
}
