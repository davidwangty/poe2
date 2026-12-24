// Two look-up pages from the official gem data (data/dict/gems.json, sync-gems):
//   kb/04-mechanics/gems-skills-1.0.md    which cutting tab, gem level and character level for every skill and spirit gem
//   kb/04-mechanics/gems-supports-1.0.md  effect, tier, cost and category of every support gem
import fs from 'node:fs';
import path from 'node:path';
import { gemText } from './cards.mjs';

const TABS = ['秘巫', '弓', '劍', '匕首及陷阱', '錘', '元素', '長矛', '十字弓', '細杖', '原始'];
/** First sentence of a description; the card shows all of it. */
const first = (s) => { const t = gemText(s).replace(/\s*\n\s*/g, ' '); const i = t.indexOf('。'); return i < 0 ? t : t.slice(0, i + 1); };
const cell = (s) => String(s).replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|').replace(/([*_`[\]<>])/g, '\\$1');
const date = (root) => fs.statSync(path.join(root, 'data/dict/gems.json')).mtime.toLocaleDateString('sv-SE', { timeZone: 'Asia/Taipei' });

/** zh gem name -> { tabs: [...], level } from the downloaded cutting lists. */
export function cuttingTabs(root, known) {
  const out = new Map(); const unknown = []; const head = new RegExp(`^(${TABS.join('|')}) (\\d+)$`);
  for (const f of ['Uncut_Skill_Gem', 'Uncut_Spirit_Gem']) {
    const md = fs.readFileSync(path.join(root, `kb/90-reference/poe2db/${f}.md`), 'utf8'); const zh = md.slice(md.indexOf('## 繁中內容'), md.indexOf('## English')); let cur = null;
    for (const raw of zh.split('\n')) {
      const l = raw.trim(); const m = l.match(head); if (m) { cur = { tab: m[1], level: +m[2] }; continue; } if (!cur || !l) continue; if (!known.has(l)) { if (/^[\u4e00-\u9fff]{2,}$/.test(l) && !/寶石|銘刻/.test(l)) unknown.push(l); continue; }
      const e = out.get(l) || out.set(l, { tabs: [], level: cur.level }).get(l); if (!e.tabs.includes(cur.tab)) e.tabs.push(cur.tab);
    }
  }
  return { cut: out, unknown };
}

const charLevel = (g) => +(g.needs.map((x) => x.match(/等級 \(?(\d+)/)?.[1]).find(Boolean) || 0);
const attrs = (g) => g.needs.flatMap((x) => [...x.matchAll(/\(?(\d+)(?:—\d+\))? (力量|敏捷|智慧)/g)].map((m) => `${m[1]} ${m[2]}`)).join('、');
const weapon = (g) => g.needs.find((x) => !/等級|輔助需求|力量|敏捷|智慧/.test(x)) || '';

export function skillPage(root, gems) {
  const skills = gems.filter((g) => g.kind === 'skill' || g.kind === 'spirit'); const { cut, unknown: missing } = cuttingTabs(root, new Set(skills.map((g) => g.zh))); const list = skills.filter((g) => cut.has(g.zh));
  const row = (g) => {
    const c = cut.get(g.zh); const need = [attrs(g), weapon(g)].filter(Boolean).join('，'); const spirit = g.props['保留']?.match(/(\d+)(?:—(\d+)\))? 精魂/);
    return `| ${cell(g.zh)} (${g.en})<br><small>${cell([g.type, ...g.tags].join('、'))}</small> | ${cell(first(g.desc))}${spirit ? ` **保留 ${spirit[1]}${spirit[2] && spirit[2] !== spirit[1] ? `–${spirit[2]}` : ''} 精魂。**` : ''} | **${charLevel(g) || 1}**<br><small>寶石 ${c.level} 級</small> | ${cell(need) || '—'} | ${c.tabs.join('、')} |`;
  };
  const sort = (l) => l.sort((a, b) => TABS.indexOf(cut.get(a.zh).tabs[0]) - TABS.indexOf(cut.get(b.zh).tabs[0]) || cut.get(a.zh).level - cut.get(b.zh).level);
  const table = (l) => `<!-- filter: ${TABS.join('|')} -->\n| 寶石 | 做什麼 | 角色等級 | 需求 | 分頁 |\n| --- | --- | --- | --- | --- |\n${sort(l).map(row).join('\n')}`;
  return { missing, md: `<!-- 由 node tools/cli.mjs gen-gems 產生，請勿手改 -->
<!-- meta: updated=${date(root)}; version=1.0.1; time=查詢用; for=拿到未切割寶石，不知道去哪個分頁找技能的人 -->
<!-- terms: off -->

# 技能寶石：在哪切、幾級能用

切寶石的畫面有十個分頁。先點分頁，再看角色要幾級。點寶石名稱會出現完整的官方效果。

> [!TIP] 三件事先知道
> 1. **未切割寶石的等級，就是切出來的等級。** 寶石 13 級的技能，要用 13 級以上的未切割寶石。
> 2. **找不到技能，先看分頁。** 在下面的框打技能名稱，最右邊那一欄就是它的分頁。有些技能同時在兩個分頁。
> 3. **武器、昇華和傳奇給的技能不在這裡。** 例如破片陷阱是陷阱武器自帶的，不能切。

## 主動技能

${table(list.filter((g) => g.kind === 'skill'))}

## 精魂技能

精魂技能要用「未切割的精魂寶石」切。開著就會占用精魂。

${table(list.filter((g) => g.kind === 'spirit'))}

## 資料來源

分頁和等級取自 PoE2DB 的 [未切割的技能寶石](https://poe2db.tw/tw/Uncut_Skill_Gem) 和 [未切割的精魂寶石](https://poe2db.tw/tw/Uncut_Spirit_Gem)，效果取自每顆寶石的官方說明。
` };
}

/** 「無法輔助…」 is the part people miss, so it stays visible next to the first sentence. */
const limits = (d) => { const l = gemText(d).replace(/\s*\n\s*/g, ' ').split('。').slice(1).map((s) => s.trim()).filter((s) => /^無法輔助|無法使用|無法獲得|若技能/.test(s)); return l.length ? ` <small>${cell(l.join('。'))}。</small>` : ''; };

/** 「被輔助的技能造成…」 -> 「造成…」: every row on this page is about the supported skill. */
const short = (s) => s.replace(/^被輔助的?技能(的|會|有|使)?/, (m, x) => (x === '有' || x === '使' ? x : '')).replace(/^[，、 ]+/, '') || s;

export function supportPage(root, gems) {
  const ATTR = { str: '力量', dex: '敏捷', int: '智慧' }; const list = gems.filter((g) => ((g.kind === 'support' && g.tier) || g.kind === 'lineage') && !/^\[DNT/.test(g.desc)); // [DNT] = not in the game yet
  const row = (g) => {
    const p = g.props; const cost = [p['消耗加成'] && `消耗 ${p['消耗加成']}`, p['保留加成'] && `保留 ${p['保留加成']}`, p['額外保留'] && `多占 ${p['額外保留']}`].filter(Boolean).join('<br>');
    const stats = (g.parts[0]?.stats || []).map(gemText).filter((s) => /[\u4e00-\u9fff]/.test(s)).map(short); const need = g.needs.map((x) => x.match(/^輔助需求 (.+)$/)?.[1]).filter(Boolean).join('、');
    return `| ${cell(g.zh)} (${g.en})<br><small>類別：${cell(p['類別'] || '—')}</small> | ${cell(first(g.desc))}${limits(g.desc)}${stats.length ? `<br>**${cell(stats.join('；'))}**` : ''} | ${cost || '—'} | ${g.kind === 'lineage' ? '掉落' : `${g.tier} 階`}${g.ilvl ? `<br><small>${g.ilvl} 級區域起</small>` : ''}${need ? `<br><small>${need}</small>` : ''} | ${g.kind === 'lineage' ? '族裔' : ATTR[g.attr] || '其他'} |`;
  };
  const order = ['str', 'dex', 'int', '']; const at = (g) => (g.kind === 'lineage' ? 9 : order.indexOf(g.attr)); list.sort((a, b) => at(a) - at(b) || a.en.localeCompare(b.en, 'en', { numeric: true }));
  return `<!-- 由 node tools/cli.mjs gen-gems 產生，請勿手改 -->
<!-- meta: updated=${date(root)}; version=1.0.1; time=查詢用; for=想找一顆輔助寶石，或想知道它的代價 -->
<!-- terms: off -->

# 輔助寶石一覽

全部 ${list.length} 顆輔助寶石的官方效果。在框裡打字最快，例如「投射物 速度」或「召喚物 傷害」。

> [!KEY] 選輔助前看三個地方
> 1. **類別。** 同一個技能不能插兩顆同類別的輔助。例如連鎖 I 和連鎖 III 都是「連鎖」。
> 2. **消耗。** 「消耗 150%」是這個技能的魔力消耗變成 1.5 倍。幾顆一起插會相乘。
> 3. **需求。** 每顆會加 5 點屬性需求，全身的輔助加總。不夠時只有那一顆失效。

隱藏條件（例如「一定要搭配引爆」）整理在 [輔助寶石的隱藏條件](support-constraints-1.0.md)。

<!-- filter: 力量|敏捷|智慧|族裔 -->
| 輔助 | 效果 | 代價 | 階級 | 屬性 |
| --- | --- | --- | --- | --- |
${list.map(row).join('\n')}

## 資料來源

PoE2DB 的 [輔助寶石](https://poe2db.tw/tw/Support_Gems) 和 [族裔輔助](https://poe2db.tw/tw/Lineage_Supports) 官方說明。
`;
}

export function genGems(root) {
  const f = path.join(root, 'data/dict/gems.json'); if (!fs.existsSync(f)) return { gems: 0, changed: 0, missing: [] };
  const gems = JSON.parse(fs.readFileSync(f, 'utf8')); const s = skillPage(root, gems); let changed = 0;
  for (const [p, md] of [['kb/04-mechanics/gems-skills-1.0.md', s.md], ['kb/04-mechanics/gems-supports-1.0.md', supportPage(root, gems)]]) { const abs = path.join(root, p); if (fs.existsSync(abs) && fs.readFileSync(abs, 'utf8') === md) continue; fs.writeFileSync(abs, md); changed++; }
  return { gems: gems.length, changed, missing: s.missing };
}
