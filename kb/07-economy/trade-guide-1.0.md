<!-- meta: updated=2026-12-24; version=1.0.1; time=5 分鐘; for=第一次在國際服買裝，或想知道英文介面怎麼搜的人 -->

# 國際服買裝指南

現在買東西幾乎不用跟人說話。裝備走 **即時直購**，賣家不在線也能買；通貨走 **通貨交易所**，掛單自動成交。這頁教你怎麼找到對的東西、不多付錢。

> [!KEY] 記住這三件事
> 1. **可堆疊的東西一律用通貨交易所**：通貨、符文、精髓、催化劑、碎片、未切割寶石，還有族裔輔助。族裔輔助在市集搜「即時直購」是 0 筆。
> 2. **裝備、珠寶、換界石、碑牌用市集**，狀態選「即時直購 (Instant Buyout)」。
> 3. **付錢前再看一次數字和通貨圖示。** 崇高石和神聖石差 <!--p:@div-->376<!--/p--> 倍。

## 兩個地方，買不同的東西

| | 通貨交易所 | 市集 |
| --- | --- | --- |
| **買什麼** | 所有可堆疊物品 | 裝備、珠寶、換界石、碑牌、寶石 |
| **在哪裡** | 城鎮或藏身處找 **安潔 (Ange)** | 遊戲內按 <kbd>/</kbd>，或開 [官方交易站](https://pathofexile2.com/trade) |
| **賣家要在線嗎** | 不用，自動撮合 | 即時直購不用；「面交」要 |
| **額外費用** | 每張單付一點金幣 | 買家付金幣手續費，好東西可能要兩萬以上 |

## 買一件裝備，五步

<!-- steps -->
1. **選對聯盟。** 左上角要是 `Conquerors of Wraeclast`。`Standard` 是標準服，另一個經濟圈，價格不能參考。
2. **先縮小範圍。** 傳奇直接打名字；稀有裝備選部位，再設 **等級需求上限**，免得買到還不能穿的。
3. **狀態選「即時直購」。** 價格單位選崇高石或神聖石，奇怪的通貨標價就不會排到最前面。
4. **加兩到三條詞綴。** 下限比你想要的低一點，例如想要 30% 移動速度就填 25。結果在 10–40 筆之間最準。
5. **按「傳送到藏身處」。** 你會站在賣家的商人前面，物品有紫色外框。**先指著它看價格**，再付款。

> [!TIP] 抗性用「總計」來搜
> 三種抗性分開搜會漏掉很多好東西。改用虛擬詞綴 `+#% total Elemental Resistance`，把火、冰、電加在一起算。生命和能量護盾也有同樣的總計詞綴。

> [!TIP] 已經有類似的裝備
> 指著身上或倉庫裡的東西按 <kbd>Shift</kbd> + <kbd>Alt</kbd> + 左鍵，市集會自動帶入它的詞綴，再把數字往上調，就是在找升級。

## 不要踩的坑

| 狀況 | 怎麼判斷 | 怎麼做 |
| --- | --- | --- |
| **釣魚價** | 只有一兩筆特別便宜，或只能面交、密了不回 | 看第 5–10 筆的價格才是行情；只買即時直購 |
| **傳送後漲價** | 跳出「價格與你前來時不同」的提示 | 重新看數字和通貨，不對就離開 |
| **已汙染 (Corrupted)** | 物品底部紅字 | 不能再用一般通貨改造、也不能提升品質、加孔或塗油；但 **符文還是能換**。要塗油的項鍊只買未汙染的。不打算改就沒關係，通常便宜很多 |
| **能力值不夠** | 需求寫在名稱下方 | 先算自己的力量、敏捷、智慧，缺的話要另外補 |
| **同名傳奇價差很大** | 詞綴的數值範圍很廣 | 看價格最高的幾筆多了什麼，例如 100% 的滅世弓和 85% 的傷害差很多 |
| **金幣不夠** | 頁面會寫金幣手續費 | 進輿圖後手續費明顯變高，身上留幾萬金幣 |

## 英文介面對照

<!-- tabs: trade-words -->
<!-- tab: 常用詞綴 -->

交易站可以直接貼右邊的英文搜尋。

<!-- compact -->
| 想找 | 英文詞綴 |
| --- | --- |
| 最大生命（總計） | `+# total maximum Life` |
| 元素抗性（總計） | `+#% total Elemental Resistance` |
| 全能力（總計） | `+# total to all Attributes` |
| 能量護盾（總計） | `+# total maximum Energy Shield` |
| 混沌抗性 | `#% to Chaos Resistance` |
| 移動速度 | `#% increased Movement Speed` |
| 精魂 | `# to Spirit` |
| 物品稀有度 | `#% increased Rarity of Items found` |
| 攻擊速度 | `#% increased Attack Speed` |
| 暴擊率 | `#% increased Critical Hit Chance` |
| 暴擊傷害 | `#% increased Critical Damage Bonus` |
| 投射物技能等級 | `# to Level of all Projectile Skills` |
| 召喚物技能等級 | `# to Level of all Minion Skills` |
| 陷阱技能等級 | `# to Level of all Trap Skills` |
| 冷卻恢復 | `#% increased Cooldown Recovery Rate` |
| 擊殺回魔 | `Gain # Mana per enemy killed` |
| 護符欄位 | `Has # Charm Slot` |
| 還有空前綴／空後綴 | `# Empty Prefix Modifiers`、`# Empty Suffix Modifiers` |

其他詞綴在這個專案裡用 `node tools/cli.mjs stat "中文詞綴"` 查得到官方英文。

<!-- tab: 聊天縮寫 -->

<!-- compact -->
| 縮寫 | 意思 |
| --- | --- |
| `ex` | 崇高石 (Exalted Orb) |
| `div` | 神聖石 (Divine Orb) |
| `c`、`chaos` | 混沌石 (Chaos Orb) |
| `alch` | 點金石 (Orb of Alchemy) |
| `vaal` | 瓦爾寶珠 (Vaal Orb) |
| `annul` | 無效石 (Orb of Annulment) |
| `ilvl` | 物品等級，決定能出現哪些詞綴 |
| `t1`、`t2` | 頂階、次階詞綴 |
| `WTB`／`WTS` | 收購／出售 |
| `ho` | 藏身處 |
| `sec`、`in map` | 等一下、正在打地圖 |
| `ty`、`gl` | 謝謝、祝好運 |

<!-- /tabs -->

想讓交易站直接顯示中文，看 [工具與擴充套件](plugins-and-tools-1.0.md#交易站中文化)。

## 換通貨怎麼換比較好

- **先看行情再掛單。** 選好兩種通貨，在比例上按住 <kbd>Alt</kbd>，會看到其他人的掛單。
- **不急就掛好一點的比例。** 掛單會留著，成交後到安潔那裡領。
- **大筆存成神聖石。** 價格漲跌比零散通貨小，倉庫也省空間。
- 目前的價格在 [國際服物價表](prices-conquerors-of-wraeclast.md)，1 神聖 = <!--p:@div-->376<!--/p--> 崇高（<!--p:@date-->2026-12-30<!--/p--> 快照）。

## 要賣東西

定價、上架和商人倉庫頁的用法都在 [撿什麼、怎麼賣](../05-endgame/loot-and-selling-1.0.md)。一句話版本：可堆疊的丟通貨交易所，裝備放進商人倉庫頁，參考最便宜的 5–10 筆定價。

<!-- details: 用這個專案的指令查價、產生搜尋連結 -->

需要在電腦上打開這個專案的資料夾，執行 Node 指令。中文名稱和詞綴會自動轉成交易站的英文代號。

```powershell 查價格
node tools/cli.mjs price 神聖石
```

```powershell 產生搜尋連結，加 --live 會直接列出最便宜的幾筆
node tools/cli.mjs trade 紅玉戒指 --stat "火焰抗性>=20" --max-price 50
```

```powershell 查詞綴的官方英文與代號
node tools/cli.mjs stat "移動速度"
```

```powershell 更新行情
node tools/cli.mjs economy
```

<!-- /details -->

## 資料來源

市集與通貨交易所的操作參考 [Outputlag 查價指南](https://outputlag.com/guides/path-of-exile-2-price-check-trade-site-exiled-exchange-2/) 與 [Almost 賣裝指南](https://almost.trade/articles/how-to-sell-items-in-poe2)。詞綴的英文取自官方交易站資料。汙染物品可以更換符文見 [poe2wiki Corrupted](https://poe2wiki.net/wiki/Corrupted) 與 [Item socket](https://poe2wiki.net/wiki/Item_socket)。
