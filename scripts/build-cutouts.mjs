// Smaller responsive copies of the product cut-outs used by the hero / showcase art.
// public/products/<name>.webp stays the full-size original; this writes
// public/products/w320, w480 and w800/<name>.webp (transparent webp).
//
//   node scripts/build-cutouts.mjs
//
// ProductCutout picks between them with srcset/sizes, so phones no longer download 1100px files.
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const DIR = path.resolve(import.meta.dirname, "../public/products");
const WIDTHS = [320, 480, 800];

const files = (await fs.readdir(DIR)).filter((f) => f.endsWith(".webp"));
for (const f of files) {
  const src = path.join(DIR, f);
  const { width } = await sharp(src).metadata();
  for (const w of WIDTHS) {
    if (width <= w) continue; // never upscale; srcset falls back to the original
    const out = path.join(DIR, `w${w}`, f);
    await fs.mkdir(path.dirname(out), { recursive: true });
    await sharp(src).resize({ width: w }).webp({ quality: 78, alphaQuality: 90, effort: 6 }).toFile(out);
  }
  const sizes = await Promise.all(
    WIDTHS.map((w) => fs.stat(path.join(DIR, `w${w}`, f)).then((s) => `${w}:${Math.round(s.size / 1024)}KB`, () => `${w}:—`)),
  );
  console.log(f, `${width}px`, sizes.join(" "));
}
