import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/$locale/experiencias")({ component: ExperiencesLayout });
function ExperiencesLayout() {
  return <Outlet />;
}
