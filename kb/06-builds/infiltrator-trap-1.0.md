# PoE2 1.0 暗影刺客潛伏者・破片穿刺飛鏢陷阱 (Infiltrator Shrapnel & Dart Trap) 1 級到異界完整攻略

> 適用版本：**Patch 1.0.0 — Conquerors of Wraeclast（瓦爾克拉斯征服者）** · 國際服 + 繁體中文
> 職業／昇華：**暗影刺客 (Shadow)** → **潛伏者 (Infiltrator)**（1.0 賽季熱門度第 2 名，佔比 8.70%）
> 定位：前期「冰凍＋碎冰」控場推圖，中後期「破片疊穿刺 → 飛鏢陷阱抽取 → 靈體穿刺混沌爆炸」，遠程、低裝備需求的開荒流派。
> 研究與校對：國際（Conquest Capped、Goratha/Maxroll 經 PoE Source、poe-vault、Raiddex）＋繁中（惡魔貓、Gamerch、Ludens）共 9 個來源，並逐條對照 repo 內 PoE2DB 1.0 技能與天賦原文。來源與差異表見 [research/infiltrator-sources.md](research/infiltrator-sources.md)。

---

## 一、核心機制：這個流派到底怎麼打傷害？

### 1. 三個一定要懂的規則
1. **陷阱、飛鏢陷阱都是「攻擊 (Attack)」技能。** 天賦樹上的「攻擊傷害」節點全部有效，這也是本版天賦大改的原因。
2. **施加穿刺的那一擊，不能抽取穿刺。** `破片陷阱 (Shrapnel Trap)` 每次擊中施加 3–5 層穿刺（隨寶石等級），但抽不到自己的穿刺；要靠其他技能來抽：
   - **Act 1–2：** `急凍陷阱 (Freezing Trap)` 擊中時會額外抽取穿刺，並觸發冰之碎片。
   - **Act 3 起：** 昇華的 `飛鏢陷阱 (Dart Traps)` 在你的危險 (Hazard) 觸發時自動發射，負責抽取穿刺。
3. **飛鏢陷阱必定施加中毒；抽取「中毒敵人」身上的穿刺才會爆炸**（Conquest Capped）。第 3 昇華 `目標：馬雷葛蘿的工作坊` 讓穿刺變成靈體穿刺，抽取時的混沌範圍傷害會施加神經毒素（持續緩速敵人）。

### 2. 打王循環：潛行 → 放陷阱 → 引爆
- `暗影斗篷 (Shroud)` 需要武器組 II 拿匕首。使用後衝刺並進入潛行；**潛行中放下的陷阱不會被觸發**，破隱時依放置順序觸發（Gamerch、Raiddex）。
- Lv 31 取得 **`引爆 (Detonate)`**：依放置順序觸發所有已放好的陷阱，觸發的陷阱範圍增加 8–30%；**在潛行中使用時全部算伏擊 (Ambush)**，吃黑暗 (Darkness) 增傷。這是所有線上攻略的打王核心，舊版攻略漏掉了。
- 天賦 `普洛斯彼羅的協議 (Prospero's Pact)`、`破壞裝置 (Devastating Devices)` 只對「破隱觸發」的陷阱有效，所以和引爆同時在 Act 3 點。
- 暗影斗篷的冷卻：**沒有剩餘次數且不在潛行中時**，擊殺敵人會重置冷卻。潛行中冷卻不會轉，單純趕路記得主動破隱（惡魔貓）。

### 3. 新手必避 4 個坑
1. **主手必須拿陷阱武器 (`Traps`)。** 陷阱技能都要求陷阱武器，武器本身附帶 `破片陷阱`。前期看 **物理點傷與 % 物理傷害**，之後找 **全部陷阱技能等級 +#**。
2. **雙武器組要設好。** 武器組 I 陷阱武器、武器組 II 任意匕首。在技能面板 `G` 把 `暗影斗篷` 限定武器組 II、所有陷阱限定武器組 I，按鍵時會自動切換。
3. **`精心設陷 (Calculated Traps)` 不能亂插。** 它讓陷阱「不會被敵人觸發」，只能被引爆器引爆；沒帶 `引爆` 時陷阱永遠不會爆。
4. **`連鎖反應 (Chain Reaction)` 只適合潛行打王。** 它先給 25% 更少陷阱傷害，只有離開潛行時依序觸發，每個陷阱才 +10% 更多傷害；一般跑圖是純扣傷。


### 三價位 Endgame 強度評測與 PoB2 實測（對照 1.0 全流派平均）

> **採購策略：** 手上有神聖石時**優先搶買「看漲的畢業傳奇、傳奇珠寶與血脈輔助」**，金裝可晚點等跌價再補。跨流派完整搶購表（含全部 12 種 1.0 傳奇珠寶與市集直連）見 → [PoE2 1.0 畢業傳奇提前採購清單](../07-economy/endgame-uniques-buying-guide-1.0.md)
> **PoB2 實跑驗證基準：** 以下三價位皆由 **Path of Building 2 (v0.26.0 · PoE2 1.0)** 載入完整天賦（含 8 昇華＋2/3/4 珠寶洞）、5–6 連技能與裝備實跑驗證（設定：巔峰頭目 Pinnacle Boss、滿血＋目標中毒啟用。註：PoB2 v0.26.0 未自動加總 `飛鏢陷阱` 抽穿刺與 `引爆` 破隱伏擊，下表為 `破片`＋`集束` 直傷基準，實戰頭目爆發顯著高於此值。）。
> **評分標準：** **以 1.0 全流派 Endgame 平均水準（★★★☆☆）為基準橫向比較**，不因造價提高就盲目加星，誠實呈現流派本身短板與代價。

三價位 PoB2 實測數據與跨流派真實評分

| 指標 / 橫向評分（★★★☆☆ = 1.0 全流派平均） | 🟢 T1–T15 異界起步（≤5D · Lv 90 · 非完全體） | 🟠 T16／巔峰王畢業（~100D · Lv 95） | 🟣 最終完全體（上不封頂 · Lv 100） |
| --- | --- | --- | --- |
| **PoB2 巔峰頭目 FullDPS** | **7,947**（2 珠寶洞） | **23,490**（3 珠寶洞） | **50,994**（4 珠寶洞） |
| **PoB2 生命 / ES / 總 EHP** | 1,106 / 3,082 / **10,962** | 1,556 / 3,150 / **18,985** | 1,726 / 4,135 / **27,041** |
| **PoB2 精魂 / 格擋 / 閃避 / 移速** | 145 精魂 · 格擋 0% · 閃避 18% · +30% | 236 精魂 · 格擋 0% · 閃避 47% · +34% | 224 精魂 · 格擋 0% · 閃避 53% · +34% |
| **傷害輸出強度** | ★★★☆☆（7.9k 直傷基準＋飛鏢抽穿刺，約平均水準） | ★★★★☆（23.5k 直傷基準＋明恩／達拉，高於平均） | ★★★★★（51.0k 直傷基準＋伏擊穿刺，頂級爆發） |
| **生存坦度強度** | ★★☆☆☆（11.0k EHP 且阿茲里的蔑視 10% 繞過 ES，偏脆） | ★★★☆☆（19.0k EHP，明恩的慧心扣 20% 血／30% 防，僅平均） | ★★★★☆（27.0k EHP＋53% 閃避，高於平均） |
| **清怪速度** | ★★★☆☆（陷阱投擲與觸發有延遲，約平均） | ★★★☆☆（100D 仍有觸發延遲，不如即時弓／法術） | ★★★★☆（換上獵首加速後才高於平均） |
| **打王表現** | ★★★★☆（預鋪陷阱＋潛行引爆，先天打王強項） | ★★★★★（4 連段穿刺爆發，T0 打王梯隊） | ★★★★★（全遊戲頂級預鋪一波爆發） |
| **刷圖速度** | ★★★☆☆（+30% 移速＋暗影斗篷，約平均） | ★★★★☆（+34% 移速＋高冷卻銜接） | ★★★★★（獵首 60 秒偷詞＋34% 移速） |
| **續航能力** | ★★☆☆☆（集束陷阱每發 60–107 魔力，明顯低於平均） | ★★★☆☆（達拉的渴望 90% 耗魔＋Mechanical Genius（路線外）回到平均） | ★★★☆☆（仍需管理魔力與冷卻循環，非無憂續航） |
| **操作難度** | ★★★★☆（偏高：需切武器組 II 匕首潛行＋預鋪＋引爆） | ★★★★☆（偏高：造價提升不會簡化連段操作） | ★★★★☆（偏高：高上限仰賴準確破隱時機） |

### 完全體 PoB2 匯入碼（PoB2 v0.26.0 實跑驗證）

> 直接複製代碼貼進 PoB2「Import/Export Build → Import from code」，全部 12 套總集亦收錄於 [pob-codes-1.0.md](pob-codes-1.0.md)。

<details><summary>🟢 低價位（≤5D · Lv 90 · FullDPS 7,947 / EHP 10,962）PoB2 匯入碼</summary>

```text
eJzVWdty2zgSfedXoFiV2gdh17gTTFmZ8i0ebSWzHsuZeUwhZFvChgI0JGTH8_VTIHWhLvYqmVTNzouLaJxG92l0N1v06Q9fZhV6gLqx3g1T-i-SInCFL62bDNMPd2__qdMf3iSnNyZM_3N_vrBV3GFvEoRO2xWq4AGqYZqTFAVTTyD8sjqMfKQpKirTND-ZGQzT8dSU_jFFpinAlRebjZG7t1WoTfB1imbGurEvPkO4rv1iPkxpih4sPL73JQzTi7N3F-P0pLV_VwMgUwT7AOM5FBEZ5QidxiUKNlQwTK9cOTEz-FhF06EGWPtHP5Klf6NymIotx6KEpcj5EpphKoTSHFPClcCCaZlhRggTWAjGOBY5YwRzlWUacyWyHFOWM4kVpbnCUhEhMdcqU5hlOSVY8pxHZM4ppiJjEnPBOMdMKJFhyanIMWetRaqIwDQjWmPBMkkwz1ROsVRCckwV1xlmIpcai1xJhhnhmmBOlOBYchZ3c5EJLCWlAnPJicAsz5jCghClsdA015hRzhVWLNcCS5oJimWmGcWcZkpimcvorcgpw0LFAHTuZ0prrJjIFdZKCMwyQTPMhRA5ZpnmAiuuZI4Fjx5zyrTGlPFcY8W5kpjRTCjMWUYoZkrmGnPOlcKU5KL1OOeYKcLbiBOJpdKtHzzGPcuzqCtEjAIlOaYZEwpLzXWOueKSYaq5zLAkXOaYaqZV5CMlllnkQ4WIeEIZxYxllGOaZ4xhkcscK6ZjEHguKI5CKrNMYk400ZhTkVHMM50TTAXhWNHIleWi3dS69ZGQeIMZxUIKojBXSmkstaAaCy5lzAemOOaZVByznEcjOo9BJPkqi2Met3XQrNZrSZuXMUVb4ymyAWZxSUksjV1Q60kPRLv6ac872TJxehIrpy2uk1hd7dP4s62qZlVocTGG0C-2pQjZciNdyRE486mCcpiGegFddZ9tTmqr27qiWpQwcm8XVXV5M15hK_MpdpaLatEEqNFdbebo3DdN-iY5vYYZcma2LPw-JEWTjud7CKY0wZyMAsyak-v4pzV6DbOlQodfdjBGUvTbwlQ2PHWLbddP9qye14vQwtFodJTVtcJ4MZ_7Otw9-m-3fuFdAS52TSjRWQ3mOOI9rai09OTb3bi6v7eFBVccHYWNxvcIw49wH44yG4F_mu2F91XpHx26hcI_QH006ZXiSu_bqHfHxQr_TrU1ntZm7qDqKmeP7vb2MTxXGn_nyroFU8-OtdyC_w6J_D1y595UzSZ5rqe-CejSuAL2U6e_eQyrFr-E_5WkfrWu7Nyu90n1N48hFfEr-F9J6hKaubEHCK02jiGzxn49k-VssRwUuvmiGyva59bYcsCIz9vzRZSsZ4tbU9vw9Brdnt1eJcvRvpsMfgUz9y55D8XUONtA2YqTnzsPXyNGktFsXtnChuY1Ysl1bVxoUOvGa7TV6ZLlyPM4tcUU3U1r_9jKGzQ1D4AGFK3fAx8aSAYcBY_exaggf49M1Z3SHd0kuXwVL6gGE526mT41tjAVujQzM4HkrCwbxGQ8Qci9Xbqlu__2uTUBkgEjr6L-RW1DTxmde7doktP2Lt8kmziyXhw__DT6-cNVchZ-t7X9R4MubVMa65JrX5XowtZFBWErhtfGOkTFq8j0vfliZ4sZemfvAZkGXX0JtVlLrxzUkyc0nlqoyoSSVmXpWjCfwaFPT3PTNNDsQAeUkchndvCgfT58n0_bTR5rG6aQ3JkQoIYS3fpPsMVlQMkLhgZcdmGdGt-gW2hsE2ItJ1G-y_7Cuweo4ygW_P90WLyYyNeVf4AmGblQ28IEWAn6nrdZQ1vnqd7Nmig9C8EUn5tkkMk-w-hrMqC61bx6MPGHcEwi6yYbvvHqe3RX8nd2Mg3Oukl_c5-cfI7c1S_oaozOvQ9N8s4UUC6f-7w46ef7e_8AM3ABjecA5WEujB3kkh9xsW9tDYeI_skAqBdv92y2iCU19pWpV4teX6LJgLYsx3Nb25AM2F5vuan9f6EItoJVhxlw0lfR5ECY5AstYrUbT7-q2pCbqkfyUBPJnmMZkxHdxks4m0GYPjWhW-2SPFxbXWK3pBl7MbEPsfzKi91npZ9jFQP3fViRr2eln2Gln0_LAdNxb-QCVJWdwGG6-bN0L2_ROVQheWsddE-7zbL17bj309fWG3smjPsEKHmx2P4Nj1AhmozNfD61NSTxxbXx93B7oOyl9_X2CYfrafuEndZ0gMTLg01Hgv1fklgPaIe-_1Q-tKPmMO1mM9T_CNV9qNpAfoRqBmEDYLuAc18-obN65hf1BsV3Ud27cgMQ-8f40NuXu_tdS94A1C4gln2fSXYQwDYAvecCVD0D-e52d9_PfNnbhT37ba-7ofW03Y7Y7eOFd_d2spy2u8X2vL2W7V7oyM0XK-vgYPY0atrPcagJdfvvghvrnCmqbvbvowvvShusb3-fxMaRok_eV2Bc78fCQYWraOfG28Y7KA9odVTXLndku2X8_bH7b4s_AOFwyqg=
```

</details>

<details><summary>🟠 中價位（~100D · Lv 95 · FullDPS 23,490 / EHP 18,985）PoB2 匯入碼</summary>

```text
eJzVWdty2zgSfedXoFiVmgdj1rgTTNmZ8kVxNOtkPZYz85iCRUjCGgQ0BGTHf78FUrKoi71ONlWz86IigNPoPo3uZoM6-uVrbcG9boLx7jjH_0A50G7sK-Omx_nnm_c_y_yXd9nRlYqzf01OF8amFfIuA-CoHQGr77U9zkueg6iaqY6_rzZDX3AOxlaF8EnV-jgfzVTlH3Kgwli76my9MHQTY2Ojom9yUCvjRn58p-NF4xfz4xzn4N7oh4--0sf52cnl2Sg_bPXfNFoDNY7mXo_mepyQaR6AozQE0USrj_OBq6aq1l9qU-UgNlo_2Ye_oKV9w-o4ZxuGpRmSA-crHY5zxoSkECMqGGRE8gIShAiDjBFCISsJQZCKopCQClaUEJOScCgwLgXkAjEOqRSFgKQoMYKcljQhS4ohZgXhkDJCKSRMsAJyilkJKWk1YoEYxAWSEjJScARpIUoMuWCcQiyoLCBhJZeQlYITSBCVCFIkGIWckrRasoJBzjFmkHKKGCRlQQRkCAkJmcSlhARTKqAgpWSQ44JhyAtJMKS4EBzykidrWYkJZCI5oDO_EFJCQVgpoBSMQVIwXEDKGCshKSRlUFDBS8hosphiIiXEhJYSCkoFhwQXTEBKCoQhEbyUkFIqBMSoZK3FJYVEINp6HHHIhWztoMnvRVkkWcaSFzAqIS4IE5BLKktIBeUEYkl5ATmivIRYEikSH84hLxIfzFjCI0wwJKTAFOKyIASykpdQEJmcQEuGYZrEvCg4pEgiCSlmBYa0kCWCmCEKMSOigJiLAkMmi4JCUhSIQ8IlSQ7GAmIpCIO0FEhCRkmigRiSEBc8hQ9BlECBk8tIyVodUrZUEUqBUGBIKErOEqREkGBCCshJmeaJwBQyzlBaFUJCLhlOWjhPQUcEhbTggkJS0sRElumkULlKlZQsbbKF1fhppg3-lAetaTkwUddpiFHKv21Qa2cPhPeBWnN7INJlcqv0cMOOo8OUw22aH6Y8b59Gd8basEr5NBjp2E_75RQw1Xp2NQ-0U7dWV8d5bBa6qzMn653aOmPc2C4qPXTvF9aeX41WWKtuU407s4sQdQNuGjUHpz6E_F12dKFr4FS9LEF9SA6mHc-POqpKRXU4jLoOhxfpp1V6oeulQIdf1lKCcvDnQlkTH7vBpumHO1pPm0Vs4WA4fJXWJ4HRYj73Tbx58N-v_cy7sXapfusKnDRavY54TyoJLS35fjMGk4kZG-3Gr_bCWuJHuOGDnsRXqU3A_5ntuVHWqp8CONfBNPpVijuZ0El8hwXdRimtf1BCjWaNmjttu3TZ4bi5_BqGK4m_czpda9XUr9Xcgv8O0fsjYmeibFgHz8XMhwjOlRvr3dDpL76GVYtfwv9KUn8YV3VmN7uk-ouvIZXwK_hfSepch7kyewitFl5VvFbYb2eybCiW3UHXVHS9RPvcKlt2Fel5s6lIM08NxbVqTHx8C65PrgfZ8mbRtQN_aDX3LvuoxzPlTNBVO5391ln4FhCUDeu5NWMTw1tAsotGuRhAa8ZbsFHpsmWf8zAz4xm4mTX-oZ0PYKbuNTjA4Mx7W_kHBz4HnR0wED24TF4BfgKU7Xbptg4ZZvxNOqFGq2TV1ewxmLGy4FzVaqqzk6oKgKG0RUF2VsmG7JPaaz3297p5BNcq6uyA8jdJ_qwxsScMTr1bhOyoPcx32dqR5DlHjha3UTeTxVSDM9OMrY7ZP1WtgnLgxqhGbXjzgMrW6lp9NfWiBgOnm-kjGM2MtlV2UG4sXprJ2s73ptHgWgcTYkqOtf3eVhvzW-xX9D6YCM5mLWSXHH2O3OB3MBiBX1VqcrOR1fpuNdhghRlvLR_cq3RLTR42bpodUPISW4z4Ll2GWlqjuWlMTP5qh5dmOovOuOkO1eSCmfKhv7BLkL2YBhfW3-uQDV1szFhFvZroc2xDDoukj8jtkEuzJzGq8V14htbSEzsOeuYQl_N7ae-y4y8f36n3MWSXaqyr5XOfGN2Il4_-XtfaRTCaa53OCO8LSbmXDH4xtr81jr_NBeLFAz6pFykvR96qZjXoFTacHWC-EXU7xemq8f_W42isXpWoA7YhgvG-YCYv1JhV-KbtB7b1urI9lvuqUNGj-fnT8LfPg-yjcdOfAvigVROzk1rH2WOI4DqdyDbF_dlyoYwDKe38ZGWgCmDwNTZqCV7VVfQGNLpapDja4El7CxfW3yoLTpraLxr4FCPKVVsBsUtOPneGyX8do-_h12WuTGt052Wxmbn7znBZgXbj9sXK1KobuqitNVO9P2bL3cMcuql2CxMfs8_RtM38qbYx-6ACoIlZU4ORTRlMuvN6b1W4W7_Z1Hxuja7A0CVDon3MiOxn920KPB3AVBmnKzBpfA0Gfy7MfK4rcKknS79-g9B1ot9J7RLEaJfhSdomRBBnGpyr5s7pELIbU-ufL9vm16jauyq7NLVJN_Po09leq8oswlswqpW12ScfU9MErlQI5n6VkMCkSpRwQNngwTT1KqAL7v8e29-y5wEmvczfQ_vlputX_aAtINlIzecz0-gMb7h7f_nE4qV-aHOH_eVmE7NVu_eQeLbh6ZGg_5cknjrgfV_VrI9tL3-cd80v6H__6z7_rSEftK11XAPINuDUV4_LWrdG0W1U106sAWx3Gx9763x7vXtlrQFiG5ASsM-k2Asga4DcMUHbnoJye7k772c-qm7Dnvmsug179sNqd5BPt572qtM-nnk3MdPlracbbN57nua2z33o5ouVdu10_TgM7bdQEGLT_mt0ZZxTY9vdwfrosXeVica398T0SsjBrfdWK9e7tO0VGCQ9V94E73S1R6qj-mRyR7Ybpnvg9r9X_wEfqmY6
```

</details>

<details><summary>🟣 最終完全體（Lv 100 · FullDPS 50,994 / EHP 27,041）PoB2 匯入碼</summary>

```text
eJzVWVtz2zYWfuevwHCm0weja9wBZux0fKvjrtN1Lad97CDikYQNSagEZMf_fgekZFEXe51sZrp98RDAB5zznZsO4KMfP9cVuoc2ON8c5_QfJEfQjH3pmulx_uHupx9M_uPb7OjGxtm_JqcLV6UV9jZD6KgboQruoTrOKSE5iradQvxtdRr5g-ZoXNkQfrE1HOejmS39Q45sGENTnq0XrpqJq2Jro29zVFvXjPz4E8TL1i_mxznN0b2Dh_e-hOP87OT6bJQfdgrctQDIjqO7h9EcxgmZ5hE6SkMUXazgOL9oyqmt4Y_afs5RbAGe9KN_kKV-V-VxLjYUSzMsR40vIRznQijDMSVcCSyYkRozQpjAQjDGsSgYI5grrQ3mSugCU1YwiRWlhcJSESExN0orzHRBCZa84AlZcIqp0ExiLhjnmAklNJacigJz1kmkighMNTEGC6YlwVyrgmKphOSYKm40ZqKQBotCSYYZ4YZgTpTgWHKWVguhBZaSUoG55ERgVmimsCBEGSwMLQxmlHOFFSuMwJJqQbHUhlHMqVYSy0ImbUVBGRYqGaBXXytjsGKiUNgoITDTgmrMhRAFZtpwgRVXssCCJ405ZcZgynhhsOJcScyoFgpzpgnFTMnCYM65UpiSQnQaFxwzRXhncSKxVKbTgye760KnvUIkK1BSYKqZUFgabgrMFZcMU8OlxpJwWWBqmFGJj5RY6sSHCpHwhDKKGdOUY1poxrAoZIEVM8kIvBAUp0kqtZaYE0MM5lRoirk2BcFUEI6pYEpjKpWmWBitOWZaE4mZNCwZmCpMjWIC80IRgwVniQYRxGCqZQofRjjrjmFYUEI1FkkvbBIjrrVgWNFkT1aITgFjOjsQkqJEU8w4SUjFCoIZZUxjyYo0z1TiJQRWNJ2lBEtjpmjyR4ovIQVJO5UyWBpBk3pSpmhlimOupeKYFTyZwBTJxaRY5VjKsi5Lw2r8NNNlTUqgTu0cuQh1GlKSEncb1HEYgOg-UEdlAGJ7T0qcBiDe14lOs8MNZY8OU4XoishhqiLd1-iTq6qwKihpMII4LCrLKeTK9exqHkFjP1ZQHuexXUBfxU7WJ3VVzDXjalHCVfPToqrOb0YrbGU_phJ6Vi1ChBbdtXaOTn0I-dvs6BJq1Nh6WeCGkBxNe57vIdrSRnt4FaEOh5fpTyf0Eurlhh6_LNWM5ujPha1cfDzOWVfwh6of7kg9bRexg6Orq1dJfdowWsznvo13D34tnXyh9DPfjKFJvw5QopMW7OuID3alTUtNvl6Ni8nEjR0041dbYb3jW5jhHUziq8Qm4P_M9tzZqrLfB3QOwbXwKsH9ntDv-AoN-oNSWn-jhBrNWjtvoOrTZYfj5vJrGK52_J3T6RZsW79Wcgf-O0Tvt4idia3COnguZz5EdG6bMeyGznDxNaw6_BL-V5L63TVlr3a7S2q4-BpSCb-C_5WkziHMrdtDaLXwquK1wn45k2VDsewO-qai7yW6707YsqtI35tNRZp5aihubevi4xt0e3J7kS3vLX078DvYuW-y9zCe2cYFKLvp7NdewzeIkeyqnldu7GJ4g1h22domBtSp8QZtVLps2ec8zNx4hu5mrX_o5gOa2XtABxSdeV-V_qFBHwJkBxJFj66TVZCfIFv1p_RHh4wW8rvkoRZs0upm9hjc2Fbo3NZ2CtlJWQYkTTqCErazzDc2P8m9hbG_h_YR3doI2YEw36UDzloXB5vRqW8WITvqvPk2W1uSPWfJ0eJjhHaymAI6c-24gpj909Y22AbdOdvaDXMeSEaS1Np-dvWiRhcNtNNHNJo5qMrsgFI5XL12E8gOEp3o0U-uBXQLwYWY0uNp_sxX5c78gP6K3zsX0dmsg-yy48-xu_gNXYzQzza1udmoAvi0GmzQYpR0vC7ubboFJxO7ZpqM_CJdTnbpCtLRGs1d62J2wHs3XbvpLDaumW5QZUsTzKwPw4VdguLFRLis_D2E7KqJrRvbCKuJIccu6BhL8rjZjrk0exKjHX8K2QEl-7zI9hroJSc-R3uXnXzZfafex5Bd2zGUy-8hsc14ee_voYYmotEcoAvJPT7iZi8Z-qK3vyaOX28C9aKDT-pFSsyRr2y7GgxKG80O-sx7irqd8nTT-n_DOLoKVkXqQGxs2Zu7gr1QZFbhm46_qDqr22rAcl8Z0gOaH365-vXDRfbeNdPvA3oHto3ZSQ1x9hgiuk0e2aa4P1surWtQSjs_WSloA7r4HFu7BC8LKyPfoRbKRYqjDZ58sHBZ-Y-2Qidt7RctfooR25RbAbFLzjznw2S_ntHX8Oszt_OOEC9n7t76a56J2xcrU_frdNVEqCo3hf0xW-w68x3YcrZoIrTp8_4RnUIVswO5Ry_aiRjFFpppnK3G5_A5Qjoy-30GDXr0C9S1RBbd2hZQ7Zt0dcfdwjQ53sWA3vvSTRy0AU18ixRBAca-KfcFICW7St-0LtQpek6hcjDJzp2tfVNm16526X4dfeef3aTaeJxYptWZb9vFPMK-AKF0V_hJYhEiijNA57b91EAI2Z2r4Yfrrp3eq8utLd0ivEGj2lZV9ouPqQ1DNzYEd79KcORSZUs4ZKvg0TR1P6hPlv-eK19y5gFlg0qyh_azzUdnuJ_hASrEs5Gdz2eu7fN0XdH3l-NNzHYLxdjeHmKjfFEzxGz9Fuwh8WyPMSAh_i9JPPXU-97pKh-728Fx3rfTaPjs2D8oriHvoKohrgFsG3Dqy8dl7Vyj-Daqb0_WALF7jI-Ddbm93v8ErgFqG5DK65CJ3gtga4DZUQGqgYBie7n39zNvuduwZ15zt2HPvOfunPbci27v76frVnfH6j7PfDNx0-V1qx9sXrie5rbD46qZL1bSoYH68Sp0j7AoxLb7b9iNaxo7rvrL3xCdCrCLzncX1FTxc_TR-wpsM7gt7t1wkeTceBd8A-WeXT3VJ5V7sv0wXUC3_yv3H68Pnn8=
```

</details>

> **代價提醒：** `明恩的慧心` 降 20% 生命與 30% 全域防禦，建議 100D 價位 EV/ES 成形後再戴；`阿茲里的蔑視` 有 10% 傷害繞過 ES。
---

## 二、昇華天賦順序 (Infiltrator — 8 點)

> 完整昇華雙語原文見 [shadow.md](../02-classes/shadow.md) 與 [Infiltrator.md](../90-reference/poe2db/Infiltrator.md)。

| 順序 | 昇華節點（繁中 / English） | 官方效果與選擇理由 |
| --- | --- | --- |
| **第 1 次 (2 點 · Act 2)** | **專業規劃 (Expert Planning)** | 有冷卻時間的非瞬發技能 +1 次冷卻使用次數、增加 30% 冷卻時間恢復率。Act 1–3 主力是冷卻有限的急凍／震盪陷阱，收益最大（Conquest Capped 冰凍流、Raiddex、惡魔貓同順序）。 |
| **第 2 次 (4 點 · Act 3)** | **目標：帝王試煉迷宮 (Target: The Lord's Labyrinth)** | 賦予 `飛鏢陷阱 (Dart Traps)`：你的危險觸發時，向十字方向發射會癱瘓 (Maim)、必定中毒的飛鏢，負責抽取穿刺。 |
| **第 3 次 (6 點)** | **目標：馬雷葛蘿的工作坊 (Target: Maligaro's Workshop)** | 施加的穿刺變成靈體穿刺；抽取穿刺時造成的混沌範圍傷害會施加神經毒素。整個流派的傷害來源。 |
| **第 4 次 (8 點)** | **偷取視覺 (Stolen Sight)** *(主推)*<br>或 **宏偉劫盜 (The Grand Heist)** | **偷取視覺：** 被你致盲的敵人減少 30% 暴擊率；存在範圍內有被致盲的敵人時你獲得偷取視覺（增加暴擊率）。暗影斗篷本身就會致盲。<br>**宏偉劫盜：** 賦予伊澤洛的原型與卡迪根的巨作。Conquest Capped 認為搭配集束陷阱最強 ⚠️細節待遊戲內驗證。<br>`目標：卡迪根的熔爐` 為選用（依胸甲提供符文保護），沒有任何線上攻略首選它。 |

> **替代順序（破片流）：** Goratha（Maxroll）與 Conquest Capped 破片流是「迷宮 → 馬雷葛蘿 → 專業規劃」，提早拿飛鏢陷阱。如果你前期不玩冰凍／震盪，而是直接用破片陷阱推圖，可以改用這個順序。

---

## 三、全技能與精魂寶石取得來源、精魂與操作總表

> 寶石等級＝未切割寶石等級；等級需求取自 PoE2DB 1.0。

| 技能（繁中 / English） | 取得方式 · 需求等級 | 精魂 / 魔力 | 實戰用法 |
| --- | --- | --- | --- |
| **破片陷阱 (Shrapnel Trap)** | **陷阱武器自帶**（Lv 1 即有） | 0 魔力 · 冷卻 3 秒 · 4 次 | 每次擊中施加 3–5 層穿刺。全程使用的疊穿刺技能。**開孔方式：**武器自帶技能隨武器上的技能等級自動增加（預設 2 孔、Lv 10 → 3 孔、Lv 15 → 4 孔、Lv 20 → 5 孔），也可直接用工匠石點「陷阱武器本身」開孔（拓荒常換武器不建議砸在過渡武上）。 |
| **急凍陷阱 (Freezing Trap)** | 技能寶石 Lv 1 · 城鎮 NPC | 7–47 魔力 · 冷卻 6 秒 · 2 次 | 物理全轉冰冷、300% 更多冰凍累積，擊中時額外抽取穿刺。Act 1–3 主力。 |
| **震盪陷阱 (Concussive Trap)** | 技能寶石 Lv 3（角色 Lv 6）· 鐵鏽之王 | 11–57 魔力 · 冷卻 6 秒 · 3 次 | 擊中冰凍敵人時消耗冰凍造成冰爆。**首次冰凍前留 3 發**連續碎冰（惡魔貓）。 |
| **寒霜爆 (Frost Bomb)** | 技能寶石 Lv 1 · 皆伐補給箱（元素頁籤） | 9–99 魔力 | 施加曝曬降抗。**寶石等級要跟上區域等級**，否則對高等怪無效（Conquest Capped）。 |
| **冰凍印記 (Freezing Mark)** | 技能寶石 Lv 7（角色 Lv 22） | 33–79 魔力 | 打王輔助冰凍（Conquest Capped、Raiddex）。 |
| **引爆 (Detonate)** | 技能寶石 Lv 9（角色 Lv 31） | 9–19 魔力 · 無插槽 | 依順序觸發所有陷阱；潛行中使用全部算伏擊。**Act 3 起打王必帶。** |
| **觸電陷阱 (Electrocution Trap)** | 技能寶石 Lv 9（角色 Lv 31） | 25–64 魔力 | 選用。提供閃電傷害，讓飛鏢陷阱上的 `活體閃電 II (Living Lightning II)` 生效。 |
| **空無陷阱 (Null Trap)** | 技能寶石 Lv 11（角色 Lv 41） | 25–53 魔力 | 選用清圖／取得黑暗 (Darkness)（Gamerch、Raiddex）。 |
| **集束陷阱 (Cluster Trap)** | 技能寶石 Lv 13（角色 Lv 52） | **60–107 魔力** · 冷卻 8 秒 | 本體與 15 顆小炸彈都會施加穿刺，打王疊層用。**非常耗魔**，見第四章解法。 |
| **火焰陷阱 (Fire Trap)** / **劇毒陷阱 (Poison Trap)** | 技能寶石 Lv 5（角色 Lv 14）/ Lv 7（角色 Lv 22） | 13–51 / 13–43 魔力 | 選用清圖。 |
| **飛鏢陷阱 (Dart Traps)** | 第 2 昇華賦予（免刻） | 冷卻 0.3 秒 · 6 次 | 自動觸發，不用放快捷列。在技能面板 `G` 串輔助。⚠️能否用工匠石加孔待遊戲內驗證。 |
| **暗影斗篷 (Shroud)** | 開場取得 · 需要匕首 | 12–81 魔力 · 冷卻 9 秒 | 衝刺進潛行，在原地留下幽影並致盲附近敵人。 |
| **絕望 (Despair)** | 技能寶石 Lv 9（角色 Lv 31，需 57+ 智慧）· **神秘學 (Occult)** 頁籤 | 89–178 魔力 | 詛咒降低混沌抗性。寶石等級決定能生效的怪物等級上限，**要隨等級升級**。 |
| **冰霜之捷 (Herald of Ice)** / **碎屑回收 (Scrap Collector)** | 精魂寶石 Lv 4（角色 Lv 10） | 30 精魂 | 第一個 30 精魂二選一：冰霜之捷碎冰清圖；碎屑回收讓陷阱觸發時掉碎片，撿滿 4 個獲得額外一次陷阱使用。 |
| **風魔舞者 (Wind Dancer)** | 精魂寶石 Lv 4（角色 Lv 10，需 21+ 敏捷） | 30 精魂 | 疊層增加閃避值。 |
| **鬼魂之舞 (Ghost Dance)** | 精魂寶石 Lv 4（角色 Lv 10） | 30 精魂 | 每 10–12 秒獲得 1 層幽魂帷幕（最多 3 層）；被擊中時消耗 1 層，之後每秒依閃避值的 2% 回復能量護盾。 |
| **凋零光環 (Withering Presence)** | 精魂寶石 Lv 4（角色 Lv 10，需 21+ 智慧）· 神秘學頁籤 | 30 精魂 | 終局選用，凋零讓敵人承受更多混沌傷害。 |

---

## 四、技能連線完整路線（Act 1–6 拓荒 → Endgame 完全體）

> 輔助寶石階級：Act 1 只有 T1，Act 2 解鎖 T2，依此類推。輔助名稱全部對照 PoE2DB 1.0。

### 階段 1：Act 1–2（Lv 1–30）冰凍＋碎冰推圖
- **清怪：** `破片陷阱` 疊穿刺 → `急凍陷阱` 凍住並抽穿刺 → `震盪陷阱` 碎冰。
- **打王：** `寒霜爆` 上曝曬 → 輪流丟 `破片陷阱`／`急凍陷阱` 累積冰凍 → **首次冰凍前留 3 發 `震盪陷阱`**，凍住後連續碎冰。王的開場動畫期間無敵，陷阱要在它出現前先放好（Conquest Capped）。
- **工匠石：** 第一顆給 `急凍陷阱` 開第 3 孔。

- **急凍陷阱 (Freezing Trap)：** `霜咬 I (Ice Bite I)` + `元素武裝 I (Elemental Armament I)` → 第 3 孔 `重新佈署 I (Rearm I)`；Act 2 解鎖 T2 後換上 `冰凍 (Freeze)`
- **震盪陷阱 (Concussive Trap)：** `集中範圍 (Concentrated Area)`（清怪可換 `增幅光環 I (Magnified Area I)`）+ `元素武裝 I (Elemental Armament I)` → 第 3 孔補 `重新佈署 I (Rearm I)`（平常別串會砍元素傷的 `野性殘暴`，`連鎖反應` 也只在離開潛行打王時才用）
- **破片陷阱 (Shrapnel Trap)：** `野性殘暴 I (Brutality I)` + `重新佈署 I (Rearm I)`（野性殘暴 I 讓元素傷害減半，只放在純物理的破片陷阱上）
- **寒霜爆 (Frost Bomb)：** Act 2 解鎖 T2 後串 `強力曝曬 (Potent Exposure)`
- **暗影斗篷 (Shroud)：** `隱藏 (Conceal)`（獵場樹靈祭祀取得）
- **精魂 30：** `冰霜之捷 (Herald of Ice)` 或 `碎屑回收 (Scrap Collector)`

### 階段 2：Act 3–4（Lv 31–51）飛鏢陷阱＋潛行引爆
Act 2 拿第 1 昇華 `專業規劃`，Act 3 拿第 2 昇華 `目標：帝王試煉迷宮` 取得 `飛鏢陷阱`。Lv 31 刻 `引爆 (Detonate)` 和 `絕望 (Despair)`。

- **打王循環：** 暗影斗篷進潛行 → 放 2–3 個 `破片陷阱` → `急凍陷阱` → `震盪陷阱` → 按 `引爆`。陷阱依放置順序觸發：先疊穿刺、再冰凍抽取、最後碎冰。
- **飛鏢陷阱 (Dart Traps)：** `連鎖 I (Chain I)` + `多重射擊 I (Multishot I)`；解鎖 T3 後加 `割除 (Excision)`
- **破片陷阱 (Shrapnel Trap)：** `野性殘暴 I (Brutality I)` + `重新佈署 I (Rearm I)` + `冷卻時間恢復 I (Cooldown Recovery I)`
- **急凍陷阱 (Freezing Trap)：** `冰凍 (Freeze)` + `霜咬 I (Ice Bite I)` + `深度冰凍 (Deep Freeze)`
- **震盪陷阱 (Concussive Trap)：** `集中範圍 (Concentrated Area)`（清圖用 `增幅光環 II`）+ `元素武裝 I (Elemental Armament I)` + `重新佈署 I (Rearm I)` + `冷卻時間恢復 I (Cooldown Recovery I)`；只在潛行引爆打王時，才考慮把一孔換成 `連鎖反應 (Chain Reaction)`（離開潛行依序觸發才有加成，平常丟會 -25% 傷害）
- **精魂 60–90：** `冰霜之捷` + `風魔舞者 (Wind Dancer)` + `鬼魂之舞 (Ghost Dance)`

### 階段 3：Act 5–6 與異界初期（Lv 52+）集束陷阱＋靈體穿刺
Lv 52 取得 `集束陷阱 (Cluster Trap)`，第 3 昇華點 `目標：馬雷葛蘿的工作坊`。

- **集束陷阱的耗魔（60–107 魔力／次）一定要先處理：**
  1. 集束陷阱串 `效率 II (Efficiency II)`（T4）
  2. 天賦路線外可選 `深度恍惚 (Deep Trance)`（成本效率 +15%）或 `靈魂經脈 (The Soul Meridian)`（魔力成本效率 +10%）
  3. 魔力不夠時先用 `破片陷阱` 清圖（0 魔力），集束陷阱只用在稀有怪與頭目（PoE Source）。
- **工匠石優先順序：** `集束陷阱` → 終局高階陷阱武器（`破片陷阱` 是武器自帶技能，前期靠換高等武器自動開到 3–4 孔，工匠石直接點在畢業／長期用的陷阱武器上再升孔）。

### 階段 4：Endgame 完全體技能與精魂連線總表（含昇華／武器自帶技能・確定版）

| 技能（繁中 / English） | 來源與精魂定位 | 確定版 5–6 連輔助寶石（≤5D → 100D+ 血脈升級） |
| --- | --- | --- |
| **集束陷阱 (Cluster Trap)** | 主動 · 主力打王（武器組 I 機械陷阱） | `野性殘暴 II` + `集中範圍` + `效率 II` + `分量` + **`冷卻時間恢復 II`（≤5D）→ `達拉的渴望 (Dialla's Desire)`（100D+）** |
| **破片陷阱 (Shrapnel Trap)** | **機械陷阱武器自帶** · 0 魔力刷圖疊穿刺 | `野性殘暴 II` + `重新佈署 II` + `分量` + `增幅光環 II` |
| **飛鏢陷阱 (Dart Traps)** | **昇華「迷宮」自帶** · 危險觸發自動抽穿刺 | `連鎖 III` + `彈射 II` + `割除` + `疾速攻擊 II`（固定純物理中毒抽取） |
| **暗影斗篷 (Shroud)** | **武器組 II 匕首施放** · 進潛行觸發伏擊 | `冷卻時間恢復 I` + `延長持續時間 II` |
| **急凍陷阱 ＋ 引爆** | 主動 · 控場與潛行破隱一波爆發 | `急凍陷阱`：`冰凍` + `深度冰凍` + `增幅光環 II`<br>`引爆 (Detonate)`：固定無插槽 |
| **絕望 (Despair)** | 主動 · 降混沌抗性（放大明恩與中毒） | `增強詛咒` + `詛咒地面` + `延長持續時間 II` |
| **精魂光環（固定 90 精魂）** | 常駐 3 光環 | `鬼魂之舞` (30：`冷卻時間恢復 I`) + `風魔舞者` (30：`偷襲`) + `凋零光環` (壓 Lv 8，30：`延長持續時間 II`) |

#### 異界實戰循環
1. **刷圖：** 邊跑邊往怪群丟 `破片陷阱`，陷阱觸發時自動發射 `飛鏢陷阱` 抽取穿刺；稀有怪補一發 `集束陷阱`。
2. **打王：** 暗影斗篷進潛行 → `絕望` → 放 `破片陷阱` ×2–3 → `集束陷阱` → `急凍陷阱` → `引爆`。
3. **躲招：** 暗影斗篷可以打斷其他技能直接衝刺進潛行，也能順便重新佈置下一輪陷阱。

---

## 五、天賦樹與珠寶完整路線（Lv 1–80 主幹 → Lv 80–100 Endgame）

![暗影刺客潛伏者破片穿刺飛鏢陷阱 1.0 天賦樹核心路線](assets/infiltrator-trap-1.0-tree.svg)

> 上圖由 `node tools/cli.mjs regen-trees infiltrator` 從 `tools/lib/build-specs.mjs` 產生（與互動天賦樹共用同一份路線與加權路徑演算法）。從暗影刺客起點出發，已套用暗影刺客內圈替換節點，**核心路線共 117 點**、23 個編號大點。大點中文名稱取自 PoE2DB 官方繁中。

### 分段點法順序（編號對應上圖）
**階段 1：Act 1–2（輸出與陷阱冷卻）**
1. **靈巧雙手 (Nimble Hands)**：增加 8% 技能速度、+5 敏捷與智慧
2. **弱點 (Weak Points)**：近 8 秒內抽取過穿刺 +16% 傷害、近 8 秒內造成傷害型異常 +16% 傷害（急凍陷阱在 Act 1 就會抽穿刺）
3. **連續攻擊 (Concussive Attack)**：增加 25% 攻擊傷害；沿途 4 個攻擊傷害小點
4. **審慎計畫 (Careful Planning)**：增加 5% 技能速度、增加 15% 冷卻時間恢復率
5. **恐懼癱瘓 (Paralysed in Fear)**：增加 20% 定身累積；定身敵人時使其被威嚇 4 秒
6. **殺手本能 (Killer Instinct)**：滿血時增加 40% 攻擊傷害（遠程陷阱大多時間滿血）
7. **工程謎團 (Engineering Enigma)**：投擲陷阱的技能 +1 次冷卻使用次數
8. **專業工兵 (Specialty Sapper)**：危險施加的冰凍可額外被消耗 1 次（多碎一次冰）、10% 超越機率重新裝填
9. **催化觸發 (Catalytic Trigger)**：擊殺時敵人每個異常狀態給 10% 機率獲得 1 次陷阱冷卻使用次數

**階段 2：Act 3–4（潛行引爆、飛鏢抽穿刺、雙防）**
10. **影行 (Shadewalk)**：增加 4% 移動速度、15% 魔力回復率
11. **正念覺察 (Mindful Awareness)**：增加 24% 閃避值與最大能量護盾
12. **破壞裝置 (Devastating Devices)**：破隱觸發的第 1／2／3 個陷阱分別有 10%／20%／40% 超越機率重新裝填
13. **普洛斯彼羅的協議 (Prospero's Pact)**：破隱觸發的第 1／2／3 個陷阱分別有 11%／33%／66% 機率擊中傷害幸運
14. **巧妙構築 (Clever Construction)**：+1 全部陷阱技能等級、+1 陷阱數量上限
15. **無盡苦痛 (Lasting Anguish)**：25% 超越機率額外抽取 1 層穿刺（第 2 昇華飛鏢陷阱同時到位）
16. **欺詐面具 (Subterfuge Mask)**：頭盔每 1 點物品能量護盾 +1 閃避值
17. **光譜守護 (Spectral Ward)**：胸甲每 12 點物品閃避值 +1 最大能量護盾

**階段 3：Act 5 與異界初期（穿刺上限、冰凍收尾）**
18. **拷問者的快感 (Torturer's Thrill)**：近 8 秒內每抽取 1 層穿刺 +4% 穿刺幅度，最多 40%
19. **活體解剖 (Vivisection)**：穿刺上限 +5（基礎 20 層）
20. **凋落尖刺 (Blighted Barbs)**：只多 1 點。目標每層穿刺讓詛咒效果 +2%，最多 20%（放大絕望）
21. **如履薄冰 (Thin Ice)**：增加 20% 冰凍累積、對冰凍敵人增加 50% 擊中傷害
22. **厚重冰霜 (Heavy Frost)**：只多 1 點。擊中無視冰凍敵人的非負元素抗性
23. **閃閃發光 (Shimmering)**：有能量護盾時 +3% 移動速度、近期未被擊中 +20% 閃避值
24. **機械天才 (Mechanical Genius)** — 近 8 秒每觸發 1 個危險增加 10% 生命與魔力回復率，最多 30%（Lv 85+ Endgame 延伸，緩解集束耗魔）。
25. **效率裝置 (Efficient Contraptions)** — 危險有 15% 超越機率重新裝填。
26. **升溫混亂 (Escalating Mayhem)** — 近 8 秒每觸發 1 個危險增加 10% 傷害，最多 50%。
27. **珠寶插槽 ① ([Jewel] Socket)**（主幹旁僅 1 點）— ≤5D 插 4 詞藍玉；最終完全體插 `信仰棱鏡 (+3 集束/飛鏢陷阱)`。
28. **珠寶插槽 ② ([Jewel] Socket)** — 100D+ 插 `力抗黑暗 (4% 額外混沌傷＋12 精魂)`；≤5D 插 4 詞藍玉。
29. **珠寶插槽 ③ ([Jewel] Socket)** — 插 18–20% ES / 物傷 / 暴傷 / 閃避 4 詞藍玉。
30. **珠寶插槽 ④ ([Jewel] Socket)** — Lv 95–100 插鏡子級 4 詞藍玉或 `從無到有`。

### 為什麼這樣點（每點效益）
- **攻擊傷害大點提前：** 連續攻擊 (Concussive Attack) 7 點拿到 25% 攻擊傷害＋4 個攻擊傷害小點；殺手本能 (Killer Instinct) 5 點拿到滿血 40% 攻擊傷害。舊版完全沒點這兩個。
- **1 點大點：** 凋落尖刺、厚重冰霜都只要多 1 點，效益最高。
- **冰凍大點延後：** 如履薄冰在 Act 2 要繞 6 個屬性點（+9 點），放到第 3 階段只要 +4 點，再順路拿厚重冰霜。
- **刪掉的點：** 舊版文字寫的 `Vile Wounds`（路線外，+5 點）與 `Mechanical Genius`（路線外，+6 點）不在路線上，已從主路線移除；魔力吃緊時可選 Mechanical Genius。

### 過路屬性點分配 (Dex / Int / Str)
> 過路屬性點可選 +5 力量／敏捷／智慧。暗影刺客起點為 `力 7 / 敏 11 / 智 11`。

- **敏捷 (Dex) 與智慧 (Int) 約 1 : 1，力量 (Str) 原則上不點。**
- **需求來源：** 陷阱武器與陷阱寶石都是敏＋智雙需求（例如鉗咬陷阱 14 敏 / 14 智，Lv 20 陷阱寶石約 86 敏 / 86 智）；`絕望` 需要 57–157 智慧；紅色輔助（如 `野性殘暴 I`）每顆 +5 力量需求，用飾品補即可。

| 階段 | 建議屬性目標 (敏 Dex / 智 Int / 力 Str) | 檢查重點 |
| --- | --- | --- |
| **Act 1–2 (Lv 1–30)** | 敏 **25–45** ／ 智 **25–45** ／ 力 **12–17** *(有插野性殘暴時)* | 穿得上同級陷阱武器 |
| **Act 3–4 (Lv 31–51)** | 敏 **65–95** ／ 智 **65–95** | `絕望` 需要 57+ 智慧 |
| **Act 5 & 異界 (Lv 52+)** | 敏 **120–145+** ／ 智 **135–165+** | 高等陷阱寶石與 ES 頭盔 |

### Endgame 完全體天賦樹與珠寶洞配置（Lv 80 → 100）

| 階段 | 點數進度 | 延伸大點、珠寶洞與稀有／傳奇珠寶配置 |
| --- | --- | --- |
| **Lv 1–85 核心幹道** | 117 點（第五節路線） | 沿用第五節 30 目標（含 4 珠寶洞）官方路線（含攻擊傷、陷阱冷卻、破隱、穿刺、欺詐面具＋光譜守護）。 |
| **Lv 85–90（≤5D）** | +11 點（總 95 點） | 補 `Mechanical Genius`（路線外／可選：最多 +30% 血魔回復率緩解耗魔）＋ 開 **2 珠寶洞**（1pt＋4pt）插 2 顆 4 詞藍玉（`% ES / % 物傷 / % 暴傷 / % 閃避`）。 |
| **Lv 90–95（~100D）** | +17 點（總 112 點） | 延伸 `效率裝置 (Efficient Contraptions)`、`升溫混亂 (Escalating Mayhem)`（路線外／可選）＋ 開第 **3 珠寶洞**（5pt）：① `力抗黑暗 (Against the Darkness)`（4% 額外混沌傷＋12 精魂）＋ ②③ 2 顆頂級 4 詞藍玉。 |
| **Lv 95–100（上不封頂）** | +10 點（總 122 點） | 補 `Shuriken`（路線外／可選：+2 穿刺上限＋額外抽穿刺）＋ 開第 **4 珠寶洞**（5pt）：① `信仰棱鏡 (Prism of Belief)`（`+3 集束／飛鏢陷阱`）＋ ② 極品 `力抗黑暗` ＋ ③④ 2 顆鏡子藍玉（可選 `從無到有 (From Nothing)` 路線外／可選）。 |
| **項鍊塗油 (Anoint)** | — | ≤5D 塗油 `效率裝置 (Efficient Contraptions)`；100D+ 改塗 `Festering Wounds` 或 `延遲危險 (Delayed Danger)`（路線外／塗油）。 |


## 六、裝備與市集採購完整路線（Act 1–6 拓荒 → Endgame 三價位畢業）

### 1. 拓荒崇高石花費指南（打到 1–8 顆崇高這樣花，第 1–6 章推圖更順）

> 拓荒期（Act 1–6）通常會撿到 **3–15+ 顆崇高石 (Exalted Orb)**（1.0 國際服行情：`1 混沌石 ≈ 2.3 崇高`、`3 點金 ≈ 1 崇高`）。陷阱流最吃 **陷阱技能等級 ＋ 跑速拉打 ＋ 能量護盾/閃避雙防**，照下方順位花 1–2 崇高去市集用 **非同步即時直購 (Instant Buyout)** 買齊核心裝，推圖與王戰順到像開掛！  
> 第一次用國際服市集買裝？看 → [PoE2 1.0 免組隊即時直購與崇高換點金指南](../07-economy/trade-guide-1.0.md)

| 購買順位 / 章節 | 推薦裝備（繁中 / English） | 預估花費 | 為什麼必買？實際效益 |
| --- | --- | --- | --- |
| **① 40% 移速組合**<br>Act 1–3（狐毛鎧 Lv 4、苦行之履 Lv 11） | **苦行之履 (Wanderlust)**（鞋）<br>＋ **狐毛鎧 (Foxshade)**（胸） | **各 1 崇高**（1 點金起） | `苦行之履`：**+20% 移速 ＋ 免疫緩速**；`狐毛鎧`：滿血時 **+20% 移速 ＋ 100% 閃避值**（+80–120 閃避）。PoE2DB：狐毛鎧需 Lv 4／10 敏、苦行之履需 Lv 11／17 智，**約 2 崇高拿到 +40% 移速**，方便邊跑邊放陷阱。 |
| **② 傷害核心**<br>Act 2–3 (Lv 19–35) | **黃色陷阱武器 (`+2 全部陷阱技能寶石等級`)** | **約 1 崇高**（1 點金起） | 陷阱傷害高度吃技能等級！每 +1 等級約提升 **12–15% 傷害**。花 1 崇高買一把 `+2 陷阱等級`（最好帶物理傷或冷卻恢復），Act 2–3 頭目戰明顯變快。 |
| **③ 進階防禦胸甲**<br>Act 3–6 / 異界 (Lv 1+) | **鬧鬼 (Ghostwrithe)**<br>`殘破長袍 Tattered Robe` | **約 1–2 崇高**（1 機會石起） | 進 Act 4 開始痛時把 `狐毛鎧` 換成 `鬧鬼`：**+100 ES ＋ 29–37% 混抗 ＋ 35% 最大生命轉換為能量護盾**。搭配 `鬼魂之舞 (Ghost Dance)` 的能量護盾回復（PoE2DB：Lv 1 可穿）。 |
| **④ 頂級 ES 頭盔**<br>Act 5 / 異界 (Lv 50+) | **阿茲里的蔑視 (Atziri's Disdain)**<br>`黃金頭環 Gold Circlet` | **約 1–2 崇高**（1 機會石起） | 需求 Lv 40／58 智：**獲得 10–15% 最大生命作為額外最大能量護盾** ＋ 魔力與物品稀有度；注意 **10% 承受傷害繞過能量護盾**。頭盔 ES 高，吃 **`欺詐面具 (Subterfuge Mask)`**（頭盔每 1 點 ES +1 閃避）。 |
| **⑤ Act 4–5 武器升級**<br>Act 4–6 (Lv 45+) | **黃色陷阱武器 (`+3 全部陷阱技能寶石等級`)** | **約 2–5 崇高** | 銜接 Lv 52 `集束陷阱` 與第 3 昇華 `馬雷葛蘿的工作坊`，再找冷卻恢復率直接起飛刷異界。 |

### 2. 各部位中後期詞綴優先級
| 部位 | 優先詞綴 (繁中 / English) |
| --- | --- |
| **主手陷阱武器 (Traps) ★核心** | **全部陷阱技能寶石的等級 +# (`# to Level of all Trap Skills`)** ＞ **增加 #% 陷阱傷害 / 物理傷害 / 暴擊率** ＞ **冷卻時間恢復率 (`#% increased Cooldown Recovery Rate`)** ＞ 陷阱上限 (`# to Trap Limit`) |
| **副手武器組 II (Dagger)** | 任意一把能施放 `暗影斗篷 (Shroud)` 的匕首即可；後期可找帶冷卻恢復、移動速度或抗性的稀有匕首 |
| **胸甲 (Body Armour)** | 前期穿 **`狐毛鎧 (+20% 移速)`**，中後期換 **`鬧鬼 (35% 生命轉 ES＋混抗)`** 或 **高閃避 + 高 ES 胸甲**（吃 `光譜守護 (Spectral Ward)`：胸甲每 12 點閃避 +1 ES）＋ 生命 ＋ 三抗 |
| **頭盔 (Helmet)** | **`阿茲里的蔑視`** 或 **高能量護盾 (ES)** 黃頭（配合 `欺詐面具 (Subterfuge Mask)` 每 1 點 ES +1 閃避）＋ 最大生命 ＋ 抗性 ＋ 暴擊率 |
| **項鍊 (Amulet)** | **全部陷阱技能等級 / 投射物或物理技能等級 +#** ＞ **精魂 (`# to Spirit`，目標開滿 90–120 精魂)**（基底首選 `日耀項鍊 Solar Amulet`）＞ 最大生命 ／ 暴擊傷害 ／ 抗性 |
| **鞋子 (Boots)** | 前期穿 **`苦行之履`**；後期換 **25–35% 移動速度** ＋ 高閃避 / ES（或 **`阿茲里的金履 Atziri's Step`**）＋ 生命 ＋ 抗性 |
| **手套 / 戒指 / 腰帶** | 補滿 **75% 火／冰／電三抗** 與 **混沌抗性**（`紫晶戒指 Amethyst Ring` 超好用；終局可選 **`明恩的慧心 Ming's Heart`**）＋ 生命 ＋ 敏／智 ＋ **腰帶找冷卻恢復率** |

### 3. 用本專案工具一鍵查價／找國際服裝備
```powershell
# 查詢拓荒神裝：苦行之履 / 狐毛鎧 / +2 陷阱武器（皆約 1 崇高！）
node tools/cli.mjs trade 苦行之履 --live --limit 5
node tools/cli.mjs trade 狐毛鎧 --live --limit 5
node tools/cli.mjs trade --stat "全部陷阱技能寶石的等級>=2" --live --limit 5

# 查詢中後期神坦裝：鬧鬼 / 阿茲里的蔑視 / 明恩的慧心
node tools/cli.mjs trade 鬧鬼 --live --limit 5
node tools/cli.mjs trade 阿茲里的蔑視 --live --limit 5
node tools/cli.mjs trade 明恩的慧心 --live --limit 5

# 搜尋「+3 全部陷阱技能寶石等級」+「冷卻時間恢復率」武器或裝備
node tools/cli.mjs trade --stat "全部陷阱技能寶石的等級>=3" --stat "冷卻時間恢復率>=10"
```

---


### 5. 三價位裝備重點與國際服即時直購市集連結

- **🟢 T1–T15 異界起步（≤5D · 過渡農圖）：** 先收 `阿茲里的蔑視 (Atziri's Disdain)`（配 `欺詐面具`）、`鬧鬼`、高 roll `夜惡降臨 (Darkness Enthroned)`、`奧爾羅斯的決心 (Olroth's Resolve)`；金裝補 `+3` 機械陷阱 (`Mechanised Trap`，自帶 +1 冷卻次數)、30% 移速鞋與擊殺回魔戒。
- **🟠 T16／巔峰王畢業（~100D · 核心畢業）：** 優先搶買 `達拉的渴望 (Dialla's Desire)`（66.05D）、40% 高 roll `明恩的慧心 (Ming's Heart)`、高 roll `獨創 (Ingenuity)`（28–30% 放大明恩）、`力抗黑暗`（生存選配 `拒絕命運 (Defiance of Destiny)`）；金裝延後補 `+4` 機械陷阱、380+ ES 頭、1,450+ EV/ES 胸。
- **🟣 最終完全體（上不封頂 · 鏡子極限）：** `獵首 (Headhunter)`（425D 刷圖；打王切 30% `獨創`）、`信仰棱鏡 (Prism of Belief)`（`+3 集束／飛鏢陷阱`）、`卡蘭德之觸 (Kalandra's Touch)` 複製極品物點暴傷戒、鏡子級 `+5` 機械陷阱。

| 價位階段 | 一鍵開啟國際服 Trade2 即時直購 (Instant Buyout) |
| --- | --- |
| **🟢 T1–T15 起步 (≤5D)** | [阿茲里的蔑視 (Atziri's Disdain)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Atziri's%20Disdain%22%2C%22type%22%3A%22Gold%20Circlet%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [夜惡降臨 (Darkness Enthroned)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Darkness%20Enthroned%22%2C%22type%22%3A%22Fine%20Belt%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [奧爾羅斯的決心 (Olroth's Resolve)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Olroth's%20Resolve%22%2C%22type%22%3A%22Ultimate%20Life%20Flask%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [陷阱藍玉珠寶 (ES+暴傷)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_2482852589%22%2C%22value%22%3A%7B%22min%22%3A12%7D%2C%22disabled%22%3Afalse%7D%2C%7B%22id%22%3A%22explicit.stat_2694482655%22%2C%22value%22%3A%7B%22min%22%3A12%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22type%22%3A%22Sapphire%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **🟠 T16/巔峰王 (~100D)** | [達拉的渴望 (Dialla's Desire)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Dialla's%20Desire%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [明恩的慧心 (Ming's Heart)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Ming's%20Heart%22%2C%22type%22%3A%22Amethyst%20Ring%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [獨創 (Ingenuity)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Ingenuity%22%2C%22type%22%3A%22Utility%20Belt%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [力抗黑暗 (Against the Darkness)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Against%20the%20Darkness%22%2C%22type%22%3A%22Time-Lost%20Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [拒絕命運 (Defiance of Destiny)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Defiance%20of%20Destiny%22%2C%22type%22%3A%22Jade%20Amulet%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [+4 陷阱等級＋冷卻恢復](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_239953100%22%2C%22value%22%3A%7B%22min%22%3A4%7D%2C%22disabled%22%3Afalse%7D%2C%7B%22id%22%3A%22explicit.stat_1004011302%22%2C%22value%22%3A%7B%22min%22%3A15%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **🟣 最終完全體** | [獵首 (Headhunter)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Headhunter%22%2C%22type%22%3A%22Heavy%20Belt%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [信仰棱鏡 (Prism of Belief)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Prism%20of%20Belief%22%2C%22type%22%3A%22Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [卡蘭德之觸 (Kalandra's Touch)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Kalandra's%20Touch%22%2C%22type%22%3A%22Ring%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [從無到有 (From Nothing)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22From%20Nothing%22%2C%22type%22%3A%22Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
---

## 七、專屬客製化物品篩選器 (Custom Loot Filters)

本流派已內建 3 階段客製化篩選器（採用 **NeverSink PoE2 1.0 完整底座 ＋ 潛伏者陷阱「幽影紫框 `RGB 168 85 247`」置頂客製層**），特別強化高亮 **全部陷阱武器 (`Class == "Traps"`)、副手匕首 (`Daggers`)、高 ES 頭盔（吃 `Subterfuge Mask`）、高 EV/ES 胸甲（吃 `Spectral Ward`）、移速鞋、日耀項鍊 (`Solar Amulet`)、紫晶戒指 (`Amethyst Ring`) 與核心傳奇**：

| 檔案 | 底座版本 | 適用階段 |
| --- | --- | --- |
| `filters/10-Infiltrator-Trap-Campaign.filter` | NeverSink 1.0 Semi-Strict | 第 1–6 章劇情拓荒 |
| `filters/11-Infiltrator-Trap-EarlyMaps.filter` | NeverSink 1.0 Strict | 異界初期 T1–T10 |
| `filters/12-Infiltrator-Trap-Endgame.filter` | NeverSink 1.0 Very-Strict | 異界後期 T11–T15+ 高速刷圖 |

安裝方式：把 `.filter` 複製到 `Documents\My Games\Path of Exile 2\`，進遊戲按 `ESC → 選項 → 遊戲 → 物品篩選器` 選取即可。

---

## 八、常見問題排解 (FAQ)

- **Q1：為什麼我按 `暗影斗篷 (Shroud)` 顯示無法使用，或按了陷阱不能丟？**
  - **`暗影斗篷` 需要匕首 (`Dagger`)，所有陷阱技能需要陷阱武器 (`Traps`)**！請把主手（武器組 I）裝備陷阱武器、副手（武器組 II）裝備匕首，再打開 `G` 技能面板點開技能右側箭頭，將 `暗影斗篷` 只勾選「武器組 II」、所有陷阱技能只勾選「武器組 I」，實戰就會自動切換！
- **Q2：陷阱冷卻用完會卡手怎麼辦？**
  - ① 盡快打完 Act 2 第 1 昇華點 **`專業規劃`**（+1 冷卻次數＋30% 冷卻恢復）；② 天賦早期必點 **`Engineering Enigma`**（再 +1 冷卻次數）與 **`Catalytic Trigger`**（擊殺時敵人每個異常 10% 機率回 1 次陷阱冷卻）；③ `暗影斗篷` 進潛行可重新佈置陷阱；④ 跑圖主力用 0 魔力的 **`破片陷阱`**，**`集束陷阱`** 留給稀有怪與頭目。
- **Q3：暗影刺客另一個昇華「刺客 (Assassin)」跟「潛伏者 (Infiltrator)」差在哪？**
  - **潛伏者 (Infiltrator)** 主打「遠程陷阱＋自動飛鏢＋靈體穿刺混沌爆炸」，遠程、裝備需求低（1.0 熱度第 2 名）；**刺客 (Assassin)** 則偏向「近戰匕首＋潛行高暴擊＋壞死劇毒單體暗殺」，對武器與走位要求較高。兩者共用同一棵天賦樹，之後想轉刺客可以洗點。
- **Q4：為什麼找不到 `絕望 (Despair)` 或 `凋零光環 (Withering Presence)`？**
  - 這兩顆屬於混沌／神秘學系統，使用未切割寶石時請點擊上方分類切換到 **`神秘學 (Occult)`** 頁籤即可刻印。
