<!-- meta: updated=2026-12-31; version=1.0.1; time=4 分鐘; for=想查證輿圖頁內容、或下次改版要重做的人 -->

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
| 先行者勢力 | Outputlag、Rhykker 建議早點拿 | 打完燃燒豐碑後的第 5 個節點 | 節點本身要先打完燃燒豐碑，最早就是這時 |
| 聯盟頂級頭目 | PoE2DB 舊頁寫 6 點 | 3 點，只有探險是 6 點 | 1.0.0c 公告改過 |
| 渡鴉欺詐者 | Maxroll 寫 2 點 | 3 點 | 同上 |
| 主樹順序 | Outputlag、Domistae 先點換界石；YouTube 先鎖卓越之境 | 先換界石 | 沒有圖就沒有後面的一切，卓越之境也要先過燃燒豐碑 |
| 第一位大師 | 國際與華語都推希爾妲；想少死一次的先多里亞尼 | 希爾妲 | 她的猛獸越晚打越遠，多里亞尼隨時能換 |
| 大師同一排能不能選多個 | 攻略說法不一：有的寫每排 1 個，有的寫不限；PoE2DB 只寫 12 個選 4 個 | 可以選多個 | 玩家 2026-12-29 回報可以；RaidRelay 列的加碼組合也有兩個在第一排 |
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

## 2026-12-27：哪種碑牌最划算（修正上一節）

- **修正一**：上一節寫「深淵碑牌的詞綴不影響無盡深淵」，錯。PoE2DB 的深淵碑牌有後綴「增加 10–20% 機率前往無盡深淵」。
- **修正二**：上一節的價格是用條件很寬的搜尋查的，結果都頂到一萬筆上限。同一時間「深淵、10 次」最低 15 混沌石，條件更嚴的「再加兩條前綴」反而最低 10，表示上限內的排序不可靠。改用怪物稀有度 18% 以上、稀有怪物數量 30% 以上、剩 10 次，每種 420–2176 筆，才拿來比。祭祀和神廟因市集限流沒查。
- **已淨化的地圖**：[Anvil 的 60 張實測](https://www.youtube.com/watch?v=aVprdKjXqh4)（12-25）用三個探險碑牌，原話是因為最便宜；詞綴是額外變動詞綴和怪物稀有度，買價 6 混沌石。收入 58 加 51，成本 6.5，3 小時，已扣掉運氣好的 10 神聖石。[SeppyPoE](https://www.youtube.com/watch?v=0dgkF_9QRVY)（12-15）說任何碑牌都行，前綴挑怪物稀有度、稀有怪物數量、怪物效用；每張約 1.5 顆破裂石，沒有公布張數。
- **門檻**：療癒大地要打完燃燒豐碑，只在等級 75 以上的區域生效。SeppyPoE 說不用點滿輿圖，但沒講有沒有這一點；照節點原文，沒點就不保證會掉。
- **深淵加譫妄**：[Cscoleslaw](https://www.youtube.com/watch?v=tbl85Tygfbs) 兩個深淵加一個譫妄，71 張、5.9 小時，淨賺 3108 混沌石。他優先挑無盡深淵那條後綴，說光明之兆全部來自無盡深淵。
- **頭目速刷**：[Zilax](https://www.youtube.com/watch?v=y2b46n4ZK1M) 三個輻照碑牌（換界石數量加怪物效用），3 小時 73 神聖石，多半靠賣換界石和碑牌，需要後期輿圖點。
- **不同意見**：[OnlyFarms](https://onlyfarms.gg/guides/how-to-farm-over-100-divines-per-hour-in-path-of-exile-2/) 說每張只放一個深淵碑牌，但它的數字來自 0.5.5，自己寫明沒有 1.0 實測，所以不採用。[Gamerch](https://gamerch.com/poe2/997706?hl=zh-TW) 說同種疊加效益遞減，沒有附數字。
- **彙整頁**：[vTomes](https://vtomes.com/poe2/guides/1-0-farming-tier-list/)（12-25）、[Kami Labs](https://kami-labs.fr/en/path-of-exile-2/meilleurs-farms-de-poe2-tier-list-1-0/)（12-20）。vTomes 提醒一般人能有影片的一半就不錯。

## 2026-12-27：主線期間用什麼碑牌

- **精髓**：Gamerch 說精髓農法不用等輿圖點完或 T15，碑牌挑加精髓的詞綴，其中一塊可用總督碑牌。Kami Labs 轉述 ImSidVicious：3 條詞綴的地圖加兩個精髓碑牌，T1 推到 T15（30–40 張）約 26 神聖石。vTomes 把精髓放 B 級，註明沒有人公開結果；同一人在 50 張裂痕地圖裡只靠精髓賺 4.7 神聖石。
- **價格**（都剩 10 次、結果低於一萬筆）：總督加精髓加頭目換界石 18%，550 筆，1 混沌石；任何碑牌加精髓加換界石 30%，9687 筆，3 崇高石；總督加兩條換界石，1873 筆，2–6 混沌石。
- **自己的判斷**：任務圖不放碑牌、一個總督配一個便宜碑牌，沒有來源直接這樣寫。
- **修正**：輿圖第 10 點沙漠嫻熟原本寫稀有怪物效用變兩倍，那是 1.0.0c 之前的效果。現在是精髓機率增加 100%、稀有怪物群更常多一隻。前 36 點已和官方文字逐點對過，只有這點不符。

## 2026-12-27：惡魔貓的輿圖分支影片

[影片](https://www.youtube.com/shorts/yg2dXhoye-0)（2026-12-26 上傳）沒有字幕檔，內容讀自畫面上的字幕，節點效果再用官方資料核對。

- **採用**：所選之道與淨化的恩賜選召喚法陣；先行者的歷史選城塞頭目那項。他說多放碑牌那項這版削弱太多。
- **修正**：影片說法陣頭目「25% 機率直接掉破裂石」。節點原文是 25% 機率多一條詞綴，有額外詞綴的再 5% 機率掉，合起來 1.25%，而且只在淨化區域。
- **作者自己的經驗，沒有數據**：啟蒙神殿經驗多 50–60%；法陣召出城塞頭目，他只遇過一次。
- **順序**：影片結尾說「下面的神殿 → 效用全部 → 召喚法陣 → 剩下的，最好先把上面的點完」。輿圖頁的 36 點照這個順序排。
- **我們補的**：往上改走億萬年的汙染和水域嫻熟，早一點拿到換界石；億萬年的惡化也提前。影片說精髓和魂靈沒差，所以排到最後。
- **不同意見**：法里登的歷史他選沙漠拿怪物效用，我們選山地拿碑牌；兩種都沒有實測收入。

## 2026-12-28：探險的輿圖天賦與刷法

- **開寶箱版**：[Fubgun](https://www.youtube.com/watch?v=HwzXFKAIh_g) 點金石換界石、不放碑牌、水域加寶箱通貨，說適合開季前幾天。[MostlyHuman](https://www.youtube.com/watch?v=qgsggWI3MQo) 用弱角色實測 5 小時、2 本日誌，每小時約 10 神聖石；ExileScope 記的 4.54 看起來是同一場、扣掉一顆完美熔劑（26 ÷ 5 = 5.2，相加正好約 10），這是我們的推算。
- **加碼版**：[Fubgun](https://www.youtube.com/watch?v=dhq32DLp5wM) 三個輻照碑牌、8 條詞綴、演化壓力，開季以來 400 多神聖石。efrything 的紀錄（[一](https://www.youtube.com/watch?v=YAWs-WKpjFY)、[二](https://www.youtube.com/watch?v=nV6qwdwyiIw)，沒有字幕可查）：66 張 7 小時每小時 25.5，成本 13.5；67 張 7.25 小時每小時 45，成本 86。ExileScope 是 42.3，每張 1.4。
- **中間的地圖**：[BawLoch](https://www.youtube.com/watch?v=dZs5KQBRPo4) 說這片區域的普通地圖本來就有一個探險，兩個探險碑牌就有第二個。他自己跑的「冰封頭目」玩法這版被削弱，本人不推薦。
- **地形的分歧**：寶箱版 Fubgun、MostlyHuman、[RankedBoost](https://rankedboost.com/path-of-exile-2/farming/expedition/) 都選水域。打怪版 Fubgun 選沙漠或森林，[Moxsy](https://www.youtube.com/watch?v=rhr1NCbrztQ) 和 [DEADRABB1T](https://www.youtube.com/watch?v=XgC_zWCdiWc) 選草原，沒有人做過對照。
- **順序的分歧**：Moxsy 先點下方；RankedBoost 先點穩定開發、戰略優勢、播種，並註明順序是自己排的；DEADRABB1T 說無所謂。我們先點下方，因為海洋栽培加水域精通直接加在寶箱上。
- **遺物門檻**：BawLoch 是 5 混沌石以上。
- **地形精通的數值**：PoE2DB 同一頁有兩個版本。1.0 的輿圖資料用 `YellowBiomeMultichoice`，所以寶箱通貨是 20%、山地碑牌是 60%；15% 和 50% 是舊節點。
- **烏特雷的掉落**：Fubgun 說的任務物品，照字幕猜是符文探求者之喚；PoE2DB 沒有寫掉落來源，頁面標了 ⚠️。
- **不同意見**：[Nway](https://www.youtube.com/watch?v=TcyiwYAXg9E) 用 3–4 個探險碑牌加 200% 譫妄刷普通地圖，10 張淨賺 38 神聖石，樣本太小沒有採用。

## 2026-12-29：出海的階段、碑牌和指定頭目

- **階段表**：便宜碑牌那欄的收入是 efrything 66 張那次，[vtomes](https://vtomes.com/poe2/guides/1-0-farming-tier-list/) 整理。他沒有公布每個碑牌的詞綴，6 條詞綴的換界石是我們的推論。每張成本約 0.1 是我們用現價算的：10 張用 3 本日誌、三個碑牌、10 顆液態維里西姆，約 0.7–0.85 神聖石；0.2 是 efrything 的實際花費。
- **和核平區比**：沒有來源把兩邊放在一起實測。vtomes 的已淨化地圖每小時 34 神聖石，查核時還沒有核平區打法。[惡魔貓](https://www.youtube.com/watch?v=pnhxo6SDjzo) 建議趁大家去核平區時出海。
- **打法**：[RaidRelay](https://raidrelay.com/poe-2-grand-expedition-farming)（12-27 更新）給了傳言、島嶼詞綴、寶箱圖示、天賦選項和 Protective 的說明。它寫 A good fellow 這個傳言可以免費選一件傳奇，中文名 ⚠️待遊戲內驗證，所以沒有放進表格。[太刀遊戲社](https://www.youtube.com/watch?v=TYPoqn9RqyY) 說寶箱島約 10 分鐘，遺物島超過 40 分鐘。
- **天賦選項的分歧**：開寶箱欄改照 RaidRelay（炸藥、只等 50%、探險遭遇機率）。舊版寫的是遺物、少 20% 生命、多一個遺物。沒有人做過對照。
- **碑牌開價**：交易站 2026-12-29，只看最低開價，不是成交價。
- **掉落來源**：沃拉娜的圍攻由梅德偉掉，[ExileScope](https://exilescope.com/bosses/medved-the-fallen-seer/) 和 [電気丸](https://note.com/poe2_sat/n/nbec6a6fa8d5c?hl=en)（0.5）一致。烏特雷的出走由奧爾羅斯掉，ExileScope 和 [Dads of Exile](https://dadsofexile.com/boss-drops) 一致。
- **完耗魔力符文**：[ExileScope](https://exilescope.com/bosses/uhtred-the-stardrinker/) 引用玩家估計，1.0 之前每次約 1–2%，現在不明。這也補上了 12-28 那條「照字幕猜」的來源。
- **回本次數**（我們用當天價格除的，只算最貴一項）：梅德偉約 110 次一顆，奧爾羅斯約 390 次（已扣破碎三曲），烏特雷約 530 次。
- **阿德爾的傳奇**：這個聯盟在交易站搜到 0 件，[RankedBoost](https://rankedboost.com/path-of-exile-2/currency-prices/aldurs-saga/) 也寫還沒有成交，所以沒有寫進攻略。

## 2026-12-31：深淵，12 位作者的 1.0 影片

- **看過的影片**：[Path of Evening](https://www.youtube.com/watch?v=3hZmDkiFF2A)、[Sheepishly](https://www.youtube.com/watch?v=N6JVFDjMFWQ)、[Redviles](https://www.youtube.com/watch?v=WFi_nNA63wE)、[DropGrifter](https://www.youtube.com/watch?v=I1qG0_UDn-o)、[anime princess](https://www.youtube.com/watch?v=w0Pw2ftZ3N0)、[ronarray](https://www.youtube.com/watch?v=V5aldzG2DGE)、[KOSX_01](https://www.youtube.com/watch?v=SpQqj1ppUJA)、[Fervor](https://www.youtube.com/watch?v=k_ibrsPUVAo)、[POEGuy](https://www.youtube.com/watch?v=sMqhhyvuVV4)、[Allie](https://www.youtube.com/watch?v=3Kz9FDV0OX8)、惡魔貓、MisoxShiru（[12-20](https://www.youtube.com/watch?v=3OgR3Zv0zYw)、[12-28](https://www.youtube.com/watch?v=Euogs6ywvmw)）。依據是自動字幕，數字可能聽錯。
- **勢力**：10 位選烏拉曼，MisoxShiru 和 anime princess 選阿姆那姆。Sheepishly 的畫面拍到最後的稀有怪分成 3 隻、每隻各掉徵兆。MisoxShiru 在稀有度 0 時測出兩邊相差每小時 0.3 神聖石，等於沒差。Redviles 是帶稀有度測的，他沒有做稀有度 0 的對照。
- **推翻舊建議**：舊頁選阿姆那姆，根據的是 20 張。後來同一位作者的 77 張平均只有每小時 12.2 神聖石。舊頁的坑洞之主選「20% 機率多一條深淵」，沒有任何一位作者這樣選。
- **點數**：小樹共 36 個節點，扣掉起點是 35 點。17 個小節點各給 10% 前往無盡深淵的機率，合計 170%。MisoxShiru 念出同一個數字。
- **後綴的算法**：270 → 288 → 306 → 324，所以是 +7%、+13%、+20%。每張 1.4–2.8 混沌石的推算是：每小時 12 神聖石、每小時 10 張、六成能下去，等於每次下去約 2 神聖石；20 張多 1–2 次就是每張 0.1–0.2 神聖石。
- **大師**：8 位選多里亞尼。ronarray 說 20–25 混沌石的碑牌用多里亞尼，好幾顆神聖石的碑牌才用賈多。Redviles 在城市放三種不同的碑牌，配希爾妲的遠古銘文。
- **坑洞之主**：9 位選怪物效用。DropGrifter、Path of Evening 建議弱的角色選散落坑洞。KOSX_01 認為怪物效用不會帶進地底，沒有人證實。
- **開價**：交易站 2026-12-31，空白深淵碑牌 100 崇高石，帶無盡深淵後綴 7 混沌石起。這是最低開價，不是成交價。
- **沒採用**：水井之心當主要收入。Redviles 約每兩張圖一顆，Sheepishly 和 MisoxShiru 都說價格一直掉。

## 2026-12-31：探險，符文順序和城市刷法

- **新看的影片**：[Palsteron](https://www.youtube.com/watch?v=LWTuJyAirXg)（12-19，大型探險）、[UncoveringExile](https://www.youtube.com/watch?v=aATq_arDAmU)（12-28，城市加 200% 譫妄）。依據是自動字幕。加上 12-28 已看的 Fubgun、Moxsy、DEADRABB1T、MostlyHuman、BawLoch，沒有理由改 24 點的順序。
- **用官方文字修正**：UncoveringExile 說有幾個符文就有幾波。[PoE2DB](https://poe2db.tw/tw/Verisium_Remnant) 寫波數比欄位數少一，第一波就有 2 個符文。
- **符文名稱**：近身護盾那個是 Protective，官方中文是守護符文，補上 12-28 那條 ⚠️。官方只寫「間歇性的獲得維里西姆防護罩」，要貼近才打得到是 RaidRelay 說的。
- **符文順序**：UncoveringExile 列力量、奢華、誓言、時間、死亡，Palsteron 也要奢華、誓言、時間、靈魂。避開羈絆和重生只有 UncoveringExile 說，他自己註明是上個版本的經驗。
- **精算投資的分歧**：Palsteron 選掉落數量，差距「稍微好一點」。UncoveringExile 平常選力量符文，疊維里西姆守望時才選數量。
- **大師的分歧**：1.0 拿掉了賈多的遺物重抽，所以 UncoveringExile 不用賈多。efrything 用賈多的殘缺譯本和突發任務，他的 40 張是唯一有張數的紀錄。
- **碑牌開價**（交易站 2026-12-31，都剩 10 次）：額外遺物 30% 加怪物稀有度 15% 是 29 混沌石起（12,236 筆，超過一萬，只能當參考）；加稀有怪物數量 50 起；加怪物效用 15% 是 77–87（2,002 筆）。多一條符文詞綴 30% 加稀有度 14–22 崇高石（5,244 筆）；日誌 20% 加稀有度 2–3 崇高石（7,967 筆）。
- **過期的說法**：Palsteron 12-19 把冰封頭目列為值錢的後綴，今天只要 2 崇高石。值錢的說法超過一週就要重查。
- **成本對得上**：四個碑牌乘 85 混沌石，除以 10 張，每張約 2.2 神聖石；[Farm of Exile](https://farmofexile.com/poe2) 寫每張 2.0。
- **沒採用**：UncoveringExile 的每小時 50–100 神聖石，沒有張數。他說怪物效用、怪物稀有度、怪物群大小挑兩種平衡，也沒有數據。

## 2026-12-31：裂痕，32 點和刷法

- **看的影片**：[ronarray](https://www.youtube.com/watch?v=7F7ba_05P94)、[Deathboi523](https://www.youtube.com/watch?v=bYEZC6p2qaE)、[惡魔貓](https://www.youtube.com/watch?v=g4Xjo6lT9Z8)、[Allie](https://www.youtube.com/watch?v=SZzI6LFl0_w)、[Path of Evening](https://www.youtube.com/watch?v=LRpEjyt25VY)。依據是自動字幕。
- **原本只列 18 點，改成 32 點**：16 個大節點各 2 點，畫路線的工具算出來正好 32。
- **順序**：只有 Path of Evening 公布，左邊、巢穴、右邊、弗倫，最後撕開裂口。我們把要擊敗烈許的兩點放在他的右邊之後、弗倫之前，因為 ronarray、惡魔貓、Allie 都很看重撕開裂口。這是推論，沒有人比較過。
- **鎖鏈塑形**：Deathboi523、Allie、Path of Evening 選稀有怪物效用；ronarray 打稀有怪物時也選它，專刷胎贈時改選怪物群大小。
- **育種計畫**：Deathboi523、Path of Evening 選奢華；ronarray 賭大獎時選華麗；Allie 說種之前比四種在物品等級 80 的價格。
- **官方改動**：[1.0.0c 更新說明](https://pathofexile2.com/community/post/12865) 讓不穩定裂痕可以和裂痕巢穴同圖。那一頁要用瀏覽器才讀得到，這裡依據搜尋引擎收錄的內文，和惡魔貓、Path of Evening 說的一致。
- **稀有怪物的算法**：官方文字有風險時刻 2 隻、碑牌 1–2 隻、被圍攻的瓦爾克拉斯 2–5 隻。Path of Evening 說原本還有 2 隻，照這樣算 Allie 那套是 13 隻，他們實際數到 10–12 隻，所以頁面只寫「多幾隻」。地圖的稀有怪物數量加不進去，只有 Path of Evening 說。
- **實測**：[Farm of Exile 城市](https://farmofexile.com/poe2)（Deathboi523，20 張，每張成本約 8 混沌石）、裂痕據點（ImSidVicious，50 張，每張成本約 1.6 混沌石）。神聖石和催化劑價格每天變，每小時收入會差 1–2。
- **大師的分歧**：Deathboi523 用賈多；ronarray 測過，覺得賈多沒有比多里亞尼好；ImSidVicious 平常用多里亞尼，打巢裔聚落時換賈多拿血脈輔助。沒有人公布對照。
- **碑牌開價**（交易站 2026-12-31，都剩 10 次）：巢血加胎贈 3,091 筆、稀有怪物加胎贈 1,816 筆、被圍攻的瓦爾克拉斯 4 隻 8,183 筆。只要胎贈的有 54,408 筆，超過一萬，最低價只能當參考。
- **胎贈開價**（同一天）：奢華、華麗 13–17 崇高石到 1 混沌石，捆扎、圖章 1–3 崇高石。四種都超過一萬筆，最低價只能當參考。奢華物品等級 81 開 1 混沌石。
- **不能直接比的價格**：ronarray 說稀有怪物碑牌要 1–3 神聖石，那是加怪物效用的版本；我們查的是加胎贈的版本。
- **還沒驗證**：秒殺艾許和托沃會無敵、條滿之後的怪不掉東西、換界石數量 130% 多掉囊腫，都只有惡魔貓說。

## 2026-12-31：譫妄拿掉一點

- **拿掉的**：「我知道你童年的恐懼……」原本排第 4。Deathboi523 和 Allie 在裂痕影片裡都說沒點這個，也都說點了不能退。
- **價格**：用 [每日價格](../../07-economy/prices-conquerors-of-wraeclast.md) 比 13 種液態情感。最貴的三種是 1230、1023、395 崇高石，遠古版本是 61、23、47。例外是增幅液態怨恨，一般版 58，遠古版 712。
- **公式**：（1＋現有數量加成＋25%）÷（1＋現有數量加成）×（80%＋20%×遠古與一般的價格比）。假設 13 種掉得一樣多，價格比是 30%：沒有其他加成時 +7.6%，有 50% 時 +0.4%，有 100% 時 −3.2%。不算增幅液態怨恨，價格比是 6%：+1.5%、−5.2%、−8.6%。
- **不確定的地方**：真正的掉落比例沒有資料。結果很看遠古增幅液態怨恨的價格，它一週漲了 310%，再漲就要重算。拿掉的主要理由是好處小、又不能退。

## 2026-12-31：祭祀，36 點和刷法

- **看的影片**：[Fubgun](https://www.youtube.com/watch?v=YeWhDxU3HnU)、[DEADRABB1T](https://www.youtube.com/watch?v=fhqi5BogdzQ)、[Medieval Marty](https://www.youtube.com/watch?v=spiM_J9R7Nk)、[FGKorbyn21](https://www.youtube.com/watch?v=F_ETkg22j1g)。依據是自動字幕。Warlug 只看 [Farm of Exile](https://farmofexile.com/poe2) 的整理，沒看影片。
- **原本只列 20 點，改成 36 點**：18 個大節點各 2 點，畫路線的工具算出來正好 36。
- **順序**：DEADRABB1T 說貢禮先、推遲便宜的節點接著。耐心奉獻要先經過誘人提案。其他順序照解鎖條件排，是推論，沒有人比較過。
- **重振活力的獻祭**：DEADRABB1T、Medieval Marty、FGKorbyn21 選貢禮懲罰減少 50%；Fubgun、Warlug 選恩惠多 10%。Fubgun 說他的選項明顯比較好，但沒有給數字。
- **博德克給幾點**：DEADRABB1T 和 Medieval Marty 的 1.0 影片都是 3 點，PoE2DB 的輿圖頁寫 6 點。頁面採用 3 點。
- **實測**：Warlug 10 張，每張成本約 13 混沌石；FGKorbyn21 6 張，每張成本約 1.7 神聖石。用每小時除以每張，算出一張 6.0 和 7.3 分鐘。沒列出明細的收入各佔 43% 和 46%。
- **換界石的分歧**：Warlug 跑 T16；Fubgun、FGKorbyn21 賣掉 T16，只跑 T15。
- **大師**：Fubgun、FGKorbyn21、Warlug 用賈多。Medieval Marty 平常也說賈多，角色不穩時換多里亞尼。
- **碑牌開價**（交易站 2026-12-31，都剩 10 次）：重骰 3 次 2,211 筆、2 次 4,184 筆、預兆加重骰便宜 4,840 筆、重骰加推遲便宜 5,288 筆。信仰的自由 25,322 筆、只要預兆的 28,993 筆，超過一萬，最低價只能當參考。
- **國王首級的差價**：覲見國王從 2026-12-24 的 0.70 神聖石跌到 0.46，國王首級從 1.60 漲到 3.69。PoE2DB 的輿圖頁寫擊殺會掉，DEADRABB1T 的「140% 就有 40% 掉第二個」也表示第一個一定掉。Medieval Marty 只說「可能掉」。

## 2026-12-31：譫妄，30 點和刷法

- **看的影片**：[Ronarray](https://www.youtube.com/watch?v=Y0M3px6GkQQ)（12-29）、[BawLoch](https://www.youtube.com/watch?v=mIKmBpnE2-I)（12-27）、[Retro Gaming](https://www.youtube.com/watch?v=L-w98HvdHNA)（12-25）。依據是自動字幕。文字攻略是 [Maxroll](https://maxroll.gg/poe2/currency/delirium-boss-rush)（12-27 更新）。
- **原本只列 10 個節點，改成全部 15 個，共 30 點**。漏掉的有「這就是你的能耐嗎？！」，它讓增幅碎片多 50%，正好配合 BawLoch 說的藍色碎片。「來吧！面對我！」不用解鎖，從第 9 個移到第 2 個。
- **順序是我們排的**：依據是解鎖條件和連線，沒有作者公布順序。
- **藍色碎片最多三層**：只有 BawLoch 說，他自己也說需要別人再測。官方說明只寫增幅碎片會為稀有譫妄怪物增加詞綴，沒寫上限。
- **「我知道你童年的恐懼……」**：BawLoch 算 100 個變成 125 個，其中 25 個是遠古，所以剩下的一般版還是 100 個。這只在沒有別的數量加成時成立，其他情況看上面「譫妄拿掉一點」那一節。因為全部點滿的作者有四個，這個節點改成放最後，不再寫不要點。
- **「我不再孤身一人！」**：BawLoch 說魂靈現在不會生出碎片，懷疑被關掉。更新公告沒有寫。放倒數第二個。
- **Retro Gaming 的收入怎麼算的**：他報的情感 1.4＋1.3＋4.6＋9.7＋20，加斷片 6.1，共 43 神聖石，除以 40 張約 1.1。照 12-31 的價格重算約 29 神聖石，一張約 0.7。裡面有兩場幻像異界的東西。
- **便宜版和貴的版本**：三個 44 混沌石的碑牌攤 10 張，每張 0.84 神聖石；兩個 5 混沌石加一個 2 混沌石，每張 0.08。差 0.76 神聖石，等於 21–23 個斷片。貴的那三個只多一個頭目詞綴和兩個斷片詞綴，估計多掉約 15 個斷片和一點情感，所以寫先用便宜版。這是估算，沒有人對照過。
- **還在測的**：BawLoch 用增加譫妄程度的碑牌加一個深淵碑牌，10 張每張約賺 4 神聖石。樣本太小，沒有寫進攻略。
- **碑牌開價**（交易站 2026-12-31，都剩 10 次）：頭目 13,800 筆、斷片 27,222 筆，超過一萬，最低價只能當參考。頭目加斷片 2,319 筆，鏡之碎片加頭目 923 筆，鏡之碎片加破裂之鏡只有 36 筆，3–5 神聖石。

## 2026-12-31：瓦爾神廟，36 點和刷法

- **看的影片**：[looozakTV](https://www.youtube.com/watch?v=2PWalGfy3TI)（12-19，波蘭文）、[Spud](https://www.youtube.com/watch?v=SF7XqhG5gxo)（12-17）、[Fervor](https://www.youtube.com/watch?v=zb72SzlgBQA)（12-18）、[Master T](https://www.youtube.com/watch?v=XrggPPkeynk)（12-23）、[DEADRABB1T](https://www.youtube.com/watch?v=Cy7vtOpdEg4)（12-27）。依據是自動字幕。
- **原本只列 10 個節點，改成全部 18 個，共 36 點**。每個大節點前面有一個不穩定減少 1% 的小節點。
- **順序**：looozakTV 和 Spud 先點區域等級 +1。Master T 說阿茲里的資產和帝國財富最重要，接著點聖徽，再點額外限制房間。第一次打贏阿茲里前，他只放得下約 8 點，所以第一段排 8 點。第三段的順序是我們排的，沒有作者公布。
- **阿茲里的資產選神廟通貨**：looozakTV、Master T、DEADRABB1T 都這樣選，Spud 也說要拿額外神廟通貨。
- **額外水晶的碑牌**：三個便宜碑牌 10 張圖約 30 座瓦爾烽塔。10% 的三個多 30%，約 9 顆；賈多的殘缺譯本平均再加 20%，約 11 顆。11 顆不到 2 趟，兩趟才打贏一次阿茲里。三個 34 混沌石，照 1 混沌石 0.0635 神聖石算，是 6.5 神聖石。DEADRABB1T 說值得，但他自己用便宜的；Fervor 和 looozakTV 有用。
- **兩個頭目同一趟打**：Master T 說千萬不要。DEADRABB1T 說打一個或兩個都一樣，Spud 說多打建築師不會多拆房間。沒有人公布對照。
- **不穩定怎麼挑房間**：looozakTV 說長串會整串消失，也說自己不確定算法。Spud 說它先拆尾端。頁面只寫不要接成一長串。
- **打贏阿茲里前死掉**：Master T 覺得死過一次獎勵會變少，他自己說只是感覺，沒有寫進攻略。
- **手術病房**：Master T 說重複使用的漏洞已經修掉，DEADRABB1T 說階級 3 或 4 才能換肢體。
- **Fervor 的收入**：自稱每小時 30–40 神聖石，影片只展示一趟，算出約 4。他說 10 張圖收滿水晶要 45–60 分鐘，影片那一趟約 6 分鐘，10 趟再加約 60 分鐘。40 神聖石除以約 2 小時，所以頁面寫約 20，這是我們估的。
- **碑牌開價**（交易站 2026-12-31，都剩 10 次）：10% 有 2,542 筆。5% 有 21,966 筆，13 混沌石；不挑詞綴的超過 10 萬筆，10 崇高石。後兩個超過一萬，最低價只能當參考。
- **沒採用**：guides-factory 的收入數字來自 0.5 版影片。
- **房間的英文名**：皇室通道室 Royal Access Chamber、奇夏拉的密庫 Kishara's Vault、手術病房 Surgeon's Ward（影片叫 Flesh Surgeon）、青銅工坊 Bronzeworks（影片叫 Smithy）、工作坊 Workshop（影片也叫 Golem Works）、發電機房 Dynamo（影片叫 Generator）。依據 [PoE2DB 的圖示表](../../90-reference/poe2db/Incursion.md)。

## 2026-12-31：主樹順序和大師

- **看的影片**：Ronarray 的 [主樹](https://www.youtube.com/watch?v=Pn2Xbouuyz4)（12-17）和 [開季賺錢](https://www.youtube.com/watch?v=fyya0-rJvsE)（12-15）、[Rhykker 的終局入門](https://www.youtube.com/watch?v=Q2S9Kqtg538)（12-22，GGG 贊助）。依據是自動字幕。
- **換界石先點**：Ronarray 和 Rhykker 都先拿三個億萬年節點，和 Domistae、Outputlag 一樣。用天賦樹的連線算，三個都拿最少 9 點，全部沒有門檻。所以把億萬年的宰制從第 23 點移到第 6 點。六個換界石節點原本在第 23 點拿完，現在是第 19 點。
- **先行者勢力和先行者尖塔往前移**：從第 31、34 點移到第 22、26 點。Rhykker 把這兩點排在最前面，但他沒提到要先打完燃燒豐碑。
- **「一張約 2 點」怎麼算**：每張帶圖示的地圖 50% 機率再送一張，1 + 0.5 + 0.25 …… 加起來是 2。前提是送的那張你還沒打過，也真的去打。
- **多選一**：Ronarray 說強了選怪物效用，還不夠強就選稀有度，因為稀有度不會讓怪物變強。前途旅程的稀有度對整張圖有效。頁面原本漏了這個選項，寫成怪物群大小。
- **先行者的歷史**：Ronarray 和惡魔貓都說多放一枚碑牌不值得。但刷探險、裂痕、祭祀的作者在城市會用，所以頁面分開寫。
- **背包裡要有東西**：Ronarray 說裂痕石和覲見國王放在背包，輿圖才會出現能打開頭目的標記。他算的利潤是 12-15 的價格，沒有採用。
- **大師的比較**：遠古銘文是每種碑牌 8%，三種就是 24%。殘缺譯本是 0–40% 隨機，平均 20%。這是照官方數字算的，沒有人公布實測。

## 2027-01-02：深淵碑牌的詞綴，14 位作者

- **範圍**：2026-12-26 到 2027-01-02 上傳的影片，讀逐字稿裡講碑牌的段落。
- **要無盡深淵後綴的 9 位**：[ChibaTTV](https://www.youtube.com/watch?v=ss70GkCtVsE)、[라그나게임채널](https://www.youtube.com/watch?v=9fji7N4jSP4)、[Main Quest](https://www.youtube.com/watch?v=GWCHpWT7UR0)、[Path of Evening](https://www.youtube.com/watch?v=V6DEp4Mit2I)、[soul_gaming](https://www.youtube.com/watch?v=r8GiRu8EZrE)、[Yonjitsu](https://www.youtube.com/watch?v=SFl6C4XDnxk)、[ThienDi](https://www.youtube.com/watch?v=FD-kXqsij1U)、[Joker Khrono](https://www.youtube.com/watch?v=r2JPNUi6RDw)、[POEGuy](https://www.youtube.com/watch?v=sMqhhyvuVV4)。ChibaTTV 自己說兩個只多 13%，一個最多付 1 神聖石。
- **說不值得的 2 位**：[ImSidVicious](https://www.youtube.com/watch?v=B8Evwdcj9AY) 每 10 張一組，帶這個後綴下去 1–3 次，不帶是 0–5 次。[MisoxShiru](https://www.youtube.com/watch?v=Euogs6ywvmw) 的算式和攻略頁的表相同。
- **要額外稀有怪物的 6 位**：ImSidVicious、라그나게임채널、Path of Evening、[SeppyPoE](https://www.youtube.com/watch?v=trtqv876lvI)、[Anvil](https://www.youtube.com/watch?v=Rz_5-kVg7IA)、[Allie](https://www.youtube.com/watch?v=3Kz9FDV0OX8)。
- **要每關一個坑洞加效用的 6 位**：ImSidVicious、라그나게임채널、Path of Evening、SeppyPoE、Allie、POEGuy。「和坑洞之主相加」是라그나게임채널和 Allie 的說法；SeppyPoE 覺得兩者的上限分開算，但他自己說沒有把握。⚠️待遊戲內驗證。
- **改掉的舊建議**：碑牌頁原本推褻瀆通貨後綴。這次只有 Path of Evening 提到它，ImSidVicious 測過說沒感覺，所以換成怪物稀有度。
- **沒採用**：SeppyPoE 的收入（只刷 2 張）、Anvil 的每小時 58 神聖石（只刷 1 小時，含一顆光明之兆）。

## 2027-01-03：深淵和出海的大師

- **深淵用多里亞尼的 11 位**：ronarray、MisoxShiru、POEGuy、DropGrifter、Path of Evening、Allie（以上影片在前面幾段）、[INEDEVKA](https://www.youtube.com/watch?v=C3Kh6a1_D7U)、[Exile Profit](https://www.youtube.com/watch?v=ifZ50g5asXI)、[Yayi](https://www.youtube.com/watch?v=NN8Y7Jrk9Uc)、[Fubgun](https://www.youtube.com/watch?v=uDnH7tmRPMw)，和 Redviles 衝地底的那一套。依據是自動字幕和影片說明。
- **改掉的舊建議**：深淵原本沒選解除安全鎖。Path of Evening、Allie、POEGuy、DropGrifter、INEDEVKA、Exile Profit 和 [poe2tools](https://poe2tools.net/en/atlas/abyss/)（12-31，1.0.1）都選。官方關鍵字「照耀」是區域怪物等級 +1，和輻照碑牌相同。
- **貴碑牌要不要換賈多**：ronarray 說要，[惡魔貓](https://devilcatpoe.com/leagues/abyss-juicy-1-0) 說三個碑牌都有四條好詞綴才要。POEGuy 說賈多對下去的機率影響很小；Fubgun 說多 1 條隨機詞綴不吃那 40%。碑牌詞綴進不了地底，所以衝地底不換是我們的判斷。
- **地面寶箱**：[Maxroll](https://maxroll.gg/poe2/currency/abyssal-chest-farming)（12-31）用賈多，因為「多 4 條深淵」的機率會跟著變高。poe2tools 的寶箱配置用多里亞尼。兩邊都沒有對照。
- **不同種的碑牌**：[Maxroll](https://maxroll.gg/poe2/currency/200-delirium-abyss-farming-strategy)（12-31）和 Redviles 用希爾妲。Redviles 在已淨化的地圖改用賈多。
- **出海**：Fubgun、Palsteron、[efrything 的 67 張](https://farmofexile.com/poe2/article/juiced-grand-expedition-farm)、[poe2tools](https://poe2tools.net/en/atlas/expedition/)、[gamerch](https://gamerch.com/poe2/896944?hl=zh-TW) 都用多里亞尼，賈多是打不動時的退路。UncoveringExile 確認 1.0 拿掉了賈多的遺物重抽；Fubgun 在 [7 月](https://www.youtube.com/watch?v=7WqPIdTeYiY) 和 [9 月](https://www.youtube.com/watch?v=LOCSAtbunho) 的影片用賈多，就是為了它。
- **開寶箱不選演化壓力**：官方文字是「怪物掉落的物品稀有度」。poe2tools 有選它，我們照官方文字不選。
- **沒找到**：出海途中的普通地圖該用誰，沒有作者談。Reddit 擋住搜尋，沒有讀到討論串。

## 還沒確定

- 5 個特殊節點的取得方式。
- 坑洞之主的怪物效用會不會帶進無盡深淵。
- 物品稀有度讓徵兆多掉多少。
