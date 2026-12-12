import { createFileRoute, notFound } from "@tanstack/react-router";
import { categories, getLocale } from "@/data/site";
import { pageHead } from "@/data/seo";
import { dictionary } from "@/data/i18n";
import { ExperiencesPage } from "@/components/waiky/pages";
export const Route = createFileRoute("/$locale/experiencias/$category")({
  loader: ({ params }) => {
    const category = categories.find((c) => c === params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ params, loaderData }) => {
    const locale = getLocale(params.locale);
    if (!loaderData) return pageHead(locale, dictionary(locale).ui.missing, "");
    const p = dictionary(locale).categories[loaderData.category];
    return pageHead(locale, p.name, p.description, `/experiencias/${loaderData.category}`);
  },
  component: Page,
});
function Page() {
  const { locale } = Route.useParams();
  const { category } = Route.useLoaderData();
  return <ExperiencesPage locale={getLocale(locale)} category={category} />;
}
