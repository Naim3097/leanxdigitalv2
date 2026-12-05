// White marks for the home page's client loop, made from the supplied logos.
//
// Each logo in src/assets/work/logos/ is a square tile with the logo on the client's own colour (flat or a
// gradient). This finds the logo as the pixels that stand apart from the tile's background (estimated from the
// four corners, so gradients work too), fills them white, keeps the soft edges, trims the empty space and saves
// src/assets/work/marks/<same name>.png. Run it after adding or changing a logo:
//
//   npm run client-marks
//
// These are derived marks, a stand-in until each client sends its official one-colour (white) logo: put that file
// in src/assets/work/marks/ under the same name and do not run this script over it.
import sharp from 'sharp';
import { readdir, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOGOS = path.join(root, 'src/assets/work/logos');
const MARKS = path.join(root, 'src/assets/work/marks');
const force = process.argv.includes('--force');

// Distance from the background (0 to 441 in RGB) at which a pixel starts and finishes counting as logo
const SOFT = 26;
const SOLID = 92;
const PATCH = 12;
// Logos drawn in light greys and a colour on a dark tile (a chrome gear behind red words in white outlines, say)
// become one flat white like the others: what is lighter than the tile turns white and the coloured fills are cut
// out, so the words stay apart from what is behind them. Worked out at four times the size and averaged back down,
// so the edges stay smooth.
const FLAT = new Set(['jv-auto-lube']);
const FLAT_LIGHT = 36; // how much lighter than the tile a pixel's brightest channel (0 to 255) must be to turn white
const FLAT_COLOUR = 0.42; // the saturation above which a pixel is a coloured fill
const FLAT_SCALE = 4;
// Logos with a small line of words under the name, too small to read at a mark's size: the mark stops above it,
// so the rest of the logo is drawn larger
const NO_TAGLINE = new Set(['buana-kita', 'ftech', 'mna-dynamic-torque', 'saiboss-enterprise', 'zakat-selangor']);

await mkdir(MARKS, { recursive: true });
const exists = (p) => access(p).then(() => true, () => false);

// The flat white of a FLAT logo, at the tile's own size (corners: the tile's colour at its four corners)
const flat = async (file, w, h, corners) => {
  const [W, H] = [w * FLAT_SCALE, h * FLAT_SCALE];
  const { data } = await sharp(file).removeAlpha().resize(W, H, { kernel: 'cubic' }).raw().toBuffer({ resolveWithObject: true });
  const [tl, tr, bl, br] = corners.map((c) => Math.max(...c));
  // Each pixel of the mark is the share of its FLAT_SCALE x FLAT_SCALE block that turned white
  const alpha = new Uint32Array(w * h);
  for (let y = 0; y < H; y++) {
    const v = y / (H - 1);
    for (let x = 0; x < W; x++) {
      const u = x / (W - 1);
      const i = (y * W + x) * 3;
      const hi = Math.max(data[i], data[i + 1], data[i + 2]);
      const lo = Math.min(data[i], data[i + 1], data[i + 2]);
      const tile = (tl * (1 - u) + tr * u) * (1 - v) + (bl * (1 - u) + br * u) * v;
      const coloured = hi > 0 && (hi - lo) / hi > FLAT_COLOUR;
      if (!coloured && hi - tile >= FLAT_LIGHT) alpha[Math.floor(y / FLAT_SCALE) * w + Math.floor(x / FLAT_SCALE)]++;
    }
  }
  return Buffer.from(alpha.map((n) => Math.round((255 * n) / FLAT_SCALE ** 2)));
};

for (const file of (await readdir(LOGOS)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))) {
  const name = path.parse(file).name;
  const out = path.join(MARKS, `${name}.png`);
  if (!force && (await exists(out))) {
    console.log(`kept   ${path.relative(root, out)} (exists; --force to remake)`);
    continue;
  }
  const { data, info } = await sharp(path.join(LOGOS, file)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const at = (x, y, c) => data[(y * w + x) * 3 + c];
  // Average colour of a small patch in each corner
  const corner = (x0, y0) => {
    const sum = [0, 0, 0];
    for (let y = y0; y < y0 + PATCH; y++) for (let x = x0; x < x0 + PATCH; x++) for (let c = 0; c < 3; c++) sum[c] += at(x, y, c);
    return sum.map((s) => s / (PATCH * PATCH));
  };
  const [tl, tr, bl, br] = [corner(0, 0), corner(w - PATCH, 0), corner(0, h - PATCH), corner(w - PATCH, h - PATCH)];
  const alpha = FLAT.has(name) ? await flat(path.join(LOGOS, file), w, h, [tl, tr, bl, br]) : Buffer.alloc(w * h);
  if (!FLAT.has(name)) {
    for (let y = 0; y < h; y++) {
      const v = y / (h - 1);
      for (let x = 0; x < w; x++) {
        const u = x / (w - 1);
        let d2 = 0;
        for (let c = 0; c < 3; c++) {
          const bg = (tl[c] * (1 - u) + tr[c] * u) * (1 - v) + (bl[c] * (1 - u) + br[c] * u) * v;
          const diff = at(x, y, c) - bg;
          d2 += diff * diff;
        }
        const t = Math.min(1, Math.max(0, (Math.sqrt(d2) - SOFT) / (SOLID - SOFT)));
        alpha[y * w + x] = Math.round(255 * t * t * (3 - 2 * t));
      }
    }
  }
  // The logo's extent: every pixel that clearly belongs to it
  const inked = (x, y) => alpha[y * w + x] > 24;
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!inked(x, y)) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  if (maxX < 0) {
    console.log(`skip   ${file}: no logo found`);
    continue;
  }
  if (NO_TAGLINE.has(name)) {
    // Up through the tagline, then through the clear space above it: the mark ends on the row above that space
    const rowInked = (y) => {
      for (let x = minX; x <= maxX; x++) if (inked(x, y)) return true;
      return false;
    };
    let y = maxY;
    while (y > minY && rowInked(y)) y--;
    const space = y;
    while (y > minY && !rowInked(y)) y--;
    if (space - y >= 4) {
      maxY = y;
      [minX, maxX] = [w, -1];
      for (let yy = minY; yy <= maxY; yy++) {
        for (let x = 0; x < w; x++) {
          if (!inked(x, yy)) continue;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
        }
      }
    }
  }
  const pad = 3;
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const cw = Math.min(w, maxX + pad + 1) - left;
  const ch = Math.min(h, maxY + pad + 1) - top;
  const rgba = Buffer.alloc(cw * ch * 4);
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const i = (y * cw + x) * 4;
      rgba[i] = rgba[i + 1] = rgba[i + 2] = 255;
      rgba[i + 3] = alpha[(y + top) * w + (x + left)];
    }
  }
  await sharp(rgba, { raw: { width: cw, height: ch, channels: 4 } }).png({ compressionLevel: 9 }).toFile(out);
  console.log(`made   ${path.relative(root, out)} ${cw}x${ch}`);
}
