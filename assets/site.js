// Shared page behaviour: menu, search, tabs, checklists, copy buttons, table of contents, 中英切換.
(() => {
  const $ = (s, r = document) => r.querySelector(s); const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.body.dataset.root || ''; const page = document.body.dataset.page || location.pathname;
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

  // menu on small screens
  const menu = $('[data-menu]');
  menu?.addEventListener('click', () => { const open = document.body.classList.toggle('nav-open'); menu.setAttribute('aria-expanded', open); });
  $('.side')?.addEventListener('click', (e) => { if (e.target.closest('a')) document.body.classList.remove('nav-open'); });

  // 中英對照 / 只看中文
  const lang = $('[data-lang]');
  const setLang = (zh) => { document.documentElement.classList.toggle('zh-only', zh); if (lang) { lang.textContent = zh ? '顯示英文' : '只看中文'; lang.setAttribute('aria-pressed', String(zh)); } };
  setLang(store.get('poe2_zh_only') === '1');
  lang?.addEventListener('click', () => { const zh = !document.documentElement.classList.contains('zh-only'); store.set('poe2_zh_only', zh ? '1' : '0'); setLang(zh); });

  // tabs: one choice is shared by every tab group with the same titles, and it is remembered
  const pick = (group, i, save) => { for (const t of $$(`[data-tabs="${group}"]`)) { const n = $$(':scope > .tab-list > button', t).length; if (i >= n) continue; $$(':scope > .tab-list > button', t).forEach((b, k) => b.setAttribute('aria-selected', String(k === i))); $$(':scope > .tab-panel', t).forEach((p, k) => { p.hidden = k !== i; }); } if (save) store.set('poe2_tab_' + group, i); };
  for (const t of $$('[data-tabs]')) { const g = t.dataset.tabs; const s = store.get('poe2_tab_' + g); if (s !== null) pick(g, +s); }
  document.addEventListener('click', (e) => { const b = e.target.closest('.tab-list > button'); if (b) pick(b.closest('[data-tabs]').dataset.tabs, +b.dataset.tab, true); });
  document.addEventListener('keydown', (e) => { const b = e.target.closest?.('.tab-list > button'); if (!b || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return; const l = $$('button', b.parentNode); const n = l[(l.indexOf(b) + (e.key === 'ArrowRight' ? 1 : l.length - 1)) % l.length]; n.focus(); n.click(); });
  // a link to a heading inside a closed tab or fold opens it
  const reveal = () => { const id = decodeURIComponent(location.hash.slice(1)); const el = id && document.getElementById(id); if (!el) return; for (let p = el.parentElement; p; p = p.parentElement) { if (p.matches('.tab-panel[hidden]')) pick(p.parentElement.dataset.tabs, +p.dataset.panel); if (p.matches('details')) p.open = true; } el.scrollIntoView(); };
  addEventListener('hashchange', reveal); if (location.hash) reveal();

  // checklists
  const key = 'poe2_tasks_' + page; let done = {}; try { done = JSON.parse(store.get(key) || '{}'); } catch { /* start again */ }
  const boxes = $$('input[data-task]'); const sections = new Map();
  for (const b of boxes) { if (b.dataset.task in done) b.checked = !!done[b.dataset.task]; let h = null; for (let n = b.closest('main > *') || b; n; n = n.previousElementSibling) if (/^H[23]$/.test(n.tagName)) { h = n; break; } if (h) { if (!sections.has(h)) sections.set(h, []); sections.get(h).push(b); } }
  const count = () => { for (const [h, l] of sections) { let p = $('.progress', h); if (!p) { p = document.createElement('span'); p.className = 'progress'; h.append(p); } const n = l.filter((x) => x.checked).length; p.textContent = `${n}/${l.length}`; p.classList.toggle('done', n === l.length); } };
  document.addEventListener('change', (e) => { const b = e.target.closest('input[data-task]'); if (!b) return; done[b.dataset.task] = b.checked ? 1 : 0; for (const o of boxes) if (o.dataset.task === b.dataset.task) o.checked = b.checked; store.set(key, JSON.stringify(done)); count(); });
  $('[data-reset]')?.addEventListener('click', () => { done = {}; store.set(key, '{}'); boxes.forEach((b) => { b.checked = false; }); count(); });
  count();

  // copy
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]'); if (!b) return; const text = b.dataset.copy || $('code', b.closest('.copy')).textContent; let ok = true;
    try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); }
    const old = b.textContent; b.textContent = ok ? '已複製' : '請手動選取'; setTimeout(() => { b.textContent = old; }, 1400);
  });

  // long tables: a box that hides the rows without the typed words
  for (const t of $$('.table.filter')) {
    const bar = document.createElement('div'); bar.className = 'filter-bar';
    bar.innerHTML = '<input type="search" placeholder="在這張表裡找，多個字用空格分開" aria-label="篩選這張表"><span></span>'; t.before(bar);
    const rows = $$('tbody tr', t).map((r) => [r, r.textContent.toLowerCase()]); const input = $('input', bar);
    const go = () => { const w = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let k = 0; for (const [r, x] of rows) { const ok = w.every((q) => x.includes(q)); r.hidden = !ok; if (ok) k++; } $('span', bar).textContent = w.length ? `${k} / ${rows.length} 筆` : `${rows.length} 筆`; };
    input.addEventListener('input', go); go();
  }

  // table of contents: mark the section being read
  const links = new Map($$('.toc a').map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
  if (links.size) { const heads = $$('main h2[id], main h3[id]').filter((h) => links.has(h.id)); let tick = false; const mark = () => { tick = false; let cur = heads[0]; for (const h of heads) if (h.offsetParent && h.getBoundingClientRect().top < 140) cur = h; links.forEach((a) => a.classList.remove('on')); if (cur) links.get(cur.id).classList.add('on'); }; addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(mark); } }, { passive: true }); mark(); }

  // search: the index is loaded when the box is first used
  const box = $('.search input'); const hits = $('.hits'); let index = null; let cur = -1;
  const load = () => new Promise((res) => { if (index) return res(); if (window.SITE_INDEX) { index = window.SITE_INDEX; return res(); } const s = document.createElement('script'); s.src = root + 'assets/search-index.js'; s.onload = () => { index = window.SITE_INDEX || []; res(); }; s.onerror = () => { index = []; res(); }; document.head.append(s); });
  const escHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const run = async () => {
    const q = box.value.trim().toLowerCase(); if (!q) { hits.innerHTML = ''; return; } await load(); if (box.value.trim().toLowerCase() !== q) return;
    const words = q.split(/\s+/); const found = [];
    for (const [url, title, head, text] of index) { const T = (title + ' ' + head).toLowerCase(); const B = text.toLowerCase(); let s = 0; for (const w of words) { if (T.includes(w)) s += head.toLowerCase().includes(w) ? 8 : 5; else if (B.includes(w)) s += 1; else { s = 0; break; } } if (s) found.push([s, url, title, head, text]); }
    found.sort((a, b) => b[0] - a[0]); cur = -1;
    const hl = (t) => { let o = escHtml(t); for (const w of words) o = o.replace(new RegExp(escHtml(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), (m) => `<mark>${m}</mark>`); return o; };
    hits.innerHTML = found.length ? found.slice(0, 24).map(([, u, t, h, x]) => { const i = Math.max(0, x.toLowerCase().indexOf(words[0]) - 24); return `<a href="${root}${escHtml(u)}"><b>${hl(h || t)}</b><small>${escHtml(t)}</small>${hl((i ? '…' : '') + x.slice(i, i + 90))}</a>`; }).join('') : `<p>找不到「${escHtml(q)}」。試試較短的詞，或英文名稱。</p>`;
  };
  box?.addEventListener('input', run); box?.addEventListener('focus', () => { load(); run(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); box?.focus(); }
    if (document.activeElement !== box) return; const l = $$('a', hits); if (e.key === 'Escape') { hits.innerHTML = ''; box.blur(); } if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); cur = Math.max(0, Math.min(l.length - 1, cur + (e.key === 'ArrowDown' ? 1 : -1))); l.forEach((a, i) => a.classList.toggle('on', i === cur)); l[cur]?.scrollIntoView({ block: 'nearest' }); } if (e.key === 'Enter' && l.length) l[Math.max(0, cur)].click();
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search')) hits && (hits.innerHTML = ''); });
})();
