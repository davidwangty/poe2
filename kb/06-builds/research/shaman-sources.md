# 德魯伊薩滿海量精魂召喚大軍 (Shaman Spirit Minion Army) — 國內外來源研究紀錄

> 研究日期：2026-12-20 · 版本：PoE2 1.0.0 瓦爾克拉斯征服者 (Conquerors of Wraeclast)
> 用途：`tests/validate-guides.mjs` 規定每份攻略皆須附上多源研究與差異對照表。

## 國際來源

| 來源 | 重點 |
| --- | --- |
| [Maxroll – PoE 2 Shaman Minion Guides](https://maxroll.gg/poe2) | 1.0 德魯伊薩滿透過 `神聖流向`（每個空護符欄位提供大量精魂）搭配 `寶石之源` 4 空護符欄腰帶，輕鬆突破 450–700+ 精魂；防禦靠 `反應性生長` 與高 ES＋格擋。 |
| [Mobalytics – PoE 2 Shaman Builds](https://mobalytics.gg/poe-2/builds) | 強調薩滿海量精魂可同時開滿 `骷髏縱火者`＋`骷髏風暴法師`＋`骷髏牧師`＋多光環，中後期靠 `烏勒爾之骨` 與 `元素的庇護` 繼續把軍團規模放大。 |
| [poe.ninja – Conquerors of Wraeclast Shaman](https://poe.ninja/poe2/builds/conquerorsofwraeclast/shaman) | 1.0 賽季天梯薩滿樣本：高段位終局常搭配 `寶石之源`、`烏勒爾之骨`、`元素的庇護`、`信仰棱鏡`、`力抗黑暗`、`不敗亡者` 與 `達拉的渴望`。 |
| [Conquest Capped – PoE 2 Minion Endgame](https://conquestcapped.com/guides/path-of-exile-2/) | 比較女巫獄火師與德魯伊薩滿召喚差異：薩滿腰帶綁定空護符欄換取遠超其他職業的免費精魂，但在極限造價下須權衡 `寶石之源 (+160 精魂)` vs `獨創 (最高 3 護符欄 +120 精魂＋戒指放大)`。 |

## 繁中來源

| 來源 | 重點 |
| --- | --- |
| [惡魔貓流亡者典籍 (devilcatpoe.com)](https://devilcatpoe.com/) | 繁中 PoE2 1.0 德魯伊薩滿昇華與召喚體系解析，整理 `神聖流向` 空護符欄精魂計算與光環取捨。 |
| [巴哈姆特 PoE2 哈啦區 — 1.0 薩滿召喚討論](https://forum.gamer.com.tw/B.php?bsn=18966) | 實戰回饋 `寶石之源` 必挑基底 2 欄＋詞綴 +2 欄（共 4 空欄），並提醒清空護符欄時要注意冰凍／流血解控需改靠藥劑或天賦補足。 |

## 官方資料驗證（repo 內）

- `kb/90-reference/poe2db/Bijouborne.md`：擁有 +2 護符欄位（搭配雙層腰帶基底共 4 欄），+(50–100) 最大魔力，+(15–25) 敏捷。
- `kb/90-reference/poe2db/Ingenuity.md`：有 (1–3) 個護符欄位、20% 藥劑回復立即生效、增加 (20–30)% 左右戒指加成（3 護符欄高 roll 獨創在薩滿上可同時提供 +120 精魂與戒指精魂放大）。
- `kb/90-reference/poe2db/Bones_of_Ullr.md`：增加 (20–30)% 產生不死召喚物技能的保留效用。
- `kb/90-reference/poe2db/Prism_Guardian.md`：+50 精魂、+(10–20)% 全元素抗性、每 100 最大生命增加 1% 增益技能精魂保留效用。
- `kb/90-reference/poe2db/Diallas_Desire.md`：被輔助技能等級 +1、+5% 品質、保留加成 90%、消耗加成 90%。
- `data/economy/conquerors-of-wraeclast/latest.json` & `uniques-live.json`：2026-12-20 poe.ninja 與國際服 Trade2 即時市價。

## 差異

| 項目 | 線上主流 | 本攻略的選擇 | 理由 |
| --- | --- | --- | --- |
| 終局腰帶取捨 | 中期用 `寶石之源`（4 空欄 = +160 精魂） | ≤5D 綁定 4 欄 `寶石之源`；100D～上不封頂提供「3 護符欄高 roll `獨創`＋雙高精魂 `賭神芬多`/`卡蘭德之觸`」切換方案 | 3 欄 `獨創` 只少 40 精魂，但放大雙戒指精魂／抗性／稀有度並帶 20% 藥劑立即生效，高預算綜合戰力更高。 |
| 護符空欄解控代價 | 許多攻略忽略空護符欄無防凍／防暈風險 | 明確標示 `神聖流向` 清空護符的代價，並在 100D 價位納入 `奧爾羅斯的決心` 與天賦暈眩／異常對策 | 避免玩家在 T15+ 暴斃。 |
| 盾牌選擇 | `元素的庇護` vs `史瓦林` | ≤5D 用 `橡誓者`；100D 優先 `元素的庇護` 衝精魂，或 `史瓦林` 拚幸運格擋 | 對應不同打王／刷圖生存需求。 |
