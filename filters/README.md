# PoE2 1.0 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder) 專屬分階段篩選器

採用 **「官方 NeverSink PoE2 1.0.0a 完整底座 ＋ 毒爆追獵者置頂客製層」** 架構：
- **不漏掉任何 1.0 天價掉落：** 下方保留完整 NeverSink 1.0.0a（約 5,600 行），涵蓋全遊戲即時經濟分層、1.0 新賽季 Xeno-Tierlist、神聖／魔鏡／高價傳奇與全部終局道具。
- **本流派裝備優先高亮：** 頂部置入毒爆箭矢追獵者專屬規則（翡翠毒綠框 `RGB 74 222 128`），在 NeverSink 規則前優先命中。

## 檔案與使用時機

| 檔案 | 底座版本 | 適用階段與客製重點 |
| --- | --- | --- |
| [01-Pathfinder-Poison-Campaign.filter](01-Pathfinder-Poison-Campaign.filter) | NeverSink 1.0.0a **Semi-Strict** | **第 1–6 章劇情拓荒：** 毒綠高亮所有黃弓、物理/雙弦白藍弓基底、箭袋、移速鞋、純閃避/EV-ES 黃裝、`Iron Rune`、`Solar Amulet`、`Amethyst Ring` 與核心傳奇基底。 |
| [02-Pathfinder-Poison-EarlyMaps.filter](02-Pathfinder-Poison-EarlyMaps.filter) | NeverSink 1.0.0a **Strict** | **異界初期 (T1–T10)：** 毒綠高亮黃弓/黃箭袋、`ilvl 75+` 頂級弓與箭袋胚子、`ilvl 72+` 精魂項鍊／紫晶戒、純閃避/EV-ES 黃裝與 `Iron Rune`。 |
| [03-Pathfinder-Poison-Endgame.filter](03-Pathfinder-Poison-Endgame.filter) | NeverSink 1.0.0a **Very-Strict** | **異界後期高速刷圖 (T11–T15+)：** 僅高亮流派核心傳奇與 `ilvl 80+` 頂級弓／箭袋／精魂項鍊／紫晶戒／閃避黃裝胚子，其餘全交由 NeverSink Very-Strict 過濾。 |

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
