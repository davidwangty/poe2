# 流派管理與 PoB2 匯入指南 (Builds & Path of Building 2)

## 1. 完整流派攻略與目前 1.0 熱門統計
- **開荒推薦完整攻略（遊俠）：** [PoE2 1.0 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder) 1 級到異界完整教學](poisonburst-arrow-pathfinder-1.0.md)（[互動 HTML 版](poisonburst-arrow-pathfinder-1.0.html) · [天賦樹 SVG 路線圖](assets/poisonburst-arrow-pathfinder-tree.svg)）
- **高機動毒 BV 終局上限（遊俠 · Mobalytics Ky 12 分頁）：** [PoE2 1.0 Ky 酸性靈藥 → 毒 BV 飛刃風暴追獵者 1 級到終局完整攻略](acidic-concoction-pathfinder-1.0.md)（[互動 HTML 版](acidic-concoction-pathfinder-1.0.html) · [天賦樹 SVG 路線圖](assets/acidic-concoction-pathfinder-1.0-tree.svg)）
- **輿圖洗點・1D 內（暗影刺客 · 潛伏者 · 惡魔貓推薦＋poe.ninja 8 隻 Lv 96–98 比對）：** [PoE2 1.0 滅世螺旋弓潛伏者 輿圖洗點攻略](doomfletch-spiral-volley-infiltrator-1.0.md)（[互動 HTML 版](doomfletch-spiral-volley-infiltrator-1.0.html) · [天賦樹 SVG 路線圖](assets/doomfletch-spiral-volley-infiltrator-1.0-tree.svg)）
- **手殘黨召喚推薦（女巫）：** [PoE2 1.0 女巫獄火師召喚軍團 (Infernalist Minion Army) 1 級到異界完整教學](infernalist-minion-army-1.0.md)（[互動 HTML 版](infernalist-minion-army-1.0.html) · [天賦樹 SVG 路線圖](assets/infernalist-minion-army-1.0-tree.svg)）
- **1.0 強度首選召喚（德魯伊）：** [PoE2 1.0 德魯伊薩滿海量精魂召喚大軍 (Shaman Spirit Minion Army) 1 級到異界完整攻略](shaman-spirit-minion-army-1.0.md)（[互動 HTML 版](shaman-spirit-minion-army-1.0.html) · [天賦樹 SVG 路線圖](assets/shaman-spirit-minion-army-1.0-tree.svg)）
- **1.0 新職業開荒霸主（暗影刺客）：** [PoE2 1.0 暗影刺客潛伏者・破片穿刺飛鏢陷阱 (Infiltrator Shrapnel & Dart Trap) 1 級到異界完整攻略](infiltrator-trap-1.0.md)（[互動 HTML 版](infiltrator-trap-1.0.html) · [天賦樹 SVG 路線圖](assets/infiltrator-trap-1.0-tree.svg)）
- 即時統計請見：[Conquerors of Wraeclast 流派熱門度 (poe.ninja)](meta-conquerors-of-wraeclast.md)

> **本知識庫流派攻略標準格式：** 每份完整流派攻略皆包含 ① Markdown + 互動暗黑 HTML 雙版本 ② 由官方 1.0 天賦樹座標自動產生的 **SVG 天賦樹路線圖**（`node tools/cli.mjs render-tree`）③ 全技能／精魂寶石取得分類、壓等與操作總表。
- 更新最新統計：
  ```powershell
  node tools/cli.mjs meta
  ```

## 2. 一鍵匯入 PoB2 流派 (`pobb.in` 或匯出碼)
看到喜歡的英文攻略或 `pobb.in` 連結時，直接執行：

```powershell
node tools/cli.mjs pob-import https://pobb.in/你的代碼 --name 2026-starter-infiltrator
```

工具會自動：
1. 下載並解壓縮 PoB2 XML 結構
2. 擷取職業、昇華、角色數值（Life / ES / Spirit / 抗性 / DPS）、技能連線、裝備與重要天賦節點
3. **自動把技能寶石、基底與傳奇名稱翻譯成繁體中文**
4. 產生可閱讀的 Markdown 筆記到 `kb/06-builds/imported/<name>.md`

## 3. 1.0 拓荒選角快速參考
- **想玩 1.0 新職業:** [決鬥者 (Duelist)](../02-classes/duelist.md)（萬兵之主／斷罪驍騎）與 [暗影刺客 (Shadow)](../02-classes/shadow.md)（潛伏者／刺客）目前在 1.0 佔比名列前茅。
- **穩健開荒:** [遊俠 (Ranger — 銳眼 Deadeye)](../02-classes/ranger.md)、[女巫 (Witch — 獄火師 Infernalist)](../02-classes/witch.md)、[傭兵 (Mercenary — 智勇軍師 Tactician)](../02-classes/mercenary.md)、[僧侶 (Monk — 夏烏拉侍僧／祈靈者)](../02-classes/monk.md)。
- 全部 10 大職業與 27 昇華節點總覽：[職業與昇華目錄](../02-classes/README.md)。

---

## 我的流派紀錄模板 (可複製新增到 `kb/06-builds/`)

```markdown
# 流派名稱 (職業 / 昇華)

- 來源連結 / PoB2:
- 核心技能: 繁中名稱 (English Name)
- 關鍵傳奇:
- 精魂配置 (總計 XX):
- 升級重點與待改善裝備:
  - [ ] 武器:
  - [ ] 防禦與抗性缺口:
  - [ ] 下一個關鍵昇華／天賦:
```
