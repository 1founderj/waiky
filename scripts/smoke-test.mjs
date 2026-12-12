// Prueba de humo del sitio: todas las rutas en todos los idiomas.
// Uso:
//   node scripts/smoke-test.mjs                  # contra el build local (.output)
//   node scripts/smoke-test.mjs --url https://dominio   # contra un sitio publicado
import { readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const urlIndex = args.indexOf("--url");
const target = urlIndex >= 0 ? args[urlIndex + 1]?.replace(/\/$/, "") : undefined;
if (urlIndex >= 0 && !target) {
  console.error("Falta la URL después de --url");
  process.exit(2);
}

const locales = ["es", "en", "de", "fr"];
const dictionaries = Object.fromEntries(
  locales.map((l) => [
    l,
    JSON.parse(readFileSync(path.join(ROOT, "src/locales", `${l}.json`), "utf8")),
  ]),
);
const tourIds = Object.keys(dictionaries.es.tours);
const categories = ["montana", "aventura", "cultura"];
const staticPaths = [
  "",
  "/destinos",
  "/destinos/arequipa",
  "/experiencias",
  "/nosotros",
  "/viajes-escolares",
  "/contacto",
  "/legal",
  ...categories.map((c) => `/experiencias/${c}`),
];

let handler;
if (!target) {
  const entry = path.join(ROOT, ".output/server/index.mjs");
  const mod = await import(pathToFileURL(entry).href);
  handler = mod.default?.fetch ?? mod.fetch;
  if (!handler) {
    console.error("No existe un build en .output. Ejecuta `npm run build` primero.");
    process.exit(2);
  }
}
const context = { waitUntil() {}, passThroughOnException() {} };

async function get(url) {
  if (handler) return handler(new Request(`http://localhost${url}`), {}, context);
  return fetch(`${target}${url}`, { redirect: "manual" });
}

function decode(html) {
  return html
    .replace(/<!--.*?-->/g, "")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&middot;/g, "·");
}

const queue = [];
for (const locale of locales) {
  for (const p of staticPaths) queue.push({ locale, path: `/${locale}${p}`, kind: "page" });
  for (const id of tourIds)
    queue.push({ locale, path: `/${locale}/tours/${id}`, kind: "tour", id });
}
if (target) queue.push({ locale: "es", path: "/og-default.jpg", kind: "asset" });

const failures = [];
const perLocale = Object.fromEntries(locales.map((l) => [l, { ok: 0, fail: 0 }]));
let index = 0;

async function worker() {
  while (index < queue.length) {
    const item = queue[index++];
    try {
      const response = await get(item.path);
      const status = response.status;
      const html = item.kind === "asset" ? "" : decode(await response.text());
      if (status !== 200) {
        failures.push(`${item.path} → HTTP ${status}`);
        perLocale[item.locale].fail += 1;
        continue;
      }
      if (item.kind === "page" && !html.includes(`<html lang="${item.locale}"`)) {
        failures.push(`${item.path} → lang distinto de ${item.locale}`);
        perLocale[item.locale].fail += 1;
        continue;
      }
      if (item.kind === "tour") {
        const expected = dictionaries[item.locale].tours[item.id].name;
        if (!html.includes(expected)) {
          failures.push(`${item.path} → no contiene «${expected}»`);
          perLocale[item.locale].fail += 1;
          continue;
        }
        const escaped = expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        if (
          !html.includes("application/ld+json") ||
          !new RegExp(`"name":"${escaped.replace(/"/g, '\\"')}"`).test(html)
        ) {
          failures.push(`${item.path} → sin datos estructurados del tour`);
          perLocale[item.locale].fail += 1;
          continue;
        }
      }
      perLocale[item.locale].ok += 1;
    } catch (error) {
      failures.push(`${item.path} → ${error instanceof Error ? error.message : String(error)}`);
      perLocale[item.locale].fail += 1;
    }
  }
}

const started = Date.now();
await Promise.all(Array.from({ length: 8 }, worker));

const expectedNotFound = [
  "/es/tours/no-existe",
  "/es/ruta-inexistente",
  "/en/tours/tour-inexistente",
];
for (const path of expectedNotFound) {
  const response = await get(path);
  if (response.status !== 404)
    failures.push(`${path} → se esperaba 404 y devolvió ${response.status}`);
}
const seconds = ((Date.now() - started) / 1000).toFixed(1);

console.log(`Destino: ${target ?? "build local (.output)"}`);
console.log(`Rutas comprobadas: ${queue.length + expectedNotFound.length} en ${seconds}s`);
for (const locale of locales)
  console.log(`  ${locale}: ${perLocale[locale].ok} ok · ${perLocale[locale].fail} fallos`);
if (failures.length) {
  console.log("\nFallos:");
  for (const failure of failures.slice(0, 40)) console.log(`  - ${failure}`);
  if (failures.length > 40) console.log(`  … y ${failures.length - 40} más`);
}
console.log(failures.length ? `\n${failures.length} fallo(s)` : "\nTodo correcto");
process.exit(failures.length ? 1 : 0);
