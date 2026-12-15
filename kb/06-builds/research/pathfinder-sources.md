# 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder) — 國內外來源研究紀錄

> 研究日期：2026-12-15 · 版本：PoE2 1.0.0 瓦爾克拉斯征服者
> 用途：`tests/validate-guides.mjs` 規定每份攻略都要有研究檔。改攻略前先更新這裡的差異表。

## 國際來源

| 來源 | 重點 |
| --- | --- |
| [Maxroll – Poisonburst Arrow Pathfinder (Crouching_Tuna)](https://maxroll.gg/poe2/build-guides/poisonburst-arrow-pathfinder) | 1.0 毒爆箭開荒與終局攻略。核心為 `Poisonburst Arrow` 清圖＋`Toxic Growth`／`Vine Arrow`／`Gas Arrow` 打王循環；昇華首選 `Overwhelming Toxicity`（中毒上限雙倍，-50% 持續時間）＋ `Running Assault`／`Relentless Pursuit`。 |
| [Mobalytics – Pathfinder Poisonburst Build (Perra & MrRonit)](https://mobalytics.gg/poe-2/builds/ranger/pathfinder-poisonburst-build) | 1.0 拓荒到 T16 攻略。強調以 `Herald of Plague`（或搭配血捷）做連鎖擴散、防禦走向 `Sustainable Practices`（閃避 60% 提供元素減傷），並以 `Plaguefinger` 或高物理弓／箭袋撐高中毒基礎傷害。 |
| [Conquest Capped – Poisonburst Arrow Pathfinder](https://conquestcapped.com/guides/path-of-exile-2/poisonburst-arrow-pathfinder-build/) | 強調王戰循環：先放 `Vine Arrow` 緩速與鋪底，再丟 `Toxic Growth` 毒莢並以 `Poisonburst Arrow`／`Gas Arrow` 引爆疊滿中毒層數。 |
| [Mobalytics – Ranger Poisonburst Leveling](https://mobalytics.gg/poe-2/builds/ranger/poisonburst-arrow-leveling) | 章節過渡以 `Widowhail` 放大箭袋詞綴或每 10–15 級更換高物理底傷弓；精魂技能於 Lv 10 先用 `Plague Bearer`，Lv 26 拿到 Lv 8 精魂寶石再換上 `Herald of Plague`。 |

## 繁中來源

| 來源 | 重點 |
| --- | --- |
| [巴哈姆特 PoE2 版 – 毒爆箭／毒氣箭矢追獵者討論串](https://forum.gamer.com.tw/B.php?bsn=18966) | 繁中玩家實測：毒爆箭非常吃弓的物理基礎傷與箭袋詞綴效果（`箭矢大師`、`纏繞箭袋`）；部分攻略會討論 `汙穢傳染` 與 `旅者的智慧` 路線，前期裝備未成形時打王容易偏慢，需靠 `毒素植栽` 補單體爆發。 |
| [惡魔貓 – 流亡者典籍 (devilcatpoe.com)](https://devilcatpoe.com/) | 繁中 1.0 拓荒與弓系過渡思路：注重移速與前期高性價比過渡傳奇（`鰥寡之托`、`狐毛鎧`、`苦行之履`），並提醒 `凋零光環` 需跨區找神秘學並壓等。 |

## 官方資料驗證（repo 內 PoE2DB 1.0 原文）

- `kb/90-reference/poe2db/Pathfinder.md`：
  - `懾人劇毒 (Overwhelming Toxicity)`：中毒上限雙倍、50% 更少中毒持續時間。
  - `無情追獵 (Relentless Pursuit)`：速度不受緩速影響。
  - `衝刺突擊 (Running Assault)`：衝刺無法被沉重暈眩、移動中使用技能 40% 更少移速懲罰。
  - `永續實踐 (Sustainable Practices)`：閃避值的 60% 也會賦予元素傷害減免。
  - `耐久靈藥 (Enduring Elixirs)`：未保留生命已滿時生命藥劑效果不移除、不用依序等待生效。
- `kb/90-reference/poe2db/Poisonburst_Arrow.md`：技能寶石 Lv 1（角色 Lv 1，4–157 敏捷），5–38 魔力；標籤為 `Attack / Projectile / AoE / Chaos / Duration`。
- `kb/90-reference/poe2db/Vine_Arrow.md`：技能寶石 Lv 3（角色 Lv 6，14–157 敏捷），9–47 魔力，植物上限 1–3，緩速 40%，持續 12 秒。
- `kb/90-reference/poe2db/Toxic_Growth.md`：技能寶石 Lv 5（角色 Lv 14，28–157 敏捷），16–64 魔力，每次 4 顆毒莢、上限 12 顆。
- `kb/90-reference/poe2db/Gas_Arrow.md`：技能寶石 Lv 7（角色 Lv 22，41–157 敏捷），19–62 魔力，施加壞死劇毒 (Necrotic Poison)。
- `kb/90-reference/poe2db/Plague_Bearer.md`：精魂寶石 Lv 4（角色 Lv 10，21–157 敏捷），30 精魂，儲存 6% 中毒每秒傷害（上限 296–22886），主動釋放造成不可縮放的物理傷害並必定施加壞死劇毒。
- `kb/90-reference/poe2db/Herald_of_Plague.md`：精魂寶石 Lv 8（角色 Lv 26，48–157 敏捷），30 精魂；本身不造成傷害（`base deal no damage`），擊殺中毒敵人時將中毒擴散至 1.6–1.8 公尺內敵人。
- `kb/90-reference/poe2db/Deadly_Poison_I.md` / `II`：T2（ilvl 16）`25% 更少擊中傷害、75% 更多中毒幅度`；T4（ilvl 45）`30% 更少擊中傷害、100% 更多中毒幅度`。
- `kb/90-reference/poe2db/Bursting_Plague.md`：T2（ilvl 16），耗魔倍率 120%，累積中毒每秒傷為瘟疫（上限目標最大生命 20%），死亡時造成物理範圍爆發（此爆發無法中毒）。
- `kb/90-reference/poe2db/Multishot_I.md`：T1，+2 額外投射物，代價 `35% 更少傷害、20% 更少技能速度`。
- `kb/90-reference/poe2db/Pierce_I.md`：T1，+100% 超越機率穿透，代價 `穿透後造成 20% 更少傷害`。
- `kb/90-reference/poe2db/Swift_Affliction_I.md`：T1，30% 更多持續傷與異常幅度，代價 `20% 更少持續時間`。
- `kb/90-reference/poe2db/Escalating_Poison.md`：T1，+1 中毒上限，代價 `20% 更少中毒持續時間`。
- `kb/90-reference/poe2db/Widowhail.md`：Lv 1，從裝備的箭袋獲得的加成增加 `150–250%`。
- `kb/90-reference/poe2db/Quill_Rain.md`：Lv 5，+100% 攻速，代價 `40% 更少攻擊傷害`。
- `kb/90-reference/poe2db/Plaguefinger.md`：Lv 4（6 敏 6 智），所有擊中傷害可貢獻中毒幅度、20–30% 擊中中毒機率，代價 `無法施加元素異常`。
- `kb/90-reference/poe2db/Slivertongue.md`：Lv 39（70 敏），附加 40–48 至 65–72 物理傷害、+4–6% 暴率、5–8% 物理偷血、4–7% 物理偷魔、箭矢分裂且分裂後穿透所有目標。
- `kb/90-reference/poe2db/Snakebite.md`：Lv 33（42 敏），+1 目標同時可受中毒層數、20–30% 擊中中毒機率、+7–17% 混沌抗性。
- `kb/90-reference/poe2db/Foxshade.md` / `Wanderlust.md`：`狐毛鎧` 需 Lv 4、`苦行之履` 需 Lv 11。
- `kb/90-reference/poe2db/Ghost_Dance.md`：精魂寶石 Lv 4（角色 Lv 10），失去帷幕後每秒依閃避值 2% 回復能量護盾（並非瞬間回滿）。

## 差異

| 項目 | 線上主流 | 本攻略的選擇 | 理由 |
| --- | --- | --- | --- |
| 昇華順序 | 部分繁中攻略選 `汙穢傳染` 或 `旅者的智慧`；Maxroll / Mobalytics 主推 `懾人劇毒 → 無情追獵／衝刺突擊 → 永續實踐` | `懾人劇毒 → 無情追獵 → 衝刺突擊 → 永續實踐`（第 4 昇華附 `耐久靈藥` 備選） | 1.0 清圖已有 `瘟疫之捷 (Herald of Plague)` 負責中毒擴散，昇華點拿走射免緩速與閃避轉元素減傷效益更高。 |
| Act 1 精魂技能 | 部分舊攻略在 Act 1 就寫開 `瘟疫之捷` | Act 1 先開 `病疫之難 (Plague Bearer)`（Lv 10 / 精魂 Lv 4），Lv 26 拿到精魂 Lv 8 再換 `瘟疫之捷` | PoE2DB 1.0 確認 `瘟疫之捷` 需角色 Lv 26（未切割精魂寶石 Lv 8），Act 1 根本無法取得。 |
| `瘟疫之捷` 輔助寶石 | 舊攻略串 `極速苦痛 I` | 改為 `增幅光環 I/II`、`混沌專精` 或回血／回魔類功能輔助 | PoE2DB 1.0 確認 `瘟疫之捷` 本身 `base deal no damage`，串傷害輔助沒有增傷效果。 |
| 天賦路線（61 點 → 72 點） | 原版只直拉 9 個中毒／藥劑大點，跳過主幹旁高效率攻速與箭袋點 | 補入 `敏銳本能`（+1 點）、`逃逸速度`（+2 點）、`箭矢大師`（+3 點）、`纏繞箭袋`（+3 點），共 13 大點 72 點 | 僅多花 11 點就補齊 +6% 攻速、+3% 移速、+30% 閃避與 +40% 箭袋詞綴效果，與 `鰥寡之托` 及終局物理／等級箭袋高度契合。 |
| 傳奇需求等級與代價 | 舊版誤寫 `狐毛鎧`/`苦行之履` Lv 1、`瘟疫之指` Lv 28、`裂舌` Lv 40 | 全部改為 PoE2DB 1.0 實測需求（狐毛鎧 Lv 4、苦行之履 Lv 11、瘟疫之指 Lv 4 且無法施加元素異常、裂舌 Lv 39、驟雨之弦代價 -40% 攻擊傷害） | 遵守硬性規定：數值與需求必須來自官方資料，並標明所有代價。 |
| 商店篩選 Regex | 舊版含 `品質\|插槽` 雜訊詞 | 移除 `品質\|插槽`，改用無雜訊繁中基底與詞綴 | 避免在商店把大量無用白藍裝全部高亮。 |
