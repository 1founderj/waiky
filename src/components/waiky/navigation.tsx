import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { Locale } from "@/data/site";
export type Page =
  | "home"
  | "destinations"
  | "destination"
  | "experiences"
  | "category"
  | "tour"
  | "about"
  | "schools"
  | "contact"
  | "legal";
export function PageLink({
  locale,
  page,
  slug = "",
  children,
  className = "",
  onClick,
}: {
  locale: Locale;
  page: Page;
  slug?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const shared = { className, onClick, children };
  switch (page) {
    case "home":
      return <Link to="/$locale" params={{ locale }} {...shared} />;
    case "destinations":
      return <Link to="/$locale/destinos" params={{ locale }} {...shared} />;
    case "destination":
      return (
        <Link
          to="/$locale/destinos/$destination"
          params={{ locale, destination: slug }}
          {...shared}
        />
      );
    case "experiences":
      return <Link to="/$locale/experiencias" params={{ locale }} {...shared} />;
    case "category":
      return (
        <Link
          to="/$locale/experiencias/$category"
          params={{ locale, category: slug }}
          {...shared}
        />
      );
    case "tour":
      return <Link to="/$locale/tours/$tour" params={{ locale, tour: slug }} {...shared} />;
    case "about":
      return <Link to="/$locale/nosotros" params={{ locale }} {...shared} />;
    case "schools":
      return <Link to="/$locale/viajes-escolares" params={{ locale }} {...shared} />;
    case "contact":
      return <Link to="/$locale/contacto" params={{ locale }} {...shared} />;
    case "legal":
      return <Link to="/$locale/legal" params={{ locale }} {...shared} />;
  }
}
export function currentPage(pathname: string): { page: Page; slug: string } {
  const [, locale, section, slug = ""] = pathname.split("/");
  if (!locale || !section) return { page: "home", slug: "" };
  switch (section) {
    case "destinos":
      return { page: slug ? "destination" : "destinations", slug };
    case "experiencias":
      return { page: slug ? "category" : "experiences", slug };
    case "tours":
      return { page: "tour", slug };
    case "nosotros":
      return { page: "about", slug };
    case "viajes-escolares":
      return { page: "schools", slug };
    case "contacto":
      return { page: "contact", slug };
    case "legal":
      return { page: "legal", slug };
    default:
      return { page: "home", slug: "" };
  }
}
