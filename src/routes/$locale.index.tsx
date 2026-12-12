import { createFileRoute } from "@tanstack/react-router";
import { getLocale } from "@/data/site";
import { sectionHead } from "@/data/seo";
import { HomePage } from "@/components/waiky/pages";
export const Route = createFileRoute("/$locale/")({
  head: ({ params }) => sectionHead(getLocale(params.locale), "home"),
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <HomePage locale={getLocale(locale)} />;
}
