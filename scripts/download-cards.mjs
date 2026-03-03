import { writeFileSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "public", "cards");
const WIDTH = 400;

mkdirSync(OUT_DIR, { recursive: true });

async function download(wikiFilename, outName) {
  const outPath = join(OUT_DIR, outName);
  if (existsSync(outPath)) {
    console.log(`  SKIP ${outName}`);
    return;
  }

  const url = `https://commons.wikimedia.org/w/thumb.php?f=${encodeURIComponent(wikiFilename)}&w=${WIDTH}`;
  const res = await fetch(url);
  if (!res.ok) {
    console.log(`  FAIL ${outName} (${res.status})`);
    return;
  }

  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(outPath, buf);
  console.log(`  GET  ${outName} (${(buf.length / 1024).toFixed(0)}KB)`);
}

// Major Arcana
const majorNames = [
  "the-magician", "the-high-priestess", "the-empress", "the-emperor",
  "the-hierophant", "the-lovers", "the-chariot", "strength",
  "the-hermit", "wheel-of-fortune", "justice", "the-hanged-man",
  "death", "temperance", "the-devil", "the-tower",
  "the-star", "the-moon", "the-sun", "judgement", "the-world",
];

console.log("=== Major Arcana (22) ===");
await download("TT_Tarot.png", "the-fool.png");
for (let i = 0; i < majorNames.length; i++) {
  await download(`T${i + 1}_Tarot.png`, `${majorNames[i]}.png`);
}

// Minor Arcana - suit mapping
const suits = [
  { code: "B", name: "wands" },
  { code: "C", name: "cups" },
  { code: "S", name: "swords" },
  { code: "P", name: "pentacles" },
];

console.log("\n=== Minor Arcana - Pips (40) ===");
for (const { code, name } of suits) {
  for (let num = 1; num <= 10; num++) {
    const rank = num === 1 ? "ace" : String(num);
    await download(`${num}${code}_Tarot.png`, `${rank}-of-${name}.png`);
  }
}

console.log("\n=== Minor Arcana - Courts (16) ===");
const courts = [
  { code: "J", name: "page" },
  { code: "H", name: "knight" },
  { code: "Q", name: "queen" },
  { code: "K", name: "king" },
];

for (const { code: suitCode, name: suitName } of suits) {
  for (const { code: rankCode, name: rankName } of courts) {
    await download(`${rankCode}${suitCode}_Tarot.png`, `${rankName}-of-${suitName}.png`);
  }
}

// Count results
const { readdirSync } = await import("fs");
const count = readdirSync(OUT_DIR).filter((f) => f.endsWith(".png")).length;
console.log(`\n=== Done! ${count}/78 cards downloaded ===`);
