// Small Markdown -> HTML converter for the knowledge base (no dependencies).
// Supports what the KB uses: headings, lists (nested, ordered, task), tables, fenced code, quotes, GitHub alerts
// (> [!TIP]), images, links, raw HTML blocks, and the directives <!-- tabs -->, <!-- cards -->, <!-- steps -->.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ESC[c]);

// Stable short id, used for checkbox keys and heading anchors.
export function hash(s) {
  let h = 0x811c9dc5;
  for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
}
export const plain = (s) => String(s)
  .replace(/<!--[\s\S]*?-->/g, '').replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/<[^>]+>/g, '').replace(/[*_`~]/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

export function slugify(text, used) {
  const base = plain(text).toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-') || hash(text);
  let id = base; let n = 1;
  while (used.has(id)) id = `${base}-${n++}`;
  used.add(id);
  return id;
}

/** ctx: { link(href) -> {href, ext}, image(src) -> src, text(escapedText) -> html } */
export function inline(src, ctx) {
  const keep = [];
  const hold = (h) => `\u0001${keep.push(h) - 1}\u0001`;
  let s = String(src);
  s = s.replace(/\\([\\`*_{}[\]()#+\-.!|<>~])/g, (_, c) => hold(esc(c)));
  s = s.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (_, t, c) => hold(`<code>${esc(c.trim())}</code>`));
  s = s.replace(/<!--p:[^>]*?-->([^<]*)<!--\/p-->/g, (_, v) => hold(`<span class="price">${esc(v)}</span>`)); // prices never break across lines
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, alt, u, t) => hold(`<img src="${esc(ctx.image(u))}" alt="${esc(alt)}"${t ? ` title="${esc(t)}"` : ''} loading="lazy">`));
  // links: the text may hold formatting, so it is converted on its own
  s = s.replace(/\[((?:[^[\]]|\[[^\]]*\])*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, t, u, title) => {
    const l = ctx.link(u);
    return hold(`<a href="${esc(l.href)}"${l.ext ? ' target="_blank" rel="noopener" class="ext"' : ''}${/\.(filter|build)$/.test(l.href) ? ' download class="dl"' : ''}${title ? ` title="${esc(title)}"` : ''}>${inline(t, { ...ctx, text: (x) => x })}</a>`);
  });
  s = s.replace(/<(https?:\/\/[^>\s]+)>/g, (_, u) => hold(`<a href="${esc(u)}" target="_blank" rel="noopener" class="ext">${esc(u.replace(/^https?:\/\/(www\.)?/, ''))}</a>`));
  s = s.replace(/<\/?(?:br|kbd|sub|sup|span|small|b|i|em|strong|mark|a|u|s|wbr|abbr|code|input|label|button)\b[^>]*>/gi, (h) => hold(h));
  s = esc(s);
  s = s.replace(/&amp;(#?\w+;)/g, '&$1');
  s = s.replace(/\*\*\*(?=\S)([\s\S]*?\S)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^\w*])\*(?=[^\s*])([^*\n]*?[^\s*])\*(?!\w)/g, '$1<em>$2</em>');
  s = s.replace(/~~(?=\S)([\s\S]*?\S)~~/g, '<del>$1</del>');
  s = ctx.text(s);
  for (let i = 0; i < 6 && /\u0001\d+\u0001/.test(s); i++) s = s.replace(/\u0001(\d+)\u0001/g, (_, k) => keep[+k]);
  return s;
}

// a short number cell (100, 26–29, +34%, 12.6 萬, 6 隻) must not wrap in a narrow column
const NUMBER_CELL = /^[+\-−約×]?\s?[\d.,–\-−→~/]+(\s[\d.,–]+)?\s?(%|萬|隻|秒|點|人|級|倍|次|顆|崇高|神聖|公尺)?$/;
const ALERT = { KEY: ['key', '重點'], NOTE: ['note', '說明'], TIP: ['tip', '建議'], IMPORTANT: ['important', '重點'], WARNING: ['warning', '注意'], CAUTION: ['caution', '危險'] };
const isTableRow = (l) => /\|/.test(l) && !/^\s*```/.test(l);
const isDivider = (l) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l) && /-/.test(l);
function cells(line) {
  let s = line.trim(); if (s.startsWith('|')) s = s.slice(1); if (/(^|[^\\])\|$/.test(s)) s = s.slice(0, -1);
  const out = []; let cur = ''; let code = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\' && s[i + 1] === '|') { cur += code ? '|' : '\\|'; i++; continue; }
    if (c === '`') code = !code;
    if (c === '|' && !code) { out.push(cur.trim()); cur = ''; } else cur += c;
  }
  out.push(cur.trim());
  return out;
}

/** Convert a Markdown document. Returns { html, headings:[{level,id,text}], tasks } */
export function render(md, ctx) {
  const used = new Set(); const headings = []; let tasks = 0; const taskSeen = new Map();
  const inl = (s) => inline(s, ctx);
  const task = (done, body) => {
    const label = plain(body); const n = taskSeen.get(label) || 0; taskSeen.set(label, n + 1); tasks++;
    return `<label class="task"><input type="checkbox" data-task="${hash(label + (n ? '#' + n : ''))}"${done ? ' checked' : ''}><span>${inl(body)}</span></label>`;
  };

  function blocks(lines) {
    const out = []; let i = 0; let next = null; let nextArg = ''; // next = class for the block that follows a directive
    const cls = () => { const c = next; next = null; return c ? ` class="${c}"` : ''; };
    while (i < lines.length) {
      const line = lines[i];
      if (/^\s*$/.test(line)) { i++; continue; }

      // directives
      let m = line.match(/^\s*<!--\s*(\/?[\w-]+)\s*(?::\s*([\s\S]*?))?\s*-->\s*$/);
      if (m) {
        const [, name, arg = ''] = m; i++;
        if (name === 'tabs') { const r = collectTabs(lines, i); i = r.end; out.push(tabs(r.items, arg)); continue; }
        if (name === 'details') { const r = until(lines, i, '/details'); i = r.end; out.push(`<details class="fold"><summary>${inl(arg)}</summary><div class="fold-body">${blocks(r.body)}</div></details>`); continue; }
        if (name === 'box') { const r = until(lines, i, '/box'); i = r.end; const [kind, ...t] = arg.split('|').map((x) => x.trim()); out.push(`<div class="box ${esc(kind || '')}">${t.length ? `<p class="box-title">${inl(t.join('|'))}</p>` : ''}${blocks(r.body)}</div>`); continue; }
        if (name === 'cols') { const r = until(lines, i, '/cols'); i = r.end; const parts = [[]]; for (const l of r.body) if (/^\s*<!--\s*col\s*-->\s*$/.test(l)) parts.push([]); else parts[parts.length - 1].push(l); out.push(`<div class="cols">${parts.filter((p) => p.join('').trim()).map((p) => `<div>${blocks(p)}</div>`).join('')}</div>`); continue; }
        if (['cards', 'steps', 'compact', 'wide', 'kv', 'plain', 'tiles', 'filter'].includes(name)) { next = name; nextArg = arg; continue; }
        const custom = ctx.directive?.(name, arg); if (custom) out.push(custom);
        continue;
      }
      if (/^\s*<!--/.test(line)) { while (i < lines.length && !/-->/.test(lines[i])) i++; i++; continue; }

      // fenced code
      m = line.match(/^(\s*)(`{3,}|~{3,})\s*([\w+-]*)\s*(.*)$/);
      if (m) {
        const [, ind, fence, lang, info] = m; const body = []; i++;
        while (i < lines.length && !new RegExp(`^\\s*${fence[0]}{${fence.length},}\\s*$`).test(lines[i])) { body.push(lines[i].startsWith(ind) ? lines[i].slice(ind.length) : lines[i]); i++; }
        i++; next = null;
        const code = body.join('\n').replace(/\s+$/, '');
        out.push(`<div class="copy${lang ? ` lang-${esc(lang)}` : ''}"><div class="copy-bar"><span>${esc(info || LANG[lang] || lang || '內容')}</span><button type="button" data-copy>複製</button></div><pre><code>${esc(code)}</code></pre></div>`);
        continue;
      }

      // headings
      m = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
      if (m) {
        const level = m[1].length; const id = slugify(m[2], used); headings.push({ level, id, text: plain(m[2]) });
        out.push(level === 1 ? `<h1 id="${id}">${inl(m[2])}</h1>` : `<h${level} id="${id}">${inl(m[2])}<a class="anchor" href="#${id}" aria-label="連結到這一段">#</a></h${level}>`);
        i++; next = null; continue;
      }
      if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { out.push('<hr>'); i++; continue; }

      // quotes and alerts
      if (/^\s*>/.test(line)) {
        const body = [];
        while (i < lines.length && (/^\s*>/.test(lines[i]) || (body.length && /\S/.test(lines[i]) && !/^\s*([-*+]|\d+[.)]|#{1,6}|```|\||<!--)/.test(lines[i])))) { body.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
        const a = body[0]?.match(/^\s*\[!(\w+)\]\s*(.*)$/); if (a && !ALERT[a[1].toUpperCase()]) throw new Error(`不認識的提示框 [!${a[1]}]`);
        if (a && ALERT[a[1].toUpperCase()]) { const [k, t] = ALERT[a[1].toUpperCase()]; out.push(`<div class="callout ${k}" role="note"><p class="callout-title">${a[2] ? inl(a[2]) : t}</p>${blocks(body.slice(1))}</div>`); } else out.push(`<blockquote${cls()}>${blocks(body)}</blockquote>`);
        next = null; continue;
      }

      // tables
      if (isTableRow(line) && i + 1 < lines.length && isDivider(lines[i + 1])) {
        const head = cells(line); const align = cells(lines[i + 1]).map((c) => (/^:.*:$/.test(c) ? 'c' : /:$/.test(c) ? 'r' : '')); i += 2; const rows = [];
        while (i < lines.length && isTableRow(lines[i]) && /\S/.test(lines[i])) { rows.push(cells(lines[i])); i++; }
        const kind = next || ''; next = null; const names = head.map((h) => plain(h));
        const td = (c, k) => { const t = c.match(/^\[( |x|X)\]\s*(.*)$/); const text = plain(c); const c2 = [align[k], text.length <= 12 && NUMBER_CELL.test(text) ? 'nb' : ''].filter(Boolean).join(' '); return `<td${c2 ? ` class="${c2}"` : ''}${names[k] ? ` data-label="${esc(names[k])}"` : ''}>${t ? task(t[1] !== ' ', t[2]) : inl(c)}</td>`; };
        const hasHead = names.some(Boolean);
        const nums = kind === 'filter' && align.filter((a) => a === 'r').length > 1; const long = rows.some((r) => head.some((_, k) => k > 0 && k < head.length - 1 && align[k] !== 'r' && plain(r[k] ?? '').length > 36)); // numbers plus a sentence: cards on a phone
        out.push(`<div${kind === 'filter' && nextArg ? ` data-cats="${esc(nextArg)}"` : ''} class="table ${kind}${nums ? ' nums' : ''}${nums ? (long ? ' stack' : '') : head.length > 2 && !/compact|wide/.test(kind) ? ' stack' : ''}"><table>${hasHead ? `<thead><tr>${head.map((h, k) => `<th${align[k] ? ` class="${align[k]}"` : ''}>${inl(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map((r) => `<tr>${head.map((_, k) => td(r[k] ?? '', k)).join('')}</tr>`).join('')}</tbody></table></div>`);
        continue;
      }

      // lists
      if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) { const r = list(lines, i, next); next = null; out.push(r.html); i = r.end; continue; }

      // raw HTML block: kept until a blank line
      if (/^\s*<\/?(?:div|details|summary|section|figure|figcaption|table|thead|tbody|tr|td|th|p|ul|ol|li|a|img|video|iframe|style|button|label|input|span|h[1-6])\b/i.test(line)) {
        const body = []; while (i < lines.length && /\S/.test(lines[i])) { body.push(lines[i]); i++; }
        next = null; out.push(body.join('\n').replace(/(<img\b[^>]*\bsrc=")([^"]+)"/gi, (_, a, u) => `${a}${esc(ctx.image(u))}"`).replace(/(<a\b[^>]*\bhref=")([^"]+)"/gi, (_, a, u) => `${a}${esc(ctx.link(u).href)}"`)); continue;
      }

      // paragraph
      const body = [line]; i++;
      while (i < lines.length && /\S/.test(lines[i]) && !/^\s*(#{1,6}\s|>|```|~~~|<!--|([-*+]|\d+[.)])\s+)/.test(lines[i]) && !(isTableRow(lines[i]) && isDivider(lines[i + 1] || ''))) { body.push(lines[i]); i++; }
      const text = body.map((l) => l.replace(/ {2,}$/, '<br>').trim()).join('\n');
      const only = text.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
      if (only) { const u = ctx.image(only[2]); out.push(`<figure${cls()}><a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="${esc(only[1])}" loading="lazy"></a>${only[3] || only[1] ? `<figcaption>${inl(only[3] || only[1])}</figcaption>` : ''}</figure>`); } else out.push(`<p${cls()}>${joinCjk(inl(text))}</p>`);
      next = null;
    }
    return out.join('\n');
  }

  function until(lines, i, end) { const body = []; const open = end.slice(1); let depth = 1; while (i < lines.length) { if (new RegExp(`^\\s*<!--\\s*${open}\\b`).test(lines[i])) depth++; if (new RegExp(`^\\s*<!--\\s*${end}\\s*-->`).test(lines[i]) && --depth === 0) return { body, end: i + 1 }; body.push(lines[i]); i++; } throw new Error(`missing <!-- ${end} -->`); }
  function collectTabs(lines, i) {
    const items = []; let depth = 1;
    while (i < lines.length) {
      if (/^\s*<!--\s*tabs\b/.test(lines[i])) depth++;
      if (/^\s*<!--\s*\/tabs\s*-->/.test(lines[i]) && --depth === 0) return { items, end: i + 1 };
      const t = depth === 1 && lines[i].match(/^\s*<!--\s*tab\s*:\s*([\s\S]*?)\s*-->\s*$/);
      if (t) items.push({ title: t[1], body: [] }); else if (items.length) items[items.length - 1].body.push(lines[i]);
      i++;
    }
    throw new Error('missing <!-- /tabs -->');
  }
  function tabs(items, group) {
    const g = group ? hash(group) : hash(items.map((x) => x.title).join('|'));
    return `<div class="tabs" data-tabs="${g}"><div class="tab-list" role="tablist">${items.map((t, k) => `<button type="button" role="tab" aria-selected="${k === 0}" data-tab="${k}">${inl(t.title)}</button>`).join('')}</div>${items.map((t, k) => `<div class="tab-panel" role="tabpanel" data-panel="${k}"${k ? ' hidden' : ''}><p class="tab-name">${inl(t.title)}</p>${blocks(t.body)}</div>`).join('')}</div>`;
  }

  function list(lines, start, kind) {
    const re = /^(\s*)([-*+]|\d+[.)])(\s+)(.*)$/; const first = lines[start].match(re); const base = first[1].length; const ordered = /\d/.test(first[2]);
    const items = []; let i = start;
    while (i < lines.length) {
      const m = lines[i].match(re);
      if (m && m[1].length <= base + 1 && m[1].length >= base) {
        if (/\d/.test(m[2]) !== ordered) break;
        const pad = m[1].length + m[2].length + 1; const body = [m[4]]; i++;
        while (i < lines.length) {
          if (/^\s*$/.test(lines[i])) { const nx = lines.slice(i + 1).find((l) => /\S/.test(l)); if (nx && /^\s*/.exec(nx)[0].length > base + 1) { body.push(''); i++; continue; } break; }
          const ind = /^\s*/.exec(lines[i])[0].length;
          if (ind <= base + 1 && re.test(lines[i])) break;
          if (ind <= base && /^\s*(#{1,6}\s|>|```|\||<!--)/.test(lines[i])) break;
          body.push(lines[i].slice(Math.min(ind, pad))); i++;
        }
        items.push(body);
        if (i < lines.length && /^\s*$/.test(lines[i])) { let j = i; while (j < lines.length && /^\s*$/.test(lines[j])) j++; const n = lines[j]?.match(re); if (n && n[1].length >= base && n[1].length <= base + 1 && /\d/.test(n[2]) === ordered) i = j; else break; }
      } else break;
    }
    const isTask = items.some((b) => /^\[( |x|X)\]\s+/.test(b[0]));
    const li = items.map((b) => {
      const t = b[0].match(/^\[( |x|X)\]\s+(.*)$/); const rest = b.slice(1);
      // text lines right after the marker belong to the same sentence; everything else is a nested block
      let k = 0; const lead = [t ? t[2] : b[0]]; while (k < rest.length && /\S/.test(rest[k]) && !/^\s*(([-*+]|\d+[.)])\s+|>|```|\||<!--)/.test(rest[k])) lead.push(rest[k++]);
      const text = lead.map((l) => l.replace(/ {2,}$/, '<br>').trim()).join('\n'); const more = rest.slice(k).join('').trim() ? blocks(rest.slice(k)) : '';
      return `<li${t ? ' class="has-task"' : ''}>${t ? task(t[1] !== ' ', text) : joinCjk(inl(text))}${more}</li>`;
    }).join('');
    const tag = ordered ? 'ol' : 'ul'; const startNo = ordered ? parseInt(first[2], 10) : 1;
    const c = [kind, isTask && 'tasks'].filter(Boolean).join(' ');
    return { html: `<${tag}${c ? ` class="${c}"` : ''}${startNo > 1 ? ` start="${startNo}"` : ''}>${li}</${tag}>`, end: i };
  }

  const html = blocks(String(md).replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n'));
  return { html, headings, tasks };
}
const LANG = { regex: '搜尋字串（貼到商店或倉庫搜尋欄）', pob: 'PoB2 代碼', bash: '指令', powershell: '指令', text: '文字', js: 'JavaScript', json: 'JSON' };
// A line break between two Chinese characters must not become a space.
const CJK = '\\u3000-\\u30ff\\u3400-\\u9fff\\uff00-\\uffef';
const joinCjk = (h) => h.replace(new RegExp(`([${CJK}](?:</\\w+>)*)\\n((?:<[^/][^>]*>)*[${CJK}])`, 'g'), '$1$2');
