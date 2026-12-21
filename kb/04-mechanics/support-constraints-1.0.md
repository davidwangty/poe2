# 1.0 輔助寶石與技能的隱藏條件、代價與常見誤解（寫攻略前必讀）

> 所有內容都對照 `kb/90-reference/poe2db/*.md` 的 PoE2DB 1.0 原文（2026-12-15）。
> 自動檢查的規則寫在 `tests/support-constraints.json`。新增一條知識時，能寫成規則的就一起加進去。

## 一、寫攻略的事實來源（優先順序）

1. **repo 內官方資料**：`data/tree/notables.json`、`data/tree/class-overrides.json`、`data/tree/ascendancy-nodes.json`、`data/dict/items.json`、`data/dict/poe2db-index.json`。
2. **PoE2DB 頁面**：`node tools/cli.mjs web-fetch <英文頁名>`，存到 `kb/90-reference/poe2db/`。第一行 `# 繁中 / English` 就是官方名稱，validator 也會讀。
3. **線上攻略**：只用來決定「選什麼」，不能用來決定「數值是多少」。
4. **不可以憑記憶寫**：任何數字、等級、精魂、效果都要在 1 或 2 找得到；找不到就標 `⚠️待遊戲內驗證`。

## 二、輔助寶石的隱藏條件與代價

| 輔助（繁中 / English） | 官方效果重點 | 常見錯誤 |
| --- | --- | --- |
| 精心設陷 (Calculated Traps) | 陷阱**不會被敵人觸發**，只能被引爆器引爆；15% 更多陷阱傷害 | 沒帶 `引爆 (Detonate)` 就插，陷阱永遠不會爆 |
| 連鎖反應 (Chain Reaction) | 25% 更少陷阱傷害；離開潛行時依序觸發，每個陷阱 +10% 更多傷害 | 放在一般跑圖技能上，等於純扣傷 |
| 穿刺 (Impale) 輔助 | 擊中施加 1 層穿刺，但**被輔助技能無法抽取穿刺** | 插在負責抽取的技能（飛鏢陷阱、急凍陷阱）上 |
| 多重陷阱 (Multitrap) | 多丟 1 個陷阱、30% 更少傷害，**每個陷阱都消耗 1 次冷卻使用** | 只寫「陷阱數量翻倍」不寫代價 |
| 野性殘暴 I (Brutality I) | 加物理傷害，但元素傷害減半（Conquest Capped） | 插在元素轉換技能上 |
| 忠誠 (Loyalty) | 階級 2 智慧輔助；僅支援具 `盟友 (Companion)` 標籤的技能（如 `召喚惡狼`、`恐喙鳥坐騎`、`馴服野獸`），將 10% 承受擊中傷害轉給盟友，代價 -30% 最大生命 | 誤插在 `召喚獄炎獵犬 (Summon Infernal Hound)` 或一般骷髏召喚物上（1.0 獄炎獵犬無 `Companion` 標籤，無法插忠誠） |
| 輔助寶石名稱 | 大多有 `I / II / III` 等級，如 `延長持續時間 I`、`連鎖 III` | 寫成沒有等級的 `延長持續時間`、`連鎖 (Chain)` |

**1.0 不存在的輔助**（舊攻略或 AI 曾經寫錯）：`快速前進 (Fast Forward)`、`過載 (Overcharge)`、`Strip Away`（正確是 `強力曝曬 (Potent Exposure)`）。

## 三、技能事實（容易寫錯的）

| 技能 | 官方事實 |
| --- | --- |
| 破片陷阱 (Shrapnel Trap) | 陷阱武器自帶，Lv 1 即有，0 魔力；每次擊中 3–5 層穿刺。開孔隨武器技能等級自動解鎖（預設 2 孔、Lv 10 → 3 孔、Lv 15 → 4 孔、Lv 20 → 5 孔），也可直接對陷阱武器本身使用工匠石開孔 |
| 易燃 (Flammability) | **1.0 已移除此單元素詛咒寶石**，全元素降抗統一使用 `元素要害 (Elemental Weakness)`（Flammability 現為點燃機制的「易燃幅度」詞綴） |
| 瘟疫之捷 (Herald of Plague) | 精魂寶石 Lv 8（角色 Lv 26），30 精魂；**無 `AoE` 標籤不可插 `增幅光環`**，且本身 `base deal no damage`；僅支援持續增益輔助（`清晰 I`、`活力 I`、`精準 I`、`食人 I`、`藥草學 I`）與 `混沌專精` [T5] |
| 集束陷阱 (Cluster Trap) | Lv 52；**60–107 魔力**、冷卻 8 秒；投射物數量不能修改 |
| 飛鏢陷阱 (Dart Traps) | 攻擊技能；危險觸發時發射，必定中毒並癱瘓 (Maim) |
| 引爆 (Detonate) | Lv 31；依放置順序觸發所有陷阱，潛行中使用全部算伏擊；無插槽 |
| 暗影斗篷 (Shroud) | 需要匕首；冷卻 9 秒；**沒有剩餘次數且不在潛行中時**，擊殺才會重置冷卻 |
| 鬼魂之舞 (Ghost Dance) | 精魂寶石 Lv 4（角色 Lv 10）；失去帷幕後每秒依閃避值 2% 回復 ES（不是瞬間回滿） |
| 凋零光環／風魔舞者／冰霜之捷／碎屑回收 | 都是精魂寶石 Lv 4（角色 Lv 10）、30 精魂 |
| 絕望 (Despair) | Lv 31、需要 57+ 智慧；寶石等級決定可生效的怪物等級上限 |

## 四、天賦常見錯誤

- **中文名稱用官方的**：例如 Weak Points＝`弱點`、Shadewalk＝`影行`、Careful Planning＝`審慎計畫`、Lasting Anguish＝`無盡苦痛`、Emboldening Lead＝`鼓舞領導`、Restless Dead＝`殞落狂熱`、Low Tolerance＝`低容忍`。validator 會比對。
- **節點同名**：`Careful Planning` 有兩個，暗影內圈替換版是「技能速度＋冷卻恢復」，另一個是「破隱陷阱加成」。以 `class-overrides.json` 為準。
- **「回滿」「翻倍」要有數字**：例如 Catalytic Trigger 是「每個異常 10% 機率回 1 次陷阱冷卻」，不是回滿。
- **技能類型決定能吃哪些天賦**：陷阱與飛鏢陷阱都是「攻擊」，所以攻擊傷害節點（Concussive Attack、Killer Instinct）有效。規劃路線前先查主力技能的標籤。
- **點數要和路線一致**：攻略寫的總點數必須等於 `regen-trees` 產生的 `totalPoints`。

## 五、傳奇裝備常見錯誤

| 傳奇 | 官方需求與效果 |
| --- | --- |
| 狐毛鎧 (Foxshade) | 需 Lv 4；滿血 +20% 移速、+100% 閃避值 |
| 苦行之履 (Wanderlust) | 需 Lv 11；+20% 移速、免疫緩速 |
| 鬧鬼 (Ghostwrithe) | Lv 1；+100 ES、29–37% 混抗、35% 最大生命轉換為 ES |
| 阿茲里的蔑視 (Atziri's Disdain) | 需 Lv 40；10–15% 最大生命作為額外 ES；**10% 承受傷害繞過 ES** |
| 一般箭袋投射物等級詞綴 | **1.0 一般箭袋後綴上限為 `+1` 全部投射物技能等級**（`GlobalProjectileSkillGemLevel2` 在 `quiver` 權重為 `0`，無法自然洗出 `+2`）；僅 Marksman 勢力詞綴（ilvl 65+）可出 `+2`，一般配裝靠天賦／珠寶「裝備箭袋加成」放大 `+1` |
