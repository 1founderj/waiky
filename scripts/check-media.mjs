// Valida el material audiovisual: existencia, nombres, pesos y dimensiones declaradas.
// Uso: node scripts/check-media.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ASSETS = path.join(ROOT, "src", "assets", "tours");
const MEDIA = path.join(ROOT, "src", "data", "media.ts");
const LOCALES = path.join(ROOT, "src", "locales", "es.json");

const IMAGE_LIMIT = 500 * 1024;
const IMAGE_WARN = 300 * 1024;
const VIDEO_LIMIT = 6 * 1024 * 1024;
const POSTER_LIMIT = 220 * 1024;
const ALLOWED_ORPHANS = new Set(["waiky-logo.png"]);

const errors = [];
const warnings = [];

function imageSize(buffer) {
  if (buffer.length > 24 && buffer.toString("ascii", 1, 4) === "PNG")
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20), format: "png" };
  if (buffer.length > 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buffer[offset + 1];
      const length = buffer.readUInt16BE(offset + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
        return {
          height: buffer.readUInt16BE(offset + 5),
          width: buffer.readUInt16BE(offset + 7),
          format: "jpeg",
        };
      offset += 2 + length;
    }
    return null;
  }
  if (
    buffer.length > 30 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    const chunk = buffer.toString("ascii", 12, 16);
    if (chunk === "VP8X")
      return {
        width: 1 + buffer.readUIntLE(24, 3),
        height: 1 + buffer.readUIntLE(27, 3),
        format: "webp",
      };
    if (chunk === "VP8 ") {
      const width = buffer.readUInt16LE(26) & 0x3fff;
      const height = buffer.readUInt16LE(28) & 0x3fff;
      return { width, height, format: "webp" };
    }
    if (chunk === "VP8L") {
      const bits = buffer.readUInt32LE(21);
      return {
        width: (bits & 0x3fff) + 1,
        height: ((bits >> 14) & 0x3fff) + 1,
        format: "webp",
      };
    }
  }
  return null;
}

const source = readFileSync(MEDIA, "utf8");

const imports = new Map();
for (const match of source.matchAll(/import\s+(\w+)\s+from\s+"@\/assets\/tours\/([^"?]+)\?url"/g))
  imports.set(match[1], match[2]);

const aliases = new Map();
for (const match of source.matchAll(/const\s+(\w+)\s*=\s*asAsset\((\w+)\)/g))
  aliases.set(match[1], match[2]);

const declared = new Map();
const declare = (alias, width, height) => {
  const variable = aliases.get(alias);
  const file = variable ? imports.get(variable) : undefined;
  if (file) declared.set(file, { width, height });
};
for (const m of source.matchAll(/photo\((\w+),\s*(\d+),\s*(\d+)\)/g))
  declare(m[1], Number(m[2]), Number(m[3]));
for (const m of source.matchAll(/clip\((\w+),\s*\w+,\s*(\d+),\s*(\d+)\)/g))
  declare(m[1], Number(m[2]), Number(m[3]));
for (const m of source.matchAll(/(landscape|portrait)\((\w+)\)/g))
  declare(m[2], m[1] === "landscape" ? 1280 : 960, m[1] === "landscape" ? 960 : 1280);
for (const m of source.matchAll(/\[([^\]]+)\]\.map\((landscape|portrait)\)/g)) {
  for (const alias of m[1].split(",").map((s) => s.trim())) {
    declare(alias, m[2] === "landscape" ? 1280 : 960, m[2] === "landscape" ? 960 : 1280);
  }
}

const files = readdirSync(ASSETS).filter((f) => !f.endsWith(".asset.json"));
const referenced = new Set(imports.values());

for (const [variable, file] of imports) {
  if (!files.includes(file)) errors.push(`import de un archivo inexistente: ${file} (${variable})`);
}

const stats = { images: 0, videos: 0, total: 0 };
for (const file of files) {
  const full = path.join(ASSETS, file);
  const size = statSync(full).size;
  stats.total += size;
  const isImage = /\.(webp|jpg|jpeg|png)$/i.test(file);
  const isVideo = /\.mp4$/i.test(file);
  if (isImage) stats.images += 1;
  if (isVideo) stats.videos += 1;
  if (!/^[a-z0-9-]+\.(webp|jpg|jpeg|png|mp4)$/.test(file))
    warnings.push(`nombre fuera de convención: ${file}`);
  if (isVideo && size > VIDEO_LIMIT)
    errors.push(`vídeo demasiado pesado: ${file} (${Math.round(size / 1024)} KB)`);
  if (isImage && size > IMAGE_LIMIT)
    errors.push(`imagen demasiado pesada: ${file} (${Math.round(size / 1024)} KB)`);
  if (isImage && size > IMAGE_WARN && size <= IMAGE_LIMIT)
    warnings.push(`imagen pesada (${Math.round(size / 1024)} KB): ${file}`);
  if (/-poster\.(jpg|jpeg|png|webp)$/i.test(file) && size > POSTER_LIMIT)
    warnings.push(`póster pesado (${Math.round(size / 1024)} KB): ${file}`);
  if (!referenced.has(file) && !ALLOWED_ORPHANS.has(file))
    warnings.push(`archivo no declarado en media.ts: ${file}`);
  if (isImage) {
    const real = imageSize(readFileSync(full));
    const expected = declared.get(file);
    if (real && expected && (real.width !== expected.width || real.height !== expected.height))
      errors.push(
        `dimensiones declaradas ${expected.width}x${expected.height} pero el archivo ${file} mide ${real.width}x${real.height}`,
      );
    if (!real) warnings.push(`no se pudo leer el tamaño de ${file}`);
  }
}

const catalog = JSON.parse(readFileSync(LOCALES, "utf8")).tours;
const withCover = new Set();
for (const m of source.matchAll(/(?:"([a-z0-9-]+)"|([a-z0-9]+)):\s*\{[^}]*cover:/g))
  withCover.add(m[1] ?? m[2]);
const withoutCover = Object.keys(catalog).filter((id) => !withCover.has(id));

console.log(
  `Archivos: ${files.length} (${stats.images} imágenes, ${stats.videos} vídeos) · ${Math.round(stats.total / 1024 / 1024)} MB`,
);
console.log(`Tours con portada declarada: ${withCover.size}/${Object.keys(catalog).length}`);
if (withoutCover.length)
  console.log(`Sin portada (${withoutCover.length}): ${withoutCover.join(", ")}`);
for (const warning of warnings) console.log(`  aviso: ${warning}`);
for (const error of errors) console.log(`  error: ${error}`);
console.log(errors.length ? `\n${errors.length} error(es)` : "\nSin errores");
process.exit(errors.length ? 1 : 0);
