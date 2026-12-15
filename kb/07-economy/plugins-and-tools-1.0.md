# PoE2 1.0 國際服繁中必備插件與工具懶人包 (Plugins & Tools Guide)

> 適用版本：**Patch 1.0.0 — Conquerors of Wraeclast（瓦爾克拉斯征服者）** · 國際服 + 繁體中文客戶端  
> 整理重點：**遊戲內即時查價（`Ctrl + D` / `Ctrl + Alt + C`）**、**國際服市集網頁繁體中文化**、流派模擬器與必備資料庫，全部為開源／社群主流安全工具。

---

## 一、新手 3 分鐘「黃金組合」推薦（裝這 3 個就夠了）

| 需求 | 首選工具 | 一句話特色 |
| --- | --- | --- |
| **遊戲內查價** | **Exiled Exchange 2 (EE2)** | 滑鼠指著裝備按快捷鍵，直接彈出國際服即時行情，免裝 Overwolf |
| **市集繁體中文化** | **poe-market-zh** 或 **PoeXD**（二選一） | 讓英文國際服市集直接變成繁體中文，支援中英混搜（PoeXD 另附雙欄與盯盤） |
| **掉落物過濾** | **NeverSink 1.0 篩選器** | 高亮貴重通貨與基底，直接到[首頁](../../index.html)下載各流派專屬 `.filter` |

---

## 二、遊戲內即時查價插件（懸停按快捷鍵直接查價）

### 1. Exiled Exchange 2 (EE2) ★最推薦
PoE1 經典查價神器 *Awakened PoE Trade* 的 PoE2 繼承版，由 Kvan7 維護，開源、輕量、**不需要安裝 Overwolf**。

- **下載位置 (GitHub Releases)：** `https://github.com/Kvan7/Exiled-Exchange-2/releases`
- **繁中社群修正版（若遇極少數新詞綴未識別可搜尋）：** `Exiled-Exchange-2-zh-TW`
- **常用快捷鍵：**
  - `Ctrl + D`：滑鼠停在裝備／通貨上按下，立即彈出查價浮動視窗（底層自動呼叫遊戲內建的 `Ctrl + Alt + C` 複製進階詞綴）。
  - `Shift + Space`：開啟工具列（可自訂快速回藏身處 `/hideout`、退出隊伍等按鈕）。
- **想改成 `Ctrl + Alt + C` 直接查價？**
  - PoE2 遊戲內建 `Ctrl + Alt + C` 是「複製物品完整進階資訊（含 T 階與數值區間）」。
  - 在 EE2 系統匣圖示點右鍵 → **Settings（設定）→ Hotkeys（熱鍵）**，把 `Price check` 快捷鍵改成你順手的按鍵即可（預設 `Ctrl + D` 最不卡手，也避免跟純複製功能打架）。

### 2. Sidekick（開源替代方案＋換界石檢查）
如果你偏好更現代化的介面，或刷異界時想快速檢查換界石（Waystone）有沒有會害死自己的危險詞綴，可以選用 Sidekick。

- **官網下載：** `https://sidekick-poe.github.io/`
- **GitHub：** `https://github.com/Sidekick-Poe/Sidekick`
- **核心功能：**
  - 同樣支援 `Ctrl + D` 遊戲內懸停查價（讀取 `Ctrl + Alt + C` 進階資訊）。
  - 內建 **換界石 (Waystone) 危險詞綴檢查**，一鍵標紅不能打的詞綴。
  - 內建常用聊天指令快捷鍵（回藏身處、離隊等）。

### ⚠️ 查價插件沒反應？90% 都是這 3 個設定沒調
1. **遊戲顯示模式不能選「獨佔全螢幕」**：必須到遊戲內 `ESC → 選項 → 圖形 → 顯示模式` 改為 **「視窗化全螢幕 (Windowed Fullscreen)」** 或 **「視窗化 (Windowed)」**，否則查價浮動視窗會被遊戲畫面擋住。
2. **權限必須一致**：如果 PoE2 是以系統管理員權限啟動，查價工具也必須對捷徑點右鍵 → **「以系統管理員身分執行」**，否則 Windows 會阻擋熱鍵監聽。
3. **確認聯盟名稱與語言**：首次啟動 EE2 / Sidekick 時，進設定確認聯盟為 **`Conquerors of Wraeclast`**，語言選擇對應的 **繁體中文 (`cmn-Hant`)**。

---

## 三、國際服市集網頁「繁體中文化」瀏覽器擴充

在瀏覽器開啟國際服官方市集（`https://www.pathofexile.com/trade2/`）時，裝以下**任一款**就能直接看繁體中文詞綴並用中文搜尋：

### 1. poe-market-zh（PoE Market Zh）★純淨繁中首選
由台灣開發者（熊少愆）維護，介面乾淨、穩定，專注於把國際服交易站完整翻成**台服官方繁體中文**。

- **Chrome 線上應用程式商店：** `https://chromewebstore.google.com/detail/poe-market-zh/ipnmbepaghlkapopikbpcchblhfkieed`
- **GitHub：** `https://github.com/Hsiung-Shao/poe-market-zh`
- **特色：**
  - 完整翻譯國際服市集介面、詞綴篩選器與搜尋結果，支援**中英混搜**與雙語對照。
  - 內建**兩層資料夾書籤側邊欄**，常用配裝搜尋條件可以直接存成書籤（依聯盟獨立記憶）。
  - 可選配開啟 `pobb.in` 與 `poe.ninja` 頁面的繁體中文化。

### 2. PoeXD（PoE 1 & 2 市集全家桶）★進階掃貨／盯盤首選
巴哈姆特討論度極高的全功能開源市集強化套件，適合中後期頻繁買賣裝、盯低價（Live Search）的玩家。

- **GitHub：** `https://github.com/yehshune/PoeXD-Extension`
- **官方完整教學：** `https://yehshune.github.io/poexd/`
- **安裝方式：** Chrome Web Store / Edge 附加元件搜尋 **`PoeXD`** 安裝，或從 GitHub 手動載入。
- **特色：**
  - 支援繁簡中文與中英並列對照。
  - **寬螢幕雙欄排版**：左邊調詞綴、右邊即時看搜尋結果，不用一直上下捲動。
  - **Live Search 主控台**：把多個即時盯盤集中到單一分頁，具備斷線自動重連與防休眠機制。
  - **進階工具**：T 階快捷篩選、找相似裝備、PoE2 符文覆寫試算、匯入 PoB 產生一鍵購物清單。

### 3. PoE2 Trade Zh（編年史系）
- **GitHub：** `https://github.com/Chuanhsing/poe2-trade-zh`
- 結合編年史翻譯資料，適合習慣從 GitHub 下載 ZIP 透過 `chrome://extensions/`（開啟開發人員模式 → 載入未封裝項目）手動管理的玩家。

### ⚠️ 市集擴充套件避坑提醒
- **請只啟用一款中文化擴充**：同時開 `poe-market-zh` 與 `PoeXD` 會互相搶改網頁元素，造成翻譯錯亂或卡頓。
- **網址一定要有 `www.`**：請使用 `https://www.pathofexile.com/trade2/`，若漏掉 `www.` 部分腳本可能不會觸發。
- **新賽季剛開若沒翻譯**：點擊瀏覽器右上角擴充圖示，點「清除快取／更新字典」再按 `F5` 重整即可。

---

## 四、流派規劃、過濾器與必備網站

| 工具 / 網站 | 性質 | 連結 | 用途說明 |
| --- | --- | --- | --- |
| **Path of Building 2 (PoB2)** | PC 軟體 | `https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/releases` | 最權威的離線流派模擬器，匯入攻略碼、精算 DPS／防禦與裝備提升 |
| **PoE2DB（流亡編年史）** | 網站 | `https://poe2db.tw/tw/` | 繁中／英文雙語資料庫，查技能、輔助寶石階級、詞綴權重與昇華數值 |
| **FilterBlade (NeverSink)** | 網站 | `https://www.filterblade.xyz/?game=Poe2` | 線上自訂物品篩選器，可連動官方帳號自動同步進遊戲 |
| **poe.ninja (PoE2)** | 網站 | `https://poe.ninja/poe2/` | 觀察賽季通貨即時匯率、熱門職業昇華排行與頂尖玩家天賦裝備 |
| **Craft of Exile** | 網站 | `https://www.craftofexile.com/` | 裝備工藝模擬與機率試算，砸高價通貨前先算期望值避免血本無歸 |

---

## 五、帳號安全紅線（防鎖號必看）

- ✅ **安全可用（符合 GGG 規範）**：
  - 單純讀取剪貼簿（`Ctrl + C` / `Ctrl + Alt + C`）呼叫官方 Trade API 查價（EE2、Sidekick）。
  - 瀏覽器網頁翻譯與版面強化（poe-market-zh、PoeXD）。
  - 單鍵對應單一伺服器動作的聊天指令（如按一鍵輸入 `/hideout`）。
  - 物品篩選器（`.filter`）與離線模擬器（PoB2）。
- ❌ **絕對禁止（高機率永久封鎖帳號）**：
  - 任何 **「一鍵多動作」自動化巨集**（自動喝藥水、自動點通貨洗詞綴、自動放技能循環）。
  - 任何讀取或修改遊戲記憶體、封包、開圖（Maphack）的非官方外掛。

---

## 六、相關指南

- [回到總覽首頁](../../index.html)
- [PoE2 1.0 國際服市集交易與非同步直購完整指南](trade-guide-1.0.md)
- [本專案 CLI 繁中查價與國際服交易指令](international-trade-guide.md)
