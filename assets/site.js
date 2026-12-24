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

  // names and game terms: a small card with the official explanation (hover or tap). The texts are in assets/terms.js and
  // assets/cards-<kind>.js, loaded on first use; without this script the link opens the dictionary or PoE2DB.
  const loadScript = (src) => new Promise((res) => { const s = document.createElement('script'); s.src = root + src; s.onload = s.onerror = res; document.head.append(s); });
  let card = null; let owner = null; let pinned = false; let timer = 0;
  const closeCard = () => { clearTimeout(timer); card?.remove(); owner?.removeAttribute('aria-describedby'); card = owner = null; pinned = false; };
  const openCard = async (a) => {
    const [kind, id] = a.dataset.kw ? ['', a.dataset.kw] : [a.dataset.card[0], a.dataset.card.slice(2)]; const bank = kind ? 'POE_CARDS_' + kind : 'POE_TERMS';
    if (!window[bank]) await loadScript(kind ? `assets/cards-${kind}.js` : 'assets/terms.js');
    const t = window[bank]?.[id]; if (!t || !a.isConnected) return false; const [zh, en0, sub, facts, body, foot, price] = kind ? t : [t[0], t[1], '', '', t[2].split('\n')];
    const keep = pinned; closeCard(); pinned = keep; owner = a;
    card = document.createElement('div'); card.className = 'term-card'; card.id = 'term-card'; card.setAttribute('role', 'tooltip');
    const add = (s, cls) => { if (!s) return null; const p = document.createElement('p'); p.textContent = s; if (cls) p.className = cls; card.append(p); return p; };
    const h = add(zh, 'term-name'); const type = { g: /^精魂/.test(sub) ? 'n-spirit' : /輔助/.test(sub) ? 'n-support' : 'n-skill', u: 'n-unique', c: 'n-item' }[kind]; if (type) h.classList.add(type); const en = document.createElement('small'); en.textContent = en0; h.append(' ', en);
    add(sub, 'term-sub'); add(facts, 'term-facts'); for (const line of body) add(line); add(foot, 'term-sub'); add(price, 'term-price');
    const more = document.createElement('a'); more.href = a.getAttribute('href'); if (kind) { more.target = '_blank'; more.rel = 'noopener'; } more.textContent = kind ? '在 PoE2DB 看完整資料' : '在機制字典裡看'; card.append(more);
    if (kind === 'u' && window.POE_TRADE) { // uniques: the trade site, cheapest first (lineage supports and currency are sold on the in-game exchange)
      const m = document.createElement('a'); m.target = '_blank'; m.rel = 'noopener'; m.textContent = '在市集找'; m.href = window.POE_TRADE + encodeURIComponent(JSON.stringify({ query: { status: { option: 'securable' }, name: en0, stats: [{ type: 'and', filters: [] }] }, sort: { price: 'asc' } })); card.append(m); }
    document.body.append(card); a.setAttribute('aria-describedby', 'term-card');
    const r = a.getClientRects()[0] || a.getBoundingClientRect(); const w = card.offsetWidth; const H = card.offsetHeight; const below = r.bottom + H + 12 < innerHeight || r.top < H + 70;
    card.style.left = Math.max(12, Math.min(r.left, document.documentElement.clientWidth - w - 12)) + scrollX + 'px'; card.style.top = (below ? r.bottom + 8 : r.top - H - 8) + scrollY + 'px';
    return true;
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-kw], a[data-card]');
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); if (pinned && owner === a) return closeCard(); pinned = true; openCard(a).then((ok) => { if (!ok) location.href = a.href; }); return; }
    if (card && !e.target.closest('.term-card')) closeCard();
  });
  if (matchMedia('(hover: hover)').matches) document.addEventListener('mouseover', (e) => {
    if (pinned) return; const a = e.target.closest('main a[data-kw], main a[data-card]');
    if (a) { clearTimeout(timer); if (a !== owner) timer = setTimeout(() => openCard(a), 220); } else if (e.target.closest('.term-card')) clearTimeout(timer); else { clearTimeout(timer); if (card) timer = setTimeout(closeCard, 220); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && card) { const o = owner; closeCard(); o?.focus(); } });

  // long tables: a box that hides the rows without the typed words, and buttons for the groups in the last column
  for (const t of $$('.table.filter')) {
    const bar = document.createElement('div'); bar.className = 'filter-bar';
    bar.innerHTML = '<input type="search" placeholder="在這張表裡找，多個字用空格分開" aria-label="篩選這張表"><span></span>'; t.before(bar);
    const rows = $$('tbody tr', t).map((r) => [r, r.textContent.toLowerCase()]); const input = $('input', bar);
    const cats = t.dataset.cats ? t.dataset.cats.split('|') : []; let cat = cats[0] || ''; const chips = document.createElement('div'); chips.className = 'chips'; const catsOf = (r) => r.lastElementChild.textContent.trim().split('、');
    const go = () => {
      const w = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let k = 0;
      for (const [r, x] of rows) { const ok = w.length ? w.every((q) => x.includes(q)) : !cat || catsOf(r).includes(cat); r.hidden = !ok; if (ok) k++; }
      $('span', bar).textContent = k < rows.length ? `${k} / ${rows.length} 筆` : `${rows.length} 筆`; $$('button', chips).forEach((b) => b.setAttribute('aria-pressed', String(!w.length && b.dataset.cat === cat)));
    };
    if (cats.length) { for (const c of [...cats, '']) { const b = document.createElement('button'); b.type = 'button'; b.dataset.cat = c; b.textContent = c || '全部'; b.addEventListener('click', () => { cat = c; input.value = ''; go(); }); chips.append(b); } bar.after(chips); }
    input.addEventListener('input', go); go();
    // a link to one row shows that row
    const toRow = () => {
      const id = decodeURIComponent(location.hash.slice(1)); const row = id && document.getElementById(id)?.closest('tr'); if (!row || !t.contains(row)) return;
      if (cats.length) cat = catsOf(row)[0]; input.value = ''; go(); $$('.hit', t).forEach((x) => x.classList.remove('hit')); row.classList.add('hit'); row.scrollIntoView({ block: 'center' });
    };
    addEventListener('hashchange', toRow); toRow();
  }

  // table of contents: mark the section being read
  const links = new Map($$('.toc a').map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
  if (links.size) { const heads = $$('main h2[id], main h3[id]').filter((h) => links.has(h.id)); let tick = false; const mark = () => { tick = false; let cur = heads[0]; for (const h of heads) if (h.offsetParent && h.getBoundingClientRect().top < 140) cur = h; links.forEach((a) => a.classList.remove('on')); if (cur) links.get(cur.id).classList.add('on'); }; addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(mark); } }, { passive: true }); mark(); }

  // search: the index is loaded when the box is first used
  const box = $('.search input'); const hits = $('.hits'); if (box && matchMedia('(max-width: 640px)').matches) box.placeholder = '搜尋'; let index = null; let cur = -1;
  const load = () => new Promise((res) => { if (index) return res(); if (window.SITE_INDEX) { index = window.SITE_INDEX; return res(); } const s = document.createElement('script'); s.src = root + 'assets/search-index.js'; s.onload = () => { index = window.SITE_INDEX || []; res(); }; s.onerror = () => { index = []; res(); }; document.head.append(s); });
  const escHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const run = async () => {
    const q = box.value.trim().toLowerCase(); if (!q) { hits.innerHTML = ''; return; } await load(); if (box.value.trim().toLowerCase() !== q) return;
    const words = q.split(/\s+/); const found = [];
    for (const [url, title, head, text] of index) { const T = (title + ' ' + head).toLowerCase(); const B = text.toLowerCase(); let s = 0; for (const w of words) { if (T.includes(w)) s += head.toLowerCase().includes(w) ? 8 : 5; else if (B.includes(w)) s += 1; else { s = 0; break; } } if (s && url[0] === '@') { const n = head.toLowerCase(); s += n.startsWith(q + ' (') || n.endsWith('(' + q + ')') ? 9 : n.startsWith(q) ? 1 : -1; } if (s) found.push([s, url, title, head, text]); }
    found.sort((a, b) => b[0] - a[0]); cur = -1;
    const hl = (t) => { let o = escHtml(t); for (const w of words) o = o.replace(new RegExp(escHtml(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), (m) => `<mark>${m}</mark>`); return o; };
    hits.innerHTML = found.length ? found.slice(0, 24).map(([, u, t, h, x]) => { const i = Math.max(0, x.toLowerCase().indexOf(words[0]) - 24); return `<a ${u[0] === '@' ? `data-card="${escHtml(u.slice(1))}" target="_blank" rel="noopener" href="https://poe2db.tw/tw/${encodeURI(u.slice(3))}"` : `href="${root}${escHtml(u)}"`}><b>${hl(h || t)}</b><small>${escHtml(t)}</small>${hl((i ? '…' : '') + x.slice(i, i + 90))}</a>`; }).join('') : `<p>找不到「${escHtml(q)}」。試試較短的詞，或英文名稱。</p>`;
  };
  box?.addEventListener('input', run); box?.addEventListener('focus', () => { load(); run(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); box?.focus(); }
    if (document.activeElement !== box) return; const l = $$('a', hits); if (e.key === 'Escape') { hits.innerHTML = ''; box.blur(); } if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); cur = Math.max(0, Math.min(l.length - 1, cur + (e.key === 'ArrowDown' ? 1 : -1))); l.forEach((a, i) => a.classList.toggle('on', i === cur)); l[cur]?.scrollIntoView({ block: 'nearest' }); } if (e.key === 'Enter' && l.length) l[Math.max(0, cur)].click();
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search')) hits && (hits.innerHTML = ''); });
})();
