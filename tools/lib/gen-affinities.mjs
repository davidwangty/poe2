// kb/05-endgame/affinity-jewel-1.0.md: every affinity of Pale Sovereign's Demand, from data/dict/affinities.json
// (tools/pob-headless/export-affinities.mjs). The player statistics are from the PoB codes of 2026-12-24, prices from Trade2.
import fs from 'node:fs';
import path from 'node:path';
import { tidy } from './cards.mjs';

const TAG = { life: '生命', mana: '魔力', energy_shield: '能量護盾', armour: '護甲', evasion: '閃避', resistance: '抗性', attack: '攻擊', caster: '施法者', speed: '速度', critical: '暴擊', physical: '物理', fire: '火焰', cold: '冰冷', lightning: '閃電', chaos: '混沌', ailment: '異常狀態', minion: '召喚物', aura: '光環', curse: '詛咒' };
const TIER = { greater: '高階', moderate: '中階', lesser: '低階' }; const NUM = '①②③④⑤⑥⑦';

export function affinityPage(list, date) {
  const order = Object.keys(TAG); const tiers = Object.keys(TIER); const unknown = [...new Set(list.map((a) => a.tag))].filter((t) => !TAG[t]); if (unknown.length) throw new Error('affinity tags without a Chinese name: ' + unknown);
  const rows = [...list].sort((a, b) => order.indexOf(a.tag) - order.indexOf(b.tag) || tiers.indexOf(a.tier) - tiers.indexOf(b.tier) || a.en.localeCompare(b.en));
  const row = (a) => `| ${a.zh}<br><small>${a.en}</small> | ${a.lines.map((l, i) => `${NUM[i]} ${l.zh ? tidy(l.zh) : '（資料裡是空的）'}`).join('<br>')} | ${TAG[a.tag]}、${TIER[a.tier]} |`;
  return `<!-- 由 node tools/cli.mjs gen-affinities 產生，請勿手改 -->
<!-- meta: updated=${date}; version=1.0.1; time=查詢用; for=想買「蒼白君主的號令」，但看不懂「親和」的人 -->

# 親和一覽：蒼白君主的號令怎麼選

蒼白君主的號令 (Pale Sovereign's Demand) 是 Lv 90 以上玩家第二常用的傳奇珠寶，39% 的人有插。它只寫「賦予高階領導親和」這種字，沒寫效果。這頁列出全部 ${list.length} 種。

> [!KEY] 三句話看懂
> 1. **一顆給 2–3 種親和。** 低階和中階各一種，高階不一定有。全身只能插一顆。
> 2. **效果一個一個解鎖。** 身上每多一件裝備帶有「同標籤」的詞綴，就多解鎖下一個效果。順序固定。
> 3. **先數裝備，再買珠寶。** 只有 2 件裝備有召喚物詞綴，就只拿得到前 2 個效果。

## 怎麼數

- **例子：** 高階領導親和要數「召喚物」。你有 4 件裝備各帶一條召喚物詞綴，就有前 4 個效果。
- 同一件裝備有兩條召喚物詞綴，也只算一件。
- 低階最多 3 個效果，中階 5 個，高階 7 個。所以高階要 7 件裝備都有同標籤，才會全開。
- **算：** 武器、副手、頭盔、胸甲、手套、鞋子、項鍊、戒指、腰帶。隱性詞綴也算。
- **不算：** 珠寶、藥劑、護符，還有你自己插的符文。
- **換武器組：** 以前有的武器組吃不到這顆珠寶的屬性，1.0.1 之後的小修正修好了。

> [!TIP] 怎麼知道一條詞綴的標籤
> 在 PoE2DB 的裝備頁，每條詞綴前面都寫著標籤，例如「召喚物」「元素 火焰 抗性」。一條詞綴可以有好幾個標籤。

「不算符文」和「不算珠寶」是 Path of Building 的算法，還沒在遊戲內逐件測過。

## 高手選哪幾種

從 poe.ninja 前段玩家的 PoB 匯入碼統計，2026-12-24。

| 流派 | 有插的人 | 最常見的親和 |
| --- | --- | --- |
| 召喚軍團 獄火師 | 10／16 | 高階領導 9、中階領導 4、中階群體 3 |
| 召喚軍團 薩滿 | 8／14 | 高階領導 4、中階領導 3、中階神盾 2 |
| 陷阱 潛伏者 | 15／16 | 低階威脅 8、高階威脅 7、中階先手 5、中階貫穿 5 |
| 毒爆箭 追獵者 | 11／14 | 中階閃避 4、低階凋零 4、中階劇毒 3 |
| 飛刃風暴 追獵者 | 11／12 | 中階劇毒 11、低階凋零 6 |
| 滅世螺旋弓 潛伏者 | 9／18 | 高階閃避 3、中階閃避 3、中階狂暴 2 |

**這幾個效果最值錢：**

- **中階劇毒親和 ⑤：** 目標可以多受 1 個中毒。飛刃風暴 12 人有 11 人拿。
- **高階領導親和 ⑤：** 召喚物生命歸零後，4 秒後才死。
- **中階貫穿親和 ⑤：** 抽取穿刺時，50% 機率多抽一次。
- **中階狂暴親和 ②：** 任何擊中都給 2 層盛怒，所以弓也能用盛怒的輔助。

## 要多少錢

2026-12-24 的直接購買最低價。同一顆珠寶，有沒有對的那一種差很多。

<!-- compact -->
| 要求 | 最低價 | 在賣 |
| --- | --- | --- |
| 隨便一顆，兩種都沒用 | 10 神聖 | 一萬顆以上 |
| 中階閃避 | 18 神聖 | 405 顆 |
| 中階劇毒 | 24 神聖 | 229 顆 |
| 中階狂暴 | 50 神聖 | 654 顆 |
| 高階威脅 | 60 神聖 | 505 顆 |
| 高階閃避 | 68 神聖 | 357 顆 |
| 高階領導 | 74 神聖 | 326 顆 |
| 高階領導＋中階領導 | 104 神聖 | 25 顆 |

這是最後才買的裝備。poe.ninja 的參考價是 <!--p:蒼白君主的號令--><!--/p-->，7 天 <!--p:@7d 蒼白君主的號令--><!--/p-->。

## 全部親和

①②③ 是解鎖順序。打字篩選，例如「暴擊率」；或按下面的標籤。

<!-- filter: ${order.map((t) => TAG[t]).join('|')}|高階|中階|低階 -->
| 親和 | 效果 | 要數的標籤 |
| --- | --- | --- |
${rows.map(row).join('\n')}

## 資料來源

- 效果和順序來自 [Path of Building PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2) 的遊戲資料。
- 中文名稱來自官方市集。${list.flatMap((a) => a.lines).filter((l) => !l.own && l.en).length} 句效果用官方中文，其餘 ${list.flatMap((a) => a.lines).filter((l) => l.own).length} 句官方還沒有對應的中文，是本站翻譯。
- 規則說明：[PoE2DB 機制提示字「親和詞綴」](https://poe2db.tw/tw/Keywords)。
`;
}

export function genAffinities(root) {
  const f = path.join(root, 'data/dict/affinities.json'); if (!fs.existsSync(f)) return { affinities: 0, changed: 0 };
  const list = JSON.parse(fs.readFileSync(f, 'utf8')); const out = path.join(root, 'kb/05-endgame/affinity-jewel-1.0.md');
  const PRICE = /(<!--p:[^>]+?-->)[\s\S]*?(<!--\/p-->)/g; const flat = (s) => s.replace(PRICE, '$1$2'); // prices are filled in later by refresh-prices
  const old = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : ''; const md = affinityPage(list, '2026-12-24'); if (flat(old) === flat(md)) return { affinities: list.length, changed: 0 };
  fs.writeFileSync(out, md); return { affinities: list.length, changed: 1 };
}
