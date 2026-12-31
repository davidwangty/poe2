# Path of Exile 2 (流亡黯道 2) 個人知識庫與工具箱

專為 **國際服 (International Server) + 繁體中文介面 (Traditional Chinese)** 玩家打造的 PoE2 1.0 知識庫、雙語詞典與即時查價／交易輔助工具。

- **目前賽季 (Current League):** `Conquerors of Wraeclast`（瓦爾克拉斯征服者，Patch 1.0.0）
- **伺服器 / 語系:** 國際服 (`www.pathofexile.com`) + 遊戲內繁體中文
- **執行環境:** Node.js >= 22（零外部相依套件，開箱即用）

---

## 快速開始 Quick Start

> Windows PowerShell 提示：若系統限制執行 `npm.ps1`，請使用 `npm.cmd run ...` 或直接執行 `node tools/cli.mjs ...`。

```powershell
# 1. 同步所有最新線上資料（官方 Trade2 中英詞典、Exiled-Exchange-2、PoE2DB、天賦樹、poe.ninja 行情與流派）
node tools/cli.mjs sync-all

# 2. 更新即時物價行情（poe.ninja Currency Exchange）
node tools/cli.mjs economy

# 3. 查詢物品／通貨即時價格（支援繁中或英文）
node tools/cli.mjs price 神聖石
node tools/cli.mjs price Divine

# 4. 雙語搜尋技能、傳奇、基底、詞綴（離線秒查）
node tools/cli.mjs search 冰霜
node tools/cli.mjs stat 最大生命
node tools/cli.mjs passive Tailwind

# 5. 用繁體中文產生「國際服官方交易站」搜尋網址（加 --live 可直接抓最低價列表）
node tools/cli.mjs trade 源於永恆 --stat "火焰抗性>=20"
node tools/cli.mjs trade 神聖石 --live --limit 5

# 6. 匯入 PoB2 流派（支援 pobb.in 網址或匯出碼，自動翻譯成繁中 Markdown 筆記）
node tools/cli.mjs pob-import https://pobb.in/你的代碼 --name my-starter

# 7. 抓取任意 PoE2DB 頁面（繁中 + 英文對照）存入參考庫
node tools/cli.mjs web-fetch Contagion

# 8. 由 Markdown 產生整個網站，並跑完所有檢查（只印出有問題的地方）
node tools/dev/check.mjs

# 9. 一次查好寶石、傳奇、符文、天賦或關鍵字的官方說明和價格
node tools/dev/look.mjs "Multishot II" 武裝力量 巨熊魔偶
node tools/dev/look.mjs --text "移動速度" --type affix --tag boots
```

---

## 目錄結構 Directory Structure

```text
poe2/
├── config.json           # 預設賽季、伺服器與語系設定
├── kb/                   # 繁體中文知識庫（附雙語關鍵詞）
│   ├── README.md         # 知識庫總目錄
│   ├── 01-patch-1.0/     # 1.0 瓦爾克拉斯征服者賽季機制與改版重點
│   ├── 02-classes/       # 10 大職業與 27 個昇華（由官方天賦樹自動同步）
│   ├── 03-campaign/      # 第 1–6 章劇情攻略與永久獎勵檢查清單
│   ├── 04-mechanics/     # 核心戰鬥機制、精魂、防禦與工藝系統
│   ├── 05-endgame/       # 異界輿圖、換界石、先驅石碑與終局頭目
│   ├── 06-builds/        # 熱門流派統計（poe.ninja）與匯入的 PoB2 流派筆記
│   ├── 07-economy/       # 國際服交易指南與即時物價表
│   ├── 08-glossary/      # 自動產生的繁中↔英文對照表（傳奇／寶石／基底／通貨）
│   └── 90-reference/     # 從 PoE2DB 抓取的原始雙語參考頁
├── calc/                 # 攻略數字的計算程式、輸入和結果：任何人都能重算（calc/README.md）
├── data/                 # 結構化 JSON 資料庫（詞典、天賦樹、物價快照）
├── tools/                # Node.js 網路抓取與查詢 CLI 工具（dev/ 是維護用的查詢、檢查、截圖、發佈和 token 報表）
└── tests/                # 離線自我測試
```

## 驗證攻略的數字 Verify the numbers

攻略的傷害和有效生命都能自己重算。做法、限制和回報方式：[calc/README.md](calc/README.md)。

```powershell
node calc/verify-codes.mjs   # 公開的 PoB 代碼，和頁面上的數字比
node calc/run.mjs            # 每篇攻略的升級表，和存下來的結果比
```

## 資料來源 Data Sources

- **GGG 官方 Trade2 API** (`pathofexile.com` + `pathofexile.tw`)：精確對齊 ID 的中英詞綴、通貨與聯盟清單
- **Exiled-Exchange-2 (`cmn-Hant`)**：繁中 ↔ 英文傳奇、寶石、基底與詞綴匹配資料庫
- **PoE2DB (`poe2db.tw/tw` & `/us`)**：繁中／英文技能、輔助、精魂、昇華與任務資料
- **GGG 官方天賦樹匯出 (`grindinggear/poe2-skilltree-export`)**：職業、核心天賦 (Keystone)、核心大點 (Notable) 與昇華節點
- **poe.ninja PoE2 API**：國際服 Currency Exchange 即時行情與流派佔比

> 註：`poe2wiki.net` 啟用了反爬蟲驗證（Anubis PoW），因此本工具組不自動抓取該站，改以 PoE2DB 與官方 API 為主。
