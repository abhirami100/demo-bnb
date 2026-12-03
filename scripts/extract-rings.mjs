/**
 * Pull the wire coils out of a spiral-notebook cut-out into a same-sized transparent image, so the
 * flat <Notebook photo> can keep the coils at the binding while the cover swings open.
 *
 *   node scripts/extract-rings.mjs public/products/notebook-red-car.webp public/products/notebook-red-car-rings.webp 0.118
 *
 * The last argument is the right edge of the coils (incl. the punched holes) as a fraction of the width.
 */
import sharp from "sharp";

const [src, out, edge = "0.1"] = process.argv.slice(2);
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, X = Math.round(W * +edge);

const ringish = (x, y) => {
  const i = (y * W + x) * 4;
  const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
  if (a < 20) return false;
  return Math.max(r, g, b) - Math.min(r, g, b) < 38 && (r + g + b) / 3 < 150; // dark, unsaturated metal
};

// Rows that carry a coil: dark pixels left of the cover board.
const band = new Uint8Array(H);
for (let y = 0; y < H; y++) {
  let n = 0;
  for (let x = 3; x < Math.round(W * 0.04); x++) if (ringish(x, y)) n++;
  if (n >= 3) for (let d = -3; d <= 3; d++) if (y + d >= 0 && y + d < H) band[y + d] = 1;
}
const m = new Uint8Array(W * H);
for (let y = 0; y < H; y++) if (band[y]) for (let x = 0; x <= X; x++) if (ringish(x, y)) m[y * W + x] = 1;

// Drop specks of dark foliage that slipped through.
const seen = new Uint8Array(W * H);
for (let s = 0; s < W * H; s++) {
  if (!m[s] || seen[s]) continue;
  const stack = [s], comp = [];
  seen[s] = 1;
  while (stack.length) {
    const c = stack.pop();
    comp.push(c);
    const cx = c % W, cy = (c / W) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = cx + dx, ny = cy + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx;
      if (m[n] && !seen[n]) { seen[n] = 1; stack.push(n); }
    }
  }
  if (comp.length < 40) for (const c of comp) m[c] = 0;
}

const o = Buffer.alloc(W * H * 4);
for (let s = 0; s < W * H; s++) if (m[s]) for (let k = 0; k < 4; k++) o[s * 4 + k] = data[s * 4 + k];
await sharp(o, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(out);
console.log(`${out}: ${W}×${H}`);
