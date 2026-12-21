# 研究紀錄：Ky 1.0 酸性靈藥 → 毒 BV 飛刃風暴追獵者（Acidic Concoction → Poison Blade Vortex Pathfinder）

> 建立／更新日期：2026-12-21 · 針對 Patch 1.0.0《瓦爾克拉斯征服者》  
> 已透過瀏覽器完整讀取 Mobalytics 全部 12 個等級／階段分頁（`Twink`、`Act 1–6`、`Campaign End`、`Post-Campaign Start`、`BV Swap`、`BV Step 2`、`BV Step 3`、`BV Medium Budget Step 1`）與 PoE2DB 1.0 官方資料頁。

## 參考來源（≥4 個國際＋繁中來源）

1. **Mobalytics（主要貼齊來源 — Ky 本人 1.0 完整 12 分頁）**：[Ky's Poison Blade Vortex Pathfinder Level 1 to Endgame](https://mobalytics.gg/poe-2/builds/acidic-concoction-pathfinder)（Updated 2026-12-20，含 12 個階段分頁、符文鑄造護衛機制、雙五指短劍＋毒蛇噬咬＋飛刃風暴循環與血瓶工藝）
2. **PoE2DB 官方 1.0 雙語資料（已下載至 `kb/90-reference/poe2db/`）**：
   - 技能：[Blade_Vortex.md](../../90-reference/poe2db/Blade_Vortex.md)、[Vipers_Bite.md](../../90-reference/poe2db/Vipers_Bite.md)、[Viper_Strike.md](../../90-reference/poe2db/Viper_Strike.md)、[Acidic_Concoction.md](../../90-reference/poe2db/Acidic_Concoction.md)、[Repulsion.md](../../90-reference/poe2db/Repulsion.md)、[Verisium_Manifestations.md](../../90-reference/poe2db/Verisium_Manifestations.md)、[Remnants_of_Kalguur.md](../../90-reference/poe2db/Remnants_of_Kalguur.md)、[Ravenous_Swarm.md](../../90-reference/poe2db/Ravenous_Swarm.md)、[Whispers_of_the_Damned.md](../../90-reference/poe2db/Whispers_of_the_Damned.md)、[Decompose.md](../../90-reference/poe2db/Decompose.md)
   - 傳奇與工藝：[Defiance_of_Destiny.md](../../90-reference/poe2db/Defiance_of_Destiny.md)、[Ryslathas_Coil.md](../../90-reference/poe2db/Ryslathas_Coil.md)、[Shavronnes_Satchel.md](../../90-reference/poe2db/Shavronnes_Satchel.md)、[Icefang_Orbit.md](../../90-reference/poe2db/Icefang_Orbit.md)、[Heart_of_the_Well.md](../../90-reference/poe2db/Heart_of_the_Well.md)、[Pale_Sovereigns_Demand.md](../../90-reference/poe2db/Pale_Sovereigns_Demand.md)、[Bloodvial_of_Komaki.md](../../90-reference/poe2db/Bloodvial_of_Komaki.md)
3. **國際社群與 1.0 討論（Reddit / YouTube / Conquest Capped）**：[Ky Day 1 Update Video](https://youtu.be/i5l8aTitSpc) · [r/PathOfExile2 – 1.0 Poison Blade Vortex & Necrotic Poison](https://www.reddit.com/r/PathOfExile2/)
4. **繁中攻略社群（巴哈姆特 PoE2 哈啦板／惡魔貓流派討論）**：[巴哈姆特 PoE2 哈啦板](https://forum.gamer.com.tw/B.php?bsn=18966)（雙匕首開荒過渡、追獵者毒爆與毒 BV 比較）

## 差異對照表（本攻略選擇 vs Mobalytics／其他主流版本）

| 面向 | Ky Mobalytics 原版（本攻略完整貼齊） | 其他追獵者毒系主流（如純弓毒爆／純酸性靈藥） | 我們採用 Ky 毒 BV 配置的原因 |
| --- | --- | --- | --- |
| **主線 Act 1–6 開荒** | 暗影開局洗雙匕首 → 遊俠拿 `毒蛇打擊`＋`暗影斗篷`＋`虛空匕首`＋Act 2 昇華 `酸性靈藥` | 弓箭 `毒爆箭矢` 一路打到底 | 雙匕首＋`毒蛇打擊`（伏擊觸發劇毒炸裂 200% 更多中毒幅度）搭 `酸性靈藥` 單體爆發極快，且天賦直接銜接終局匕首毒 BV；若不習慣 Act 1–2 潛行操作，也保留「Act 1–2 可暫用毒爆箭矢過渡至 Act 3 拿到 `迷惑幽影`」選項 |
| **終局昇華路線** | 轉毒 BV 時**洗掉 `釀造靈藥`**，改點 `懾人劇毒`＋`無情追獵`＋`衝刺突擊`＋`耐久靈藥` | 終局保留 `釀造靈藥` 用 `酸性靈藥` 轉壞死劇毒 | 終局靠 `毒蛇噬咬 (Viper's Bite)` 就能把 `飛刃風暴` 上的普通毒全轉壞死劇毒並召喚巨蛇，省下 2 點昇華換成 `衝刺突擊`（移動引導減懲罰 40%）＋`無情追獵`（免緩速），讓 BV 邊走邊轉超順 |
| **終局核心機制** | 雙 `五指短劍`（基底擊中多抽 1 層穿刺）＋ `飛刃風暴`（從中毒敵抽刃 +500% 更多中毒幅度、每層穿刺 +100% 更多傷）＋ 符文保護（`瀆神+排斥+穿刺` / `維里西姆顯化+穿刺` / `卡爾葛之痕`）自動鋪穿刺 | 單純堆攻速＋投射物等級或 EV/ES 雙防 | 自動鋪穿刺＋抽刀刃讓 `飛刃風暴` 幾乎永動，刷圖與打王都遠勝純弓體系 |
| **終局防禦核心** | 符文鑄造高護衛防具（`光滑外衣`/`獰笑之面`/`牢固裹手`/`捷足輕鞋`）＋ `拒絕命運`（被打前回復 20–30% 失血）＋ 擊中回血 ＋ `耐久靈藥` | `欺詐面具`＋`光譜守護`＋`薛朗的背包` 堆高 ES | 符合 Ky 實際 `BV Step 2–3` 與 `Medium Budget` 配置；`BV Swap` 初期仍先用 `薛朗的背包` 過渡，中後期再依手感在 `薛朗的背包`（最坦）與 `瑞斯拉薩之纏`（高物傷上限）間抉擇 |
| **天賦樹點數規劃** | 主樹 111 點（26 大點＋2 珠寶洞）＋ 武器組 I/II 切換（`眩旋橫掃` / `迅捷打擊`、`延伸打擊`、`普蘭德斯傳家寶`） | 單一武器組 120 點 | 本攻略官方路線樹鎖定 **114 點（25 大點＋3 珠寶洞）**，剛好保留 **9 點給武器組切換**（總計 123 點上限），並註明 `BV Swap` 與 `Medium Budget` 的武器組大點差異 |
