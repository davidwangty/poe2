// Atlas passive trees (core tree + league trees): SVG pictures and the matching order lists.
// What to take and why lives in atlas-specs.mjs; coordinates, names and unlock conditions come from data/tree/atlas-*.json
// (node tools/cli.mjs sync-atlas). Pictures and lists share one route, so their numbers always agree.
import path from 'node:path';
import fs from 'node:fs';
import { DATA, KB, readJson, writeText } from './core.mjs';
import { ATLAS_TREES, KIND_TAG } from './atlas-specs.mjs';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONT = 'Microsoft JhengHei, PingFang TC, Noto Sans TC, sans-serif';
// DESIGN.md: canvas, borders and the stage colours of the passive trees; the 4th stage uses the crimson accent
const INK = { bg: '#161412', edge: '#463c31', node: '#211d19', ring: '#6a5b49', tag: '#9a9082', gold: '#d4b679', text: '#ded7cb' };
const STAGE = { 1: ['#6fb7d6', '#14242b'], 2: ['#93cc7c', '#1b2617'], 3: ['#e39a4c', '#2c2013'], 4: ['#d97a70', '#2e1715'] };

export function loadAtlas() {
  const en = readJson(path.join(DATA, 'tree/atlas-1.0-en.json')); const tw = readJson(path.join(DATA, 'tree/atlas-1.0-tw.json'));
  const info = readJson(path.join(DATA, 'tree/atlas-nodes.json')).nodes;
  const { orbitRadii: radii, skillsPerOrbit: per } = en.constants; const pos = {}; const adj = {}; const edges = new Map();
  for (const [id, n] of Object.entries(en.nodes)) {
    if (id === 'root') continue;
    const g = en.groups[String(n.group)] || { x: 0, y: 0 }; const r = radii[n.orbit] || 0; const a = (2 * Math.PI * n.orbitIndex) / (per[n.orbit] || 1);
    pos[id] = { x: g.x + r * Math.sin(a), y: g.y - r * Math.cos(a), group: String(n.group), orbit: n.orbit };
    adj[id] ??= new Set();
    for (const c of n.connections || []) {
      const to = String(c.id ?? c.to); if (to === 'root' || !en.nodes[to]) continue;
      adj[id].add(to); (adj[to] ??= new Set()).add(id);
      edges.set([id, to].sort().join('|'), [id, to]);
    }
  }
  return { en, tw, info, pos, adj, edges, radii };
}

/** Allocate the targets in order, each by the shortest way from what is already taken. */
export function atlasRoute(atlas, tree) {
  const { adj, en, tw, info } = atlas; const start = String(tree.start);
  const taken = new Map([[start, 0]]); const lines = new Map(); const steps = [];
  for (const t of tree.targets) {
    const id = String(t.id); if (!adj[id]) throw new Error(`atlas ${tree.slug}: node ${id} does not exist`);
    if (taken.has(id)) throw new Error(`atlas ${tree.slug}: ${en.nodes[id].name} is already on the way to an earlier target; list it before that target`);
    const prev = new Map([...taken.keys()].map((k) => [k, null])); const q = [...taken.keys()];
    while (q.length && !prev.has(id)) for (const u = q.shift(), next = [...adj[u]]; next.length;) { const v = next.shift(); if (!prev.has(v)) { prev.set(v, u); q.push(v); } }
    if (!prev.has(id)) throw new Error(`atlas ${tree.slug}: ${en.nodes[id].name} cannot be reached`);
    const way = []; for (let c = id; c !== null && !taken.has(c); c = prev.get(c)) way.unshift(c);
    let from = prev.get(way[0]);
    for (const w of way) { taken.set(w, t.stage); lines.set([from, w].sort().join('|'), t.stage); from = w; }
    const pass = way.slice(0, -1).filter((w) => en.nodes[w].isNotable || en.nodes[w].variantEffects?.length);
    if (pass.length) throw new Error(`atlas ${tree.slug}: the way to ${en.nodes[id].name} runs through ${pass.map((p) => `${en.nodes[p].name} (${p})`).join(', ')}; add it as its own target`);
    steps.push({ ...t, id, n: steps.length + 1, zh: tw.nodes[id].name, en: en.nodes[id].name, choice: !!en.nodes[id].variantEffects?.length, cost: way.length, total: taken.size - 1, minLevel: info[id]?.minLevel || 0, needs: info[id]?.needs || '' });
  }
  return { taken, lines, steps };
}

const component = (adj, start) => { const seen = new Set([start]); const q = [start]; while (q.length) for (const v of adj[q.shift()]) if (!seen.has(v)) { seen.add(v); q.push(v); } return seen; };
const width = (s, px) => [...s].reduce((w, c) => w + (c.codePointAt(0) > 0x2e7f ? px : px * 0.56), 0);

function drawPart(atlas, tree, part, route) {
  const { en, tw, pos, adj, edges, radii } = atlas; const start = String(tree.start);
  const all = [...component(adj, start)].filter((id) => !/DNT/.test(tw.nodes[id]?.name || '') && !(tree.skip || []).includes(+id));
  const inside = all.filter((id) => (!part.minY || pos[id].y >= part.minY) && (!part.maxY || pos[id].y <= part.maxY));
  const xs = inside.map((id) => pos[id].x); const ys = inside.map((id) => pos[id].y);
  const W = 880; const HEAD = 44; const PAD = 58; const k = (W - 2 * PAD) / Math.max(1, Math.max(...xs) - Math.min(...xs));
  const x0 = Math.min(...xs); const y0 = Math.min(...ys); const H = Math.round(HEAD + 2 * PAD + (Math.max(...ys) - y0) * k);
  const X = (id) => +(PAD + (pos[id].x - x0) * k).toFixed(1); const Y = (id) => +(HEAD + PAD + (pos[id].y - y0) * k).toFixed(1);

  const line = (a, b) => {
    const p = pos[a]; const q = pos[b]; const [x1, y1, x2, y2] = [X(a), Y(a), X(b), Y(b)];
    if (p.group === q.group && p.orbit === q.orbit && p.orbit > 0) {
      const g = en.groups[p.group]; const r = radii[p.orbit] * k; const cx = PAD + (g.x - x0) * k; const cy = HEAD + PAD + (g.y - y0) * k;
      let d = Math.atan2(y2 - cy, x2 - cx) - Math.atan2(y1 - cy, x1 - cx); while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      if (Math.abs(d) > 0.04 && Math.abs(d) < 2.9) return `M${x1} ${y1}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${d > 0 ? 1 : 0} ${x2} ${y2}`;
    }
    return `M${x1} ${y1}L${x2} ${y2}`;
  };

  const show = new Set(inside); const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${FONT}">`, `<title>${esc(part.title)}</title>`, `<rect width="${W}" height="${H}" fill="${INK.bg}"/>`);
  for (const [key, [a, b]] of edges) {
    if (!show.has(a) && !show.has(b)) continue; if (!all.includes(a) || !all.includes(b)) continue;
    const st = route.lines.get(key); const d = line(a, b);
    if (st) out.push(`<path d="${d}" fill="none" stroke="${STAGE[st][0]}" stroke-opacity=".25" stroke-width="10" stroke-linecap="round"/>`, `<path d="${d}" fill="none" stroke="${STAGE[st][0]}" stroke-width="3" stroke-linecap="round"/>`);
    else out.push(`<path d="${d}" fill="none" stroke="${INK.edge}" stroke-width="2" stroke-linecap="round"/>`);
  }
  const num = new Map(route.steps.map((s) => [s.id, s])); const discs = []; const tags = [];
  for (const id of inside) {
    const n = en.nodes[id]; const x = X(id); const y = Y(id); const s = num.get(id); const st = route.taken.get(id);
    const big = n.isNotable || n.variantEffects?.length; const r = id === start || s ? 16 : big ? 11 : 5.5; discs.push({ x, y, r });
    const shape = (rr, attrs) => (n.variantEffects?.length ? `<path d="M${x} ${y - rr - 2}L${x + rr + 2} ${y}L${x} ${y + rr + 2}L${x - rr - 2} ${y}Z" ${attrs}/>` : `<circle cx="${x}" cy="${y}" r="${rr}" ${attrs}/>`);
    if (id === start) { out.push(shape(16, `fill="#2a2112" stroke="${INK.gold}" stroke-width="2.5"`), `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${INK.gold}">起</text>`); continue; }
    if (s) { out.push(shape(16, `fill="${STAGE[s.stage][1]}" stroke="${STAGE[s.stage][0]}" stroke-width="2.6"`), `<text x="${x}" y="${y + 5.2}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${s.n}</text>`); continue; }
    if (st) { out.push(shape(r, `fill="${STAGE[st][1]}" stroke="${STAGE[st][0]}" stroke-width="2.2"`)); continue; }
    out.push(shape(r, `fill="${INK.node}" stroke="${INK.ring}" stroke-width="1.5"`));
    const tag = tree.tags && KIND_TAG.find(([re]) => re.test(n.id))?.[1]; if (big && tag) out.push(`<text x="${x}" y="${y + 4.4}" text-anchor="middle" font-size="12.5" fill="${INK.tag}">${tag}</text>`);
    else if (big) tags.push({ id, x, y, r, text: tw.nodes[id].name, px: 12.5, color: INK.tag, weight: 400 });
  }
  for (const s of route.steps) if (show.has(s.id)) tags.unshift({ id: s.id, x: X(s.id), y: Y(s.id), r: 17, text: s.zh, px: 15, color: STAGE[s.stage][0], weight: 700 });
  tags.sort((a, b) => b.weight - a.weight);
  const put = []; const hit = (a, b) => Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1)) * Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
  for (const t of tags) {
    const w = width(t.text, t.px) + 8; const h = t.px + 6; const gap = t.r + 4;
    const spots = [[0, gap + h / 2], [0, -gap - h / 2], [gap + w / 2, 0], [-gap - w / 2, 0], [gap + w / 2 - 8, gap - 2], [-gap - w / 2 + 8, gap - 2], [gap + w / 2 - 8, 2 - gap], [-gap - w / 2 + 8, 2 - gap], [0, gap + h * 1.6], [0, -gap - h * 1.6]];
    let best = null;
    spots.forEach(([dx, dy], i) => {
      const b = { x1: t.x + dx - w / 2, x2: t.x + dx + w / 2, y1: t.y + dy - h / 2, y2: t.y + dy + h / 2 };
      const clash = discs.reduce((c, d) => c + (d.x === t.x && d.y === t.y ? 0 : 3 * hit(b, { x1: d.x - d.r, x2: d.x + d.r, y1: d.y - d.r, y2: d.y + d.r })), 0) + put.reduce((c, p) => c + 4 * hit(b, p), 0) + (b.x1 < 2 || b.x2 > W - 2 || b.y1 < HEAD || b.y2 > H - 2 ? 5000 : 0) + i * 6;
      if (!best || clash < best.clash) best = { ...b, clash };
    });
    if (t.weight < 700 && best.clash > 260) continue; // no room: leave the small name out rather than cover something
    put.push(best);
    out.push(`<rect x="${best.x1.toFixed(1)}" y="${best.y1.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${INK.bg}" fill-opacity=".86"/>`, `<text x="${((best.x1 + best.x2) / 2).toFixed(1)}" y="${(best.y2 - h * 0.28).toFixed(1)}" text-anchor="middle" font-size="${t.px}" font-weight="${t.weight}" fill="${t.color}">${esc(t.text)}</text>`);
  }
  // legend row, above everything
  out.push(`<rect width="${W}" height="${HEAD - 6}" fill="${INK.bg}"/>`); let lx = 16;
  for (const [st, label] of Object.entries(part.legend)) { out.push(`<circle cx="${lx + 7}" cy="20" r="7" fill="${STAGE[st][1]}" stroke="${STAGE[st][0]}" stroke-width="2.4"/>`, `<text x="${lx + 21}" y="25" font-size="15" fill="${INK.text}">${esc(label)}</text>`); lx += 21 + width(label, 15) + 26; }
  out.push('</svg>');
  return out.join('\n');
}

/** Order list of one tree (or of some of its stages) as Markdown. */
function listFor(route, tree, stages, form) {
  const steps = route.steps.filter((s) => !stages.length || stages.includes(s.stage));
  if (form === 'check') return steps.map((s) => `- [ ] **${s.n}. ${s.zh} (${s.en})**${s.cost > 1 ? `（${s.cost} 點）` : ''}：${s.why}`).join('\n');
  return ['<!-- compact -->', '| 順序 | 天賦 | 為什麼 | 累計 |', '| --- | --- | --- | --- |', ...steps.map((s) => `| ${s.n} | **${s.zh} (${s.en})** | ${s.why}${s.needs ? `<br><small>${s.needs}後才能點</small>` : ''} | ${s.total} 點 |`)].join('\n');
}

/** Write every picture and refill the <!-- atlas: tree [stages] [check] --> … <!-- /atlas --> blocks of the endgame pages. */
export function renderAtlas({ dir: pageDir = path.join(KB, '05-endgame'), write = true } = {}) {
  const atlas = loadAtlas(); const dir = path.join(KB, '05-endgame/assets'); const routes = {}; const files = [];
  for (const tree of ATLAS_TREES) {
    routes[tree.slug] = atlasRoute(atlas, tree);
    for (const part of tree.parts) { const file = path.join(dir, part.file); const svg = drawPart(atlas, tree, part, routes[tree.slug]); files.push([file, svg]); }
  }
  let blocks = 0; const pages = fs.readdirSync(pageDir).filter((n) => n.endsWith('.md')).map((n) => path.join(pageDir, n)).map((file) => [file, fs.readFileSync(file, 'utf8')]).filter(([, src]) => src.includes('<!-- atlas:'));
  const fill = (page, src) => src.replace(/(<!-- atlas: (\w+)((?: \d)*)( check)? -->)[\s\S]*?(<!-- \/atlas -->)/g, (_, open, slug, st, check, close) => {
    const tree = ATLAS_TREES.find((t) => t.slug === slug); if (!tree) throw new Error(`${path.basename(page)}: unknown atlas tree ${slug}`); blocks++;
    return `${open}\n\n${listFor(routes[slug], tree, st.trim() ? st.trim().split(' ').map(Number) : [], check ? 'check' : 'table')}\n\n${close}`;
  });
  for (const [page, src] of pages) { const md = fill(page, src); if (md !== src) files.push([page, md]); }
  const stale = files.filter(([f, s]) => !fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== s).map(([f]) => path.basename(f));
  if (write) for (const [f, s] of files) if (stale.includes(path.basename(f))) writeText(f, s);
  return { routes, blocks, stale, trees: ATLAS_TREES.map((t) => ({ slug: t.slug, points: routes[t.slug].taken.size - 1, targets: t.targets.length })) };
}
