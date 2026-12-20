# 女巫獄火師召喚軍團 (Infernalist Minion Army) — 國內外來源研究紀錄

> 研究日期：2026-12-20 · 版本：PoE2 1.0.0 瓦爾克拉斯征服者 (Conquerors of Wraeclast)
> 用途：`tests/validate-guides.mjs` 規定每份攻略皆須附上多源研究與差異對照表。

## 國際來源

| 來源 | 重點 |
| --- | --- |
| [Maxroll – Minion Army Infernalist](https://maxroll.gg/poe2) | Helm Breaker 主筆：從劇情到異界 T15+ 召喚軍團完整過渡；前期以 `骷髏縱火者`＋`憤怒狂靈`＋`烈焰之牆` 推圖，終局堆高精魂與 `+召喚物技能等級`，防禦採高 ES＋格擋，核心傳奇含 `晨曦之擁`、`烏勒爾之骨`、`元素的庇護`。 |
| [Mobalytics – PoE 2 Infernalist Builds](https://mobalytics.gg/poe-2/builds/witch/infernalist) | 多套 1.0 終局召喚配置（含幽魂瓦爾衛兵／骷髏縱火者／骷髏風暴法師混編），推薦終局以 `烏勒爾之骨` 壓低不死召喚物精魂保留、`元素的庇護` 與高精魂 `賭神芬多` 擴充軍團數量，並以 `達拉的渴望` 撐高主力等級。 |
| [Conquest Capped – PoE 2 Infernalist Minion Guide](https://conquestcapped.com/guides/path-of-exile-2/) | 強調 1.0 獄火師昇華透過 `忠誠獄犬` 減傷與 `轉化生命為精魂` 疊出 400–600+ 精魂；中後期配合 `冷酷之宴` 復活與 `恢復期` 救護盾。 |
| [poe.ninja – Conquerors of Wraeclast Infernalist](https://poe.ninja/poe2/builds/conquerorsofwraeclast/infernalist) | 1.0 賽季天梯即時樣本（獄火師佔比 5.79%）：高段位終局大量使用 `烏勒爾之骨`、`元素的庇護`、`不敗亡者`、`信仰棱鏡`、`力抗黑暗` 與 `達拉的渴望`。 |

## 繁中來源

| 來源 | 重點 |
| --- | --- |
| [惡魔貓流亡者典籍 (devilcatpoe.com)](https://devilcatpoe.com/) | 繁中 PoE2 女巫獄火師召喚／火系機制拆解，提醒 1.0 智慧不再加魔力與 ES 防暴斃門檻。 |
| [巴哈姆特 PoE2 哈啦區 — 1.0 獄火師火系召喚心得](https://forum.gamer.com.tw/B.php?bsn=18966) | 實戰分享 `骷髏縱火者` 拓荒與異界轉型細節、權杖與頭盔 `+召喚物技能等級` 優先度，以及 `橡誓者` 1.0 改版後已無 +50 精魂的避坑提醒。 |

## 官方資料驗證（repo 內）

- `kb/90-reference/poe2db/Bones_of_Ullr.md`：增加 (20–30)% 產生不死召喚物技能的保留效用、+(5–15)% 移速、+(40–60)% ES。
- `kb/90-reference/poe2db/Prism_Guardian.md`：+50 精魂、+(10–20)% 全元素抗性、每 100 最大生命增加 1% 增益技能的精魂保留效用。
- `kb/90-reference/poe2db/Svalinn.md`：傷害格擋率幸運、你受到來自格擋擊中的 (0–20)% 傷害（需求 Lv 60、64 力量）。
- `kb/90-reference/poe2db/Ventors_Gamble.md`：+(0–20) 精魂、(-40–40)% 三抗、(-25–+25)% 物品稀有度。
- `kb/90-reference/poe2db/Diallas_Desire.md`：被輔助技能等級 +1、+5% 品質、保留加成 90%、消耗加成 90%。
- `data/economy/conquerors-of-wraeclast/latest.json` & `uniques-live.json`：2026-12-20 poe.ninja 與國際服 Trade2 即時市價。

## 差異

| 項目 | 線上主流 | 本攻略的選擇 | 理由 |
| --- | --- | --- | --- |
| 主力召喚物 | 終局多轉高階幽魂（如瓦爾衛兵）或純縱火者 | ≤5D 維持 `骷髏縱火者`＋`風暴法師`＋`牧師`；100D+ 保留縱火者並提供轉幽魂與 `達拉的渴望` 升級路線 | 縱火者取得零門檻且操作穩定，避免新手找不到特定幽魂卡關；高造價再導入 `達拉的渴望` 與 `+3 信仰棱鏡`。 |
| 盾牌選擇 | 堆精魂選 `元素的庇護`；極限坦選 `史瓦林` | ≤5D 用 `橡誓者` 或黃 ES 盾；100D 價位依精魂需求在 `元素的庇護` 與 `史瓦林` 間切換 | `元素的庇護` 市集供給稀少（漲幅高），提前於神聖期搶購性價比最高；若已靠胸甲／項鍊撐足精魂則 `史瓦林` 生存最強。 |
| 終局腰帶 | `獨創` 搭雙 `賭神芬多` 或 `夜惡降臨` | 100D 用高 roll `獨創`＋雙高精魂戒；上不封頂改 `卡蘭德之觸` 複製極品精魂戒，或刷圖換 `獵首` | 兼顧打王精魂上限與刷圖移速手感。 |
