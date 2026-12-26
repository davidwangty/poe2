<!-- meta: updated=2026-12-27; version=1.0.1; time=4 分鐘; for=想查證輿圖頁內容、或下次改版要重做的人 -->

# 輿圖天賦研究紀錄

[輿圖天賦](../atlas-and-waystones.md)、[換界石與碑牌](../waystones-and-tablets-1.0.md) 和 [譫妄](../delirium-guide-1.0.md) 三頁的查證過程記在這裡。

> [!KEY] 重做時照這個順序
> 1. `node tools/cli.mjs sync-atlas`：更新 172 個節點的名稱、效果和解鎖條件。
> 2. 改 `tools/lib/atlas-specs.mjs`：點什麼、為什麼。
> 3. `node tools/cli.mjs build-site`：圖和表會一起重畫，編號不會對不上。

## 來源

| 來源 | 用在哪裡 | 日期 |
| --- | --- | --- |
| [PoE2DB 輿圖天賦樹](https://poe2db.tw/tw/atlas-skill-tree/) 與 172 個節點頁 | 名稱、效果、等級門檻、解鎖條件 | 1.0.1 |
| [PoE2DB 輿圖大師](https://poe2db.tw/tw/Atlas_Masters) | 三位大師的 12 排天賦 | 1.0.1 |
| [官方 1.0.1 公告](https://pathofexile2.com/community/post/24252)、[1.0.0c 公告](https://pathofexile2.com/community/post/12865) | 改動：聯盟頂級頭目 3 點、邪惡軍備改多選一、隨風而行多一個選項、沙漠嫻熟 | 12 月 |
| [Domistae 終局指南](https://domistae.github.io/poe2-leveling/poe2_endgame_guide.html) | 任務線、方向、小樹重點 | 1.0 |
| [Outputlag 輿圖點數](https://outputlag.com/guides/path-of-exile-2-atlas-passive-points/)、[輿圖指南](https://outputlag.com/guides/path-of-exile-2-1-0-endgame-atlas-guide-waystones/) | 點數來源、開荒節奏 | 1.0 |
| [Guides Factory](https://guides-factory.com/guides/poe2-endgame-guide) | 碑牌格數、復活次數 | 1.0 |
| [Maxroll 譫妄](https://maxroll.gg/poe2/resources/delirium)、[SenseOS](https://senseos.gg/guides/path-of-exile-2/poe2-delirium-and-simulacrum/)、[CFNBoost](https://cfnboost.com/blog/path-of-exile-2/guides/poe-2-delirium-guide) | 迷霧規則、宏偉之鏡 | 1.0 |
| [YouTube 繁中終局新手指南](https://www.youtube.com/watch?v=hgZ-Y_zqnkE)、[Gamerch 繁中](https://gamerch.com/poe2/1046548?hl=zh-TW)、巴哈姆特 PoE2 版 | 華語玩家的陣營與大師選擇 | 1.0.0 |

Conquest Capped 的網站現在擋自動抓取，之前引用的內容都已改用上面的來源重新確認。

## 節點的解鎖條件

PoE2DB 的節點頁有寫，天賦樹的下載檔沒有。75 個核心節點的條件如下：

| 條件 | 等級門檻 | 節點 |
| --- | --- | --- |
| 一開始就能點 | — | 27 個，包含三個億萬年節點 |
| 打完東側或西側閘門 | 地圖 70 級 | 15 個 |
| 打完東側或西側謎團密室 | 70 | 所選之道；東側另給 領主影響，西側另給 領主界域 |
| 打完燃燒豐碑 | 75 | 27 個，包含 卓越之境、先行者的歷史、先行者勢力 |
| 聖祖殿、聖母殿、要塞頂級頭目 | 75 | 聖祖之力、聖母之力、神性之力 |

另外 5 個特殊節點不算在 75 點裡，怎麼拿還查不到，頁面上標了 ⚠️。

## 差異

| 議題 | 各來源怎麼說 | 我們採用 | 原因 |
| --- | --- | --- | --- |
| 高塔給幾點 | PoE2DB 寫 3 點；Outputlag 寫「應該是 2 點」 | 3 點 | 官方資料優先 |
| 先行者勢力 | Outputlag 建議早點拿 | 排在燃燒豐碑之後 | 節點本身要先打完燃燒豐碑，早不了 |
| 聯盟頂級頭目 | PoE2DB 舊頁寫 6 點 | 3 點，只有探險是 6 點 | 1.0.0c 公告改過 |
| 渡鴉欺詐者 | Maxroll 寫 2 點 | 3 點 | 同上 |
| 主樹順序 | Outputlag、Domistae 先點換界石；YouTube 先鎖卓越之境 | 先換界石 | 沒有圖就沒有後面的一切，卓越之境也要先過燃燒豐碑 |
| 第一位大師 | 國際與華語都推希爾妲；想少死一次的先多里亞尼 | 希爾妲 | 她的猛獸越晚打越遠，多里亞尼隨時能換 |
| 陣營 | 國際推艾茲麥或卡魯；華語推馬拉克斯或艾茲麥 | 三個都列優缺點 | 不影響角色強度，差在部隊與生產速度 |
| 賺錢機制 | Fubgun、Conquest Capped 推深淵加輻照；華語推探險、精髓 | 兩種都寫，先探險再深淵 | 深淵要角色夠強 |
| 換界石能不能灌注情感 | 部分攻略還在教 | 不能 | 0.4.0 取消，液態情感的說明也只剩項鍊和珠寶 |

## 2026-12-27：T15 碑牌與深淵選項

- **深淵收入**：Farm of Exile 的 20 張阿姆那姆實測掉了 6 張骷髏馬克的邀請、4 顆深淵迴響之兆、1 顆光明之兆、1 顆水井之心。照 12-27 價格是 43.3 神聖石，每張 2.16；扣掉光明之兆是 1.42。同一玩法，ExileScope 算扣成本後每張 1.65、每小時 13.2 神聖石，Farm of Exile 寫每小時 20.8。都不是我們自己測的。
- **成本**：市集現價深淵碑牌魔法 3–6 混沌石、稀有 10 混沌石起；稀有的探險 1、神廟 1、總督 1–2、裂痕 2–3、輻照 3–5、祭祀 5–9、譫妄 12–13。三個 6 混沌石的碑牌攤 10 次，加 3 混沌石的換界石，每張約 0.2 神聖石。
- **舊建議**：原本寫「兩個同種加總督碑牌」。它仍適合缺換界石的人；改成三個深淵碑牌當第一套，因為便宜而且不必挑詞綴。
- **探險碑牌**：最便宜，但 ExileScope、Farm of Exile、Maxroll 都沒有「三個探險碑牌刷 T15」的收入。有數字的是大型探險：ExileScope 用 2 本日誌、不放碑牌約 5 小時，每小時 4.54 神聖石（不含一顆完美熔劑）；加三個輻照碑牌和 8 條詞綴換界石是每小時 42.3，每張成本 1.4，標明角色要很強。
- **總督碑牌**：這幾個網站也沒有收入數字，只當作補換界石的工具。
- **卑劣珍寶**：上面 20 張裡沒有邪眼，徵兆占收入一半以上，所以衝無盡深淵選徵兆。邪眼一週內漲幅不一（特克羅德 +80%、烏拉曼 +141%、柯戈 −41%）。
- **先行者的歷史**：節點說明寫的是城市區域，舊表漏了這個條件。
- **沒採用**：刷碑牌（Maxroll：三個輻照碑牌）要輿圖點滿和約 100% 稀有度；渡鴉欺詐者與灰燼仲裁者目前虧錢。

## 還沒確定

- 5 個特殊節點的取得方式。
- 每個聯盟小樹最多能拿幾點。PoE2DB 只寫每張地圖和每次頭目給的點數。
