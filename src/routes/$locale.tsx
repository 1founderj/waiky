import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { isLocale } from "@/data/site";
export const Route = createFileRoute("/$locale")({
  beforeLoad: ({ params }) => {
    if (!isLocale(params.locale)) throw notFound();
  },
  component: LocaleLayout,
});
function LocaleLayout() {
  return <Outlet />;
}
