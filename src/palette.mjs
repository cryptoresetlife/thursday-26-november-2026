// Turns the truecolour entry.png into a 256-colour indexed PNG (the page is flat colour plus anti-aliased text,
// so 256 well-chosen colours are enough). Colours are bucketed at 5 bits per channel, the 256 most used buckets
// become the palette (their mean colour), and every other pixel takes the nearest palette colour.
//   node src/palette.mjs        (run after src/render.mjs)
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync, deflateSync, crc32 } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const file = fileURLToPath(new URL('../entry.png', import.meta.url));
const png = readFileSync(file);
let at = 8, head = null;
const parts = [];
while (at < png.length) {
  const len = png.readUInt32BE(at), type = png.toString('latin1', at + 4, at + 8);
  if (type === 'IHDR') head = png.subarray(at + 8, at + 8 + len);
  if (type === 'IDAT') parts.push(png.subarray(at + 8, at + 8 + len));
  at += 12 + len;
}
const W = head.readUInt32BE(0), H = head.readUInt32BE(4);
if (head[8] !== 8 || (head[9] !== 6 && head[9] !== 2)) throw new Error('run this on the truecolour render');
const n = head[9] === 6 ? 4 : 3, stride = W * n;
const z = inflateSync(Buffer.concat(parts));
const px = Buffer.alloc(H * stride);
const pth = (a, b, c) => { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); return pa <= pb && pa <= pc ? a : pb <= pc ? b : c; };
for (let y = 0; y < H; y++) {
  const f = z[y * (stride + 1)];
  for (let x = 0; x < stride; x++) {
    const a = x >= n ? px[y * stride + x - n] : 0, b = y ? px[(y - 1) * stride + x] : 0, c = x >= n && y ? px[(y - 1) * stride + x - n] : 0;
    px[y * stride + x] = (z[y * (stride + 1) + 1 + x] + [0, a, b, (a + b) >> 1, pth(a, b, c)][f]) & 255;
  }
}

// count buckets
const key = (r, g, b) => ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
const tally = new Map();
for (let i = 0; i < px.length; i += n) {
  const k = key(px[i], px[i + 1], px[i + 2]);
  let t = tally.get(k);
  if (!t) tally.set(k, t = [0, 0, 0, 0]);
  t[0]++; t[1] += px[i]; t[2] += px[i + 1]; t[3] += px[i + 2];
}
const top = [...tally.entries()].sort((p, q) => q[1][0] - p[1][0]).slice(0, 256);
const colours = top.map(([, t]) => [Math.round(t[1] / t[0]), Math.round(t[2] / t[0]), Math.round(t[3] / t[0])]);
const slot = new Map(top.map(([k], i) => [k, i]));
const nearest = (r, g, b) => {
  let best = 0, far = Infinity;
  for (let i = 0; i < colours.length; i++) {
    const [cr, cg, cb] = colours[i], d = (r - cr) ** 2 * 2 + (g - cg) ** 2 * 4 + (b - cb) ** 2 * 3;
    if (d < far) { far = d; best = i; }
  }
  return best;
};

const rows = Buffer.alloc(H * (W + 1)); // filter byte 0 on every row
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * stride + x * n, k = key(px[i], px[i + 1], px[i + 2]);
    let s = slot.get(k);
    if (s === undefined) slot.set(k, s = nearest(px[i], px[i + 1], px[i + 2]));
    rows[y * (W + 1) + 1 + x] = s;
  }
}

const chunk = (type, body) => {
  const b = Buffer.alloc(12 + body.length);
  b.writeUInt32BE(body.length, 0); b.write(type, 4, 'latin1'); body.copy(b, 8);
  b.writeUInt32BE(crc32(b.subarray(4, 8 + body.length)), 8 + body.length);
  return b;
};
const ihdr = Buffer.from(head); ihdr[9] = 3;
const result = Buffer.concat([png.subarray(0, 8), chunk('IHDR', ihdr), chunk('PLTE', Buffer.from(colours.flat())),
  chunk('IDAT', deflateSync(rows, { level: 9, memLevel: 9 })), chunk('IEND', Buffer.alloc(0))]);
writeFileSync(file, result);
console.log(`${tally.size} colour buckets -> ${colours.length}; ${png.length} -> ${result.length} bytes`);
