// kb/02-classes/*.md: every class with its ascendancies, in the official Chinese texts.
// Data: data/tree/{classes,passives}.json (sync-tree),
//       data/dict/gems.json (names of the granted skills), data/meta/*-builds.json (poe.ninja popularity).
import fs from 'node:fs';
import path from 'node:path';
import { DATA, KB, pageDate, readJson, writePage, loadConfig, slugLeague } from './core.mjs';
import { passives, treeGraph, versionsOf } from './passives.mjs';

const CLASS = { Marauder: '野蠻人', Witch: '女巫', Ranger: '遊俠', Duelist: '決鬥者', Shadow: '暗影刺客', Templar: '聖騎士', Warrior: '戰士', Sorceress: '女術者', Huntress: '女獵人', Mercenary: '傭兵', Monk: '僧侶', Druid: '德魯伊' };
export const ASC = { Infernalist: '獄火師', 'Blood Mage': '血法師', Lich: '巫妖', 'Abyssal Lich': '深淵妖巫', Deadeye: '銳眼', Pathfinder: '追獵者', 'Master at Arms': '萬兵之主', Knight: '斷罪驍騎', Assassin: '刺客', Infiltrator: '潛伏者', Titan: '泰坦', Warbringer: '戰爭使者', 'Smith of Kitava': '奇塔弗工匠', Stormweaver: '風暴編織者', Chronomancer: '時空幻術師', 'Disciple of Varashta': '瓦拉什塔門徒', Amazon: '亞馬遜', 'Spirit Walker': '魂靈行者', Ritualist: '儀式行者', Tactician: '智勇軍師', Witchhunter: '女巫獵人', 'Gemling Legionnaire': '古靈軍團', 'Martial Artist': '武聖', Invoker: '祈靈者', 'Acolyte of Chayula': '夏烏拉侍僧', Oracle: '天啟先知', Shaman: '狂徒薩滿' };
// classes that begin at the same place of the passive tree
const SHARED = { Witch: 'Sorceress', Sorceress: 'Witch', Ranger: 'Huntress', Huntress: 'Ranger', Duelist: 'Mercenary', Mercenary: 'Duelist', Shadow: 'Monk', Monk: 'Shadow', Warrior: 'Marauder', Druid: 'Templar' };
export const GUIDES = {
  'Master at Arms': [['doomfletch-master-at-arms-1.0.md', '滅世螺旋弓']],
  Infiltrator: [['doomfletch-spiral-volley-infiltrator-1.0.md', '滅世螺旋弓'], ['gas-arrow-vortex-infiltrator-1.0.md', '毒氣箭漩渦'], ['gas-arrow-shield-infiltrator-1.0.md', '毒氣箭護盾'], ['infiltrator-trap-1.0.md', '陷阱']],
  Pathfinder: [['poisonburst-arrow-pathfinder-1.0.md', '毒爆箭'], ['acidic-concoction-pathfinder-1.0.md', '飛刃風暴'], ['explosive-concoction-pathfinder-1.0.md', '爆裂物護盾']],
  Infernalist: [['infernalist-minion-army-1.0.md', '召喚軍團']], Shaman: [['shaman-spirit-minion-army-1.0.md', '召喚軍團'], ['oro-flicker-shaman-1.0.md', '歐羅火閃打']],
  'Gemling Legionnaire': [['oil-grenade-ignite-gemling-1.0.md', '燃油點燃']],
  Assassin: [['eviscerate-assassin-1.0.md', '剔骨'], ['poison-spiral-assassin-1.0.md', '毒螺旋弓']],
  'Acolyte of Chayula': [['eviscerate-acolyte-1.0.md', '剔骨']],
};
const EXTRA = {
  'Abyssal Lich': '巫妖的另一個版本，小點和大點有一部分不同。已經昇華成巫妖的角色，帶著骷髏馬克的邀請去靈魂之井並跳進去，打倒三隻頭目和最後的完全體，就能選擇「擁抱深淵之力」。想換回一般巫妖要再進去一次。（來源：PoE2DB 社群說明）',
};
const cell = (s) => String(s).replace(/\s*\n\s*/g, '').replace(/\|/g, '\\|').replace(/([*_`[\]<>])/g, '\\$1');

export function genClasses() {
  const j = (f) => readJson(path.join(DATA, 'tree', f)); const classes = j('classes.json'); const Z = passives(); const graph = {}; const variants = {};
  // graph: every ascendancy with its start and nodes; variants: the second version of one (Abyssal Lich) with the nodes it swaps
  for (const [id, n] of Object.entries(Z)) if (n.asc) {
    const a = (graph[n.asc] ??= { start: null, nodes: {} }); if (n.first) a.start = id; a.nodes[id] = { ...n, role: n.first ? 'start' : n.option ? 'option' : n.kind === 'small' ? 'small' : 'notable' };
    for (const [who, v] of Object.entries(n.as ?? {})) (variants[who] ??= { base: n.asc, nodes: {} }).nodes[id] = v;
  }
  const gems = readJson(path.join(DATA, 'dict', 'gems.json')); const meta = readJson(path.join(DATA, 'meta', `${slugLeague(loadConfig().league)}-builds.json`), { statistics: [] });
  const date = pageDate();
  const share = (a) => { const i = meta.statistics.findIndex((s) => s.class === a); return i < 0 ? null : { p: meta.statistics[i].percentage, i: i + 1 }; };
  // 「賦予技能: 卡迪根的巨作」 gets the English name, so that the page can link the skill card
  const line = (l) => { const m = l.match(/^(賦予技能|賦予物品): (.+)$/); if (!m) return cell(l); const g = gems.filter((x) => x.zh === m[2] && (x.kind === 'skill' || x.kind === 'spirit')); return `${m[1]}：${m[2]}${g.length === 1 ? ` (${g[0].en})` : ''}`; };
  // effect texts are sentences: 「A；B」, and a line that ends in a comma continues in the next one
  const text = (s) => s.map(line).reduce((a, l) => (!a ? l : /[，；、：]$/.test(a) && !/^•/.test(l) ? a + l : `${a}<br>${l}`), '');
  const effect = (n) => [text(n.lines), n.choices ? `**選一種：**<br>${n.choices.map((v) => '• ' + v.filter((l) => !n.lines.includes(l)).map(line).join('，').replace(/([；，])，/g, '$1')).join('<br>')}` : ''].filter(Boolean).join('<br>') || '（官方沒有說明文字）';

  function rows(name) {
    const v = variants[name]; const g = graph[v?.base ?? name]; const node = (id) => (v?.nodes[id] ? { ...Z[id], ...v.nodes[id], choices: undefined } : Z[id]); const kind = (id) => g.nodes[id].role;
    const dist = { [g.start]: 0 }; const q = [g.start]; while (q.length) { const a = q.shift(); for (const b of g.nodes[a].links) if (!(b in dist)) { dist[b] = dist[a] + 1; q.push(b); } }
    const back = (id) => g.nodes[id].links.filter((b) => dist[b] === dist[id] - 1);
    // ways to a node: the big node before it (null = the start) and the small ones in between
    const ways = (id) => back(id).flatMap((b) => (kind(b) === 'start' ? [{ from: null, small: [] }] : kind(b) === 'small' ? ways(b).map((w) => ({ from: w.from, small: [...w.small, b] })) : [{ from: b, small: [] }]));
    const cost = (id) => { let n = 0; let c = id; while (c && c !== g.start) { if (!g.nodes[c].free) n++; c = back(c)[0]; } return n; };
    const big = Object.keys(g.nodes).filter((id) => kind(id) === 'notable' && node(id)?.zh); const done = new Set(); const order = [];
    const visit = (id) => { if (done.has(id)) return; done.add(id); order.push(id); big.filter((x) => ways(x).some((w) => w.from === id)).sort((a, b) => a - b).forEach(visit); };
    big.filter((x) => ways(x).some((w) => !w.from)).sort((a, b) => a - b).forEach(visit); big.forEach(visit);
    const name1 = (id) => `**${node(id).zh}**`; const small = (id) => node(id).lines.map(cell).join('、');
    // a node that opens only after a certain choice: 「要選 怒海導引」
    const choice = (e) => { for (const [id, n] of Object.entries(g.nodes)) { const i = n.choiceIds?.indexOf(e) ?? -1; if (i >= 0) return `${name1(id)} 選「${(node(id).choices[i] ?? []).join('、').replace(/^賦予技能: /, '')}」`; } return g.nodes[e] && node(e) ? name1(e) : null; };
    return order.map((id) => {
      const w = ways(id); const n = node(id); const before = w.map((x) => [x.from ? name1(x.from) : '', ...x.small.map(small)].filter(Boolean).join('，再點 ')).filter(Boolean); const need = (g.nodes[id].needs ?? []).map(choice).filter(Boolean);
      const opts = Object.keys(g.nodes).filter((o) => kind(o) === 'option' && g.nodes[o].links.includes(id) && node(o)); const eff = opts.length ? `${n.lines.length ? text(n.lines) + '<br>' : ''}**選一種：**<br>${opts.map((o) => `• ${node(o).zh}：${node(o).lines.map(line).join('，')}`).join('<br>')}` : effect(n);
      const pts = cost(id); const first = `**${n.zh} (${n.en})**<br><small>${g.nodes[id].free ? '不花點數' : `總共 ${pts} 點`}</small>`;
      const steps = need.length ? need.join('、') : before.length > 1 ? `下面任一條：<br>${[...new Set(before)].map((x) => '• ' + x).join('<br>')}` : before[0] || '（直接點）'; return `| ${first} | ${steps} | ${eff} |`;
    });
  }

  // big nodes of the normal tree that only this ascendancy can take (the Oracle's The Unseen Path)
  const tree = treeGraph();
  const opens = (name) => { const g = graph[variants[name]?.base ?? name].nodes; const l = Object.keys(tree).filter((id) => tree[id].k === 1 && tree[id].l?.length && tree[id].l.every((x) => g[x])); if (!l.length) return ''; const by = Z[tree[l[0]].l[0]]; return `<!-- details: 「${by.zh}」開放的 ${l.length} 個核心天賦 -->\n\n這些點在普通天賦樹上，但只有${ASC[name]}點了${by.zh}以後才能點。其他昇華看得到，點不到。\n\n<!-- filter -->\n| 核心天賦 | 效果 |\n| --- | --- |\n${l.map((id) => Z[id]).sort((a, b) => a.zh.localeCompare(b.zh, 'zh-Hant')).map((n) => `| **${n.zh} (${n.en})** | ${text(n.lines)} |`).join('\n')}\n\n<!-- /details -->\n\n`; };

  const pop = (a) => { const s = share(a); return s ? `poe.ninja ${s.p.toFixed(1)}%，第 ${s.i} 名` : ''; };
  const guide = (a, base) => (GUIDES[a] ?? []).map(([f, t]) => `[${t}](${base}${f})`).join('、');
  const out = [];
  for (const c of classes) {
    if (!c.ascendancies.length) continue; const zh = CLASS[c.name]; const start = Object.values(versionsOf(c.name)).filter((n) => n.kind === 'notable');
    let md = `<!-- 由 node tools/cli.mjs gen-classes 產生，請改 tools/lib/gen-classes.mjs -->\n<!-- meta: updated=${date}; version=1.0.1; time=查詢用; for=想選昇華，或想看${zh}每個昇華節點原文的人 -->\n\n# ${zh} (${c.name})\n\n起始屬性是力量 ${c.str}、敏捷 ${c.dex}、智慧 ${c.int}。${SHARED[c.name] ? `天賦樹的起點和${CLASS[SHARED[c.name]]} (${SHARED[c.name]}) 相同。` : ''}\n\n`;
    md += `| 昇華 | 人氣 | 我們的攻略 |\n| --- | --- | --- |\n${c.ascendancies.map((a) => `| [${ASC[a.name]}](#${`${ASC[a.name]}-${a.name}`.toLowerCase().replace(/ /g, '-')}) | ${pop(a.name) || (a.name === 'Abyssal Lich' ? '和巫妖一起算' : '不在前 10 名')} | ${guide(a.name, '../06-builds/') || '—'} |`).join('\n')}\n\n`;
    md += `> [!TIP] 怎麼看下面的表\n> - 昇華點最多 8 點。「總共」是從起點走到這個大點要花的點數，包含路上的小點。\n> - 「要先點」是路上的小點和前一個大點。\n> - 點名稱可以看官方原文。\n\n`;
    for (const a of c.ascendancies) md += `## ${ASC[a.name]} (${a.name})\n\n${EXTRA[a.name] ? EXTRA[a.name] + '\n\n' : ''}| 大點 | 要先點 | 效果 |\n| --- | --- | --- |\n${rows(a.name).join('\n')}\n\n${opens(a.name)}`;
    if (start.length) md += `## ${zh}起點附近的大點\n\n天賦樹起點那一圈，每個職業的內容不同。這些是${zh}的版本。\n\n| 大點 | 效果 |\n| --- | --- |\n${start.map((n) => `| **${n.zh} (${n.en})** | ${text(n.lines)} |`).join('\n')}\n\n`;
    md += `## 資料來源\n\n節點和文字：[官方天賦樹匯出](https://github.com/grindinggear/poe2-skilltree-export)，中文取自 [PoE2DB](https://poe2db.tw/tw/${c.name})。人氣：[poe.ninja](https://poe.ninja/poe2/builds/${meta.leagueUrl ?? ''})。\n`;
    writePage(path.join(KB, '02-classes', `${c.name.toLowerCase()}.md`), md); out.push(c.name);
  }
  const names = (a) => { const v = variants[a]; const g = graph[v?.base ?? a]; return Object.keys(g.nodes).filter((id) => g.nodes[id].role === 'notable' && !g.nodes[id].free && !(g.nodes[id].needs && !g.nodes[id].needs.every((x) => g.nodes[x]))).map((id) => (v?.nodes[id] ?? Z[id])?.zh).filter(Boolean); };
  let index = `<!-- 由 node tools/cli.mjs gen-classes 產生，請改 tools/lib/gen-classes.mjs -->\n<!-- meta: updated=${date}; version=1.0.1; time=3 分鐘; for=還沒決定職業，或想查昇華節點的人 -->\n\n# 職業與昇華\n\n1.0 有 ${out.length} 個職業可以玩。野蠻人 (Marauder) 和聖騎士 (Templar) 還沒開放。每個職業頁列出全部昇華大點的官方中文、要先點什麼、總共花幾點。\n\n`;
  index += `> [!KEY] 選之前先知道\n> - 昇華要通過試煉才能點，最多 8 點。怎麼打看[昇華試煉](../05-endgame/ascendancy-trials-1.0.md)。\n> - 選了還能換成同職業的另一個昇華，等級和裝備不受影響。做法看[想換成別的昇華](../05-endgame/ascendancy-trials-1.0.md#想換成別的昇華)。\n> - 不想自己研究的話，直接挑一篇[流派攻略](../06-builds/README.md)。\n\n`;
  for (const c of classes.filter((x) => x.ascendancies.length)) index += `## ${CLASS[c.name]} (${c.name})\n\n起始屬性：力量 ${c.str}、敏捷 ${c.dex}、智慧 ${c.int}。[看每個大點的效果](${c.name.toLowerCase()}.md)\n\n| 昇華 | 人氣 | 昇華大點 | 我們的攻略 |\n| --- | --- | --- | --- |\n${c.ascendancies.map((a) => `| **${ASC[a.name]} (${a.name})** | ${pop(a.name) || '—'} | ${names(a.name).join('、')} | ${guide(a.name, '../06-builds/') || '—'} |`).join('\n')}\n\n`;
  index += `人氣是 poe.ninja 上這個聯盟的角色比例，只公布前 10 名。\n`;
  writePage(path.join(KB, '02-classes', 'README.md'), index);
  return out;
}
