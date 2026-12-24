# 潛伏者陷阱流 (Infiltrator Trap) — 國內外來源研究紀錄

> 研究日期：2026-12-15 · 版本：PoE2 1.0.0 瓦爾克拉斯征服者
> 用途：`tests/validate-guides.mjs` 規定每份攻略都要有研究檔。改攻略前先更新這裡的差異表。

## 國際來源

| 來源 | 重點 |
| --- | --- |
| [Conquest Capped – Shrapnel Trap Infiltrator](https://conquestcapped.com/guides/path-of-exile-2/shrapnel-trap-infiltrator-build/) | 昇華：迷宮 → 馬雷葛蘿 → 專業規劃 → 偷取視覺。飛鏢陷阱必定中毒，抽取中毒敵人的穿刺才會爆炸。施加穿刺的那一擊不能抽取穿刺。集束陷阱很耗魔。引爆 (Detonate) 從潛行引爆陷阱。 |
| [Conquest Capped – Trap Infiltrator（冰凍流）](https://conquestcapped.com/guides/path-of-exile-2/trap-infiltrator-build/) | 昇華：專業規劃 → 迷宮 → 宏偉劫盜 / 馬雷葛蘿。天賦有 Concussive Attack、Killer Instinct、Heavy Frost、Thin Ice。Lv 31 引爆、Lv 52 空無陷阱。 |
| [Conquest Capped – Shadow Leveling](https://conquestcapped.com/guides/path-of-exile-2/shadow-leveling/) | 天賦依等級：Flow Like Water、Essence of the Storm、Concussive Attack、Flow State → Killer Instinct、Engineering Enigma、Specialty Sapper、Catalytic Trigger…。 |
| [PoE Source – Shrapnel & Dart Trap（Goratha / Maxroll）](https://poe2source.com/build-guides/shrapnel-dart-trap-infiltrator) | 昇華：迷宮 → 馬雷葛蘿 → 專業規劃 → 偷取視覺。集束陷阱「太耗魔」，需要效用 (Efficiency) 或擊殺回魔。 |
| [poe-vault – Freezing & Concussive Trap Leveling](https://www.poe-vault.com/poe2/shadow/infiltrator/concussive-trap-leveling-build) | 從潛行開戰，先放 3–4 個破片陷阱 → 寒霜爆 → 急凍陷阱 → 震盪陷阱。天賦：Weak Points、Concussive Attack、陷阱冷卻群、Heavy Frost、Thin Ice。 |
| [Raiddex – Trap Infiltrator League Starter](https://raiddex.com/en/path-of-exile-2/builds/trap-infiltrator-league-starter) | Lv 38 飛鏢陷阱串 Chain II、Excision、Ricochet I。Lv 41 空無陷阱，Lv 52 集束陷阱。 |
| Mobalytics | 403 拒絕連線，未讀到。 |

## 繁中來源

| 來源 | 重點 |
| --- | --- |
| [惡魔貓 – 1.0 冰凍陷阱/震盪陷阱 純陷阱刺客開荒規劃](https://devilcatpoe.com/builds/demoncat-freezing-trap-assassin-leveling) | 只寫到第 3 章，天賦樹仍是舊版。第一章：急凍陷阱、寒霜爆（皆伐補給箱）、震盪陷阱（鐵鏽之王，3 等）、野性殘暴、隱藏。打王時第一次冰凍前留 3 發震盪陷阱。 |
| [Gamerch – 陷阱潛伏者流派解說](https://gamerch.com/poe2/1041478?hl=zh-TW) | 依 1.0 預告整理，部分內容未驗證。潛行中放的陷阱會在破隱時依序觸發；引爆 Lv 9 寶石；空無陷阱提供黑暗；集束陷阱 Lv 13 寶石。 |
| [Ludens – 暗影刺客、決鬥者昇華整理](https://www.ludens.com.tw/path-of-exile-2-shadow-duelist-ascendancies/) | 昇華節點中文名稱與效果，另列出卡迪根的熔爐、不留痕跡。 |

## 官方資料驗證（repo 內）

- `kb/90-reference/poe2db/Cluster_Trap.md`：每發 60–107 魔力，冷卻 8 秒，投射物數量不能修改。
- `kb/90-reference/poe2db/Dart_Traps.md`：攻擊技能，危險觸發時發射，必定中毒並癱瘓。推薦輔助有多重射擊 I、連鎖 I/II、彈射、割除、冷卻時間恢復。
- `kb/90-reference/poe2db/Calculated_Traps.md`：被輔助的陷阱不會被敵人觸發，只能用引爆器引爆。
- `kb/90-reference/poe2db/Chain_Reaction.md`：陷阱傷害少 25%；只有離開潛行時依序觸發，每個陷阱才 +10% 更多傷害。
- `kb/90-reference/poe2db/Impale.md`（輔助）：被輔助技能無法抽取穿刺。
- `kb/90-reference/poe2db/Detonate.md`：Lv 31，依放置順序觸發所有陷阱；從潛行使用時全部算伏擊。
- `kb/90-reference/poe2db/Shrapnel_Trap.md`：陷阱武器自帶技能，每次擊中施加 3–5 層穿刺，0 魔力。
- `data/tree/notables.json`：Catalytic Trigger 是「每個異常 10% 機率回 1 次冷卻」，不是回滿。

## 差異

| 項目 | 線上主流 | 本攻略的選擇 | 理由 |
| --- | --- | --- | --- |
| 第 1 昇華 | 破片流先拿迷宮；冰凍流先拿專業規劃 | 專業規劃 → 迷宮 → 馬雷葛蘿 | Act 1–3 主力是冷卻有限的冰凍／震盪陷阱，+1 次使用與 +30% 冷卻恢復收益最大。另附「破片流先拿迷宮」的替代順序。 |
| 第 4 昇華 | 偷取視覺或宏偉劫盜 | 偷取視覺（主推）／宏偉劫盜（集束陷阱打王）；卡迪根的熔爐改為選用 | 沒有任何線上攻略選卡迪根的熔爐，原攻略首推缺乏依據。 |
| 引爆 (Detonate) | 全部攻略列為核心（Lv 31） | 補進 Act 3 起的打王循環 | 原攻略漏掉。精心設陷也需要引爆器。 |
| 精心設陷 | 不常用 | 只在有引爆時才可選 | 沒有引爆器時陷阱不會被觸發。 |
| 連鎖反應 | 只用在潛行打王 | 從跑圖配置移除，只留在潛行打王配置 | 一般跑圖是 −25% 傷害。 |
| 集束陷阱耗魔 | PoE Source：太耗魔 | 寫明 60–107 魔力，提供效率 II、深度恍惚／靈魂經脈等解法 | 原攻略沒提。 |
| 攻擊傷害大點 | Concussive Attack、Killer Instinct 早拿 | Act 1–2 加入 | 陷阱與飛鏢陷阱都是攻擊技能。 |
| 冰凍大點 | Thin Ice、Heavy Frost（52 等後） | 第 3 階段加入 | Heavy Frost 只多 1 點就無視冰凍敵人的非負元素抗性。 |
| 破隱大點 | Prospero's Pact、Devastating Devices | 與引爆同時（Act 3）加入 | 打王時從潛行引爆陷阱才有收益。 |
| 飛鏢陷阱輔助 | Chain II、Excision、Ricochet、Living Lightning II | 連鎖＋多重射擊（前期）→ 連鎖＋彈射＋割除（後期） | 與 PoE2DB 推薦輔助一致。 |
| 飛鏢陷阱加孔 | Conquest Capped：不能用工匠石加孔 | 標註 ⚠️待遊戲內驗證 | 資料庫查不到。 |
