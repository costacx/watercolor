// water.js: pigment, water and paper. Washes that run into each other, edges that dry dark, sepia ink, and pieces that keep their paint while they move. Units: a 720 x 1280 sheet.
const { sin, cos, PI, max, min, floor, hypot, round, abs } = Math; let g = null, S = 1, lay = null, L = null, B = null, G = null, P = null, mask = null, page = [], sd = 7, turn = 0, late = 0, deep = 0, inkOnly = false, pieces = {};
const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'path'), rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), hex = (a) => '#' + a.map((v) => round(max(0, min(255, v))).toString(16).padStart(2, '0')).join('');
export const PAPER = '#fbf6ea', LINE = '#5a4435';

// ---- the paper, and how pigment sits on it ----
const lat = (n, s) => { let q = s; const r = () => (q = (q * 16807) % 2147483647) / 2147483647; return Float32Array.from({ length: n * n }, r); };
function field(w, h, cell, seed, oct = 4) { const o = new Float32Array(w * h), N = 64; let a = 1, t = 0; for (let k = 0; k < oct; k++) { const l = lat(N, seed + k * 77), c = cell / 2 ** k; for (let y = 0; y < h; y++) { const v = y / c, j = floor(v), fy = v - j, sy = fy * fy * (3 - 2 * fy); for (let x = 0; x < w; x++) { const u = x / c, i = floor(u), fx = u - i, sx = fx * fx * (3 - 2 * fx), A = l[(j % N) * N + i % N], Bb = l[(j % N) * N + (i + 1) % N], C = l[((j + 1) % N) * N + i % N], D = l[((j + 1) % N) * N + (i + 1) % N]; o[y * w + x] += a * (A + (Bb - A) * sx + (C - A) * sy + (A - Bb - C + D) * sx * sy); } } t += a; a *= 0.55; } for (let i = 0; i < o.length; i++) o[i] /= t; return o; }
const tex = (w, h, fn) => { const c = canvas(w, h), x = c.getContext('2d'), d = x.createImageData(w, h); fn(d.data); x.putImageData(d, 0, 0); return c; };
/** Prepares paper and water. stage.js calls it */
export function prepare(c, scale) { g = c; S = scale; const w = 720, h = 1280, W = g.canvas.width, H = g.canvas.height; lay = canvas(W, H); L = lay.getContext('2d'); mask = canvas(W, H); page = [canvas(W, H), canvas(W, H)];
  const a = field(w, h, 130, 11, 5), b = field(w, h, 60, 91, 4); B = tex(w, h, (d) => { for (let i = 0; i < w * h; i++) { const v = a[i], ridge = 1 - min(1, abs(b[i] - 0.5) * 16), q = max(0, min(1, (v - 0.36) * 3.2)); d[i * 4 + 3] = 255 * min(1, q * 0.5 + ridge * 0.06); } });
  const n = field(w, h, 3.2, 31, 2); G = tex(w, h, (d) => { for (let i = 0; i < w * h; i++) d[i * 4 + 3] = 255 * max(0, min(1, (n[i] - 0.52) * 3)) * 0.2; });
  const p = field(w, h, 3.4, 57, 3); P = tex(w, h, (d) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, e = (p[i] - p[max(0, i - 1 - w)]) * 5.5, v = e > 0 ? 255 : 90; d[i * 4] = v; d[i * 4 + 1] = e > 0 ? 250 : 74; d[i * 4 + 2] = e > 0 ? 235 : 60; d[i * 4 + 3] = min(26, abs(e) * 26); } }); }
/** n: number of the picture */
export const use = (c, n) => { g = c; turn = n; };

// ---- shapes: SVG paths ----
/** n + 1 points along a path */
export function along(d, n) { svg.setAttribute('d', d); const l = svg.getTotalLength(), o = []; for (let i = 0; i <= n; i++) { const p = svg.getPointAtLength(l * i / n); o.push([p.x, p.y]); } o.len = l; return o; }
const wob = (x, y, k) => (x += late * 61, k * (sin(x * 0.051 + y * 0.037) + 0.45 * sin(x * 0.13 - y * 0.11 + 2) + 0.12 * sin(x * 0.31 + y * 0.27)));
/** The same outline, painted by a hand. k: how much it trembles */
export function hand(d, k = 2) { return d.split(/(?=M)/).filter((s) => s.trim()).map((s) => { svg.setAttribute('d', s); const n = max(10, floor(svg.getTotalLength() / 7)), p = along(s, n); return 'M' + p.map(([x, y]) => `${(x + wob(x, y, k)).toFixed(1)} ${(y + wob(y + 50, x, k)).toFixed(1)}`).join('L') + (/z\s*$/i.test(s) ? 'Z' : ''); }).join(''); }
export const oval = (x, y, a, b = a, r = 0) => { const c = cos(r) * a, s = sin(r) * a; return `M${x - c} ${y - s}A${a} ${b} ${r * 180 / PI} 1 1 ${x + c} ${y + s}A${a} ${b} ${r * 180 / PI} 1 1 ${x - c} ${y - s}Z`; };
export const rect = (x, y, w, h) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
/** Round stain with a rough edge */
export const stain = (x, y, r, n = 0) => { let f = ''; for (let j = 0; j <= 56; j++) { const a = j / 56 * PI * 2, z = r * (1 + 0.1 * sin(a * 3 + n) + 0.07 * sin(a * 7 + n * 2.3) + 0.045 * sin(a * 13 + n * 5) + 0.02 * sin(a * 23)); f += `${j ? 'L' : 'M'}${(x + cos(a) * z).toFixed(1)} ${(y + sin(a) * z).toFixed(1)}`; } return f + 'Z'; };

// ---- painting ----
/** A wash. d: a path, or words: { text, x, y, size }.
    a: how much pigment. to: [[color, x, y, r], …] other colours that run into it. edge: how dark it dries around. bloom: marks of water. wet: soft edge.
    fade: [x, y, X, Y] from all to nothing. k: tremble of the hand */
export function wash(d, c, { a = 0.8, to = [], edge = 0.8, bloom = 0.8, wet = 0, k = 2, fade = null, grain = 1 } = {}) {
  if (inkOnly) return; const T = g.getTransform(), dark = hex(rgb(c).map((v) => 255 * (v / 255) ** 2.3)); let q, box;
  if (d.text) { L.font = `800 ${d.size}px Sniglet`; L.textAlign = 'center'; const w = L.measureText(d.text).width / 2; box = [d.x - w, d.y - d.size, d.x + w, d.y + d.size * 0.3]; } else { q = new Path2D(hand(d, k)); const b = d.split(/(?=M)/).filter((s) => s.trim()).flatMap((s) => along(s, 24)), X = b.map((p) => p[0]), Y = b.map((p) => p[1]); box = [min(...X), min(...Y), max(...X), max(...Y)]; }
  const fill = () => q ? L.fill(q, 'evenodd') : L.fillText(d.text, d.x, d.y), stroke = () => q ? L.stroke(q) : L.strokeText(d.text, d.x, d.y), m = 14 + wet * 3 + k * 2, C = [[box[0] - m, box[1] - m], [box[2] + m, box[1] - m], [box[2] + m, box[3] + m], [box[0] - m, box[3] + m]].map(([x, y]) => [T.a * x + T.c * y + T.e, T.b * x + T.d * y + T.f]), x0 = max(0, floor(min(...C.map((p) => p[0])))), y0 = max(0, floor(min(...C.map((p) => p[1])))), x1 = min(lay.width, max(...C.map((p) => p[0]))), y1 = min(lay.height, max(...C.map((p) => p[1]))), bw = floor(x1 - x0), bh = floor(y1 - y0); if (bw < 1 || bh < 1) return;
  L.save(); L.setTransform(1, 0, 0, 1, 0, 0); L.beginPath(); L.rect(x0, y0, bw, bh); L.clip(); L.clearRect(x0, y0, bw, bh); L.setTransform(T); if (d.text) { L.font = `800 ${d.size}px Sniglet`; L.textAlign = 'center'; }
  if (wet) L.filter = `blur(${wet * S}px)`; L.fillStyle = c; fill(); L.filter = 'none'; L.globalCompositeOperation = 'source-atop';
  for (const [x, X, Y, r, al = 0.9] of to) { const z = L.createRadialGradient(X, Y, 0, X, Y, r); z.addColorStop(0, x + round(al * 255).toString(16).padStart(2, '0')); z.addColorStop(0.55, x + round(al * 130).toString(16).padStart(2, '0')); z.addColorStop(1, x + '00'); L.fillStyle = z; L.fillRect(X - r, Y - r, r * 2, r * 2); }
  if (edge && !wet) { L.strokeStyle = dark; L.lineJoin = 'round'; L.filter = `blur(${2 * S}px)`; L.globalAlpha = edge; L.lineWidth = 9; stroke(); L.filter = 'none'; L.globalAlpha = edge * 0.6; L.lineWidth = 2; stroke(); L.globalAlpha = 1; }
  // drops of water that pushed the pigment away, and dried with a rough edge
  const [X0, Y0, X1, Y1] = box, n = min(X1 - X0, Y1 - Y0); if (!wet && bloom > 0.5 && n > 60) for (let i = 0; i < 2 + floor(n / 160); i++) { sd = 1 + floor(abs(X0 * 13 + Y0 * 7)) + i * 977; R(); R(); const x = X0 + (X1 - X0) * (0.15 + 0.7 * R()), y = Y0 + (Y1 - Y0) * (0.2 + 0.7 * R()), r = n * (0.1 + 0.12 * R()), F = new Path2D(stain(x, y, r, i + x)); L.save(); L.clip(F); L.globalCompositeOperation = 'destination-out'; L.globalAlpha = 0.3; L.filter = `blur(${r * 0.2 * S}px)`; L.fill(F); L.restore(); L.globalCompositeOperation = 'source-atop'; L.strokeStyle = dark; L.globalAlpha = 0.34; L.lineWidth = 2; L.filter = `blur(${0.8 * S}px)`; L.stroke(F); L.filter = 'none'; L.globalAlpha = 1; }
  L.globalCompositeOperation = 'destination-out'; if (fade) { const z = L.createLinearGradient(...fade); z.addColorStop(0, 'rgba(0,0,0,0)'); z.addColorStop(1, 'rgba(0,0,0,1)'); L.fillStyle = z; L.fillRect(X0 - m, Y0 - m, X1 - X0 + 2 * m, Y1 - Y0 + 2 * m); } L.setTransform(S, 0, 0, S, 0, 0); L.globalAlpha = bloom; L.drawImage(B, 0, 0, 720, 1280); L.globalAlpha = grain; L.drawImage(G, 0, 0, 720, 1280); L.restore();
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha *= a; g.drawImage(lay, x0, y0, bw, bh, x0, y0, bw, bh); g.restore();
}
/** Pigment taken away with a clean brush. soft: how wet the brush was */
export function lift(d, a = 0.8, soft = 3) { if (inkOnly) return; g.save(); g.filter = `blur(${soft * S}px)`; g.globalAlpha *= a; g.fillStyle = PAPER; g.fill(new Path2D(hand(d, 1.5)), 'evenodd'); g.restore(); }
/** Clean paper again, so that what is behind does not show through. Before each object */
export const cover = (d) => { g.fillStyle = PAPER; g.fill(new Path2D(hand(d, 1.2)), 'evenodd'); };
/** Thin line of sepia ink. ends: 0 pointed, 1 even */
export function ink(d, w = 2.6, { c = LINE, a = 0.85, ends = 0.3, glow = false } = {}) { g.save(); g.globalAlpha *= a; if (glow && inkOnly) c = LINE; else if (!glow) g.globalCompositeOperation = "multiply"; g.fillStyle = c; for (const s of d.split(/(?=M)/)) { svg.setAttribute('d', s); const n = max(6, floor(svg.getTotalLength() / 5)), p = along(s, n), A = [], C = []; for (let i = 0; i <= n; i++) { const u = p[max(0, i - 1)], v = p[min(n, i + 1)], l = hypot(v[0] - u[0], v[1] - u[1]) || 1, k = i / n, [x, y] = p[i], h = w / 2 * (ends + (1 - ends) * min(1, sin(k * PI) * 2.4)) * (0.78 + 0.34 * sin(x * 0.09 + y * 0.07) + 0.12 * sin(x * 0.4 - y * 0.3)), nx = -(v[1] - u[1]) / l, ny = (v[0] - u[0]) / l, X = x + wob(x, y, 0.8), Y = y + wob(y + 50, x, 0.8); A.push([X + nx * h, Y + ny * h]); C.push([X - nx * h, Y - ny * h]); } g.fill(new Path2D('M' + A.concat(C.reverse()).map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z')); } g.restore(); }
/** The three things at once: clean paper, wash and line */
export const thing = (d, color, o = {}, w = 2.6) => { cover(d); wash(d, color, { a: 0.95, ...o }); ink(d, w); };
/** A loose drop. Quick to paint: use it for rain and splashes */
export function drop(x, y, r, c, a = 0.75, long = 1, turn = 0) { if (r < 0.4 || a <= 0) return; const q = new Path2D(oval(x, y, r * long, r, turn)); g.save(); g.fillStyle = PAPER; g.globalAlpha *= 0.85; g.fill(q); g.globalAlpha *= a / 0.85; g.globalCompositeOperation = 'multiply'; g.fillStyle = c; g.fill(q); g.strokeStyle = hex(rgb(c).map((v) => 255 * (v / 255) ** 2)); g.globalAlpha *= 0.6; g.lineWidth = 1.4; g.stroke(q); g.restore(); }
/** Drops around a place */
export function splash(x, y, r, c, n = 14) { sd = 1 + floor(x * 31 + y * 17); for (let i = 0; i < n; i++) { const a = R() * 6.28, q = r * (0.3 + R()), s = 1.5 + R() * R() * 7; if (!inkOnly) drop(x + cos(a) * q, y + sin(a) * q, s, c, 0.6); } }
/** Everything drawn inside fn goes around (x, y), turned (r) and sized */
export function at(x, y, fn, { r = 0, s = 1, sx = 1, sy = 1 } = {}) { if (!s || !sx || !sy) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(s * sx, s * sy); fn(); g.restore(); }
/** Only what is inside the shape can be seen */
export function inside(d, fn) { g.save(); g.clip(new Path2D(d)); fn(); g.restore(); }
export const faint = (a, fn) => { g.save(); g.globalAlpha *= a; fn(); g.restore(); };

// ---- moving it ----
/** A painted piece. It is painted once, and then it moves with its paint. [x, y, w, h] is the space that it needs.
    boil: how many versions of it there are. They take turns, and the brush seems alive */
export function piece(name, x, y, w, h, fn, { boil = 1 } = {}) { const v = floor(turn / 4) % boil, id = `${name}/${v}/${inkOnly}`; let c = pieces[id]; if (!c) { c = pieces[id] = canvas(Math.ceil(w * S), Math.ceil(h * S)); const G0 = g, l0 = late; g = c.getContext('2d'); g.scale(S, S); g.translate(-x, -y); late = v; fn(); g = G0; late = l0; } g.drawImage(c, x, y, w, h); }
/** Inside fn there is no colour yet, only ink */
export const drawing = (fn) => { const o = inkOnly; inkOnly = true; fn(); inkOnly = o; };
/** Shows what fn paints only where the water has arrived. stains: [[x, y, r], …]
    soft: how blurred its edge is. clean: false to paint over what is already there, true to start from white paper */
export function flood(stains, fn, soft = 5, clean = true) { const sheet = page[deep], G0 = g, W = sheet.width, H = sheet.height, p = sheet.getContext('2d'), m = mask.getContext('2d'), wipe = (c) => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.setTransform(S, 0, 0, S, 0, 0); }; wipe(p); g = p; if (clean) { g.fillStyle = PAPER; g.fillRect(0, 0, 720, 1280); } deep++; fn(); deep--; g = G0; wipe(m); m.filter = `blur(${soft * S}px)`; m.fillStyle = '#000'; const all = new Path2D(); stains.forEach(([x, y, r], i) => { if (r > 1) all.addPath(new Path2D(stain(x, y, r, i * 1.7 + r * 0.004))); }); m.fill(all); m.filter = 'none'; p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'destination-in'; p.drawImage(mask, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(sheet, 0, 0); g.restore(); }
/** The grain of the paper. stage.js puts it over everything */
export const paper = () => { g.save(); g.setTransform(S, 0, 0, S, 0, 0); g.drawImage(P, 0, 0, 720, 1280); g.restore(); };
