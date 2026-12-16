import { useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Menu,
  X,
  MapPin,
  Mail,
  MessageCircle,
  Globe,
  Instagram,
  Sun,
  Moon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logoBlackUrl from "@/assets/logo/logo-negro.png?url";
import logoWhiteUrl from "@/assets/logo/logo-blanco.png?url";
import { contact, getLocale, locales } from "@/data/site";
import { dictionary } from "@/data/i18n";
import { whatsappLink } from "@/data/whatsapp";
import { PageLink, currentPage, type Page } from "./navigation";
import { trackEvent, configureAnalytics } from "@/data/analytics";
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const locale = getLocale(pathname.split("/")[1]);
  const d = dictionary(locale);
  const t = d.ui;
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const current = currentPage(pathname);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const target = window as unknown as { dataLayer?: Record<string, unknown>[] };
    configureAnalytics((event) => {
      target.dataLayer = target.dataLayer ?? [];
      target.dataLayer.push({ ...event });
    });
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    setOpen(false);
    setLanguageOpen(false);
  }, [locale, pathname]);
  useEffect(() => {
    const view = currentPage(pathname);
    if (view.page === "tour") trackEvent({ event: "tour_view", locale, tourId: view.slug });
    function click(e: MouseEvent) {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (anchor?.href.startsWith("https://wa.me/"))
        trackEvent({
          event: "whatsapp_click",
          locale,
          ...(view.page === "tour" ? { tourId: view.slug } : {}),
        });
      if (anchor?.closest(".language-menu")) trackEvent({ event: "language_change", locale });
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [locale, pathname]);
  const nav: Page[] = ["destinations", "experiences", "about", "schools", "contact"];
  function toggleTheme() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("waiky-theme", next ? "dark" : "light");
    } catch {
      // Sin almacenamiento: el cambio vale solo para esta visita.
    }
  }
  const label = (p: Page) =>
    p === "destinations"
      ? t.destinations
      : p === "experiences"
        ? t.experiences
        : p === "about"
          ? t.about
          : p === "schools"
            ? t.schools
            : t.contact;
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <PageLink locale={locale} page="home" className="brand-logo">
            <img
              className="logo-on-light"
              src={logoBlackUrl}
              alt="Waiky Adventours"
              width="190"
              height="74"
            />
            <img
              className="logo-on-dark"
              src={logoWhiteUrl}
              alt="Waiky Adventours"
              width="190"
              height="74"
            />
          </PageLink>
          <nav className="desktop-nav" aria-label={t.menu}>
            {nav.map((p) => (
              <PageLink
                key={p}
                locale={locale}
                page={p}
                className={`nav-link ${current.page === p ? "nav-active" : ""}`}
              >
                {label(p)}
              </PageLink>
            ))}
          </nav>
          <div className="header-tools">
            <Button
              variant="ghost"
              size="icon"
              className="theme-toggle"
              aria-label={t.theme}
              title={t.theme}
              onClick={toggleTheme}
            >
              <Moon className="theme-icon theme-icon-light" />
              <Sun className="theme-icon theme-icon-dark" />
            </Button>
            <div className="language-control">
              <Button
                variant="ghost"
                className="language-button"
                aria-label={t.language}
                aria-expanded={languageOpen}
                onClick={() => setLanguageOpen(!languageOpen)}
              >
                <Globe size={15} />
                {locale.toUpperCase()}
                <span className="small-chevron">⌄</span>
              </Button>
              {languageOpen && (
                <div className="language-menu">
                  {locales.map((l) => (
                    <PageLink
                      key={l}
                      locale={l}
                      page={current.page}
                      slug={current.slug}
                      className={`language-option ${l === locale ? "selected" : ""}`}
                      onClick={() => setLanguageOpen(false)}
                    >
                      {
                        ({ es: "Español", en: "English", de: "Deutsch", fr: "Français" } as const)[
                          l
                        ]
                      }
                      <span>{l.toUpperCase()}</span>
                    </PageLink>
                  ))}
                </div>
              )}
            </div>
            <Button asChild className="header-cta">
              <a
                href={whatsappLink(locale, { subject: t.contactSubject })}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle />
                {t.consult}
                <ArrowUpRight />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu-button"
              aria-label={open ? t.close : t.menu}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label={t.menu}>
            {nav.map((p) => (
              <PageLink key={p} locale={locale} page={p} onClick={() => setOpen(false)}>
                {label(p)}
                <ArrowUpRight />
              </PageLink>
            ))}
            <a
              className="mobile-whatsapp"
              href={whatsappLink(locale, { subject: t.contactSubject })}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle />
              {t.consult}
            </a>
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container-wide footer-grid">
          <div>
            <PageLink locale={locale} page="home">
              <img
                className="footer-logo"
                src={logoWhiteUrl}
                alt="Waiky Adventours"
                width="216"
                height="85"
              />
            </PageLink>
            <p className="footer-intro">{d.content.footerDesc}</p>
            <div className="footer-social">
              <a
                href={contact.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram />
              </a>
              <a
                href={contact.facebook}
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                f
              </a>
              <a
                href={contact.tiktok}
                aria-label="TikTok"
                target="_blank"
                rel="noopener noreferrer"
              >
                ♪
              </a>
            </div>
          </div>
          <div>
            <h3>{t.explore}</h3>
            {nav.slice(0, 2).map((p) => (
              <PageLink key={p} locale={locale} page={p}>
                {label(p)}
              </PageLink>
            ))}
            <PageLink locale={locale} page="category" slug="montana">
              {d.categories.montana.name}
            </PageLink>
            <PageLink locale={locale} page="category" slug="aventura">
              {d.categories.aventura.name}
            </PageLink>
            <PageLink locale={locale} page="category" slug="cultura">
              {d.categories.cultura.name}
            </PageLink>
          </div>
          <div>
            <h3>Waiky Adventours</h3>
            {nav.slice(2).map((p) => (
              <PageLink key={p} locale={locale} page={p}>
                {label(p)}
              </PageLink>
            ))}
          </div>
          <div>
            <h3>{t.contact}</h3>
            <p className="footer-contact">
              <MapPin />
              {contact.address}
            </p>
            <a className="footer-contact" href={`mailto:${contact.email}`}>
              <Mail />
              {contact.email}
            </a>
            <a
              className="footer-contact"
              href={whatsappLink(locale, { subject: t.contactSubject })}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle />
              {contact.phone}
            </a>
          </div>
        </div>
        <div className="container-wide footer-bottom">
          <span>© 2026 Waiky Adventours. {t.copyright}</span>
          <span className="footer-legal">
            <PageLink locale={locale} page="legal">
              {t.legal}
            </PageLink>
            <span>AREQUIPA · PERÚ</span>
          </span>
        </div>
      </footer>
      <Button asChild size="icon" className="floating-whatsapp">
        <a
          href={whatsappLink(locale, { subject: t.contactSubject })}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.consult}
          title={t.consult}
        >
          <MessageCircle />
        </a>
      </Button>
    </>
  );
}
