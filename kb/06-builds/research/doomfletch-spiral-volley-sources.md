# 研究紀錄：滅世螺旋弓潛伏者（Doomfletch Spiral Volley Infiltrator）— 輿圖洗點版

> 建立日期：2026-12-22 · Patch 1.0.0《瓦爾克拉斯征服者》 · 國際服  
> 用途：玩家已有一隻潛伏者，手上已有 `滅世` 與一把 `綠獠牙`，要在輿圖階段直接洗點轉過來。本紀錄只涵蓋洗點後的天賦、昇華、技能與裝備，不含主線開荒。

## 參考來源

1. **惡魔貓（繁中）**：[1.0 第一週 40 個最佳流派列表影片](https://www.youtube.com/watch?v=9arGC6FLxIA)，16:53–21:00 講滅世螺旋弓。重點：1D 造價、刺客／潛伏者／銳眼／亞馬遜最適合、AB 鍵（綠獠牙戳一下拿狂怒球 → 螺旋之弦）、缺點是 AB 鍵操作。
2. **惡魔貓網站流派列表（繁中）**：[devilcatpoe.com/builds](https://devilcatpoe.com/builds)，目前沒有滅世螺旋弓專頁，只有毒蛇噬咬與元素夜刃潛伏者。
3. **惡魔貓流派表（繁中）**：[POE2 1.0 第一週最佳流派 Google 試算表](https://docs.google.com/spreadsheets/d/1yTReurTqQ_NXVF82713bfVApGt4HlQBzxDcD99i_dE4/edit?gid=419454645)，暗影刺客段落收錄 Bilibili「用 1D 造價空號打造 200 亢秒全屏秒 boss 的刺客滅世螺旋箭」（作者 瓦不知道鴨，[BV1spUMzgEfT](https://www.bilibili.com/video/BV1spUMzgEfT/)）。
4. **poe.ninja（國際，主要數據來源）**：[Infiltrator＋Spiral Volley 篩選](https://poe.ninja/poe2/builds/conquerorsofwraeclast?class=Infiltrator&skills=Spiral+Volley)。2026-12-22 抓取：綠獠牙 86%、致命抽取 57%、滅世 55%、契機 53%；螺旋之弦連線 元素武裝 II 91%、彈射 II 57%、撤退 III 56%、能量球增強 49%。另以 `items=Doomfletch,Greentusk,The Lethal Draw` 篩選後下載 8 隻 Lv 96–98 角色的 PoB 匯入碼解碼比對（MUSHIE_CoW、Shanni_CoW、shadowcattt、COW_Taib、Vicevergil、CutePoison、AAniuluckyQ、不知道啥開）。
5. **Mobalytics（國際）**：[Spiral Volley Assasin | The Castle Nuker（Definitiv，2026-12-21）](https://mobalytics.gg/poe-2/profile/cyclon-definitiv/builds/spiral-volley-assasin-the-castle-nuker)。重點：滅世＋致命抽取＋契機三件互動；契機依恢復量 roll 最多給 275 點平傷；綠獠牙＋無畏突刺產生狂怒球；激情 天賦把狂怒球上限拉高；6 顆以上狂怒球邊際效益低。
6. **PoE2DB 官方 1.0 資料（已存 `kb/90-reference/poe2db/`）**：Doomfletch、Spiral_Volley、The_Lethal_Draw、Opportunity、Greentusk、Engage、Rending_Dash、Freezing_Mark、Rain_of_Arrows、Waistgate、Heightened_Charges、Elemental_Armament_II、Retreat_III、Close_Combat_II、Ricochet_II、Execute_II、Charge_Profusion_II、Rapid_Attacks_II、Rage_III、Ancestral_Call_II、Wind_Dancer、Ghost_Dance、Remnants_of_Kalguur、Cadigans_Masterwork、Scapegoat、Yoke_of_Suffering、Uhtreds_Chalice、Infiltrator。
7. **市集即時價格**：2026-12-22 以 Trade2 API（`securable` 一口價）查詢，見攻略價格表。

## 8 隻參考角色的共同點（PoB 解碼統計）

| 項目 | 結果 |
| --- | --- |
| 傳奇 8/8 | 綠獠牙（每隻都是 **2 把**，武器組 II 雙持）、契機、滅世、致命抽取 |
| 傳奇 3–5/8 | 斧頭之隕 5、萌芽希望 4、水井之心 4、蒼白君主的號令 4、務實主義 4、磨難之軛 4、烏特雷的聖杯 3、敏銳敕令 3、腰閥 3 |
| 昇華 | 目標：卡迪根的熔爐 8/8、偷取視覺 8/8、完美犯罪 7/8、宏偉劫盜 7/8、專業規劃 2/8 |
| 8/8 大點 | 駕馭元素、持續承受、反擊、致盲打擊、激情、催化、回響招架、連續攻擊、狂熱、癱瘓打擊、靈巧雙手、珠寶洞 31683 |
| 6–7/8 大點 | 十重打擊、殺手本能、羽毛箭羽、珠寶洞 36634、迴盪寒霜、迴盪雷電、恐懼癱瘓、謹慎施法、迴盪餘焰、珠寶洞 32671 |

## 差異

| 面向 | 線上主流（poe.ninja Lv 96–98） | 本攻略選擇 | 理由 |
| --- | --- | --- | --- |
| 昇華 | 刺客（Mobalytics、惡魔貓 Bilibili 範例）或潛伏者 | 潛伏者 | 玩家已經是潛伏者；poe.ninja 上潛伏者版本有大量 Lv 96+ 實例，惡魔貓也點名潛伏者是最適合的職業之一 |
| 無畏突刺連線 | 5/8 插 `先祖怒嚎 II` | 不插先祖怒嚎 II，改用 `充能滿盈 II`＋`疾速攻擊 II`＋`盛怒 III` | PoE2DB 無畏突刺寶石文字寫「此技能無法被先祖強化」，先祖怒嚎 II 在這個技能上應該沒有效果（⚠️待遊戲內驗證） |
| 天賦 | 約 166 個節點（含昇華與武器組點） | 主樹路線 116 點、26 個大點與 2 個珠寶洞 | 只收 8 隻中 ≥5 隻都點的大點，剩下的點數留給玩家依裝備補閃避／偏斜 |
| 高價件 | 斧頭之隕（≈80c）、蒼白君主的號令（≈7D）、瑞佛的狂暴（≈40D）、卡塔爾的恢復（≈22D）、務實主義 | 全部列為「有錢再買」 | 使用者預算 1D 以內 |
| 契機用法 | Mobalytics：契機是恢復量最高的生命藥劑 | 同左，並加腰閥讓 2 個藥劑欄都能放生命藥劑 | 契機「無法被手動使用」，需要另一瓶普通生命藥劑救命；腰閥的「生命與魔力藥劑可裝備於任一欄位」解決這點（3/8 參考角色使用） |

## 來源分歧

- **造價**：惡魔貓說 1D；Mobalytics 刺客版說約 5D（一半花在練功裝）。輿圖洗點版不需要練功裝，本攻略以今日市集價估算核心件約 0.3–0.6D。
- **狂怒球上限**：Mobalytics 說 6 顆就夠、第 7 顆機會成本太高；poe.ninja 角色 Fene 顯示狂怒球 4 顆。本攻略只點 `激情` 這 1 個上限大點。

## PoB2 實算（2026-12-22，PoB PoE2 v0.26.0 本機無頭執行）

基底 poe.ninja Vicevergil（Lv 96）。同裝備只換天賦或螺旋之弦輔助，匯入碼存於 `data/builds/doomfletch-sv-pob-variants.txt`。

| 變因 | 結果 |
| --- | --- |
| 原角色（元素武裝 II＋近身戰 II＋撤退 III＋處刑 II＋沉重投射物 II） | 267,958 DPS / EHP 18,708 |
| 換成本攻略 116 點路線 | 223,133（-16.7%）/ EHP 14,245（-24%） |
| 處刑 II → 能量球增強 | 308,494（+15.1%） |
| 沉重投射物 II → 彈射 II | 232,674（-13.2%） |
| 元素武裝 II＋近身戰 II＋撤退 III＋能量球增強＋沉重投射物 II | 354,865（+32.4%）→ 攻略採用 |

差異補充：攻略原本推薦 彈射 II（poe.ninja 57%），PoB 實算它對單體 DPS 是 0，改成 沉重投射物 II。攻略天賦路線沒有利用武器組專用點數（原角色把受招架大點放武器組 II、弓傷害大點放武器組 I），待改版。

## 天賦重建（2026-12-22，PoB 實算）

同一套 Vicevergil 裝備＋最佳 5 輔助，換上 8 位參考玩家的天賦：COW_Taib 377,497／EHP 16,028、**Vicevergil 354,865／18,708**、不知道啥開 338,416／14,557、shadowcattt 280,293／19,956、Shanni_CoW 270,552／14,626、AAniuluckyQ 266,322／18,405、CutePoison 218,333／17,360、MUSHIE_CoW 216,374／17,378（各玩家天賦依自己的裝備配點，這個比較對 Vicevergil 有利）。

採用 Vicevergil 的大點與武器組分配重建路線（`tools/lib/tree-route.mjs` 新增武器組路由）。武器組 I 第一版要 30 點，超過 24 點上限；PoB 比較 8 種刪減方案後，刪掉 深度冷凍、粉碎 最划算：主樹 97＋武器組 I 23＋武器組 II 17 ＝ 137 點，**336,881 DPS／EHP 19,405**。

| 差異 | Vicevergil | 本攻略 | 理由 |
| --- | --- | --- | --- |
| 深度冷凍、粉碎 | 有（武器組 I） | 不點 | 兩點合計 PoB 約 +1.2% DPS，卻讓武器組 I 超過 24 點上限 |
| 總點數 | 143 | 137 | 留 6 點給能力值或生命 |

## 全能潛伏者研究（2026-12-22 夜間，PoB 自動化）

- **流派比較**：poe.ninja 潛伏者 11,063 隻（火霧爆炸弓 6,666、迴旋之刃 1,671、陷阱 1,529、夜刃 1,348、毒蛇打擊 377、螺旋之弦 105）。每個流派抓 8 隻 Lv 96–100 的 PoB 匯入碼，PoB 以各自裝備重算：
  - 螺旋之弦（開受招架）39 萬–222 萬 DPS、EHP 8.6k–46.6k（MUSHIE_CoW 兩項第一）。
  - 火霧爆炸弓（爆炸段）64 萬–151 萬、EHP 6.7k–26.3k。
  - 毒蛇打擊 中毒最高 39 萬、EHP 30k–37k。
  - 夜刃／迴旋之刃／陷阱：PoB 0.26 不計穿刺，數字不可比。
- **天賦搜尋**：從 Vicevergil 天賦出發，受限爬山（主樹 ≤99、每武器組 ≤24、敏捷 ≥147），目標＝每次攻擊傷害＋EHP；強制保留 健壯旅人（藥劑續航 PoB 不計）。實戰設定下第一版搜尋拿掉迴盪三點、健壯旅人 是 PoB 設定造成的假結果，已改設定重跑。最終 1,732,010 DPS／EHP 23,667（Vicevergil 原天賦 1,393,610／18,708）。
- **輔助搜尋**：358 個可用輔助逐格替換。打帶跑、元素專注、沙漏 的紙面收益都有前提或代價（見 kb/04-mechanics/support-constraints-1.0.md），維持原 5 輔助。
- **藥劑**：致命抽取 佔 67% 傷害（PoB 拿掉後 876,717 → 285,385）。契機 只會被完美時機技能（弓＝狙擊）自動使用。滿溢聖杯 數字來源：[poe2wiki Uhtred's Rite](https://www.poe2wiki.net/wiki/Uhtred's_Rite)、[Fextralife Uhtred's Rite](https://pathofexile2.wiki.fextralife.com/Uhtred's+Rite)（非 PoE2DB，待遊戲內驗證）。
- **狂怒球**：受招架讓 DPS 翻倍（853k → 1,732k），遠程手段都拿不到，所以保留 無畏突刺；戰鬥狂怒 每 6.1–7.3 秒最多 1 顆、護甲破壞 III＋Resonance 會把其他來源的狂怒球變暴擊球。
