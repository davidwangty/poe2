# PoE2 1.0 異界輿圖攻略研究紀錄 (Atlas 1.0 Research Sources)

> 最後更新：2026-12-22 · 適用版本：Patch 1.0.0 (`Conquerors of Wraeclast`)

## 一、參考來源清單（國際 ＋ 繁中多方交叉驗證）

1. **YouTube — Finished the Campaign but Lost? A Complete POE2 1.0 Endgame Starter Guide (`hgZ-Y_zqnkE`)**
   - URL: `https://www.youtube.com/watch?v=hgZ-Y_zqnkE`
   - 核心重點：剛打完劇情進終局 SOP、遠古閘門 → 燃燒豐碑 → 起源高塔路線、75 點輿圖主樹三大必拿核心（`卓越之境`、`先行者的歷史`、`神性之力`）、三大輿圖大師（多里亞尼／希爾達／賈多）、迷霧光束辨識、PoB2 與 poe.ninja 時光機健檢。
2. **Fubgun — PoE2 1.0 Atlas Trees & Farming Strategies (Mobalytics & YouTube)**
   - URL: `https://mobalytics.gg/poe-2/`
   - 核心重點：開荒期優先點神殿與換界石永續（避開高危機制）、中期轉大型死境探險（Grand Expedition）洗殘餘詞綴賺現金流、後期轉深淵／譫妄高密度刷圖。
3. **Conquest Capped — PoE2 1.0 Endgame Atlas, Masters & Conquerors Faction Guide**
   - URL: `https://conquestcapped.com/`
   - 核心重點：驗證 1.0 核心輿圖 75 點可點滿且核心點不可退點（但多選一節點可自由切換）；三大陣營比較（不加角色本身面板、差在要塞兵種與國戰）；三大城塞光束顏色與危機碎片對照；深淵＋輻照碑牌與探險為 S 級農法。
4. **PoE2DB 1.0 官方資料庫 (`poe2db.tw`)**
   - URL: `https://poe2db.tw/tw/`
   - 核實官方雙語與精確數值：`守路人 (Pathkeepers)`、`散逸遺物 (Scattered Relics)`、`億萬年的惡化 (Eons of Escalation)`、`億萬年的宰制 (Eons of Domination)`、`億萬年的污染 (Eons of Contamination)`、`突變怪物 (Mutating Monsters)`、`適應性生物學 (Adaptive Biology)`、`卓越之境 (Environment of the Exceptional)`、`先行者的歷史 (History of the Precursors)`、`神性之力 (Divinity Power)`，以及三大師天賦（`血肉縫補 Stitch the Flesh`、`進化壓力 Evolutionary Pressure`、`古代腐化 Archaic Corruption`、`繁殖季節 Breeding Season`、`強悍獵物 Mighty Prey`、`敏銳鑑定 Keen Appraisal`、`未述歷史 Untold Histories`）。
5. **巴哈姆特 PoE2 版 ＆ Gamerch 1.0 繁中實戰討論**
   - URL: `https://forum.gamer.com.tw/` · `https://gamerch.com/`
   - 核心重點：華語圈實戰風向（馬拉克斯產兵最順＋艾茲麥人數多稀有度高、叛變更換陣營方式）、指揮官拓圖用 T1 白圖省兵＋塞換界石碑牌自給自足、雙劍圖「召喚軍閥」無限刷做裝材料、賈多異常圖（封印寶庫／翠玉群島／神聖水源地／廢棄宅邸）屬「一命高危圖」與組隊蹭點實務。
6. **本機實時經濟快照 (`data/economy/conquerors-of-wraeclast/latest.json`, `2026-12-21`)**
   - 匯率基準：`1 神聖石 (Divine Orb) = 24.6 混沌石 (Chaos) = 323.5 崇高石 (Exalted)`，用於量化比較深淵、祭祀、探險、裂痕、譫妄、征服者 Forgemarks 與族裔輔助之實際收益上限。

---

## 二、差異與共識對照表

| 議題 | 國際攻略主流（Fubgun / Conquest Capped / Mobalytics） | 繁中社群／YT 攻略（`hgZ-Y_zqnkE` / 巴哈 / Gamerch） | 本指南採納結論與原因 |
| --- | --- | --- | --- |
| **陣營選擇** | 推 **艾茲麥 (Ezomyte)**（均衡＋抗不死，最順獨狼開荒）或 **卡魯 (Karui)**（翠玉最硬），並提醒選弱勢邊境有時好打城堡 | 壓倒性推 **馬拉克斯 (Maraketh)**（貿易站最高 +70% 產兵速度、後勤最省心）或 **艾茲麥**（人數多、城堡稀有度加成高） | **兩者皆明確列出實測優缺點**：不影響角色本身面板；重視後勤自動推圖選 **馬拉克斯**、重視開荒平滑與人數稀有度選 **艾茲麥**、組隊與朋友選同陣營，並說明左上驚嘆號可叛變重選 |
| **前期開荒大師** | 推先開 **希爾妲 (Hilda)** 衝強力頭目與換界石，進紅圖怕死切 **多里亞尼 (Doryani)** `血肉縫補 (+1 復活)` | 同樣推 **希爾妲** 爬階、**多里亞尼** 保命，並強烈警告 **賈多 (Jado)** 的異常圖為一命高危圖不要硬闖 | 整合為 **3 階段動態切換**（開圖前免費切換）：T1–T10 希爾妲 → 剛上紅圖／高詞圖切多里亞尼 → 畢業打寶切賈多 |
| **75 點輿圖主樹** | 強調主樹已點不可退點但最終 75 點可全部點滿，前期先拿神殿＋換界石＋稀有怪 | 強調完成燃燒豐碑＆要塞王後鎖定 **`卓越之境`、`先行者的歷史`、`神性之力`** 3 大核心 | 按 **1–25 / 26–50 / 51–75 點** 排出最優開荒順序，避免前期點到高難度怪物強化卡圖，同時保留中後期三大碑牌收益神點 |
| **最賺錢刷通貨機制** | S 級：**深淵 (Abyss) ＋ 輻照碑牌**（最穩高收益）、**大型探險 (Expedition)**（零門檻起步）；A 級：**祭祀 (Ritual)** 徵兆樂透、**裂痕 (Breach)** 催化劑＋金幣 | 強調務必同步跑 **1.0 征服者寶庫 (Forgemarks)** ＋ **指揮官自動刷圖** ＋ **精髓／探險** 穩定換通貨 | 以 **2026-12-21 `poe.ninja` 實時市價** 佐證：拓荒期「探險＋精髓＋指揮官」→ 中後期「深淵／祭祀／征服者寶庫」，所有收益天花板附實際神聖石市價 |
