import { dictionary } from "./i18n";
import { contact, locales, type Locale } from "./site";
export const siteOrigin =
  (import.meta.env["VITE_SITE_URL"] as string | undefined)?.replace(/\/$/, "") ?? "";
export function pageHead(locale: Locale, title: string, description: string, path = "") {
  const fullTitle =
    title === "Waiky Adventours"
      ? `${title} | ${dictionary(locale).ui.peru}`
      : `${title} | Waiky Adventours`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      {
        property: "og:locale",
        content: ({ es: "es_PE", en: "en_US", de: "de_DE", fr: "fr_FR" } as const)[locale],
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: siteOrigin
      ? [
          { rel: "canonical", href: `${siteOrigin}/${locale}${path}` },
          ...locales.map((l) => ({
            rel: "alternate",
            hrefLang: l,
            href: `${siteOrigin}/${l}${path}`,
          })),
          { rel: "alternate", hrefLang: "x-default", href: `${siteOrigin}/es${path}` },
        ]
      : [],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: "Waiky Adventours",
          email: contact.email,
          telephone: contact.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Calle Santa Marta 101, Cercado",
            addressLocality: "Arequipa",
            addressCountry: "PE",
          },
          sameAs: [contact.instagram, contact.facebook, contact.tiktok],
          ...(siteOrigin ? { url: siteOrigin } : {}),
        }),
      },
    ],
  };
}
export function sectionHead(
  locale: Locale,
  section: keyof ReturnType<typeof dictionary>["pages"],
  path = "",
) {
  const p = dictionary(locale).pages[section];
  return pageHead(locale, p.title, p.description, path);
}
