import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { inflateRawSync } from "node:zlib";

// Extract text from word/document.xml inside a .docx (a ZIP). No deps.
function readDocxText(file) {
  const buf = readFileSync(file);
  // Find End of Central Directory
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) return "";
  const cdOffset = buf.readUInt32LE(eocd + 16);
  const cdCount = buf.readUInt16LE(eocd + 10);
  let p = cdOffset;
  for (let n = 0; n < cdCount; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) break;
    const compMethod = buf.readUInt16LE(p + 10);
    const compSize = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const localOffset = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    if (name === "word/document.xml") {
      const lNameLen = buf.readUInt16LE(localOffset + 26);
      const lExtraLen = buf.readUInt16LE(localOffset + 28);
      const dataStart = localOffset + 30 + lNameLen + lExtraLen;
      const compData = buf.subarray(dataStart, dataStart + compSize);
      const xml =
        compMethod === 0 ? compData.toString("utf8") : inflateRawSync(compData).toString("utf8");
      // Convert XML to plain text
      return xml
        .replace(/<w:p[ >]/g, "\n<w:p ")
        .replace(/<w:tab\/>/g, "\t")
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\n{2,}/g, "\n")
        .trim();
    }
    p += 46 + nameLen + extraLen + commentLen;
  }
  return "";
}

const dir = process.argv[2];
const files = readdirSync(dir).filter((f) => f.toLowerCase().endsWith(".docx"));
for (const f of files) {
  const text = readDocxText(join(dir, f));
  const firstLines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(" | ");
  console.log(`FILE: ${f}`);
  console.log(`  TITLE: ${firstLines.slice(0, 160)}`);
  console.log("");
}
