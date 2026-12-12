# 國際服繁中玩家交易與查價完全指南

在國際服 (`www.pathofexile.com/trade2`) 使用繁體中文客戶端遊玩時，最大的痛點是「遊戲內顯示繁中，但國際服交易站與 poe.ninja 是英文」。這份指南與本專案的 CLI 工具就是為了徹底解決這個問題。

---

## 1. 本專案即時查價與交易工具

### 查物價（支援繁中或英文）
```powershell
# 先更新最新行情（poe.ninja Currency Exchange）
node tools/cli.mjs economy

# 查詢單一通貨／符文／精髓／未切割寶石／血統輔助價格
node tools/cli.mjs price 神聖石
node tools/cli.mjs price 崇高石
node tools/cli.mjs price 混沌石
```
完整物價表會自動更新在：[Conquerors of Wraeclast 最新物價表](prices-conquerors-of-wraeclast.md)

### 用繁中搜尋國際服官方交易站
```powershell
# 只產生可直接點擊的國際服交易站網址（自動把繁中名稱與詞綴轉成英文 Trade ID）
node tools/cli.mjs trade 源於永恆 --stat "火焰抗性>=20" --max-price 50

# 加上 --live 直接從國際服 API 抓取最低價前 10 筆
node tools/cli.mjs trade 神聖石 --live --limit 5

# 只查特定詞綴的官方 Trade ID
node tools/cli.mjs stat "移動速度"
node tools/cli.mjs stat "最大生命"
```

---

## 2. 推薦搭配的遊戲內外掛與瀏覽器套件

1. **Exiled Exchange 2 (遊戲內查價浮動視窗):**
   - GitHub: https://github.com/Kvan7/Exiled-Exchange-2
   - 原生支援繁體中文 (`cmn-Hant`)，遊戲中對裝備按 `Ctrl+D` 即可直接查國際服即時物價。
2. **Poe Market Zh (瀏覽器擴充功能):**
   - 在 `pathofexile.com/trade2` 網頁上直接提供繁中／英文雙語詞綴篩選器與搜尋結果翻譯。
3. **遊戲內貨幣交易所 (Currency Exchange — NPC 艾瓦 Alva / 芬恩 Finn):**
   - 通貨、符文、精髓、催化劑、碎片、未切割寶石等可堆疊物品，**強烈建議優先用遊戲內貨幣交易所即時撮合**，免密語免等賣家。

---

## 3. 國際服常見交易英文縮寫對照

| 英文縮寫 | 意思 | 繁中對照 |
| --- | --- | --- |
| `ex` | Exalted Orb | 崇高石（PoE2 常用基礎計價單位） |
| `div` / `d` | Divine Orb | 神聖石（高價裝備計價單位） |
| `c` | Chaos Orb | 混沌石 |
| `alch` | Orb of Alchemy | 點金石 |
| `vaal` | Vaal Orb | 瓦爾寶珠 |
| `ilvl` | Item Level | 物品等級 |
| `t1` / `t2` | Tier 1 / Tier 2 Mod | 頂階／次階詞綴 |
| `corrupted` / `krangled` | Corrupted Item | 已腐化（不可再改造） |
| `WTB` / `WTS` | Want to Buy / Want to Sell | 收購 / 出售 |
| `ty` / `t4t` / `gl` | Thank you / Thanks for trade / Good luck | 謝謝交易／祝好運 |
| `sec` / `in map` | Wait a second / In a map | 稍等一下／正在刷圖中 |
| `sold` | Already sold | 已售出 |
| `ho` | Hideout | 藏身處 |
