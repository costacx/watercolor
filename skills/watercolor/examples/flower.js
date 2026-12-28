// flower.js: second example. A pot, and three flowers that take colour. Copy it over assets/scene.js to see it.
import { run, ease, ramp, pop, sway } from './stage.js';
import { wash, ink, thing, drop, at, piece, drawing, flood, faint, oval, LINE } from './water.js';

// 1. a flower: five petals and a centre. Each one is a piece, painted once
const flower = (name, x, y, s, c, c2, k, t) => at(x, y, () => {
  for (let i = 0; i < 5; i++) at(0, 0, () => piece(name + 'petal', -50, -120, 100, 130, () => thing('M0 0Q-46 -40 -34 -84Q-14 -112 0 -92Q14 -112 34 -84Q46 -40 0 0Z', c, { to: [[c2, 0, -10, 60]] }), { boil: 2 }), { r: i * Math.PI * 0.4 + 0.05 * sway(t, 2, i * 0.2), s: pop(k, i * 0.12, 0.5) });
  at(0, 0, () => piece('heart', -30, -30, 60, 60, () => thing(oval(0, 0, 21, 20), '#f2b544', { to: [['#d9823c', 8, 10, 20]] })), { s: pop(k, 0.4, 0.4) });
}, { s });
// 2. the picture. t: seconds. k: 0 nothing has grown, 1 all of it
function garden(t, k) {
  piece('wall', 0, 0, 720, 1280, () => { wash('M40 60Q360 40 680 64Q690 640 676 960H44Q30 500 40 60Z', '#bfe0dc', { a: 0.9, k: 5, bloom: 0.8, to: [['#f9dcc4', 200, 260, 300], ['#cfc4e6', 600, 160, 260], ['#a9d3e0', 560, 800, 300]] }); wash('M44 950Q360 930 676 952V1210Q360 1230 46 1212Z', '#d9b48a', { a: 0.9, k: 3, to: [['#b98a66', 360, 1200, 300]] }); ink('M44 950Q360 930 676 952', 2.4); });
  const top = 900 - 420 * k; ink(`M360 900Q${350 + 8 * sway(t, 3)} ${(900 + top) / 2} 360 ${top}`, 11, { c: '#4f7f56', ends: 0.8 }); if (k > 0.3) for (const s of [-1, 1]) at(360, 800 - 60 * (s > 0), () => piece('leaf', -40, -150, 80, 155, () => { thing('M0 0Q-44 -70 0 -140Q44 -70 0 0Z', '#6fa86a', { to: [['#c9d97a', 0, -130, 80]] }); ink('M0 0V-116', 1.8); }), { r: s * (1.05 + 0.05 * sway(t, 2, s)), s: pop(k, 0.3, 0.4) });
  if (k > 0.55) { flower('red', 360, top, 1.5, '#e2725b', '#f6c08a', (k - 0.55) / 0.45, t); flower('blue', 236, 640, 0.9, '#7e96d4', '#d8bfe4', (k - 0.7) / 0.3, t); flower('pink', 490, 660, 1, '#e08ca4', '#f9dcc4', (k - 0.65) / 0.35, t); }
  piece('pot', 230, 860, 260, 260, () => { thing('M262 920H458L430 1096H290Z', '#d9825a', { to: [['#a9573f', 440, 1060, 110], ['#f0b488', 300, 950, 80]] }, 3); thing('M246 876H474V924H246Z', '#e08f63', { to: [['#b5634a', 466, 900, 80]] }, 3); });
}
// 3. ink first, then drops that bring the colour, then it grows
const DROPS = [[360, 1000, 0.5], [180, 300, 0.8], [560, 520, 1.0]];
function draw(t) {
  drawing(() => garden(0, 0)); flood(DROPS.map(([x, y, s]) => [x, y, 900 * ease(ramp(t, s, 0.9))]), () => garden(t, ease(ramp(t, 1.5, 1.4))));
  for (const [x, y, s] of DROPS) { const k = ramp(t, s - 0.25, 0.25); if (k > 0 && k < 1) drop(x, y - 380 * (1 - k * k), 13, '#7ea6d6', 0.9, 1.5, Math.PI / 2); }
  const k = pop(t, 2.9, 0.35); if (k) at(360, 190, () => piece('word', -300, -90, 600, 170, () => wash({ text: 'in bloom', x: 0, y: 40, size: 112 }, '#c9587a', { a: 1, to: [['#8f6fc0', 220, 0, 220], ['#ef9a5a', -240, 0, 180]] }), { boil: 2 }), { s: k });
}
run({ draw, dur: 5, sounds: [...DROPS.map(([, , s]) => [s, 'drop', 0.8]), ...[72, 76, 79, 84, 88, 91].map((n, i) => [1.5 + i * 0.25, 'box', 0.9, n]), [2.95, 'box', 1, 84], [2.95, 'box', 0.8, 60]] });
