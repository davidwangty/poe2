# PoE2 1.0 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder) 1 級到異界完整攻略

> 適用版本：**Patch 1.0.0 — Conquerors of Wraeclast（瓦爾克拉斯征服者）** · 國際服 + 繁體中文  
> 職業 / 昇華：**遊俠 (Ranger)** → **追獵者 (Pathfinder)**  
> 定位：極速刷圖、低造價拓荒、操作流暢、可一路打穿 T15+ 與終局頭目

---

## 一、核心機制與 1.0 必懂觀念

### 1. 為什麼毒爆箭矢追獵者在 1.0 特別強？
- **一箭清屏：** `毒爆箭矢 (Poisonburst Arrow)` 命中後產生毒爆範圍，搭配 `瘟疫之捷 (Herald of Plague)` 與 `爆裂瘟疫 (Bursting Plague)` 連鎖擴散與死亡爆炸，清怪極快。
- **極致跑圖手感：** 追獵者自帶「免疫緩速 (`無情追獵`)」＋「衝刺免重暈、移動射擊減速降低 (`衝刺突擊`)」，邊走邊射完全不卡手。
- **1.0 天賦大改受惠：** 1.0 移除了大量天賦樹上的泛用暴擊率，但**毒爆流完全不依賴暴擊**，反而受惠於 1.0 強化的「中毒更快造成傷害」與高層數疊毒機制，拓荒門檻極低。

### 2. 新手最常踩的 3 個機制陷阱（必看！）
1. **只有「物理傷害 (Physical)」與「混沌傷害 (Chaos)」能計算中毒基礎傷：**
   - 武器上的火／冰／電點傷**預設無法貢獻中毒傷害**（除非你後期穿上 `瘟疫之指 (Plaguefinger)` 才讓所有元素傷也能疊毒）。
   - **結論：拓荒挑弓只看「物理 DPS（高物理點傷 + 高 % 物理傷 + 攻速）」！**
2. **不要堆 `增加混沌傷害 (Increased Chaos Damage)`：**
   - 在 PoE2 中，中毒傷害取決於擊中前的基礎傷害與**異常狀態倍率**；詞綴上寫「增加混沌傷害」通常只加直接混沌擊中，對中毒效益極低。
   - **正確增傷詞綴：** 物理點傷、投射物技能等級 (`+# to Level of all Projectile Skills`)、弓攻擊傷害、投射物傷害、中毒幅度 (`Magnitude of Poison`)、傷害性異常狀態幅度、中毒加速造成傷害、額外中毒上限 (`+1 Poison`)。
3. **中毒上限與持續時間平衡：**
   - 基礎目標只能同時承受 **1 層中毒**；點出昇華 `懾人劇毒 (Overwhelming Toxicity)`（上限翻倍，但 -50% 持續時間）＋天賦 `Building Toxins` (+1) ＋ `Stacking Toxins` (+1) ＋ `遞增之毒 (Escalating Poison)` 後，打王可以同時疊到 **6–8 層以上**！
   - 因為 `懾人劇毒` 會讓持續時間減半，天賦一定要補 `Lasting Toxins` / `Escalating Toxins` 等持續時間大點，確保你能把層數疊滿。

---

## 二、昇華天賦順序 (Pathfinder — 8 點完整路線)

> 完整昇華節點雙語原文見 [ranger.md](../02-classes/ranger.md) 與 [Pathfinder.md](../90-reference/poe2db/Pathfinder.md)。

| 順序 | 昇華節點（繁中 / English） | 效果與選擇理由 |
| --- | --- | --- |
| **第 1 次 (2點)** | **懾人劇毒 (Overwhelming Toxicity)** | 目標可同時承受的中毒層數**變為雙倍**（50% 更少中毒持續時間）。打王與稀有怪傷害直接翻倍，最優先點出！ |
| **第 2 次 (4點)** | **無情追獵 (Relentless Pursuit)** | **你的速度不受緩速影響**。無視冰緩地面、時空鎖鍊與各種減速陷阱，推圖與生存大幅提升。 |
| **第 3 次 (6點)** | **衝刺突擊 (Running Assault)** | **衝刺時無法被沉重暈眩**，且移動中使用技能減少 40% 移速懲罰。走射手感質變，異界刷圖神技。 |
| **第 4 次 (8點)** | **永續實踐 (Sustainable Practices)** | **閃避值的 60% 也會賦予元素傷害減免**。終局高階圖抗元素大招的核心防禦。 |

- **備選調整：** 若你偏好靠生命藥劑硬扛持續傷，第 4 次可改點 **耐久靈藥 (Enduring Elixirs)**（未保留生命已滿時生命藥劑效果不移除）。

---

## 三、1 級到異界：分階段技能連線與實戰教學

> 所有寶石名稱皆對照 1.0 繁中與英文原文，方便遊戲內選擇未切割寶石與查國際服。

### 階段 1：Act 1（Lv 1–16）起步期
Act 1 前半段中毒層數與精魂都還沒開，先靠毒爆箭矢＋藤蔓箭矢穩穩推進，擊敗迷霧之王拿到第一個 +30 精魂後開出光環。

- **主清怪 — 毒爆箭矢 (Poisonburst Arrow)**
  - 連線：`穿透 I (Pierce I)` + `疾速攻擊 I (Rapid Attacks I)`（有第 3 孔補 `致命毒藥 I (Deadly Poison I)` 或 `爆裂瘟疫 (Bursting Plague)`）
- **單體輔助 — 藤蔓箭矢 (Vine Arrow)**
  - 連線：`延長持續時間 I (Prolonged Duration I)` + `增幅光環 I (Magnified Area I)`
  - *技巧：* 對頭目腳下射一發藤蔓箭矢，藤蔓會大幅緩速敵人，且**毒爆箭矢射在藤蔓上會觸發額外傷害與中毒擴散**。
- **精魂技能 (Act 1 拿到 +30 精魂後開啟)：**
  - **瘟疫之捷 (Herald of Plague)**（30 精魂）— 擊殺中毒敵人時將最強的中毒擴散給周圍怪物，清圖核心！

### 階段 2：Act 2–3（Lv 17–45）成形期
Act 2 拿到第一次昇華 (`懾人劇毒`) 並解鎖 `毒素植栽` 與 `毒氣箭矢` 後，打王速度大幅提升；Act 3 再拿 +30 精魂（累計 60 精魂）。

- **主清怪 — 毒爆箭矢 (Poisonburst Arrow)**
  - 4 連：`多重射擊 I (Multishot I)` + `穿透 I/II (Pierce)` + `爆裂瘟疫 (Bursting Plague)`（或 `疾速攻擊 I/II (Rapid Attacks)`）
  - *手感切換：* 若覺得 `多重射擊` 單發傷害略降，推圖開 `多重射擊`、打王前換 `致命毒藥 II` 或 `極速苦痛 I`。
- **打王爆發 — 毒素植栽 (Toxic Growth)**
  - 連線：`集中範圍 (Concentrated Area)` + `致命毒藥 I/II (Deadly Poison)` + `遞增之毒 (Escalating Poison)`
  - *機制：* 射出毒莢落地，再對著毒莢狂射 `毒爆箭矢` 或 `毒氣箭矢` 把毒莢**灌滿毒氣引爆**，對頭目造成巨量瞬間疊毒！
- **地面疊毒 — 毒氣箭矢 (Gas Arrow)**（可與藤蔓箭矢二選一或並用）
  - 連線：`衰敗 (Corrosion)`（中毒同時破甲！）+ `極速苦痛 I (Swift Affliction I)` + `增幅光環 I (Magnified Area I)`
- **詛咒 — 絕望 (Despair)**（降低敵人混沌抗性）
  - 連線：`增強詛咒 (Heightened Curse)` + `專注詛咒 (Focused Curse)`（或 `詛咒地面 (Cursed Ground)`）
- **精魂技能 (60 精魂)：**
  - `瘟疫之捷 (Herald of Plague)` (30) + `風魔舞者 (Wind Dancer)` (30，提供大量額外閃避與受擊反擊)
  - *備選：* 若缺傷害可先把 `風魔舞者` 換成 `病疫之難 (Plague Bearer)`，集滿毒池後按一下直接炸掉精英怪／頭目。

### 階段 3：Act 4–6（Lv 46–65）飛速推圖期
Act 5 拿到 +40 永久精魂（劇情總計 **100 精魂**），同時補齊第 2、3 次昇華與 4–5 連技能孔（用 `高階工匠石 Greater Jeweller's Orb` 優先開主技能 `毒爆箭矢`）。

- **100 精魂標準配置：**
  1. `瘟疫之捷 (Herald of Plague)` (30) — 清圖擴散
  2. `凋零光環 (Withering Presence)` (30) — 讓附近敵人自動疊加「凋零 (Withered)」，最多提升目標承受 **50% 混沌／中毒傷害**！（打王必備）
  3. `風魔舞者 (Wind Dancer)` (30) 或 `鬼魂之舞 (Ghost Dance)` (30，若你有走閃避＋能量護盾複合防禦)
  - *(剩餘 10 精魂可留給輔助耗精魂或靠項鍊／胸甲補到 120–150 精魂再加開 `病疫之難`)*

### 階段 4：異界終局（Endgame T1–T15+）完整技能連線

| 技能（繁中 / English） | 用途 | 推薦 5–6 連輔助寶石 |
| --- | --- | --- |
| **毒爆箭矢 (Poisonburst Arrow)** | 主力清圖 | `多重射擊 II (Multishot II)` + `爆裂瘟疫 (Bursting Plague)` + `致命毒藥 II (Deadly Poison II)` + `疾速攻擊 II (Rapid Attacks II)` + `穿透 II/III (Pierce)`（或 `分裂 Fork`） |
| **毒素植栽 (Toxic Growth)** | 頭目爆發核心 | `集中範圍 (Concentrated Area)` + `遞增之毒 (Escalating Poison)` + `致命毒藥 II (Deadly Poison II)` + `極速苦痛 II (Swift Affliction II)` + `分量 (Heft)` |
| **藤蔓箭矢 (Vine Arrow)** | 緩速＋毒傷增幅 | `延長持續時間 II (Prolonged Duration II)` + `增幅光環 II (Magnified Area II)` + `凋零之觸 (Withering Touch)` |
| **毒氣箭矢 (Gas Arrow)** | 破甲＋持續毒雲 | `衰敗 (Corrosion)` + `增幅光環 I/II` + `極速苦痛 I/II` |
| **絕望 (Despair)** | 降混沌抗性 | `增強詛咒 (Heightened Curse)` + `詛咒地面 (Cursed Ground)` + `延長持續時間 I/II` |
| **病疫之難 (Plague Bearer)** | 爆發收尾（需精魂） | `增幅光環 II (Magnified Area II)` + `混沌專精 (Chaos Mastery)` |
| **瘟疫之捷 (Herald of Plague)** | 常駐精魂 (30) | `增幅光環 I/II` + `極速苦痛 I` |
| **凋零光環 (Withering Presence)** | 常駐精魂 (30) | `延長持續時間 I/II` |
| **風魔舞者 / 鬼魂之舞** | 防禦精魂 (30) | 依生存配置擇一或雙開（胸甲／項鍊撐精魂） |

#### 頭目實戰輸出循環 (Boss Rotation)
1. 貼近頭目觸發 `凋零光環 (Withering Presence)` → 丟 **絕望 (Despair)** 降混抗
2. 腳下放 **藤蔓箭矢 (Vine Arrow)**（緩速＋觸發 `Toxic Sludge` 延長中毒時間）
3. 連射 **毒素植栽 (Toxic Growth)** 在頭目腳下種滿毒莢
4. 用 **毒爆箭矢 (Poisonburst Arrow)** / **毒氣箭矢 (Gas Arrow)** 引爆毒莢並瞬間疊滿 6–8 層中毒
5. 毒池滿時開啟 **病疫之難 (Plague Bearer)** 補刀，同時保持移動走位（靠 `衝刺突擊` 邊走邊射）！

---

## 四、天賦樹點法與關鍵大點 (Passive Tree)

> 以下大點皆已核對 **1.0 官方天賦樹匯出資料** (`data/tree/notables.json`)，可在遊戲天賦樹直接搜尋英文或用 `node tools/cli.mjs passive <名稱>` 查閱。

### 分段點法順序
1. **Lv 1–20（遊俠出門右側）：** 優先拿起始的 **投射物傷害、弓攻擊傷害、攻擊速度、移動速度**，不要太早繞遠路點純中毒點（前期弓基礎傷還低，先撐直傷與攻速推圖最快）。
2. **Lv 21–45（向右下與中右側延伸）：** 拿到第一次昇華前後，依序點出 **中毒上限 (+1 Poison)**、**中毒幅度 (Magnitude)** 與 **中毒持續時間** 大點。
3. **Lv 46–70（補防禦與續航）：** 補齊 **閃避值 (Evasion)**、**閃避／能量護盾複合點 (EV/ES)**、**擊殺回血／回魔** 與 **珠寶插槽 (Jewel Sockets)**。
4. **Lv 71+（終局最佳化）：** 根據裝備決定純高閃避（配合 `永續實踐` 減元素傷）或 EV/ES 雙防禦（搭配 `鬼魂之舞`），並善用 **24 點武器套裝天賦 (Weapon Set Passives)**：
   - **武器組 I（清圖）：** 點 `Low Tolerance`、範圍 (AoE)、移速與清圖擴散。
   - **武器組 II（打王）：** 點滿 `Stacking Toxins`、詛咒效果與單體持續時間。

### 必點 1.0 關鍵大點清單 (Must-Have Notables)
- **刷圖清屏核心：**
  - **Low Tolerance**：對未中毒目標 +60% 中毒幅度（配合毒爆箭矢第一發直接秒殺整群白／藍怪！）
  - **First Sting**：對未中毒目標 +50% 中毒機率、+30% 中毒幅度
  - **Leeching Toxins**：+30% 中毒幅度、**擊殺中毒敵人回復 3% 最大生命**（推圖續航神點）
- **打王疊毒核心：**
  - **Building Toxins**：目標最大中毒層數 **+1**（-20% 持續時間）
  - **Stacking Toxins**：目標最大中毒層數 **+1**（-20% 中毒幅度，打王高層數總傷仍為正收益）
  - **Crippling Toxins**：+25% 中毒幅度、對中毒敵人 25% 機率造成癱瘓 (Maim)
- **抵銷昇華減時的核心大點：**
  - **Lasting Toxins**：+10% 技能持續時間、+40% 中毒持續時間
  - **Escalating Toxins**：近期每施加一次中毒 +10% 持續時間（最高 +100%！）
  - **Toxic Sludge**：對被緩速敵人的中毒持續時間 +40%（完美搭配 `藤蔓箭矢`）
- **機能／防禦大點：**
  - **Viridi's Boon**：喝藥獲得猛攻 (Onslaught)、喝生命藥劑移除自身中毒
  - **Tolerant Equipment**：+15% 護甲與閃避；若頭盔閃避高於護甲則免疫中毒
- **項鍊塗油推薦 (Anoint)：** 優先塗距離天賦樹最遠的高價值點，例如 `Low Tolerance`（純刷圖）、`Building Toxins`（疊毒上限）或 `Lasting Toxins`。

---

## 五、裝備詞綴優先級與過渡／畢業傳奇

### 1. 拓荒第一鐵律：每 10–15 級必換弓！
中毒流 80% 的傷害來自**弓的物理傷害**：
- 看到等級更高的白／藍弓基底（特別是自帶額外箭矢的雙弦弓 `Dualstring Bow` 系列或高物理底傷弓），立刻撿起來用 **蛻變石 → 增幅石 → 富豪石 → 崇高石** 點出「物理點傷 (`Adds # to # Physical Damage`)」或「% 增加物理傷害 (`#% increased Physical Damage`)」。
- 務必用工匠石／拆解打滿 **2 個符文孔**，塞入 **鐵符文 (Iron Rune，+20% 武器物理傷害)**，傷害立刻跳一階！
- **每次升級記得翻城鎮商人與賭博 NPC**，常常能直接買到高物理雙詞綴神弓。

### 2. 各部位詞綴優先級
| 部位 | 優先詞綴 (繁中 / English) |
| --- | --- |
| **弓 (Bow)** | 高物理點傷 + 高 % 物理傷害 ＞ 投射物技能等級 (`+# to Level of all Projectile Skills`) ＞ 攻擊速度 ＞ 額外箭矢 (`Attacks fire an additional Arrow`) |
| **箭袋 (Quiver)** | 弓技能傷害 (`#% increased Damage with Bow Skills`) + 物理點傷 + 投射物技能等級 + 攻擊速度 + 投射物速度 |
| **胸甲 (Body Armour)** | 高閃避 (EV) 或 閃避/護盾 (EV/ES) ＋ 最大生命 ＋ 精魂 (`+# to Spirit`) ＋ 元素／混沌抗性 |
| **鞋子 (Boots)** | **25–35% 移動速度 (Movement Speed)**（必備！）＋ 最大生命 ＋ 元素抗性 ＋ 閃避 |
| **頭盔 / 手套** | 最大生命 ＋ 閃避/護盾 ＋ 抗性 ＋（手套找物理點傷、攻擊速度、擊殺回魔） |
| **項鍊 (Amulet)** | **投射物技能等級** ＋ **精魂 (Spirit)** ＋ 最大生命 ＋ 抗性 ／ 屬性 |
| **戒指 (Rings)** | 物理點傷 ＋ 最大生命 ＋ 元素／混沌抗性 ＋ 擊殺回魔 (`Gain # Mana per Enemy Killed`，解魔力神詞綴！) |

### 3. 高 CP 值過渡與終局傳奇裝備
| 傳奇名稱（繁中 / English） | 基底 | 定位與效果 |
| --- | --- | --- |
| **裂舌 (Slivertongue)** | Zealot Bow | **CP 值最高進異界神弓！** 穿透／分裂與極佳底傷，可直接一路打到 T15 異界再換頂級黃弓 |
| **瘟疫之指 (Plaguefinger)** | Gauze Wraps | 讓**所有傷害類型（含火／冰／電）都能貢獻中毒**！穿這件後可改拿高元素 DPS 弓，後期極強的變體路線 |
| **蝮吻 (Snakebite)** | Spined Bracers | 搭配狂怒球大幅強化中毒上限與中毒傷害 |
| **明恩的慧心 (Ming's Heart)** | Amethyst Ring | 獲得大量「額外混沌傷害」（代價為降低最大生命與防禦），極端堆傷害用 |
| **屍骨之靴 (Corpsewade)** | Iron Greaves | 走路自動分解屍體產生毒雲，另類極致懶人走圖變體 |
| **鰥寡之托 (Widowhail)** | Crude Bow | 巨幅放大箭袋詞綴效果（搭配極品 +投射物等級／物理點傷箭袋在前期拓荒非常猛） |
| **驟雨之弦 (Quill Rain)** | Shortbow | 前期極速攻速疊毒過渡弓 |

### 4. 用本專案工具一鍵查價／找國際服裝備
```powershell
# 查詢裂舌 (Slivertongue) 國際服最低價
node tools/cli.mjs trade 裂舌 --live --limit 5

# 查詢瘟疫之指 (Plaguefinger) 國際服最低價
node tools/cli.mjs trade 瘟疫之指 --live --limit 5

# 搜尋高移速 + 生命 + 火焰抗性鞋子（直接產生國際服交易連結）
node tools/cli.mjs trade --stat "移動速度>=25" --stat "最大生命>=70" --stat "火焰抗性>=25"
```

---

## 六、常見問題排解 (FAQ)

- **Q1：拓荒一直缺魔力 (Mana) 怎麼辦？**
  - 優先在戒指或手套找一條 **擊殺回復魔力 (`Gain # Mana per Enemy Killed`)**，搭配一瓶高階魔力藥劑與天賦回魔小點，推圖即可完全不缺魔；打王時把輔助寶石等級控制好，不要盲目把非主力輔助升到耗魔暴增。
- **Q2：進異界後突然很容易暴斃？**
  - 檢查 4 件事：① 火／冰／電三抗是否滿 **75%**、混沌抗性至少拉到 **0%～30%+**；② 閃避值是否有開 `風魔舞者` 並把第 4 次昇華 `永續實踐` 點出來；③ 胸甲與頭盔是否太久沒換基底；④ 善用翻滾與走射拉開距離，不要站樁吃頭目紅光大招。
- **Q3：什麼時候從「物理毒弓」轉成「瘟疫之指 (Plaguefinger) 元素毒弓」？**
  - 剛進異界先用便宜高物傷黃弓或 `裂舌 (Slivertongue)` 存錢；等你買到 `瘟疫之指` 且市場上有高總元素 DPS（火＋冰＋電點傷合計高於同價位物理弓）的弓時再轉型，性價比最高！
