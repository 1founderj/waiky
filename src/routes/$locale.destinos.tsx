import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/$locale/destinos")({ component: DestinationsLayout });
function DestinationsLayout() {
  return <Outlet />;
}
