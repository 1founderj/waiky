import { createFileRoute } from "@tanstack/react-router";
import { getLocale } from "@/data/site";
import { pageHead } from "@/data/seo";
import { dictionary } from "@/data/i18n";
import { LegalPage } from "@/components/waiky/pages";
export const Route = createFileRoute("/$locale/legal")({
  head: ({ params }) => {
    const locale = getLocale(params.locale);
    const legal = dictionary(locale).legal;
    return pageHead(locale, legal.title, legal.intro, "/legal");
  },
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <LegalPage locale={getLocale(locale)} />;
}
