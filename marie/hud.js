// Drawn lettering and the rings around her portrait.
const SVG = 'http://www.w3.org/2000/svg';
const draw = (tag, attributes = {}, ...children) => { const node = document.createElementNS(SVG, tag); for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value); node.append(...children); return node; };
const GLYPHS = {
  A: [11, [[[0, 14], [0, 0], [11, 0], [11, 14]], [[0, 8.8], [11, 8.8]]]], M: [13, [[[0, 14], [0, 0], [6.5, 6.5], [13, 0], [13, 14]]]], R: [11, [[[0, 14], [0, 0], [11, 0], [11, 8.4], [0, 8.4]], [[6, 8.4], [11, 14]]]], I: [0.1, [[[0, 0], [0, 14]]]],
  E: [10, [[[10, 0], [0, 0], [0, 14], [10, 14]], [[0, 7], [8.4, 7]]]], S: [10, [[[10, 0], [0, 0], [0, 7], [10, 7], [10, 14], [0, 14]]]], T: [11, [[[0, 0], [11, 0]], [[5.5, 0], [5.5, 14]]]], '.': [1.4, [[[0, 12.6], [1.4, 12.6], [1.4, 14], [0, 14], [0, 12.6]]]],
};
export function letter(node, text, label) {
  let x = 0; let path = ''; for (const char of text) { const [width, strokes] = GLYPHS[char]; for (const stroke of strokes) path += `M${stroke.map(([a, b]) => `${(a + x).toFixed(1)} ${b}`).join('L')}`; x += width + 4.6; }
  const spoken = document.createElement('span'); spoken.className = 'sr-only'; spoken.textContent = label;
  node.replaceChildren(spoken, draw('svg', { viewBox: `-1.4 -1.4 ${(x - 1.8).toFixed(1)} 16.8`, class: 'lettering', 'aria-hidden': 'true' }, draw('path', { d: path })));
}
const point = (r, angle) => { const t = (angle - 90) * Math.PI / 180; return `${(200 + r * Math.cos(t)).toFixed(2)} ${(200 + r * Math.sin(t)).toFixed(2)}`; };
const arc = (r, from, to) => `M${point(r, from)}A${r} ${r} 0 0 1 ${point(r, to)}`;
// The outer ring fills while her full AI is loading.
export function rings(node) {
  const ring = (r, name) => draw('circle', { cx: 200, cy: 200, r, class: name }); const group = (name, ...arcs) => draw('g', { class: name }, ...arcs.map(([r, from, to, style]) => draw('path', { d: arc(r, from, to), class: style })));
  const ticks = Array.from({ length: 72 }, (_, i) => `M${point(i % 6 ? 192 : 189, i * 5)}L${point(i % 6 ? 195 : 197, i * 5)}`).join('');
  const load = draw('circle', { cx: 200, cy: 200, r: 181, class: 'load', pathLength: 100, 'stroke-dasharray': '0 100', transform: 'rotate(-90 200 200)', opacity: 0 });
  node.append(draw('svg', { viewBox: '0 0 400 400' }, draw('path', { d: ticks }), ring(181, 'hair'), ring(163, 'dashes'), ring(152, 'track'), load,
    group('spin', [172, 200, 236, 'thick'], [172, 330, 352, 'thick'], [172, 62, 98, 'thick']), group('spin other', [163, 285, 318, 'glowing'], [163, 40, 58, 'glowing'], [163, 140, 182, 'mid']), group('spin fast', [152, 350, 372, 'glowing'], [152, 168, 176, 'mid']),
    draw('path', { d: 'M4 40V14L16 2H40M360 2h24l12 12v26M396 360v26l-12 12h-24M40 398H16L4 386v-26', class: 'brackets' })));
  return (part) => { load.setAttribute('stroke-dasharray', `${Math.round(part * 100)} 100`); load.setAttribute('opacity', part > 0 ? 1 : 0); };
}
