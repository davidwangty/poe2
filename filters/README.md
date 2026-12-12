# PoE2 1.0 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder) 專屬分階段篩選器

專為 **國際服 + 繁體中文介面** 打造的三階段客製化 `.filter`（所有 `Class` 與 `BaseType` 皆核對自 GGG 1.0 官方資料，遊戲內直接載入免轉碼）。

## 檔案與使用時機

| 檔案 | 適用階段 | 核心重點 |
| --- | --- | --- |
| [01-Pathfinder-Poison-Campaign.filter](01-Pathfinder-Poison-Campaign.filter) | **階段 1：第 1–6 章劇情拓荒 (Lv 1–65)** | 翡翠毒綠高亮所有黃弓、物理/雙弦白藍弓基底、箭袋、移速鞋、純閃避/EV-ES 裝、鐵符文 (`Iron Rune`)、精魂寶石、可拆解品質/有孔裝；濾掉無關職業武器。 |
| [02-Pathfinder-Poison-EarlyMaps.filter](02-Pathfinder-Poison-EarlyMaps.filter) | **階段 2：異界初期 (T1–T10)** | 隱藏卷軸/低階白藍裝與無關黃裝；換界石分階級光柱（T1–5 藍、T6–10 黃、T11+ 紅）；高亮先驅石碑、試煉門票、珠寶與 `ilvl 75+` 毒弓/箭袋/Solar Amulet/Amethyst Ring。 |
| [03-Pathfinder-Poison-Endgame.filter](03-Pathfinder-Poison-Endgame.filter) | **階段 3：異界後期高速刷圖 (T11–T15+)** | 極致乾淨版：只留中高價通貨、T11+ 換界石、先驅石碑、珠寶、傳奇與 `ilvl 80+` 頂級弓/箭袋/飾品/閃避做裝胚子。 |

## 視覺色碼對照（一眼看懂要撿什麼）

- **紅字白底＋紅光柱＋大音效：** 神聖石 (`Divine Orb`)、卡蘭德魔鏡、高階/完美工匠石、剝離石、機會石、1.0 破裂通貨、預兆 (`Omen`)
- **橘底毒綠框＋綠光柱：** 本流派核心傳奇基底（`Zealot Bow` 裂舌、`Gauze Wraps` 瘟疫之指、`Spined Bracers` 蝮吻、`Amethyst Ring` 明恩、`Crude Bow` 鰥寡）
- **亮金框＋黃光柱：** 精魂寶石 (`Uncut Spirit Gem`)、崇高／混沌／點金／富豪／瓦爾／工匠石、`Solar Amulet`、`Amethyst Ring`
- **毒綠金框＋綠光柱：** **鐵符文 (`Iron Rune`，+20% 武器物理傷，拓荒神物)**
- **翡翠毒綠框：** **毒爆追獵者專屬裝備**（弓、箭袋、移速鞋、純閃避／EV-ES 防具）
- **青藍小框（僅階段 1–2）：** 未切割技能／輔助寶石、可拿去拆解台換碎片的品質／有孔裝

## 一鍵安裝到 PoE2 資料夾 (Windows PowerShell)

在專案目錄下執行以下指令，把 3 個篩選器複製進 PoE2 預設目錄（若有開 OneDrive 同步「文件」，改用第二行）：

```powershell
# 標準 Documents 路徑
Copy-Item filters\*.filter "$env:USERPROFILE\Documents\My Games\Path of Exile 2\" -Force

# 若電腦開啟了 OneDrive 同步「文件」資料夾，改執行這行：
Copy-Item filters\*.filter "$env:USERPROFILE\OneDrive\Documents\My Games\Path of Exile 2\" -Force
```

複製完成後，進遊戲按 **`ESC → 選項 (Options) → 遊戲 (Game) → 物品篩選器 (Item Filters)`**，在下拉選單即可切換：
- `01-Pathfinder-Poison-Campaign`
- `02-Pathfinder-Poison-EarlyMaps`
- `03-Pathfinder-Poison-Endgame`
