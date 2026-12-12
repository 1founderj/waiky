import { dictionary } from "./i18n";
import { contact, locales, type Locale, type TourRecord } from "./site";
export const siteOrigin =
  (import.meta.env["VITE_SITE_URL"] as string | undefined)?.replace(/\/$/, "") ?? "";
export const defaultOgImage = "/og-default.jpg";
function absoluteUrl(path?: string) {
  if (!path || !siteOrigin) return undefined;
  return path.startsWith("http") ? path : `${siteOrigin}${path}`;
}
export function pageHead(
  locale: Locale,
  title: string,
  description: string,
  path = "",
  image: string = defaultOgImage,
) {
  const fullTitle =
    title === "Waiky Adventours"
      ? `${title} | ${dictionary(locale).ui.peru}`
      : `${title} | Waiky Adventours`;
  const shareImage = absoluteUrl(image);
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
      ...(shareImage
        ? [
            { property: "og:image", content: shareImage },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:image", content: shareImage },
          ]
        : []),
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
/**
 * Head de una ficha de tour: metadatos propios, imagen de portada cuando existe,
 * y datos estructurados de producto (con oferta si hay precio publicado).
 */
export function tourHead({
  locale,
  tour,
  name,
  description,
  image,
}: {
  locale: Locale;
  tour: TourRecord;
  name: string;
  description: string;
  image?: string;
}) {
  const path = `/tours/${tour.id}`;
  const base = pageHead(locale, name, description, path, image ?? defaultOgImage);
  const url = siteOrigin ? `${siteOrigin}/${locale}${path}` : undefined;
  const shareImage = absoluteUrl(image ?? defaultOgImage);
  const product: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": tour.price ? "Product" : "TouristTrip",
    name,
    description,
    ...(url ? { url } : {}),
    ...(shareImage ? { image: shareImage } : {}),
    ...(tour.duration ? { duration: tour.duration } : {}),
    provider: {
      "@type": "TravelAgency",
      name: "Waiky Adventours",
      ...(siteOrigin ? { url: siteOrigin } : {}),
    },
  };
  if (tour.price) {
    product["offers"] = {
      "@type": "Offer",
      price: tour.price,
      priceCurrency: "PEN",
      availability: "https://schema.org/InStock",
      ...(url ? { url } : {}),
    };
  }
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Waiky Adventours",
        ...(siteOrigin ? { item: `${siteOrigin}/${locale}` } : {}),
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        ...(url ? { item: url } : {}),
      },
    ],
  };
  return {
    ...base,
    scripts: [
      ...base.scripts,
      { type: "application/ld+json", children: JSON.stringify(product) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumb) },
    ],
  };
}
