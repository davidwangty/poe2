# PoE2 1.0 客製化分階段物品篩選器 (Custom Loot Filters)

採用 **「官方 NeverSink PoE2 1.0.1a 完整底座 ＋ 流派專屬置頂客製層」** 架構：
- **不漏掉任何 1.0 天價掉落：** 下方保留完整 NeverSink 1.0.1a（約 5,600 行），涵蓋全遊戲即時經濟分層、1.0 新賽季 Xeno-Tierlist、神聖／魔鏡／高價傳奇與全部終局道具。
- **本流派裝備優先高亮：** 頂部置入專屬規則，在 NeverSink 規則前優先命中。

## 1. 暗影刺客・潛伏者破片穿刺飛鏢陷阱 (Infiltrator Trap) — 幽影紫框 `RGB 168 85 247`

| 檔案 | 底座版本 | 適用階段與客製重點 |
| --- | --- | --- |
| [10-Infiltrator-Trap-Campaign.filter](10-Infiltrator-Trap-Campaign.filter) | NeverSink 1.0.1a **Semi-Strict** | **第 1–6 章劇情拓荒：** 幽影紫框高亮所有稀有／白藍 **陷阱武器 (`Class == "Traps"`)**、副手匕首 (`Daggers`)、高 ES 頭盔（吃 `Subterfuge Mask`）、移速鞋、閃避/EV-ES 防具、`Solar Amulet`、`Amethyst Ring` 與核心傳奇基底（`苦行之履 / 迴光之跡 / 鬧鬼 / 阿茲里的蔑視 / 阿茲里的金履 / 明恩的慧心`）。 |
| [11-Infiltrator-Trap-EarlyMaps.filter](11-Infiltrator-Trap-EarlyMaps.filter) | NeverSink 1.0.1a **Strict** | **異界初期 (T1–T10)：** 高亮黃陷阱武器、`ilvl 75+` 頂級陷阱做裝胚子、ES 頭盔、EV/EV-ES 胸甲與鞋、`ilvl 72+` 精魂項鍊／紫晶戒與核心傳奇。 |
| [12-Infiltrator-Trap-Endgame.filter](12-Infiltrator-Trap-Endgame.filter) | NeverSink 1.0.1a **Very-Strict** | **異界後期高速刷圖 (T11–T15+)：** 僅高亮核心傳奇與 `ilvl 80+` 頂級陷阱武器（洗 +4/+5 陷阱等級＋冷卻恢復）、精魂項鍊／紫晶戒、ES 頭盔與 EV/EV-ES 稀有防具，其餘全交由 NeverSink Very-Strict 過濾。 |

## 2. 德魯伊・薩滿海量精魂召喚大軍 (Shaman Spirit Minion Army) — 靈翠青金框 `RGB 45 212 191`

| 檔案 | 底座版本 | 適用階段與客製重點 |
| --- | --- | --- |
| [07-Shaman-Minion-Campaign.filter](07-Shaman-Minion-Campaign.filter) | NeverSink 1.0.1a **Semi-Strict** | **第 1–6 章劇情拓荒：** 靈翠青金框高亮所有黃權杖、白藍權杖基底 (`Rattling/Omen/Shrine/Stoic Sceptre`)、**稀有腰帶（翻多護符欄位衝 +240 精魂！）**、ES 頭盔（洗 +召喚物等級）、紋章盾、移速鞋、ES 防具、`Solar Amulet`、`Amethyst Ring`、`Unset Ring` 與核心傳奇基底（`橡誓者 / 晨曦之擁 / 鬧鬼 / 烏勒爾之骨`）。 |
| [08-Shaman-Minion-EarlyMaps.filter](08-Shaman-Minion-EarlyMaps.filter) | NeverSink 1.0.1a **Strict** | **異界初期 (T1–T10)：** 高亮黃權杖、`ilvl 75+` 頂級權杖胚子、`ilvl 65+` 稀有腰帶、ES 頭盔／紋章盾／防具、`ilvl 72+` 精魂項鍊／紫晶戒／無鑲嵌戒與核心傳奇。 |
| [09-Shaman-Minion-Endgame.filter](09-Shaman-Minion-Endgame.filter) | NeverSink 1.0.1a **Very-Strict** | **異界後期高速刷圖 (T11–T15+)：** 僅高亮核心傳奇與 `ilvl 80+` 頂級權杖（洗 +4/+5 召喚物等級）、頂級腰帶、精魂項鍊／紫晶戒／無鑲嵌戒、ES 頭盔與防具，其餘全交由 NeverSink Very-Strict 過濾。 |

## 3. 女巫・獄火師召喚軍團 (Infernalist Minion Army) — 熾焰橘框 `RGB 251 146 60`

| 檔案 | 底座版本 | 適用階段與客製重點 |
| --- | --- | --- |
| [04-Infernalist-Minion-Campaign.filter](04-Infernalist-Minion-Campaign.filter) | NeverSink 1.0.1a **Semi-Strict** | **第 1–6 章劇情拓荒：** 熾焰橘框高亮所有黃權杖、白藍權杖基底 (`Rattling/Omen/Shrine/Stoic Sceptre`)、ES 頭盔（洗 +召喚物等級）、紋章盾、移速鞋、ES 防具、`Solar Amulet`、`Amethyst Ring`、`Unset Ring`（多 1 技能孔）與核心傳奇基底（`橡誓者 / 晨曦之擁 / 鬧鬼 / 烏勒爾之骨 / 壕溝之音`）。 |
| [05-Infernalist-Minion-EarlyMaps.filter](05-Infernalist-Minion-EarlyMaps.filter) | NeverSink 1.0.1a **Strict** | **異界初期 (T1–T10)：** 高亮黃權杖、`ilvl 75+` 頂級權杖胚子、ES 頭盔／紋章盾／防具、`ilvl 72+` 精魂項鍊／紫晶戒／無鑲嵌戒與核心傳奇。 |
| [06-Infernalist-Minion-Endgame.filter](06-Infernalist-Minion-Endgame.filter) | NeverSink 1.0.1a **Very-Strict** | **異界後期高速刷圖 (T11–T15+)：** 僅高亮核心傳奇與 `ilvl 80+` 頂級權杖（洗 +4/+5 召喚物等級）、精魂項鍊／紫晶戒／無鑲嵌戒、ES 頭盔與防具，其餘全交由 NeverSink Very-Strict 過濾。 |

## 4. 遊俠・毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder) — 翡翠毒綠框 `RGB 74 222 128`

| 檔案 | 底座版本 | 適用階段與客製重點 |
| --- | --- | --- |
| [01-Pathfinder-Poison-Campaign.filter](01-Pathfinder-Poison-Campaign.filter) | NeverSink 1.0.1a **Semi-Strict** | **第 1–6 章劇情拓荒：** 毒綠高亮所有黃弓、物理/雙弦白藍弓基底、箭袋、移速鞋、純閃避/EV-ES 黃裝、`Iron Rune`、`Solar Amulet`、`Amethyst Ring` 與核心傳奇基底。 |
| [02-Pathfinder-Poison-EarlyMaps.filter](02-Pathfinder-Poison-EarlyMaps.filter) | NeverSink 1.0.1a **Strict** | **異界初期 (T1–T10)：** 毒綠高亮黃弓/黃箭袋、`ilvl 75+` 頂級弓與箭袋胚子、`ilvl 72+` 精魂項鍊／紫晶戒、純閃避/EV-ES 黃裝與 `Iron Rune`。 |
| [03-Pathfinder-Poison-Endgame.filter](03-Pathfinder-Poison-Endgame.filter) | NeverSink 1.0.1a **Very-Strict** | **異界後期高速刷圖 (T11–T15+)：** 僅高亮流派核心傳奇與 `ilvl 80+` 頂級弓／箭袋／精魂項鍊／紫晶戒／閃避黃裝胚子，其餘全交由 NeverSink Very-Strict 過濾。 |

## 一鍵安裝到 PoE2 資料夾 (Windows PowerShell)

```powershell
# 一般 Documents 路徑
Copy-Item filters\*.filter "$env:USERPROFILE\Documents\My Games\Path of Exile 2\" -Force

# 若電腦開啟了 OneDrive 同步「文件」資料夾，改用這行：
Copy-Item filters\*.filter "$env:USERPROFILE\OneDrive\Documents\My Games\Path of Exile 2\" -Force
```

進遊戲按 **`ESC → 選項 (Options) → 遊戲 (Game) → 物品篩選器 (Item Filters)`** 選擇對應階段即可。

## 之後 NeverSink 更新怎麼同步？
只要跑一行指令，工具會自動從 GitHub (`NeverSinkDev/NeverSink-Filter-for-PoE2`) 抓最新底座並重新把你的毒爆追獵者客製層合進去：
```powershell
node tools/cli.mjs build-filter
```
