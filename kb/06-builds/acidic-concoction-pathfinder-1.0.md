# PoE2 1.0 Ky 酸性靈藥 → 毒 BV 飛刃風暴追獵者 1 級到終局完整攻略

> **完整貼齊來源：** [Mobalytics – Ky's Poison Blade Vortex Pathfinder (12 分頁實讀)](https://mobalytics.gg/poe-2/builds/acidic-concoction-pathfinder) · **研究與差異紀錄：** [acidic-concoction-sources.md](research/acidic-concoction-sources.md)  
> **互動網頁版：** [acidic-concoction-pathfinder-1.0.html](acidic-concoction-pathfinder-1.0.html)（含階段分頁、可勾選 114 點天賦、3 分頁懸浮伴侶與即時直購市集連結）  
> **職業 / 昇華：** 遊俠 (Ranger) → **追獵者 (Pathfinder)** · **版本：** Patch 1.0.0《瓦爾克拉斯征服者》— Conquerors of Wraeclast

---

## 一、流派定位、核心運作機制與三階終局強度總評

### 1. 為什麼前期玩酸性靈藥、終局轉毒 BV（飛刃風暴）？
這套是 Ky 在 PoE2 1.0 實戰衝上 Lv 95+ 的完整路線：**主線 Act 1–6 用雙匕首 `毒蛇打擊 (Viper Strike)`＋`暗影斗篷 (Shroud)`＋Act 2 昇華 `酸性靈藥 (Acidic Concoction)` 高速開荒，進入異界湊齊 6 大門檻後洗掉 `釀造靈藥 (Brew Concoction)`，全面轉型成 1.0 頂級機動＋單體上限的「雙五指短劍・毒 BV `飛刃風暴 (Blade Vortex)`＋`毒蛇噬咬 (Viper's Bite)`＋符文保護體系」！**

1. **壞死劇毒／Necrotic Poison 無限疊層核心**：
   - 中毒傷害只看擊中的**物理與混沌傷害**（元素傷害不貢獻）。
   - 主線階段靠 `毒蛇打擊` 上普通毒，再用昇華技能 **`酸性靈藥 (Acidic Concoction)`**（空手武器組 II）將普通毒轉為可無限疊加的壞死劇毒並刷新原毒持續時間（注意：再次丟瓶不會刷新既有壞死劇毒的計時，只轉換並刷新普通毒）。
   - 終局轉毒 BV 後，改由匕首技能 **`毒蛇噬咬 (Viper's Bite)`** 直接貼王連砍，把繞身旋轉的 **`飛刃風暴 (Blade Vortex)`** 持續施加的普通毒不斷轉為無限疊層的壞死劇毒；目標重度中毒時還會引來巨蛇兩段啃咬再上更多壞死劇毒！
2. **1.0 `飛刃風暴 (Blade Vortex)` 穿刺抽刃 × 500% 更多中毒幅度**：
   - 依 PoE2DB 1.0 原文，`飛刃風暴` 引導抽取周圍 6 公尺敵人（或屍體）的穿刺創造繞身旋轉刀刃（上限 50 把，雙持 +30% 更多攻速）。
   - **從中毒目標抽取的刀刃會於擊中時施加中毒，且擁有 `500% 更多幅度`！每一層用於創造刀刃的抽取穿刺，都會使其造成 `100% 更多傷害`（20% 品質再提供額外 `30%` 更多傷害）！**
   - 雙持 **`五指短劍 (Cinquedea)`**（基底自帶「擊中時額外抽取一層穿刺」）＋ **`割除 (Excision)`** ＋ 天賦 **`手裏劍／Shuriken `**，讓每次抽刃都疊滿巨額穿刺倍率！
3. **符文保護 (`Runic Ward`) 全自動鋪穿刺引擎**：
   - 透過 Act 4 藏寶圖任務解鎖的 **維里西姆鐵砧／Verisium Anvil** 進行符文鑄造，堆出 **600+ 符文保護**：
     - **`瀆神 (Blasphemy)` ＋ `排斥 (Repulsion)`（限市集購買）＋ `穿刺 (Impale)`**：光環範圍內敵人被擊中就消耗保護引爆「推斥波動」（物理攻擊）並自動掛上穿刺！
     - **`維里西姆顯化 (Verisium Manifestations)`（30 精魂）＋ `穿刺 (Impale)`＋`連鎖 II`＋`多重射擊 II`**：攻擊擊中時消耗保護召喚最多 10 個自動射擊召喚物，幫你持續遠程鋪穿刺！
     - **`卡爾葛之痕 (Remnants of Kalguur)`（30 精魂）**：擊殺或禁錮敵人掉落符文保護痕跡，直接讓符文保護溢出、永遠夠花！
4. **防禦核心（`拒絕命運`＋符文保護＋擊中回血＋`耐久靈藥`）**：
   - `BV Swap` 初期先穿 **`薛朗的背包 (Shavronne's Satchel)`**（血水回復同時套用至 ES）＋ 600+ 符文保護＋擊中回血穩刷 T15。
   - `BV Step 2+` 入手 **`拒絕命運 (Defiance of Destiny)`**（遭敵人擊中前恢復失去生命的 20–30%），配合高護衛符文鑄造基底（`光滑外衣`、`獰笑之面`、`牢固裹手`、`捷足輕鞋`）與 `耐久靈藥` 不間斷血水，形成極難被連續擊中帶走的回復型坦克！

### 2. 三階終局造價比較（跨流派真實評分 · ★★★☆☆ = 1.0 全服平均）

> **PoB2 v0.26.0 實測透明註記：** 下方數值由本機 **PoB2 v0.26.0** 載入本攻略 **114 點官方天賦樹＋雙五指短劍＋三階配裝** 實測產出（點擊下方折疊區可複製完整 PoB2 匯入碼）。因 PoB2 v0.26.0 尚未實裝 1.0 `飛刃風暴 (Blade Vortex)`（+500% 更多毒幅與穿刺抽取倍率）、`毒蛇噬咬` 無限壞死劇毒與 `符文保護`／`拒絕命運` 承傷模型，故 FullDPS 為**雙五指短劍基礎 `毒蛇打擊` 基準值**，EHP 為**未計入符文保護與 `拒絕命運` 打前補血的純血盾面板**；實際 1.0 遊戲內毒 BV 輸出與防猝死能力顯著高於基準值。

| 評估維度 | 🟢 BV Swap 起步（≤5D） | 🟠 BV Step 2–3（~100D） | 🟣 Medium Budget+ 完全體（上不封頂） |
| --- | --- | --- | --- |
| **對應 Mobalytics 分頁** | `BV Swap`（剛轉毒 BV · Lv 90） | `BV Step 2` → `BV Step 3`（Lv 95） | `BV Medium Budget Step 1` 頂配（Lv 100） |
| **PoB2 實測基準輸出（未含 BV 500% 毒幅與無限壞死毒）** | FullDPS **64,362**（毒 **61,715**） | FullDPS **205,251**（毒 **195,694**） | FullDPS **464,470**（毒 **444,897**） |
| **PoB2 實測原生面板（未含符文保護＋拒絕命運）** | 血 1,937 / ES 357 / 原生 EHP **5,856** / +26% 移速 / 75/75/75/75 抗 | 血 2,468 / ES 389 / 原生 EHP **7,447** / +35% 移速 / 75/75/75/75 抗 | 血 2,668 / ES 430 / 原生 EHP **8,300** / +35% 移速 / 75/75/75/75 抗 |
| **傷害輸出強度** | ★★★☆☆（BV＋毒蛇噬咬穩刷 T15） | ★★★★☆（拒絕命運塗油灌注劇毒＋瑞斯拉薩＋血瓶毒膿／分解，明顯高於平均） | ★★★★★（雙孔卡特拉手套＋雙 350+ pDPS 五指短劍＋無限壞死劇毒，T0 單體上限） |
| **生存容錯度** | ★★★☆☆（薛朗背包＋600 護衛＋擊中回血，血量偏薄需走位） | ★★★★☆（拒絕命運打前補血＋1,000+ 護衛＋免疫中毒，高於平均） | ★★★★☆（頂 roll 拒絕命運＋雙增援保護胸甲，仍怕超高單發一擊秒殺） |
| **清怪 / 刷圖速度** | ★★★★☆（衝刺突擊＋無情追獵邊走邊轉 BV，高機動） | ★★★★★（蒼白君主換回瘟疫之捷＋毒膿＋分解屍爆毒霧，全自動碾壓） | ★★★★★（高移速＋範圍覆蓋＋雙觸發連鎖清圖） |
| **打王能力** | ★★★☆☆（貼王連砍毒蛇噬咬疊壞死劇毒） | ★★★★☆（凋零＋瑞斯拉薩＋艾爾卡莉之慾，快速融化巔峰王） | ★★★★★（無限疊層壞死劇毒＋高穿刺倍率，全遊戲頂級打王表現） |
| **續航能力** | ★★★★☆（耐久靈藥＋卡爾葛之痕溢出護衛＋擊中回血） | ★★★★★（加上灌注之刃殺壞死毒回魔＋拒絕命運，幾乎永動） | ★★★★★（完全不缺血、魔、護衛與刀刃） |
| **操作難度** | ★★☆☆☆（較複雜：需注意 6 大轉型門檻、補刺與續刃） | ★★★☆☆（蒼白君主拿掉貪婪蟲群後大幅簡化，偶爾補引導） | ★★★☆☆（循環成熟後極順手，僅王戰需顧穿刺層數與走位） |

<details>
<summary>📋 點此展開：三階實測 PoB2 匯入碼（可直接貼進 Path of Building 2 → Import/Export Build）</summary>

- **🟢 BV Swap 起步（≤5D · Lv 90 · 93 點 · 2 珠寶）：**
```text
eJzNWFtv2zoSftevIAQUu4twN-JVVJHkILemPmhOc-I2fTxgrLFDlCJ9JCpt_v0BJTu-yMl6u11gX2yRnOF833BmeDn65Xtl0SPUjfHuOCX_ylIEbuJL42bH6edP7_6p0l9OkqMbHR4-Ts9aY-MIPUkQOupayMIj2OO0yFIUdD2DcLecLPuDpGhiddP8pis4Tm-1m0GdIt1MwJXnq4E4-dS4Mg5W2rixn3yFcFX7dn6ckhQ9Gvh27Us4Ts9PP5yP08PO_KcaAOlJMI8wnsMkSsZ-hI5iEwUTbJzbm8a7s7s_rP-WolADPOMjf2QLfKPyOKUbwBY9zpfQHKci46LAQkpBMBOUccyElBkmSnCFqSoKignLFcMsk4XApFCZwjITmcBUZSLDkimlMBNFRrAsBMGUyUxhynnsYLkosCQ5J1iKLCvi9JxjLkjBMM8Uw5zJPMe0ECTHRCmiMC-4JFhkBaGY5iLLMCGKCix4oThmUuQSU5EJgTkRKmKN35Jy1uHIMVU0p5hxqigmouBxljiX5IxiQlWRYU5Jb0kJTCjJebQtoyTvppIck1wJjhnNM4KpFIXChEuhMKURqig6HrQQBSaUCoY5yUiOucgIxYpyiVkefRi9IbDkXFIsGBEZZnnOKSacyghP5qT7jrCLyIyxnEd-GZYZyyIBJTEtuFBYMFEIzJSkChd5xjAlccWyuCZE5LnAOaWYkVwKLArBFOZ5nJNwziUWKqMUC6IklirLMOs8JgThBaYylxQzwVSGOWc5w4wVqsA8j74lQjFMuIjrWmQ5x0VexCVWUmHGciaxJEVBMJGYE0mKRbjGgO0Cvlm2n3u6-Iuh2JlJkQlQxSZhMQe2hToUa0K8T5RuvsMNE0eHMUW6LDqMadR9jb8aa5tlRsXGGEKXVUfLFjLlWgcCp-8tlMdpqFvoU_d0pd2lrnET25Ywcu9aay9uxktZq-9j1bgzc6jRONTmK6C_X7TaonPj_myhBI3O7tBN7b8__SM9SY6uoEJOV4tUX9dL0awnfA1Blzrow1GAqjm8ij8dkiuoOoWl_KJk0SxFf7bamvDUNzb5HA6sXoAu7RPqSwoajfay3Cv1OuN2Pvd1-PTN_ziIs7oNnfi-AJ4Vfob1Wz03JToNQU--Nvsi6JQWOj8DxLl3E3Ch1gFKdFqD3gvFulZUWiD5L2BY3wA699W9Dvu6otPpVX7ME_1MMfl3peAirS6gmWtTpyeDAO7794vbhey-2PaD9h5qbUvkp-jG6lkLA4wDgX3A9kofp0uV_xTz4n8MYfnZVcqjztSiJMbvZUXsq2jsWZbE5FbXJjy9Rbent5fJ2R0aB10HqFf1LFl9_d5jeotoloyquTUTE5q3iCSX30OtJ6FB2iFdliYY77RFo2quLSDv0HsTkly8iXW1Bt1AiW4enhoz0RZd6ErPIDktywYRioJHlA5GiVrX7XMSjecAZXJVaxcaxNEHMwUU6-ulg-qpM3nUOf0kWVGmr1D-OJ0-aFf-D6hLtS_1bEid_iTqbJv6betg6usZlOiqNs4ZN0PXuvmabLbWqR8QnkWclf5uqrbqDCdsY2EvH3U8p6LoyUsH9ewJjR8M2DI5YOpNVH5nakC30JgmaDeB5IDTrv_c23JX_wczewgdnrXBIT_-Cr-xBfiKftXxMJFsNDbZySG7A96tzHhuahOSYm-uYjenRf9OTgd0ofSgffM6WfEaWZi0NZToS63nTbLZ2qRLhnS7YJSxmwzSMPYu9sPk5YQ8YHT3MjP5CnWW7fTXkLl8hfmFns2gnnof0PjBQ5MMOtb50421vPaPUIELSxbFjlBgJPZdwPcAEcAzpZeoDlc_23eB8zWa16dXo_Pksw2m0gH6bH9nt3MzzzaWpPKtC-gWJv4Raih3mFADE59q7brLZPTDtXZ6hxlO1s0s5n9C8Xyyw0bxSr09s96XTfAO0GnVWgjJsOeA0F3roNZS8uV4211WhiBJtgNljP3e1bcxVklyU5um0sFMuo7kgPTJqq1Fl7YLHW3X7DTJQSF-OL2WtW9Aav8SQda398-_jX7_fJmMJjDVboY-1vcmJKPau55MByvvYJFXYVG-mQFsY3e61jNnQltCdw7q7xtPvkXGTa2Z7NqUCB2CHD_ox9o7B39r0FiHyQPY5J1xgM7AhoTSN6iGsp1A2UfnYpE2AvGAdj4euQDWmhlED9GNktWrnj_Et58GzbRxUCabM01rX_VyDdK28UjP59ZAE2ferPY7eA1227M7dFn1h8Rf4RvYeHbo21tb_L9z4qb0QuCirXU8eiTi5brcHzFWa7cD9WAPHaCm_y-on4-yaxf854cJ60N3Nj9Ov4Cee4fI2gND_wgxEKErEbot8h5sBWElwLYFznz5hE7ryrf1SopvS11Z_wjNSkAMp_FhbVxuj_dRu0Ym3y2xxkVtS_SVdSVQbAv09W7NYdlOiTUbZODTmKpr4wOH9sH0wvvQttiLL0R9LMTrT7Js9Begc--mZra4AfWN51eh5-ZG1ByN3LxdmoV4jB41Z75pUtSEuntVvjHO6YmFZ-PrGlVrg4nVof5iwkPccMcxiM_jJpwi11b3UC89OVCeeNdfHLrje58bUKbo3nsL2q2u0ZHkM_yT5Xe8Xm8_dP8F2jsytg==
```
- **🟠 BV Step 2–3（~100D · Lv 95 · 113 點 · 2 珠寶）：**
```text
eJy1WW1v2zgS_q5fQQgo7g7hXfguqkiyyFtTF802a7fpxwVjjR0iFOWV6LT-9wdKtmNbTuDd2_sSi-QM53mGM8OXnPzys3ToGerGVv40pf8hKQI_rgrrp6fpt68f_q3TX86SkzsTHr9MLubWxRF2liB00raQg2dwp2kuUxRMPYVwv5qM_E5TNHamaX41JZymQ-OnUKfINGPwxeXLQJx8Yn0RB0tj_agaP0G4qav57DSlKXq28OO2KuA0vTz_fDlKj1vzX2sAZMbBPsNoBuMoGfsROolNFGxwce7KNpW_uP-9tEWKQg2wxkd_J0t8g-I0ZVvAlj2-KqA5TSURMsdSKUkxl4wLzKVSBFMthcZM5znDlGeaY05ULjHNNdFYEUkkZppIghXXWmMuc0KxyiXFjCuiMRMidvBM5ljRTFCsJCF5nF4ILCTNORZEcyy4yjLMckkzTLWmGotcKIolySnDLJOEYEo1k1iKXAvMlcwUZpJIiQWVOmKN34oJ3uLIMNMsY5gLphmmMhdxljiXEpxhynROsGC0s6QlpoxmItpWUVK0UymBaaalwJxlhGKmZK4xFUpqzFiEKvOWB8tljiljkmNBCc2wkIQyrJlQmGfRh9EbEishFMOSU0kwzzLBMBVMRXgqo-13hJ1HZpxnIvIjWBFOIgGtMMuF1FhymUvMtWIa5xnhmNG4YiSuCZVZJnHGGOY0UxLLXHKNRRbnpEIIhaUmjGFJtcJKE4J56zEpqcgxU5limEuuCRaCZzyOCo6poiTHNGOtPtc55opLhqnmMsMy04xi2S6vVDK6kvEMc0HjvLlmWAmlsjijIlhQRWKUqVxhSiVpkfM2JDKKOaVx0XiucyyyuKJUao6pkDGacpIJnGd5DCytNOY84wormucUUxWnpvkySWKatGnWrNrrnjbqYwK0ZlJkA5SxSXnMvF2hFsWGkOjSs53veMvEyXFMzDZ3j2Pytl-jJ-tcs8rj2BhBaHP5ZNVCttjoQODNg4PiNA31HLqCcf6i3RYM68duXsDAf5g7d3U3Wsk68xBr1b2dQY1GobZPgP55NTcOXVr_xxwKMOjiHt3V1c_Fv9Kz5OQGSuRNuSwwm3opmnaEbyGYwgRzPAhQNsc38U-L5AbKVmElvyyUjKToj7lxNiy6xjaf457VKzCFW6CukKHB4CDLnVKnM5rPZlUdvv6o_jqIi3oeWvFDAawV_g7rQzOzBToPwYyfmkMRtEpLnb8DxGXlx-BDbQIU6LwGcxCKTa2otETyP8BwVQPosiofTDjUFa1Op_LXPNHNFJN_Xwou0-oKmpmxdXrWC-Cu_7C4Xcoeiu0waB-hNq5A1QTdOTOdQw9jT-AQsJ3Sl8lK5c9iXv6OIKw-20p50ppalsT4vaqIXRWNPauSmAxNbcPiPRqeD6-Ti3s0CjDj6NZY_1LSkpev3zpY7xEjyaCcOTu2oXmPaHL9M9RmHBpkPDJFYYOtvHFoUM6MA1R59NGGhAr5LtbWGkwDBbp7XDR2bBy6MqWZQnJeFA2iGoUKcdYbvYmYGH0Xfdx1IdOg1m5PlopNO10Oo9EMoEhO2oU4S17cwF51w5fJ5NH44v_gCcYO8IRqPUF6o5xt6t6aqbdhXsDaMdZP0bl1JfjQoEU1R9ZPnB2H5KY2sUuiz3YCKO5F1x7KRYuo7xe-65fh3MOkqqdQoJvaeh_t3JrmKdlubXrmiGYksijNT1vOy9ZwIre4Xz-beJxG0dHXHurpAo0eLbgiOeL6XVT-YGtAQ2hsE4wfQ3IkWNt_WbliX_9nO30MLZ6NwT4_8Qa_kQN4Qp9MPH0kW41tdnmf3ZEUsW80s3UMeXowWbmf1LJ_L6kjtlR6NFXzNlv5FlsYz2so0PfazJpku7XNl_f5trGax26a7YZq7F3uoAmlr-bkEWf7F5qrN7hzstdhferqDepXZjqFelJVAY0eK2iSXsemA_jWYt5WzxCTbMWCsj3RwGnsu4KfASKCNafXuPbXnxy6xNkGz9vzm8Fl8s0FW5oAXcJ_cLvpmZGtNSmruQ9oCOPqGeq9tVL3THytjW-vvdERt8abPWbE1tIv51-geKbZYyPfsPHt18Fv366TK5jYSLotcdAE6xfJJ1MAOi_nDsJ2AT6iYtvl-ab17dXpauwo1OCn4XF3fSObIUzBQ21iGUfDiHiJHzHd7kW3tmliaLYufohxFX9iz0cb0MMi7gNtmU3OnavGJkCDBr4J1jko0D34qtzjBEr27Eoxuzo7wzg_Te5q25Qm2HHbkRzRrhwY59C1a2PTuI2YaWKMyrcyWL2Vwav62gvdw6sQ3Xfm2KHFkuH8YbFitCenDsa73D_eLh8HgGb9iBwuGmfCo_lHgy4r65IvtY95dgEuJEda9zALtRlZbYosKW9lQywCZYyglfKa3rJgro4A5B1y0DSotP4tuT1ketv6xT26Lrvj6yf4AS6eYbp2QtWrJ43ldXLzeLEtvRS4mne5k2Svl3_KthN2D-reZv0RTB0ikPAI6Ds4192619Db4yJle4-L3ZqvzopbOd9dAq4nExiHF-yMvMWMyj_jpRW59Vl844Vi_bLiqtBeLk7T72BmlUd044Wke0XpibAXEbYr8hFcCeFFgO8KXFTFAp3XZTWvX6TErtSNq56heRGQ_WmqsDGudse7wN8gk-2X2OCidyW6mv8ikO8KdMVxw2Fkr8SGDdrzaUzkjfGeQ7tMeeWBa1fs1SeuLhbi_S1ZNbob3GXlJ3a6vMJ1jfWz1rq5FTUnAz-br8xC3G8GzUXVNClqQt0-xt9Z783Ywdr4pkY5d8HOnIX6uw2PcfcfxQy9jCeCFPl5-QD1ypM95XHlu3tOu891MQ9Fih6qyoHxL-8AkeQa_tnqO74P7P5_4L-LJYkA
```
- **🟣 Medium Budget+ 完全體（上不封頂 · Lv 100 · 114 點 · 3 珠寶）：**
```text
eJzNWdtu3DgSfddXEAKC3YW5a_EqKrAz8C2OB-OJx504jwHdqm4Toageie2k_35BSn1V29szOwvsiy2SVaxzilXFS5_89KOy6Bma1tTuNCX_ylIEblyXxk1P08-f3v9TpT-9S07utH_6ODmfGxtG6LsEoZPYQhaewZ6mJMtS5HUzBf-wnC37SlI0trptf9UVnKb32k2hSZFux-DKi_VAmH1iXBkGK23cqB5_A3_d1PPZaUpS9Gzg-21dwml6cfbLxSg9jvY_NQBIj715htEMxkEy9CN0EprIG2_D3LVpa3f-8LXSP1LkG4AVPvI16_HdlKcp3QLW97i6hPY0FRkXBRZSCoKZoIxjJqTMMFGCK0xVUVBMWK4YZpksBCaFyhSWmcgEpioTGZZMKYWZKDKCZSEIpkxmClPOQwfLRYElyTnBUmRZEabnHHNBCoZ5phjmTOY5poUgOSZKEYV5wSXBIisIxTQXWYYJUVRgwQvFMZMil5iKTAjMiVABa_iWlLOII8dU0ZxixqmimIiCh1nCXJIziglVRYY5JZ0lJTChJOfBtgySPE4lOSa5EhwzmmcEUykKhQmXQmFKA1RRRB60EAUmlAqGOclIjrnICMWKcolZHnwYvCGw5FxSLBgRGWZ5zikmnMoAT-YkfgfYRWDGWM4DvwzLjGWBgJKYFlwoLJgoBGZKUoWLPGOYkrBiWVgTIvJc4JxSzEguBRaFYArzPMxJOOcSC5VRigVREkuVZZhFjwlBeIGpzCXFTDCVYc5ZzsIoZ5hIkhWY5DTqM1VgJpmgmCgmcixyRQkWcXmFFMGVlOWYcRLmLRTFkkuZhxllhjmRWYgyWUhMiMgichZDIieYERIWjRWqwDzvVjTSVwwTLkJIFVnOcZEXIbqUVJixnEksSVEQTGSYnxR9poRcibnWLturnhj6IQuirRQZD1VoEhbSb1coQtkQ4vuEAtINGdHlcbR5vAXj5DhkcEzy45Dl8Wv0zVjbLhM-NEbgY9KfLFvIlBsdCJx-tFCepr6ZQ1dZztbasbIYN7bzEm7c-7m1l3ejpazVj6GqPZgZNGjkG_MN0N8v59qiC-N-n0MJGp0_oLum_rH4R_ouObmGCjld9ZVoUy9F047wLXhdaq-PbzxU7fF1-BORXEMVFZbyfUmlJEW_z7U1fnGa0liYN_kcD6xegi7tAnUVD93cHGS5U-p0RvPZrG78p-_1GkT2B0GcN3MfxQ8FsFL4K6zf65kp0Zn3evytPRRBVOp1_goQF7Ubg_ON9lCiswb0QSg2tYJSj-S_gGHrFtBFXT1qf6grok6n8uc80c0Ucn9fCvZpdQntTJsmfTcI4K7_sLjtZQ_Fdhi0D9BoW6J6gu6sns5hgHEgcAjYTunjZKnyRzH3_0fgl5-xUp5EU31JDN_LithV0dCzLInJvW6MX7xF92f3V8n5A7o1TVM36FYbt65pyfrrtw7XW0Sz5KaaWTM2vn2LSHL1wzd67FukHdJlabypnbboppppC6h26IPxCSnEm1BcG9AtlOjuadGasbboUld6CslZWbaIcuRrxOVg9DpgouJNcHLXhXSLot2BLFGbdrokRqMZQJmwLQi3euqMn5ewmtW4KToztgLnW7So58i4iTVjn5zEJXyXrB1IX3bgx8nkSbvyf-BDKg7wIY0-5INRTv8keSJfdOh1o4O0QL-YCaCww105qBYR7NBnbNdn93MHk7qZQomuG-NcgHCr22_JdmvTaUekEIFgpX-Yal5Fw0m-5ZarZx1O8yiswZWDZrpAoycDtkyOmHoTlN-bBtA9tKb12o0hOQq-8TW6qG25r_8XM33yEc_G4JAff4XfyAJ8Qz_rcKZJthpb7CjNBuyOZFzS0cw0IY_4wWTFflJ9_15SR7RXetJ1-zpb8RpbGM8bKNGXRs_aZLu1vZp8yDeGMYmlgA7COPT2G3NCxMuZrl4M9v4wtBnhNHtRem9GHDH5igtZttfvQw_KVzx4qadTaCZ17dHoqYY2GXRs-nGnsNXPEED3vtjr5CNGQt8l_PAQEKw4DXKj7x-GUXZopOQbPG_Prm8uks_Wm0p76OrGe7ub5fnWgpxV9dx5dA_j-hkaKPeYUAMTnxrt4uU9OOJWO73HDCebZvr5FygcuPbYKDZsfP715rfPV8klTEwgHYsotN64RfKzLgGdVXMLfrvEH3UxvXY52WK5vTxExpz3DbipfxrsXE6je5iCg0aHnQLdB8g9ARRWpp6gW9O2ITajjx9DYIV_oeeD8ehxEbaaWK6TM2vrsfbQohvXemMtlOgBXF3t8QLJ9ux8IUk7O_dhfpLcNaattDfj2JEcka6saGvRlY3Bqe1G0LTJEaHDun5wJVgW6kHwHl7OyL4j0Q4vmtzPHxdLSntK9eGA-53o9QpyAGo6DMr7RWu1f9J_a9FFbWzysXEh1c7B-uSoUAPQfGt_j1nSc95KCJ69QVWIoaXyil5feftzRgBvoW1RZdxrcnvIDA4I5w_oquqO1z_Dd7DhoNS1d04l_6nCb0v3ApfzLnuS_MV95IjQ7Zzdg3qw7X8A3fgAxD8B-gLWdq8CK-jxNEv2n2a7NV8eZbeyvrukXE0mMPZr7Nt71y4z8vKJd4-X9pAb7PKDJWH_L0uyuuFsvPus3rRs7eOV7TT9AnpWO0Q23p26p6mBCF2L0F2RD2Ar8GsBtitwXpcLdNZU9bxZS_FdqWtbP0O7FhDDaWq_MS53x7t03SCT75fY4KJ2JbrNai1Q7Ap0RX3DYdleiQ0bZODTUH42xgcO7YNp_9PirtgLj4u7Yi89L3YRE-7OybLR3Z4vajcx0_763DVWT4qr5lZsndy42XxpFcJuetOe122botY38SeTO-OcHltYGd_UqObWm5k10Hwx_ikcbkYh1C_CgSdFbl49QrP090B5XLvuohh38S6DoEzRY11b0G79BhNIruC_W36Ht5ndX3H-DQnJE8s=
```
</details>

---

## 二、開局洗雙匕首與 1.0 必避雷區（開練前先看）

1. **Act 1 開局 3 分鐘暗影洗雙匕首技巧（Ky 強烈推薦）**：
   - 遊俠 (Ranger) 出生拿的是弓而不是匕首。先創一隻 **暗影刺客 (Shadow)** 往前走幾步殺第一隻殭屍會掉匕首 → **先打開背包再撿（不要裝備！）** → 按 ESC 選「在存檔點重生／Respawn at Checkpoint」→ 地上會再掉第 2 把匕首，全部撿起裝備並走到第 1 鎮 → 用任務技能寶石切 **`毒蛇打擊 (Viper Strike)`**／**`虛空匕首 (Ethereal Knives)`**／**`暗影斗篷 (Shroud)`** → 全部放進倉庫，再開遊俠領出來雙匕首起飛！
2. **絕對不要裝備 `月之匕首 (Moon Dagger)`**：會破壞中毒機制，開荒全程避開！
3. **Act 3 拿到 `迷惑幽影 (Beguiling Shades)` 前，切勿開 `暗影斗篷 (Shroud)` 直接衝進怪堆**：撞到怪物會立刻破隱失去伏擊加成！如果不習慣 Act 1–2 的潛行手感，可暫時用弓＋`毒爆箭矢` 過渡到 Act 3 取得 T3 輔助 `迷惑幽影` 再切回雙匕首。
4. **Act 4 務必解藏寶圖島嶼任務拿「維里西姆鐵砧／Verisium Anvil」**：打開藏身處裝飾搜尋並擺出來，終局轉毒 BV 需要用它把防具符文鑄造堆出 600+ 符文保護。
5. **血瓶工藝兩大致命地雷（BV Step 2–3 必讀！）**：
   - **主手匕首用 `科馬凱的血瓶 (Bloodvial of Komaki)` 抽後綴**：目標是 1/4 機率的 **毒膿／Toxic Pustule**（中毒敵人時觸發）；**絕對不要用抽到 `Engulf in Darkness` 的匕首！** 它會把你的盛怒全部吃光、直接摧毀 `特卡蒂的憤怒` 的 DPS——抽到就高價賣給暗影刺客玩家再重做！
   - **鞋子做 `分解 (Decompose)`**：**務必先在維里西姆鐵砧進行符文鑄造／Runeforge，再用血瓶抽 `分解`！** 如果反過來做（先血瓶後符文鑄造），目前 1.0 版本有 Bug 會導致技能面板看不到 `分解`。

---

## 三、昇華順序（前期酸性靈藥 → 終局轉毒 BV 洗昇華！）

### 階段 A：主線 Act 2–6（轉毒 BV 前）
1. **第 1 昇華（Act 2 絲克瑪試煉）：`釀造靈藥 (Brew Concoction)`** — 賦予核心轉換技 **`酸性靈藥 (Acidic Concoction)`**（0 魔力、消耗 5 次魔藥充能、武器組 II 空手施放），把 `毒蛇打擊` 打出的普通中毒瞬間轉為無限疊層壞死劇毒並生成毒霧。
2. **第 2 昇華（Act 3 混沌試煉）：`懾人劇毒 (Overwhelming Toxicity)`** — 目標可同時承受的中毒上限提升為 2 倍（+100%，代價：50% 更少中毒持續時間，由天賦 `持久毒素`、`遞增毒素` 與靈魂核心補回）。
3. **第 3 昇華（Act 5 / 異界 3 階）：`耐久靈藥 (Enduring Elixirs)`** — 生命藥劑滿血時不中止回復效果（代價：藥劑效果不排隊），大幅強化站樁與持續回血。
4. **第 4 昇華（異界 4 階・轉 BV 前暫點）：`永續實踐 (Sustainable Practices)`** — 60% 閃避值同時提供元素傷害減免。

### 階段 B：終局轉毒 BV（`BV Swap` 起 — 洗掉 `釀造靈藥` 與 `永續實踐`！）
> 轉毒 BV 後改用 **`毒蛇噬咬 (Viper's Bite)`** 轉換壞死劇毒，不再需要 `酸性靈藥`！4 昇華固定為：
1. **`懾人劇毒 (Overwhelming Toxicity)`**（中毒上限 2 倍）
2. **`無情追獵 (Relentless Pursuit)`**（移動與行動速度不受緩速影響）
3. **`衝刺突擊 (Running Assault)`**（衝刺免重暈＋移動中使用／引導技能時 **40% 更少移動速度懲罰** — 讓 `飛刃風暴` 邊走邊轉超順！）
4. **`耐久靈藥 (Enduring Elixirs)`**（血水滿血不停，搭 `拒絕命運`／`薛朗的背包` 達成極高續航）

---

## 四、完整技能與精魂取得對照表（PoE2DB 1.0 實查）

| 技能 / 精魂名稱 | 解鎖條件（未切割寶石 / 角色等級） | 職業分頁 / 來源 | 精魂 / 消耗 | 本流派用途與操作要點 |
| --- | --- | --- | --- | --- |
| **`毒蛇打擊 (Viper Strike)`** | 技能 Lv 1（角色 Lv 1） | 暗影 / 匕首 | 5–40 魔力 | Act 1–6 主力上毒（雙持 +1 中毒上限、伏擊觸發劇毒炸裂 +200% 更多毒幅） |
| **`暗影斗篷 (Shroud)`** | 技能 Lv 1（角色 Lv 1） | 暗影 / 匕首 | 冷卻 9 秒 | 進入潛行觸發伏擊；Act 3 必插 `迷惑幽影` 才可安全衝怪群；終局帶 `盛怒 III` |
| **`虛空匕首 (Ethereal Knives)`** | 技能 Lv 1（角色 Lv 1） | 暗影 / 匕首 | 雙持 +35% 投射物 | Act 1–6 鋪穿刺＋清怪（擊中施加 1 層穿刺，王戰潛行開場丟 2 次） |
| **`染疫齊射 (Pestilent Volley)`** | 技能 Lv 3（角色 Lv 6） | 暗影 / 匕首 | 13–68 魔力 | Act 1 擴散壞死劇毒過渡；Act 2 拿到 `酸性靈藥` 後替換 |
| **`詛亡低語 (Whispers of the Damned)`** | 技能 Lv 5（角色 Lv 14） | 暗影 / 戰吼 | 30–85 魔力 | **不破潛行**！連結 6 公尺內敵人 25% 混沌傷害傳導＋賦能攻擊 |
| **`酸性靈藥 (Acidic Concoction)`** | 第 1 昇華 `釀造靈藥` 自帶 | 追獵者昇華 | 0 魔（5 魔藥充能） | Act 2–6 綁定空手武器組 II，轉普通毒成無限壞死劇毒；轉毒 BV 後洗掉 |
| **`凋零光環 (Withering Presence)`** | 精魂 Lv 4（角色 Lv 10） | 神秘學 | 30 精魂 | Act 1–4 存在範圍自動疊凋零增傷 |
| **`貪婪蟲群 (Ravenous Swarm)`** | 精魂 Lv 4（角色 Lv 10） | 神秘學 | 30 精魂 | `BV Swap` 初期串 `穿刺` 自動幫進圖第一波怪上毒與穿刺啟動循環 |
| **`瘟疫之捷 (Herald of Plague)`** | 精魂 Lv 8（角色 Lv 26） | 遊俠 / 通用 | 30 精魂 | Act 3–6 與 `BV Step 3`（拿到 `蒼白君主的號令` 後）常駐擴散中毒（**不可插增幅光環**，僅插 `混沌專精`） |
| **`瀆神 (Blasphemy)`** | 精魂 Lv 8（角色 Lv 26） | 神秘學 | 精魂光環 | 終局塞入 **`排斥 (Repulsion)`**＋`穿刺`，把周圍怪變成自動穿刺機 |
| **`毒蛇噬咬 (Viper's Bite)`** | 技能 Lv 9（角色 Lv 31） | 暗影 / 匕首 | 24–63 魔力 | 終局武器組 II 核心！轉普通毒為無限壞死劇毒＋重毒召喚巨蛇兩段啃咬 |
| **`絕望 (Despair)`** | 技能 Lv 9（角色 Lv 31） | 神秘學（需高智） | 降混沌抗性 | `BV Step 3+` 打王降混沌抗性（寶石等級決定生效怪等上限） |
| **`飛刃風暴 (Blade Vortex)`** | 技能 Lv 11（角色 Lv 41） | 暗影 / 匕首 | 每秒 12.8–27.2 魔 | **終局核心主攻（必 20% 品質）**！從中毒敵抽穿刺＝500% 更多毒幅＋每層穿刺 +100% 更多傷 |
| **`排斥 (Repulsion)`** | **限市集購買（無法切出）** | 維里西姆符文詛咒 | 6–32 保護 | 塞入 `瀆神`，敵人被擊中觸發物理攻擊型推斥波動並透過 `穿刺` 輔助上刺 |
| **`維里西姆顯化 (Verisium Manifestations)`** | 符文護衛精魂技能 | 護衛體系 | 30 精魂（7–30 保護） | 攻擊擊中消耗保護召喚最多 10 個投射物召喚物，串 `穿刺`＋`連鎖 II` 狂鋪穿刺 |
| **`卡爾葛之痕 (Remnants of Kalguur)`** | 符文護衛精魂技能 | 護衛體系 | 30 精魂 | 擊殺／禁錮掉落可溢出上限的符文保護痕跡，提供源源不絕的護衛燃料 |
| **`分解 (Decompose)`** | 血瓶工藝鞋子自帶 | 裝備技能 | 0 魔力 | `BV Step 3+` 消耗屍體產生毒霧（視同 10% 屍體最大生命混沌傷的壞死劇毒） |

---

## 五、1 級到終局毒 BV：分階段技能連線與實戰循環（完整貼齊 12 分頁）

### 階段 1：Act 1（雙匕首潛行伏擊開荒 · T1 輔助）
- **`毒蛇打擊 (Viper Strike)`**：`遞增之毒` + `集中範圍`
- **`虛空匕首 (Ethereal Knives)`**：`野性殘暴 I` + `撤退 I`
- **`暗影斗篷 (Shroud)`**：`恢復 I`
- **`染疫齊射 (Pestilent Volley)`**：`撤退 I` + `增幅光環 I`（或 `混沌同調`）
- **`凋零光環 (Withering Presence)`**（30 精魂）：`延長持續時間 I`
- **Act 1 實戰手法**：`暗影斗篷`（勿撞怪破隱）→ `毒蛇打擊` 1 下觸發伏擊劇毒炸裂 → `染疫齊射` 1 下擴散壞死劇毒 → `毒蛇打擊` 收尾。

### 階段 2：Act 2–4（酸性靈藥轉壞死劇毒 ＋ Act 3 迷惑幽影質變）
- **Act 2（過試煉拿 `酸性靈藥`；乳齒象惡地工匠石開 `毒蛇打擊` 4 孔）**：
  - `毒蛇打擊`：`遞增之毒` + `野性殘暴 II` + `致命毒藥 I`
  - `酸性靈藥`（武器組 II 空手）：`多重射擊 I` + `疾速攻擊 I`（取代 `染疫齊射`）
  - `虛空匕首`：`野性殘暴 I` + `彈射 I`
  - 新增 `詛亡低語 (Whispers of the Damned)`（Lv 14，潛行中可施放不破隱）
- **Act 3（第一個 T3 輔助切 `迷惑幽影` 裝進 `暗影斗篷`；沙掃沼澤工匠石開 `虛空匕首` 4 孔；開 60 精魂）**：
  - `暗影斗篷`：`恢復 I` + **`迷惑幽影 (Beguiling Shades)`**（從此可直接潛行衝進怪堆不破隱！）
  - `毒蛇打擊`：`遞增之毒` + `混沌同調` + `致命毒藥 I`（Act 4 恩加卡努高階工匠石補第 4 輔助 `增幅光環 II`）
  - `虛空匕首`：`野性殘暴 II` + `彈射 I` + `審慎`
  - `酸性靈藥`：`多重射擊 I` + `疾速攻擊 I`（Act 4 補 `爆裂瘟疫`）
  - 常駐精魂：`瘟疫之捷 (30)` + `凋零光環 (30)`（串 `延長持續時間 I`）
- **Act 2–6 打王循環**：潛行開場 `暗影斗篷` → `虛空匕首` ×2 上穿刺 → `詛亡低語`（不破隱）→ `毒蛇打擊` 疊滿普通毒 → 丟 1 瓶 `酸性靈藥` 全部轉成壞死劇毒 → 繼續循環。

### 階段 3：Act 5–6 與剛進異界（存通貨準備轉毒 BV）
- `毒蛇打擊`：`遞增之毒` + `混沌同調` + `致命毒藥 II` + `增幅光環 II`
- `酸性靈藥`：`多重射擊 I` + `疾速攻擊 II` + `爆裂瘟疫`
- `虛空匕首`：`彈射 II` + `連鎖 III` + `穿刺`（注意：`穿刺` 輔助使被輔助技能無法抽取穿刺，剛好專門拿來鋪穿刺！）
- `暗影斗篷`：`迷惑幽影` + `恢復 I` + `噬亡者` + `冷卻時間恢復 II`
- `詛亡低語`：`迴響戰吼` + `孜孜不倦` + `憤怒戰吼` + `增幅光環 II`
- 常駐精魂：`瘟疫之捷` + `裂碎刺刃 (Jagged Edge)` + `煉金師恩惠 (Alchemist's Boon)` + `日蝕 (Eclipse)`

### 階段 4：終局毒 BV 完全體確定連線（`BV Swap` → `BV Step 2–3` → `Medium Budget+`）

> **★ 轉毒 BV 6 大必備門檻（缺一不可）：**  
> ① `飛刃風暴` 至少 **4 孔＋20% 品質**　② **2 把 170–180+ pDPS `五指短劍`**　③ 任一 **擊中回血** 來源（匕首／手套後綴或 `崇敬積累符文`）　④ 市集買 **`排斥`** 串進 `瀆神`＋`穿刺`　⑤ 符文鑄造堆出 **600+ 符文保護**　⑥ `貪婪蟲群`＋`穿刺`（直到 `BV Step 3` 拿到 `蒼白君主的號令` 再換回 `瘟疫之捷`）

- **`飛刃風暴 (Blade Vortex)` [武器組 I · 主力 6 連]**：`割除` + `耐久 II` + `致命毒藥 II` + `特卡蒂的憤怒` + `野性殘暴 II`（`BV Swap` 剛轉 4 孔先裝前 3 顆，開 5–6 孔補滿 `特卡蒂的憤怒` 與 `野性殘暴 II`）
- **`毒蛇噬咬 (Viper's Bite)` [武器組 II · 位移＋轉壞死劇毒]**：
  - `BV Swap`（≤5D）：`致命毒藥 II` + `盛怒 III` + `疾速攻擊 II` + `穿刺`（提示：僅負責上穿刺不抽刺）+ `近身戰 II`
  - `BV Step 2–3 / Medium Budget+`（~100D+）：`疾速攻擊 II` + **`艾爾卡莉之慾`** + `致命毒藥 II` + `野性殘暴 II` + `穿刺`（亦可在 `BV Step 3` 刷圖改用 `先祖怒嚎 II`；`盛怒 III` 移到 `暗影斗篷` 上！）
- **`瀆神 (Blasphemy)` [常駐護衛自動穿刺光環]**：**`排斥 (Repulsion)`** + `冷卻時間恢復 II` + `穿刺`（提示：專職上穿刺不抽刺）+ `增幅光環 II` + `撲殺 II`（`BV Step 3` 前第 5 孔可用 `野性殘暴 II`）
- **`維里西姆顯化 (Verisium Manifestations)` [30 精魂 · 護衛鋪穿刺]**：`疾速攻擊 II` + `連鎖 II` + `多重射擊 II` + `穿刺`（專職上穿刺）+ `神主的掌握`（`BV Swap` 初期可用 `投射物加速`＋`臨終恐息`）
- **`卡爾葛之痕 (Remnants of Kalguur)` [30 精魂 · 溢出護衛燃料]**：`豐沛痕跡 II` + `和諧痕跡 II` + `痕跡強度` + `精準 I`
- **`貪婪蟲群 (Ravenous Swarm)` → `瘟疫之捷 (Herald of Plague)` [30 精魂]**：
  - `BV Swap` / `Step 2`：開 `貪婪蟲群`（串 `穿刺` + `遞增之毒` + `疾速攻擊 II` + `衰敗`）自動幫進圖第一波怪上毒！
  - `BV Step 3+`（裝備 `蒼白君主的號令` 含 `Moderate Virulence` 全域擊中中毒後）：卸下 `貪婪蟲群`，換開 **`瘟疫之捷`（串 `混沌專精`）**！
- **`暗影斗篷 (Shroud)` [武器組 I · 安全潛行＋補盛怒]**：`恢復 I`（或 `恢復 II`）+ `迷惑幽影` + `冷卻時間恢復 II` + `盛怒 III`（`BV Step 3+`）
- **`詛亡低語 (Whispers of the Damned)`**：`迴響戰吼` + `機動性` + `增幅光環 II` + `憤怒戰吼`
- **`絕望 (Despair)` [BV Step 3+ 打王降混抗]**：`阿茲里的魅惑` + `德瑞的毀滅` + `法術迴響` + `擴展` + `增強詛咒`
- **主手血瓶技能 `毒膿／Toxic Pustule` [BV Step 3+]**：`冷卻時間恢復 II` + `爆裂瘟疫` + `劇毒孢子` + `穿刺`（專職上穿刺）+ `增幅光環 II`
- **鞋子血瓶技能 `分解 (Decompose)` [BV Step 3+]**：`致命毒藥 II` + `增幅光環 II` + `持續地面 II` + `毒蛇之霧` + `爆裂瘟疫`（`BV Step 3` 可用 `凋零之觸` 取代 `毒蛇之霧`）

**毒 BV 實戰操作循環：**
- **刷圖**：進圖靠 `貪婪蟲群`（或 `蒼白君主的號令` 全域中毒）自動上毒 → 短按引導 `飛刃風暴` 抽出穿刺開始旋轉 → 用 `毒蛇噬咬` 在怪群間高速位移兼疊盛怒 → `瀆神+排斥` 與 `維里西姆顯化` 會自動不斷鋪穿刺，走進怪堆偶爾點一下 `飛刃風暴` 續刃即可；遇到大型祭壇／探險補放 `詛亡低語`！
- **打王**：貼王狂砍 `毒蛇噬咬`（把 `飛刃風暴` 繞身打出的普通毒全部轉成無限疊層壞死劇毒並叫巨蛇啃咬）；若身上旋轉刀刃用完，等 `毒蛇噬咬` 把王的穿刺疊滿（約 22 層）再引導一次 `飛刃風暴` 全部抽出來重開循環！

---

## 六、官方天賦樹路線（Lv 80 基礎 76 點 → Lv 100 終局 114 點＋武器組 9 點）

![Ky 酸性靈藥→毒 BV 飛刃風暴追獵者天賦樹路線圖](assets/acidic-concoction-pathfinder-1.0-tree.svg)

> **主樹總計：114 點（25 個核心大點＋3 顆珠寶插槽，精準貼齊 Ky Act 1–6 與 BV Step 3 主幹！）**  
> **分幕累計點數：** Act 1 = 17 點 → Act 2 = 32 點 → Act 3 = 46 點 → Act 4 = 62 點 → Act 5（Lv 80 轉 BV 基礎）= **76 點** → Act 6（Lv 90–100 毒 BV 完全體）= **114 點**。  
> **武器組切換（額外預留 9 點，總計 123 點滿等上限 · 路線外／武器組專用）：**  
> - **武器組 I（`飛刃風暴` 範圍）**：點出 **`眩旋橫掃 (Dizzying Sweep)`**（攻擊範圍傷 +20%、攻擊範圍 +10%）；主樹若多點數亦可選 **`堅定延伸 (Resolute Reach)`**／**`狂亂延伸 (Frantic Reach)`**（路線外／可選）。  
> - **武器組 II（`毒蛇噬咬` 近戰攻速與距離）**：點出 **`迅捷打擊 (Rapid Strike)`**（近戰攻速 +8%）、**`延伸打擊 (Reaching Strike)`**（近戰傷 +25%、打擊距離 +0.2m）與 **`普蘭德斯傳家寶 (Perandus Heirloom)`**（匕首近戰距離 +0.4m）。  
> - **項鍊塗油（路線外／塗油）**：`拒絕命運` 必塗油 **`灌注劇毒 (Instilled Venom)`**（中毒持續 +15%，目標每層壞死劇毒提供 10% 機率擊中施加 4 秒凋零，等於免費 +50% 以上更多傷害！）。

| 順序 | 階段 | 天賦大點 / 珠寶洞（官方雙語名稱） | 官方核心效果 |
| --- | --- | --- | --- |
| 1 | Act 1 | **敏銳本能 (Honed Instincts)** | 增加 10% 投射物速度、增加 6% 攻擊速度、+10 敏捷 |
| 2 | Act 1 | **惡性創傷 (Vile Wounds)** | 對受異常狀態影響的敵人增加 33% 擊中傷害 |
| 3 | Act 1 | **疊加毒素 (Stacking Toxins)** | 目標可同時受你的中毒影響 +1 層；代價：中毒幅度減少 20% |
| 4 | Act 1 | **持久毒素 (Lasting Toxins)** | 增加 10% 技能效果持續時間、增加 40% 中毒持續時間 |
| 5 | Act 2 | **致殘毒素 (Crippling Toxins)** | 增加 25% 中毒幅度；對中毒敵人的攻擊擊中有 25% 機率癱瘓 |
| 6 | Act 2 | **吸收之力 (Imbibed Power)** | 過去 8 秒喝藥增加 6% 攻擊速度；過去 8 秒喝生命藥劑增加 25% 傷害 |
| 7 | Act 2 | **癱瘓打擊 (Maiming Strike)** | 增加 25% 攻擊傷害、攻擊擊中有 25% 機率癱瘓 |
| 8 | Act 3 | **深秋密林 (Autumn Forest)** | 生命藥劑每秒獲得 0.25 充能、增加 20% 物理傷害 |
| 9 | Act 3 | **暖秋密林 (Spring Forest)** | 魔力藥劑每秒獲得 0.25 充能（維持前期酸性靈藥充能） |
| 10 | Act 3 | **維里迪的恩賜 (Viridi's Boon)** | ★ 隱藏雙前置點：需同時點出「深秋密林＋暖秋密林」才會在中間解鎖顯現！；使用藥劑時獲得猛攻、使用生命藥劑時移除自身中毒 |
| 11 | Act 3 | **高貴之狼 (The Noble Wolf)** | 增加 5% 技能精魂保留效用、+10 敏捷 |
| 12 | Act 4 | **逃逸速度 (Escape Velocity)** | 增加 3% 移動速度、增加 30% 閃避值 |
| 13 | Act 4 | **低容忍 (Low Tolerance)** | 對未中毒目標施加的中毒幅度增加 60% |
| 14 | Act 4 | **灌注之刃 (Infused Edge)** | 增加 15% 中毒持續時間；擊殺受壞死劇毒敵人回復 2% 最大魔力 |
| 15 | Act 4 | **砥礪之刃 (Honed Blade)** | 增加 15% 命中值；對稀有和傳奇敵人增加 50% 擊中傷害 |
| 16 | Act 5 | **手裏劍／`Shuriken `** | 目標可承受 +2 最大穿刺層數；25% 超越機率額外抽取一層穿刺（毒 BV 核心） |
| 17 | Act 5 | **蓄積毒素 (Building Toxins)** | 目標可同時受你的中毒影響 +1 層；代價：中毒持續時間減少 20% |
| 18 | Act 5 | **遞增毒素 (Escalating Toxins)** | 近期每施加 1 次中毒增加 10% 中毒持續時間，最高 100% |
| 19 | Act 5 | **劇毒耐性 (Toxic Tolerance)** | 免疫中毒 |
| 20 | Act 6 / Lv 90–100 終局 | **全然混沌 (Pure Chaos)** | 獲得等同於 11% 傷害的額外混沌傷害 |
| 21 | Act 6 / Lv 90–100 終局 | **枯萎 (Wither Away)** | 未凋零敵人進入存在範圍時施加 8 秒凋零、增加 20% 凋零幅度 |
| 22 | Act 6 / Lv 90–100 終局 | **拷問者的快感 (Torturer's Thrill)** | 過去 8 秒每抽取 1 層穿刺增加 4% 穿刺幅度，最高 40% |
| 23 | Act 6 / Lv 90–100 終局 | **組織切除 (Necrosectomy)** | 目標每層壞死劇毒增加 15% 穿刺幅度，最高 45% |
| 24 | Act 6 / Lv 90–100 終局 | **潰爛傷口 (Festering Wounds)** | 增加 20% 中毒持續時間、目標每層穿刺增加 1% 中毒幅度 |
| 25 | Act 6 / Lv 90–100 終局 | **獵鷹技法 (Falcon Technique)** | 每 20 敏捷增加 1% 攻擊速度，最高 12% |
| 26 | Act 6 / Lv 90–100 終局 | **珠寶插槽 ①**（`[Jewel] Socket` · 節點 `33989`） | Ky 指定洞位：BV Swap 先插綠寶石；BV Step 3 插 蒼白君主的號令 (Moderate Virulence 全域擊中中毒) |
| 27 | Act 6 / Lv 90–100 終局 | **珠寶插槽 ②**（`[Jewel] Socket` · 節點 `47055`） | Ky 指定洞位：BV Swap 插綠寶石；BV Step 2+ 插 水井之心 (額外混沌傷＞技持＞毒持＞毒幅) |
| 28 | Act 6 / Lv 90–100 終局 | **珠寶插槽 ③**（`[Jewel] Socket` · 節點 `6230`） | 終局補洞：插 4 詞中毒幅度／持續／攻速／生命綠寶石 |

---

## 七、分階段裝備詞條、符文鑄造與三階終局畢業配裝（含市集直購連結）

### 1. 主線拓荒裝備重點與防禦轉型
- **優先度**：**高物理 DPS 雙匕首（避開 `月之匕首`）＞ 移速鞋（15%→25%）＞ 物理點傷與攻速戒指／手套 ＞ 三元素抗性 75%**。
- **前期防具建議**：主線期間優先穿**護甲或護甲／閃避混防裝**（主線護甲減傷體感極強），進入異界轉毒 BV 後再全面換成 **高符文保護基底防具**！
- **高符文保護（Runic Ward）4 大畢業基底（Verisium Anvil 符文鑄造）**：
  - 胸甲：**`光滑外衣 (Sleek Jacket)`**（最高護衛胸甲，必找高生命＋50+ 精魂＋24–28% 護衛，插雙 **`增援保護符文 (Warding Rune of Reinforcement)`**）
  - 頭盔：**`獰笑之面 (Grinning Mask)`**（生命＋抗性＋插 `完美冰川符文`）
  - 手套：**`牢固裹手 (Secured Wraps)`**（預算可用 **`亮澤護腕 (Polished Bracers)`**；`Medium Budget` 做 2 孔 ilvl 75+ 立刻插 **`卡特拉的愁悵`**＋**`席里斯魔偶`**）
  - 鞋子：**`捷足輕鞋 (Daggerfoot Shoes)`**（30–35% 移速＋高生命抗性；`BV Step 3` **先符文鑄造再血瓶抽 `分解`**，插 **`瑟雷的凱旋`**＋**`烏爾摩堤的消減靈魂核心`**）

### 2. 三階終局配裝與工藝順序（貼齊 Mobalytics `BV Swap` → `Step 2–3` → `Medium Budget`）
- **🟢 BV Swap 起步（≤5D · 剛轉毒 BV）**：
  - 雙 170–180 pDPS **`五指短劍 (Cinquedea)`**（帶擊中回血後綴＋`高階鍛鐵符文`）
  - **`冰風軌跡 (Icefang Orbit)`**（+32% 中毒幅度＋物理點傷＋全傷冰緩）＋ **`薛朗的背包 (Shavronne's Satchel)`**（血水同時回 ES）
  - 符文鑄造防具湊 **600+ 符文保護** ＋ 2 顆綠寶石（洞 `33989`、`47055`，找中毒傷／幅度／攻速／生命藥劑回復）
- **🟠 BV Step 2–3（~100D · 核心畢業）**：
  - 第一個大件直購 **`拒絕命運 (Defiance of Destiny)`** 並塗油 **`灌注劇毒 (Instilled Venom)`**！
  - 腰帶二選一：**`瑞斯拉薩之纏 (Ryslatha's Coil)`**（最高傷害，30–40% 更多最大物傷）或續穿 **`薛朗的背包`**（最坦容錯）。
  - 珠寶雙核心：洞 `33989` 插 **`蒼白君主的號令 (Pale Sovereign's Demand)`**（必找 `Moderate Virulence` 親和提供全域擊中中毒；**需裝備上有至少 1 條異常標籤詞綴**，如胸甲/鞋子的減少流血/感電持續、匕首後綴異常幅度、手套卡特拉異常詞綴或戒指褻瀆詞綴來觸發！）；洞 `47055` 插 **`水井之心 (Heart of the Well)`**（詞綴優先：`#% 額外混沌傷 ＞ 技能效果持續時間 ＞ 異常/中毒持續時間 ＞ 異常/中毒幅度 ＞ 擊殺中毒敵人回血`）。
  - 武器升級：主手用 **`科馬凱的血瓶 (Bloodvial of Komaki)`** 做帶 **毒膿／Toxic Pustule** 的 300+ pDPS `五指短劍`（插 **`阿斯垂德的創造`**，**中 `Engulf in Darkness` 立刻賣掉重做**）；副手高物傷＋異常幅度 `五指短劍` 插 **`特盧達納魔偶`**。
  - 鞋子升級：先符文鑄造 `捷足輕鞋` 再用血瓶抽 **`分解 (Decompose)`**！
- **🟣 BV Medium Budget+ 完全體（上不封頂）**：
  - 雙孔 ilvl 75+ **`牢固裹手 (Secured Wraps)`** 立刻插 **`卡特拉的愁悵 (Katla's Gloom)`** ＋ **`席里斯魔偶 (Idol of Sirrius)`**，洗出 +38% 中毒幅度＋+20% 異常幅度＋攻速＋最大生命！
  - 鏡級雙 350–450+ pDPS `五指短劍` ＋ 30% 頂 roll `拒絕命運` ＋ 40% 頂 roll `瑞斯拉薩之纏` ＋ 第 3 洞（`6230`）補 4 詞頂級中毒／持續／攻速綠寶石。

### 3. 國際服市集即時直購連結（`status: securable`）

| 關鍵傳奇 / 工藝 / 符文 / 寶石 | 用途與參考市價（poe.ninja 快取） | 國際服 Trade2 直購連結 |
| --- | --- | --- |
| **拒絕命運 (Defiance of Destiny)** | BV Step 2+ 核心防猝死項鍊（被打前回復 20–30% 失血，必塗油灌注劇毒） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Defiance+of+Destiny%22%2C%22type%22%3A%22Jade+Amulet%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **瑞斯拉薩之纏 (Ryslatha's Coil)** | BV Step 2–3 高傷害腰帶（30–40% 更多最大物傷＋藥劑生命回復率） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Ryslatha%27s+Coil%22%2C%22type%22%3A%22Ornate+Belt%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **薛朗的背包 (Shavronne's Satchel)** | BV Swap 起步與最坦防禦腰帶（血水回復同時套用至 ES＋20–30% 藥劑充能） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Shavronne%27s+Satchel%22%2C%22type%22%3A%22Fine+Belt%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **冰風軌跡 (Icefang Orbit)** | BV Swap 起步戒指（物理點傷＋25–35% 中毒幅度＋全傷冰緩中毒敵） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Icefang+Orbit%22%2C%22type%22%3A%22Iron+Ring%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **蒼白君主的號令 (Pale Sovereign's Demand)** | BV Step 3 核心傳奇珠寶（鎖定 Moderate Virulence 親和提供全域擊中中毒） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22name%22%3A%22Pale%20Sovereign's%20Demand%22%2C%22type%22%3A%22Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **水井之心 (Heart of the Well)** | BV Step 2+ 核心傳奇珠寶（額外混沌傷＞技能持續＞中毒持續＞中毒幅度） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Heart+of+the+Well%22%2C%22type%22%3A%22Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **排斥 (Repulsion)** | 轉毒 BV 必買技能寶石（無法用未切割寶石切出！串進瀆神＋穿刺自動鋪刺） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Repulsion%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **科馬凱的血瓶 (Bloodvial of Komaki)** | 0.57D · 血瓶工藝核心（主手五指短劍抽毒膿、捷足輕鞋抽分解） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22type%22%3A%22Bloodvial%20of%20Komaki%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **卡特拉的愁悵 (Katla's Gloom)** | 0.44D · Medium Budget 雙孔牢固裹手必插符文（解鎖高階異常詞綴池） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Katla%27s+Gloom%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **席里斯魔偶 (Idol of Sirrius)** | 1.80D · Medium Budget 手套第 2 孔鑲嵌魔偶 | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Idol+of+Sirrius%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **阿斯垂德的創造 (Astrid's Creativity)** | 3.42D · 主手五指短劍進階鑲嵌符文 | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Astrid%27s+Creativity%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **瑟雷的凱旋 (Serle's Triumph)** | 0.69D · 分解鞋子第 1 孔鑲嵌符文 | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Serle%27s+Triumph%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **特盧達納魔偶 (Idol of Thruldana)** | 0.08D · 副手五指短劍鑲嵌魔偶 | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Idol+of+Thruldana%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **烏爾摩堤的消減靈魂核心 (Uromoti's Soul Core of Attenuation)** | 0.04D · 鞋子鑲嵌靈魂核心（拉長中毒持續時間） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Uromoti%27s+Soul+Core+of+Attenuation%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **特卡蒂的憤怒 (Tacati's Ire)** | 0.01D · 飛刃風暴核心血脈輔助（盛怒越高、中毒跳傷越快） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Tacati%27s+Ire%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **艾爾卡莉之慾 (Arakaali's Lust)** | 0.01D · 毒蛇噬咬核心血脈輔助（目標越多中毒造成越高傷害） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Arakaali%27s+Lust%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **阿茲里的魅惑 (Atziri's Allure)** | 絕望詛咒核心血脈輔助 | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Atziri%27s+Allure%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **德瑞的毀滅 (Doedre's Undoing)** | 0.38D · 絕望詛咒核心血脈輔助 | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Doedre%27s+Undoing%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **神主的掌握 (Dominus' Grasp)** | 維里西姆顯化進階血脈輔助 | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Dominus%27+Grasp%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **五指短劍 (Cinquedea)** | 轉毒 BV 必用雙持匕首基底（自帶「擊中時額外抽取一層穿刺」） | [直購搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Cinquedea%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |

---

## 八、零雜訊繁中商店 Regex、CLI 查價與篩選器

### 1. 商店搜尋 Regex（直接貼入 NPC 搜尋框）
- **Act 1–4 雙匕首開荒商店過濾（繁中）**：
```text
"移動速度|物理傷害|近戰技能|攻擊速度|匕首"
```
- **終局毒 BV 護衛防具＋雙匕首基底過濾（繁中）**：
```text
"五指短劍|光滑外衣|獰笑之面|牢固裹手|捷足輕鞋|移動速度|精魂"
```

### 2. 本機 CLI 快速查價與 Trade2 指令
```powershell
node tools/cli.mjs trade "Defiance of Destiny" --live
node tools/cli.mjs trade "Ryslatha's Coil" --live
node tools/cli.mjs trade "Repulsion" --live
node tools/cli.mjs price "Bloodvial of Komaki"
node tools/cli.mjs price "Katla's Gloom"
```

### 3. 推薦物品篩選器（NeverSink 1.0 底座）
- 與毒系追獵共用翡翠毒綠框 3 階段篩選器：
  - [階段 1：拓荒 (Semi-Strict)](../../filters/01-Pathfinder-Poison-Campaign.filter)
  - [階段 2：異界初期 (Strict)](../../filters/02-Pathfinder-Poison-EarlyMaps.filter)
  - [階段 3：終局高速 (Very-Strict)](../../filters/03-Pathfinder-Poison-Endgame.filter)
