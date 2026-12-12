import { createFileRoute } from "@tanstack/react-router";
import { getLocale } from "@/data/site";
import { sectionHead } from "@/data/seo";
import { ContactPage } from "@/components/waiky/pages";
export const Route = createFileRoute("/$locale/contacto")({
  head: ({ params }) => sectionHead(getLocale(params.locale), "contact", "/contacto"),
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  return <ContactPage locale={getLocale(locale)} />;
}
