<!-- meta: updated=2026-12-24; version=1.0.1; time=4 分鐘; for=想讓查價、買裝、看攻略更順手的人 -->

# 工具與擴充套件

裝三樣就很夠用：**查價工具、交易站中文化、掉落過濾器**。其他等有需要再裝。

> [!KEY] 只裝三個的話
> 1. **Exiled Exchange 2**：遊戲裡指著裝備按 <kbd>Ctrl</kbd> + <kbd>D</kbd> 查價
> 2. **Poe Market Zh**：把官方交易站變成繁體中文
> 3. **過濾器**：直接下載 [本站流派版](../../filters/README.md)

## 先用遊戲內建的

不裝任何東西也能查價。

- 指著背包或倉庫裡的東西，按 <kbd>Shift</kbd> + <kbd>Alt</kbd> + 左鍵，市集會自動帶入它的詞綴。
- 按 <kbd>/</kbd> 打開市集，可以直接在遊戲裡搜尋和購買。
- 按住 <kbd>Alt</kbd> 指著裝備，可以看每條詞綴的階級與數值範圍。

> [!TIP] 按了沒反應
> 如果衝刺設在 <kbd>Shift</kbd>，查價可能會先觸發衝刺。離開商人視窗再按，或把衝刺換到別的鍵。

## 查價工具

| 工具 | 適合誰 | 下載 |
| --- | --- | --- |
| **Exiled Exchange 2** | 大多數人。免費、開源、不用 Overwolf | [GitHub 發行頁](https://github.com/Kvan7/Exiled-Exchange-2/releases) |
| **Sidekick** | 想同時檢查換界石危險詞綴的人 | [官方網站](https://sidekick-poe.github.io/) |

Exiled Exchange 2 的常用按鍵：

<!-- compact -->
| 按鍵 | 作用 |
| --- | --- |
| <kbd>Ctrl</kbd> + <kbd>D</kbd> | 查滑鼠指著的東西 |
| <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>D</kbd> | 查價視窗停住，移動滑鼠也不會關 |
| <kbd>Shift</kbd> + <kbd>Space</kbd> | 打開工具列，齒輪裡可以改聯盟、語言與熱鍵 |

> [!WARNING] 只從上面的連結下載
> 作者說明其他網站都不是官方版本，其中有一個名字很像的 `.com` 網站。安裝檔沒有數位簽章，Windows 會跳警告，這是正常的。

### 按了熱鍵沒有視窗

<!-- steps -->
1. **改顯示模式。** 遊戲設定裡選「視窗化全螢幕」或「視窗化」，獨佔全螢幕會蓋住查價視窗。
2. **權限要一樣。** 遊戲用系統管理員身分執行的話，查價工具也要。
3. **檢查聯盟與語言。** 聯盟選 `Conquerors of Wraeclast`，語言選繁體中文。
4. **更新版本。** 改版後新的詞綴要等工具更新才認得。

## 交易站中文化

**擇一安裝就好**，兩個同時開會互相干擾。

<!-- tabs: trade-ext -->
<!-- tab: Poe Market Zh（簡單） -->

- 篩選器、詞綴、搜尋結果都變成繁體中文，**中文英文都能搜**，也認得「移速」「火抗」這種簡稱。
- 滑鼠停在詞綴上會顯示英文原文。
- 附兩層資料夾的搜尋書籤。
- 另外可以把 pobb.in 的配裝頁顯示成中文，並在 poe.ninja 角色頁附上中英對照。

[從 Chrome 線上應用程式商店安裝](https://chromewebstore.google.com/detail/poe-market-zh/ipnmbepaghlkapopikbpcchblhfkieed)｜[GitHub](https://github.com/Hsiung-Shao/poe-market-zh)

<!-- tab: PoeXD（功能多） -->

- 繁體中文與中英並列，加上寬螢幕雙欄：左邊調條件、右邊看結果。
- 在一個分頁裡同時盯好幾組即時搜尋，斷線會自動重連。
- 詞綴階級篩選、找相似裝備、匯入 PoB 產生購物清單。

[Chrome 商店](https://chromewebstore.google.com/detail/fbbkaeekjalfecgjfcephaiopffeobjg)｜[Edge 附加元件](https://microsoftedge.microsoft.com/addons/detail/hnnpgpcnmgjbmmhgogcljbnfoklblgmb)｜[圖文教學](https://yehshune.github.io/poexd/)

<!-- /tabs -->

> [!NOTE] 交易站換網址了
> 1.0 之後 PoE2 的官方交易站是 `pathofexile2.com/trade`。舊網址 `pathofexile.com/trade2` 還能用，查到的是同一個市集。這個網站的一鍵搜尋連結目前用舊網址；兩個中文化套件都支援新舊兩邊。

## 查資料與規劃

| 網站或軟體 | 用來做什麼 |
| --- | --- |
| [PoE2DB 流亡編年史](https://poe2db.tw/tw/) | 繁中與英文對照的資料庫：技能、詞綴、傳奇、任務 |
| [Path of Building 2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/releases) | 計算換一件裝備或改一條天賦差多少傷害 |
| [poe.ninja](https://poe.ninja/poe2/) | 通貨行情，以及同流派玩家都在用什麼 |
| [FilterBlade](https://www.filterblade.xyz/?game=Poe2) | 自己調整掉落過濾器，可以同步到遊戲 |
| [Craft of Exile](https://www.craftofexile.com/) | 做裝前先算機率和花費 |

遊戲內建的流派規劃也很方便：把 `.build` 檔放進 `文件\My Games\Path of Exile 2\BuildPlanner`，天賦盤上就會直接標出要點哪裡。用法看 [滅世弓攻略](../06-builds/doomfletch-spiral-volley-infiltrator-1.0.md)。

## 哪些工具會害帳號被鎖

官方沒有「認證」任何第三方工具，但規則寫得很清楚：

<!-- cols -->
<!-- col -->

**可以用**

- 讀剪貼簿或畫面、而且每次都由你按鍵觸發的查價工具
- 改變網頁外觀的瀏覽器擴充
- 過濾器檔案、離線的 PoB
- 按一次鍵只做一個動作的熱鍵

<!-- col -->

**不要用**

- 按一次鍵做好幾個動作的巨集，例如自動喝藥、連續洗詞綴
- 幫你自動點擊、購買或上架的程式
- 任何讀取或修改遊戲記憶體、封包的東西，包括全圖外掛

<!-- /cols -->

## 資料來源

工具版本與功能取自各專案頁面。查價操作與官方規則參考 [Outputlag 查價指南](https://outputlag.com/guides/path-of-exile-2-price-check-trade-site-exiled-exchange-2/) 與 [官方開發者文件](https://www.pathofexile.com/developer/docs)。新交易站網址由 [Almost 的說明](https://almost.trade/articles/how-to-use-the-poe2-trade-site) 與實際開啟確認。
