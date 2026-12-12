import { writeFileSync } from "node:fs";
import { categories, locales, tours } from "../src/data/site.ts";
const raw = process.env["VITE_SITE_URL"];
if (!raw)
  throw new Error(
    "Set VITE_SITE_URL to the real published HTTPS origin before generating the sitemap.",
  );
const parsed = new URL(raw);
if (parsed.protocol !== "https:" || parsed.pathname !== "/")
  throw new Error("VITE_SITE_URL must be an HTTPS origin without a path.");
const origin = parsed.origin;
const paths = [
  "",
  "/destinos",
  "/destinos/arequipa",
  "/experiencias",
  "/nosotros",
  "/viajes-escolares",
  "/contacto",
  "/legal",
  ...categories.map((c) => `/experiencias/${c}`),
  ...tours.map((t) => `/tours/${t.id}`),
];
const entries = paths.flatMap((path) =>
  locales.map(
    (locale) =>
      `<url><loc>${origin}/${locale}${path}</loc>${locales.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${origin}/${l}${path}"/>`).join("")}<xhtml:link rel="alternate" hreflang="x-default" href="${origin}/es${path}"/></url>`,
  ),
);
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join("")}</urlset>\n`,
);
writeFileSync(
  "public/robots.txt",
  [
    "User-agent: Googlebot",
    "Allow: /",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "",
    "User-agent: Twitterbot",
    "Allow: /",
    "",
    "User-agent: facebookexternalhit",
    "Allow: /",
    "",
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n"),
);
console.log(`sitemap.xml y robots.txt generados para ${origin} (${entries.length} URL)`);
