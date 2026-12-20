# PoE2 1.0 女巫獄火師召喚軍團 (Infernalist Minion Army) 1 級到異界完整攻略

> 適用版本：**Patch 1.0.0 — Conquerors of Wraeclast（瓦爾克拉斯征服者）** · 國際服 + 繁體中文  
> 職業 / 昇華：**女巫 (Witch)** → **獄火師 (Infernalist)**（1.0 法召系人氣第 1 名，賽季佔比 5.37%）  
> 定位：**手殘黨首選、極低操作、超高容錯、穩打終局 T15+ 與頭目**  
> 攻略校對基準：已與 Mobalytics / Maxroll 1.0 主流獄火師召喚攻略（Arsonist / Loyal Pack / Demon Magus / Spectre）及 PoE2DB 1.0 技能與 5 階輔助寶石 (Tier 1–5) 交叉核對。

---

## 一、核心機制與 1.0 必懂觀念

### 1. 為什麼獄火師召喚軍團在 1.0 最適合不擅長操作的玩家？
- **1.0 全自動施法夥伴：** 昇華 `克塔什的臣僕 (Vassal of K'Tash)` 賦予 **惡魔瑪格思 (Demon Magus)**，能**自動依序施放你插在裡面的法術**（例如自動放詛咒或火牆），幫你省掉大量按鍵！
- **3 隻免費坦克地獄犬：** 昇華 `忠誠獄犬 (Loyal Hellhound)` ＋ 1.0 新增的 `忠誠獸群 (Loyal Pack)` 免費給你 **3 隻不耗精魂的獄炎獵犬**，自帶點燃光環、幫你分擔傷害並吸住仇恨。
- **遠程火力覆蓋：** 後排靠 **骷髏縱火者 (Skeletal Arsonist)** 鋪天蓋地丟炸彈，搭配 **憤怒狂靈 (Raging Spirits)** 追著怪咬，你只需要專心走位躲地板、偶爾補一發火牆即可。
- **護盾雙倍超硬體質：** 搭配 **冷酷之宴 (Grim Feast)** 撿取殘片，讓你的能量護盾 (ES) 經常維持在 **200% 溢滿狀態**，容錯率極高。
- **1.0 終局進階彈性（幽魂）：** 劇情到異界 T15 用 **骷髏縱火者 (Skeletal Arsonist)** 清圖最輕鬆；若後期想追求極致單體快速擊殺頭目，也能無縫轉成 **`束縛幽魂 (Bind Spectre)`**（捕捉 Vaal Guards / Velgoth 等高傷幽魂）。

### 2. 新手最常踩的 3 個召喚陷阱（必看！）
1. **「增加法術傷害 / 火焰傷害」對召喚物完全無效！**
   - 裝備與天賦上寫 `增加 #% 法術傷害` 或 `增加 #% 火焰傷害` 只加成**你自己放的法術**，對骷髏與地獄犬 **0 增傷**！
   - **正確增傷詞綴：** `全部召喚物技能 +# 等級 (# to Level of all Minion Skills)`（效益最高！）、`召喚物造成 #% 增加傷害`、`存在範圍內盟友造成 #% 增加傷害 (Allies in your Presence)`、`召喚物攻擊/施法速度`。
2. **主手一定要拿「權杖 (Sceptre)」，不要拿法杖 (Wand)！**
   - 權杖基底內建 **+100 精魂 (Spirit)**（還可洗出額外 `% 增加精魂` 高達 160–200+ 精魂），並且免費送 `骷髏戰士 (Skeletal Warrior)` 或光環，是召喚師精魂的最大來源。
   - **副手配盾牌**（例如 `橡誓者 (Oaksworn)` 或高格擋／高能量護盾盾牌），千萬不要雙持脆皮裝備。
3. **精魂分配與技能面板操作：**
   - 按 `G` 打開技能介面後，每種常駐骷髏旁邊都有 **`+` / `-` 按鈕**，用來分配你的精魂要召喚幾隻！
   - **黃金比例：** 優先留 1 隻 **骷髏牧師 (Skeletal Cleric)**（負責補血與復活隊友），剩餘全部精魂灌給 **骷髏縱火者 (Skeletal Arsonist)**（終局通常可招 8–14 隻以上！）。


### 三價位 Endgame 強度評測與 PoB2 實測（對照 1.0 全流派平均）

> **採購策略：** 手上有神聖石時**優先搶買「看漲的畢業傳奇、傳奇珠寶與血脈輔助」**，金裝可晚點等跌價再補。跨流派完整搶購表（含全部 12 種 1.0 傳奇珠寶與市集直連）見 → [PoE2 1.0 畢業傳奇提前採購清單](../07-economy/endgame-uniques-buying-guide-1.0.md)
> **PoB2 實跑驗證基準：** 以下三價位皆由 **Path of Building 2 (v0.26.0 · PoE2 1.0)** 載入完整天賦（含 8 昇華＋2/3/4 珠寶洞）、5–6 連技能與裝備實跑驗證（設定：巔峰頭目 Pinnacle Boss、感電＋近期擊中啟用，未計入 `憤怒狂靈`／`地獄犬` 額外副輸出。）。
> **評分標準：** **以 1.0 全流派 Endgame 平均水準（★★★☆☆）為基準橫向比較**，不因造價提高就盲目加星，誠實呈現流派本身短板與代價。

三價位 PoB2 實測數據與跨流派真實評分

| 指標 / 橫向評分（★★★☆☆ = 1.0 全流派平均） | 🟢 T1–T15 異界起步（≤5D · Lv 90 · 非完全體） | 🟠 T16／巔峰王畢業（~100D · Lv 95） | 🟣 最終完全體（上不封頂 · Lv 100） |
| --- | --- | --- | --- |
| **PoB2 巔峰頭目 FullDPS** | **23,369**（2 珠寶洞） | **47,196**（3 珠寶洞） | **121,657**（4 珠寶洞） |
| **PoB2 生命 / ES / 總 EHP** | 1,234 / 3,952 / **14,933** | 1,937 / 6,335 / **22,759** | 1,920 / 7,987 / **26,314** |
| **PoB2 精魂 / 格擋 / 閃避 / 移速** | 295 精魂 · 格擋 26% · 閃避 0% · +6% | 460 精魂 · 格擋 29% · 閃避 0% · +11% | 527 精魂 · 格擋 29% · 閃避 0% · +12% |
| **傷害輸出強度** | ★★★☆☆（23.4k，平均偏穩） | ★★★☆☆（47.2k，同價位純傷僅平均，靠全自動吃飯） | ★★★★☆（121.7k，強但仍遜極限直傷／毒箭 T0） |
| **生存坦度強度** | ★★★★☆（獄犬 20% 分傷＋史瓦林幸運格擋，高於平均） | ★★★★★（6,335 ES＋22.8k EHP，全遊戲前段班） | ★★★★★（7,987 ES＋26.3k EHP＋肉盾卡位） |
| **清怪速度** | ★★★☆☆（8 隻縱火者＋狂靈，平均水準） | ★★★★☆（11 隻縱火者覆蓋面大） | ★★★★☆（召喚 AI 跟隨有上限，略遜投射物 T0） |
| **打王表現** | ★★★★☆（走位全自動壓血，容錯遠高於平均） | ★★★★☆（穩定安逸，但爆發不如陷阱／快速擊殺頭目流） | ★★★★★（12.1 萬持續壓血＋幾乎無死角） |
| **刷圖速度** | ★★☆☆☆（烏勒爾之骨 +6% 移速，明顯慢於平均） | ★★☆☆☆（+11% 移速，100D 依然慢於速刷流派） | ★★★☆☆（刷圖換獵首才追上全流派平均速度） |
| **續航能力** | ★★★★★（骷髏牧師＋冷酷之宴＋低耗魔） | ★★★★★（零缺魔零缺血） | ★★★★★（完全自動續航） |
| **操作難度** | ★☆☆☆☆（極簡單，遠低於平均操作門檻） | ★☆☆☆☆（極簡單） | ★☆☆☆☆（極簡單） |

### 完全體 PoB2 匯入碼（PoB2 v0.26.0 實跑驗證）

> 直接複製代碼貼進 PoB2「Import/Export Build → Import from code」，全部 12 套總集亦收錄於 [pob-codes-1.0.md](pob-codes-1.0.md)。

<details><summary>🟢 低價位（≤5D · Lv 90 · FullDPS 23,369 / EHP 14,933）PoB2 匯入碼</summary>

```text
eJzVWFtv2zgWftevIAT0ydwNrxJVxB0kaZJmN5nJxOkW-1Sw0rFNhKK8Ep008-sHlOTY8qVNBwUG-yKIh-eQ33dupHT8y9fSokeoG1O5cUz_SWIELq8K42bj-OP9xT9U_Mu76PhW-_lv09OlsWGGvYsQOm5HyMIj2HGckRh5Xc_A_2e1GPlMY5Rb3TS_6hLG8Sfj83mMdJODK87W8is3hdppaxofo1IbN6nyB_CXdbVcjGMao0cDTzdVAeP47OT6bBIftdvf1wBI5948wmQBedAMcoSOwxB54y2M43NXzHQJn231FCNfA7zAo59JD--qaLfZANZLXFVAM46lECLFIuUZpkoJiaVUJMVJohIsKVUCM8ZpeCpGMVeMY0poxnBCGCdYJhmXmAsiFeYJUwmmgnCOuZCSY5mmlGBBUsUxlVwqTAlnBFMhhcJcCI6lpIpgmfE0wSIJKpxkaYaFSHnYKhUMKy5TzFWWMsyUkCpAyjimATkVmZBYJTSYK5q1a3MsMkkZplIpGTDKBEuRcIZ5IkmKBc0yihNKWIKFUCnFnHCRBB4kwVQKEvaQAlORJAnOEsEwFYEWZVxhoaRkWAiRSSwJJQLzVGYCq0zxgI1TLAgjBCdUtZYpZZirJMGcseCELBECM84VwxlJJE7DcqlgBHPOBMGUJinDQhFOsKA8ZThJqQxiLFKaKCyFZBRLlaoMU85J6x6BmZJChLBlAlOVZhxznvAMM0FUiimXlGLOkizDaZikaSoF5plICaYkyQROuFACU05TgZWSAoskEaLPvZB9bfY2q_GLpM2mkFgtghgZD2WbZzQk9LZSC2RDiXVZ3653NNji-Cjke1sSR6Em2rfJg7G2WZVHGEzAb5ZIL0KmWEtXcgROf7FQjGNfL6GryZP1Sm1pGJfbZQFX7mJp7fvbyUrX6i-hHdxo49DkASx4bdFJ3VQulPe76PgSSuR02dfsrgqadYxvwOtCe3105aFsji7Do93-EsqV1dqo70KMxOh_S22Nf-4GW0zyaun8OFatx4dIbpbWm2ZeeXR19SoQLwaT5WJR1f7-qXotjt3d7_TCFOjEe50_NK9F0Br1Nj8DxAVA6O7oogb3x_NrUfRWndHPgHFuoQTXJUWpw-trobxYrgx_ildMDegWHPhae1O5V_vF1LBh9tegdKuF9vDXC3OqbbOuzNtQmb9Np1AbN9styOH0a3gGi7XB30ltnTifQD84aJpdfnt0fiiz1lZ_J9PL2pToAvS-lrox9xpmQb3X_nFG_fnTHybdGdQdPe17u11_CIX34RkUJC_nz52ujX9-i-5O7s6j_tKGJjksfA3Rnfbehs60EvzewXuLGIkmC1Mb_xZRIaMRR75C14EHqqZIW4tujAtF26GKhHwTnFuDbqBAnWl0Yq2BBhmHnqtljW5raMDlgArQFnGyafFel3oGBy3m-hEQZZsWXX9G2hXoTDceTRYARTRiMiC9ch6sNbNgHB234XkXrR3DNhzz8der3z-eR5NHbY1z0Vm9zM0XC-i-eoIaTeYGbDHwC0sGyE_qslrW0amt8geUz3WAaxp0vcwfnqP_Vkvk9QMgSt4ExxUtTTStqxK1FlCgD8Y3ezDyQ8HrHX9m6tyCj_6tS91oh-6NrvUA6Ih9J2gjxkhQKfVXUy5LdO6gnj2vOI_UYPLaTCEacfkmCNvefQeNaXwgHI1CNH2FzipbDOWd_rWZzb0LmbYxuctZ7Mblcl41_qk2fg7RvfYeaijQXfVlmKsjSr7FpEdxNtdVs4kgyKsputmgiM4q9wi1hyJYDNfZBSwPBel8gi5t9QhNNDE1uCbXFlaSIXD6LeCJPBiCH3L1qAv0xNfgZn6-h0my6_rTykET_PPR2jq61t6bHNBEu0LbIQs6qIib6rFt6n1JykFr2InMPoKbshvtdMQGa9xBA_Vjd2k4n05NbsDlzwFpfz1_mpt8joK6B_TRFaCLPvX3VVp6sE1WVtfopFyGOhsMrsqFNbnxzVtEoxFtAfdN7_tVxwfq6Z4qYwN_HsgN1sU7bLA-fNcx38dUHWJ6UoKfPzce3Rk3i4ajLa58fymN0sOputst2P4U7pr3N7I0Oxiq1puvgH-gE-wNg5Df7ym73L5Zhu2K7-Grh0BiD0NKDlE8BeujC-P6t1H2Iw4_0DPYAXfswXXwMrHKbr1YzMO-NFq9RlR8P4_7uuwuBUOD_lKw0mgvAcn37wAD_eGlYeCtPSTZa0my_zeSLzfDfT8nbOXbi-44_gR6UTm0-Yek-4uyo8LWKmxb5QPYEvxagW8rnFbFc39zWmuJba3uvFwryN1lKr8xn2zPd916rZBuK4QOsUlW7VXYoJrtQAC7sQEl2_P_giew6MCvqW21gz-nuii-fAq09__29axyUzPrPwW6wfBj4EW2HfQrt1iudgcH5fNVc1qF76_G1-1P6lvjnM5t92GyqZ1XrjDh8D0PZpN5e42N0ZeqsqDdxtfMXqMPxt9BDs7b5z02HdkX0B3dbhg-j7Z_l_8JWcJWUw==
```

</details>

<details><summary>🟠 中價位（~100D · Lv 95 · FullDPS 47,196 / EHP 22,759）PoB2 匯入碼</summary>

```text
eJzNWVtv27gSftevIAws9sHcU14lqki6yL0-J-lm414eC1Ya20QoyivSaXN-_QElOb436aLAnhdDHM6Q3zecGV589Pu3yqIHaLyp3fGA_osMELiiLo2bHg8-vL_8TQ1-f5Mc3eow-2NyujA29rA3CUJHbQtZeAB7PMjlAAXdTCF8XA5GPtMBKqz2_p2u4HjwyYRiNkDaF-DKs5V85CbQOG2NDwNUaePGdXEP4aqpF_PjAR2gBwNfb-oSjgdnJ9dn48Grdvr3DQDSRTAPMJ5DETWjHKGj2ETBBAvHgwtXTnUFnytTDlBoAJ7g0c-khzcq22nWgPUSV5fgjwdSCJFhkfEcU6WExFIqkuE0VSmWlCqBGeM0_ipGMVeMY0poznBKGCdYpjmXmAsiFeYpUymmgnCOuZCSY5lllGBBMsUxlVwqTAlnBFMhhcJcCI6lpIpgmfMsxSKNKpzkWY6FyHicKhMMKy4zzFWeMcyUkCpCyjmmETkVuZBYpTSaK5q3Y3MsckkZplIpGTHKFEuRcoZ5KkmGBc1zilNKWIqFUBnFnHCRRh4kxVQKEueQAlORpinOU8EwFZEWZVxhoaRkWAiRSywJJQLzTOYCq1zxiI1TLAgjBKdUtZYZZZirNMWcseiEPBUCM84VwzlJJc7icJlgBHPOBMGUphnDQhFOsKA8YzjNqIxiLDKaKiyFZBRLlakcU85J6x6BUyZ4nIRGXIJxzJWSKRZ5dKBUqaRxSTLMlBQiLm8uMFVZzjHnKc8xE0RlmHJJoyLP4gCcEMzzjKaYU85SzGSeEcxZmuc4i6Y0y6TAPBcZwZSkEQYXSmDKaSawUlJgkaZC9BEcY7jNAb9sP0namIzh2eIbIBOgaqOVxrTYVmphrimxfUot2jUl3iVYO-mrDRxHr2Jqtdn3KqZf-zW-N9b6ZSbGxhjCejb2ImTKlXQpR-D0Fwvl8SA0C-jS_2Q1UpuFxhV2UcLIXS6sPb8dL3Wt_hIrz402Do3vwULQFp00vnaxkrxJjq6gQk5XfXnYVUHTjvENBF3qoF-NAlT-1VX8aae_gmpptTLqCx4jA_TXQlsTHrvGFpOiXrjwtC6bUG4WNhg_qwMajV6E4slgvJjP6ya8_1q_FMju7Hd6bkp0EoIu7v1LEbRGvc3PAHEJEHcSdNmA--_jS1H0Vp3Rz4BxYaEC10VFpePnS6E8WS4Nfwacc6Ot1b96dA7eNPAiIJ2N7yx6ED-CoBsoloW_n5ATbf0qI29jRv4xmUBj3HQ3ETe7X0IxWqwM_klqq3j5BPregfe7_Pbo_FBAraz-SaZXjanQJeh9pXSt7yXMonqv_eOM-n2n30S6vafbctrvdrp-84nfm3tPlDztO3e6MeHxNbo7ubtI-nMhGhcwDw0kdzoEGwvSUvBnB-81YiQZz01jwmtEU5IMBQo1uo48UD1B2lp0Y5yp4x4UUSUp-SU6twHtoUSdaXJirQGPjEOP9aJBtw14cAWgErRFQq1bnOtKT-GgxUw_AGIbc3RlGWlXojPtAxrPAcpkyGREOnIBrDXTaJwctcvzJlk5hq055sO70Z8fLpLbxvgKXS10UxrtkpELjSl0AHTWQBx9ZsCWG_6hahNPU0XIEc-Fg2b6uLQZShIh9T7pAZ7DtwARQDKk6pcoiT5dJdEdeOODdgX4hO66NvZD86BDXIKLycQUBlzxGNfmdDGZ9KuC5tAgSgi60d9MtajQtZnscwc_FCf9Gp-ZprAQkv_oSnvt0HujG73hiyF7Jj6GXLReqHokWy5SG50tzCGXrV8uTQNr7kiGnLTys9qWm_JO_9pMZ8HFoF7r3OUsDnG-GKOP4ENch-SjsYDu6i-biTGU7HtcpFxf7lzuYaYOIx2yjsbZTNf--xTkdyhc2foBfDI2DThfaAtLyQYRqr5HZC90-ePOH3buGocG3DTM9jBJd_PxtHbgYyx9sLZJrnUIpgA01q7UdpMFFev5cVM_tDnU1wMp1zu3CPK9BNdlN9rphOXrYxzOvD7pvs5MMUNRPQD64ErQZZ8Mfg_17GCNrq1u0Em1iJm30RhVc2sKE_xrRJMh3Qg3_lwebhYjSg8k3orvgeDow_Rw1dqlqnZX-SO4UDe_enSlqy8Wkqs2roybxtjc4HWoGPyNeNxFlh9chL7aRkQnFYTZo-9b24uwP2mHsfruODiT38m6Z5geKhqbm8ouRUp2vT9yU3CLqP8hmJhP6BRsSN5qj3jk0lRobOvgk7jz1hN0abW_R3dQ1A_QPCI9n1sDJRq5CCPYx4Rt7Olfarfw4NFUGwclmjR1hS7-Wpj5HEp0DZPekz9gdBfJd1Z7GNJdhidxGB9QmAE61017wkzemwp-u659QOdGV7Urk2tTmQAlCnVczTtdmoV_jcaVtjZ5V4d4SkO32nvzAMssNw51ekhbX6Npo11AQ8rWgvZHLPsC0R2N0j0noz182TPb9ljP57MYRixZfiZUPZ_bG1jovmPaUqM9lqnnT2UbKqe2Lu5RMTuQi_S508gTLf7_T-vpPL7vKcjWob1eHA8-gZ7XDq0_WnVvVjsqbKXCtlXegq0grBT4tsJpXT7259SVltjW6g4KKwW5O0wd1vrT7f5um1opZNsKMYHXyaq9CmtU8x0IYNcmoGS7_9_wFSw68Fq4rXbgvXBntEMvht1iP93T2stZ-3lWu4mZ9ve0rrF5U3uSbcfGyM0Xy9nBQfU48qd1vBz70LR_Utwa53Rhu1vjunZRu9LEw8lFNBvP4ktmOUBf6tqCdmtXzb1Gb024gwJiMd9j05F9At3R7Zrx7rr9d8n_AG5F9uo=
```

</details>

<details><summary>🟣 最終完全體（Lv 100 · FullDPS 121,657 / EHP 26,314）PoB2 匯入碼</summary>

```text
eJzNWVtv27gSftevIAwU-2DuKa8SVSRd5F7vJt1s3MtjwUpjmwhFeUU6bc6vP6Akx_c2XRTY82JIwxny-4ZzIeWj375WFj1A403tjgf0P2SAwBV1adz0ePD-3eWvavDb6-ToVofZn5PThbFxhL1OEDpq35CFB7DHA0rIAAXdTCF8WM5GPtEBKqz2_q2u4Hjw0YRiNkDaF-DKs5V85CbQOG2NDwNUaePGdXEP4aqpF_PjAR2gBwNfbuoSjgdnJ9dn48HLdv13DQDSRTAPMJ5DETWjHKGj-IqCCRaOBxeunOoKPlX66wCFBuAJHv1Eenijsl1mDVgvcXUJ_ngghRAZFhnPMVVKSCylIhlOU5ViSakSmDFO469iFHPFOKaE5gynhHGCZZpzibkgUmGeMpViKgjnmAspOZZZRgkWJFMcU8mlwpRwRjAVUijMheBYSqoIljnPUizSqMJJnuVYiIzHpTLBsOIyw1zlGcNMCakipJxjGpFTkQuJVUqjuaJ5OzfHIpeUYSqVkhGjTLEUKWeYp5JkWNA8pzilhKVYCJVRzAkXaeRBUkylIHENKTAVaZriPBUMUxFpUcYVFkpKhoUQucSSUCIwz2QusMoVj9g4xYIwQnBKVWuZUYa5SlPMGYtOyFMhMONcMZyTVOIsTpcJRjDnTBBMaZoxLBThBAvKM4bTjMooxiKjqcJSSEaxVJnKMeWctO4ROGWCx0VoxCUYx1wpmWKRRwdKlUoatyTDMic5x4IKgkXGZPRWHvdMRK9mjOWYKSlEDIBcYKqyOMpTnmMmiMow5ZLGqXgWl-CEYJ5nNMWccpZiJvOMRN8TGudRBIs8jfOkKjJUKZWYszTPcZa1C2ZSYJ6LaESiYsqFEphymgmslBRYpKkQfQbEHGhzyC_fnyRtTMfwbtEPkAlQtdFOY1ptK7Uk1pTYPqWWy5oS36fUUlpTEl0Wt8heboA9ehnzt03xlzHH26fxvbHWL9M9vowhrKd8L0KmXEmXcgROf7ZQHg9Cs4CuxpysZmpT3bjCLkoYucuFtee346Wu1Z9jfbvRxqHxPVgI2qKTxtculqvXydEVVMjpqq9Buypo2jG-gaBLHfTLUYDKv7yKP-3yV1AtrVZGfVlldID-XmhrwuPxgLXFeYNJUS9cWHpzC8rNwgbjZ3VAo9GzUDwZjBfzed2Ed1_qFRDyTSC7q9_puSnRSQi6uPfPRdAa9TY_A8QlQOxX6LIB99_H56LorTqjnwHjwkIFrouKSsfH50J5slwa_gw450Zbq3_x6By8aeBZQDob31n0IH4EQTdRLAv_PCEn2vpVRt7GjPxzMoHGuOluIm4OP4ditFgZ_JvUVvHyEfS9A-93-e3R-aGAWln9m0yvGlOhS9D7Suna2HOYRfVe-8cZ9X2nbyJd7-laTvvcLtc3n_i82Xui5Knv3OnGhMdX6O7k7iLpD59oXMA8NJDc6RBsLEhLwV8dvFeIkWQ8N40JrxDNZDKUKNToOvJA9QRpa9GNcaaOPSiiSjL5Ijq3Ae2hRJ1pcmKtAY-MQ4_1okG3DXhwBaAStEXphsW5rvQUDlrM9AMgptYturKMtCvRmfYBjecAZTJkLdKRC2CtmUbj5KjdntfJyjFszTHv347-en-R3DbGV-hqoZvSaJeMXGhMoQOgswbi7DMDttzwD1VkA09TRcgRz4WDZvq4tBlKEiH1PukBnsPXABFAMqTqRZREn66S6A688UG7AnxCd10bx6F50CFuwcVkYgoDrniMe3O6mEz6XUFzaBAlBN3or6ZaVOjaTPa5gx-Kk36Pz0xTWAjJH7rSXjv0zuhGb_hiyL4TH0ORtl6oeiRbLlIbgy3MIZetXy5NA2vuSIactPKz2pab8k7_2kxnwcWgXhvc5Sy2Od-YpqkbdDFGH8CHuA3JB2MB3dWfN_NimKlvUcnk-m5TtoeZYPuZ9fK9DIacdrRnuvbfpiYPbefFGF3Z-gF8MjYNOF9oC0vJ5m7KbzHM5cHN-qFNGXa-GYcG3DTM9jBJd_P0tHbgY4y9t7ZJrnUIpgA01q7UdpMF3SgwN_VDm1t9nZAbg1sE-V6C67Ib7XTCN_L_cEb2yfhlZooZiuoB0HtXgi77JPF7qGcHa3dtdYNOqkXMyI2XUTW3pjDBv0I0GdKNOOTfy890o0hReiAhV3wPBAeT36lmu1TV7i5_ABfq5hePrnT12UJy1caVcdOnoFnyOlQk_kE87iLLd5H9oa12ZROPq-_qRTFLWlR3MLFQBI_q-bz2JkAHdndGSnanHLkpuEXsBe-DieGLTsGG5I32iMd8byo0tnXwCSMv4u5dWu3v0R0U9QM0j0jP59ZAiUYu8gj2cSswP9du4cGjqTYOSjRp6gpd_L0w8zmU6BomocP6A0Z30XsHGdJDzTU2J7AGJsm50VXtyuTaVCZAiULdhuxukO5cX5fxelY3zWIeoNyHYE97P4lEfEBhBuhcN-1RM3lnKvj1uvYB7Qd0p0uz8K_QuNLWJm_rEI9r6FZ7bx5gmdbGoU4PaetrNG20C2hI2VqU_ohlXxH6M9KeI9Ievt_r32M9n89ihvBk-djG0veSeQPLpkEPZqnRns-ecTzbUDm1dXGPitmB5KM7LfoQLfH_T-vpYL7vm5CtQ3vPOB58BD2vHVr_xNV9vNpRYSsVtq3yBmwFYaXAtxVO6_KxP7CutMS2VncyWCnI3WnqsDaebo93fWmlkG0rxBKyTlbtVVijmu9AALu2ACXb47_DF7DowLfFbbUDXxd3Ztv_fXFb7eAXxi4mnu517WWufTyr3cRM-3td97J5s3uSbYfQyM0Xy9XBQfU48qd1vEz70LR_ndwa53Rhu1vmunZRu9LEQ8tFNBvP4pfPcoA-17UF7daupnuN3phwBwXErrPHpiP7BLqj273Gu-72nzj_A2ATHIQ=
```

</details>

> **代價提醒：** `烏勒爾之骨` 移速僅 5–15% 且缺抗性；換下 `鬧鬼` 後須補混沌抗性；`元素的庇護`（精魂）與 `史瓦林`（幸運格擋）依副本切換。
---

## 二、昇華天賦順序 (Infernalist — 8 點完整路線)

> 完整昇華節點雙語原文見 [witch.md](../02-classes/witch.md) 與 [Infernalist.md](../90-reference/poe2db/Infernalist.md)。

| 順序 | 昇華節點（繁中 / English） | 效果與選擇理由 |
| --- | --- | --- |
| **第 1 次 (2點)** | **忠誠獄犬 (Loyal Hellhound)** | 賦予 `召喚獄炎獵犬`（**0 精魂消耗**）。幫你扛傷、分擔承受傷害、自帶點燃光環，Act 2 起步立刻多一個超硬前排。 |
| **第 2 次 (4點)** | **克塔什的臣僕 (Vassal of K'Tash)** | 賦予 `惡魔瑪格思 (Demon Magus)`，會**自動依序施放你插在裡面的法術**（推薦插 `元素要害`、`烈焰之牆`），正式進入懶人全自動模式！ |
| **第 3 次 (6點)** | **忠誠獸群 (Loyal Pack)** | **額外召喚 2 隻獄炎獵犬**（總計 **3 隻免費地獄犬**）。前排防線極穩，怪幾乎摸不到你。 |
| **第 4 次 (8點)** | **變形肉體 (Altered Flesh)** | **15% 物理、20% 冰冷、20% 閃電傷害改為承受火焰傷害**。配合 75%+ 火焰抗性，終局高階圖極度抗打不易暴斃！ |

- **終局高精魂變體（選用）：** 若你後期想追求極限召喚物數量（招更多隻縱火者），可改點 **貝達特之志 (Beidat's Will)**（保留 33% 生命，每 25 最大生命 +1 最大精魂）＋ **貝達特之手 (Beidat's Hand)**（保留 33% 生命，每 8 最大生命 +1 最大能量護盾），搭配高生命裝備＋ `鬧鬼 (Ghostwrithe)` 胸甲轉成超大護盾池。但**拓荒與新手強烈推薦上方「3 地獄犬 + 惡魔瑪格思 + 變形肉體」**，輕鬆又安全！

---

## 三、全技能取得來源、精魂與操作總表（先看這張就不會找不到寶石！）

> 本流派用到的所有主動技能與精魂寶石都在這張表裡，特別標註**跨分類（元素 / Elemental）**與**建議壓等省魔**的寶石：

| 技能（繁中 / English） | 取得來源與刻印分類 | 精魂 / 屬性注意 | 實戰操作與開啟方式 |
| --- | --- | --- | --- |
| **骷髏縱火者 (Skeletal Arsonist)** | 神秘學 (Occult) · 未切割技能寶石 Lv 3+ | 依等級動態保留（約 39→30+ 精魂/隻）· **優先升滿！** | **核心主力輸出**。按 `G` 在技能欄用 `+` 盡量多招，自動丟火彈轟炸全場 |
| **骷髏牧師 (Skeletal Cleric)** | 神秘學 (Occult) · 未切割技能寶石 Lv 5+ | 約 20–30 精魂/隻 · 正常升級 | 按 `G` 分配 **1–2 隻即可**，自動幫所有召喚物補血並快速復活陣亡骷髏 |
| **骷髏戰士 (Skeletal Warrior)** | **權杖 (Sceptre) 內建自帶**（不需刻寶石） | **0 精魂（前 2 隻免費！）** | 只要裝備帶此技能的權杖就自動免費送 2 隻前排肉盾，建議插上 `肉盾` 當坦 |
| **召喚獄炎獵犬 (Summon Infernal Hound)** | **昇華自帶** (`忠誠獄犬` + `忠誠獸群`) | **0 精魂** · 隨角色等級自動提升 | 常駐 3 隻免費地獄犬，建議插 `肉盾`、`元素軍隊`、`火焰曝曬` 幫全隊降火抗 |
| **惡魔瑪格思 (Demon Magus)** | **昇華自帶** (`克塔什的臣僕`) | **0 精魂** · 隨角色等級自動提升 | 把你想偷懶自動放的法術（如 `元素要害`、`烈焰之牆`）依序串在裡面，牠會自動幫你循環施放 |
| **烈焰之牆 (Flame Wall)** | **元素 (Elemental)** · 未切割技能寶石 Lv 1+ | 0 精魂 · **建議壓等（Lv 1–5 即可！）** | 切到「元素」分類刻印。**雙重功用：**① 召喚物火彈穿過火牆會獲得額外火焰點傷 ② 每次施放都會自動召喚 `憤怒狂靈`！壓低等級可大幅省魔 |
| **憤怒狂靈 (Raging Spirits)** | **元素 (Elemental)** · 未切割**精魂寶石** Lv 4+ | **30 精魂** · 智慧（**優先升滿！**） | 切到「元素」分類刻印，按 `G` 開啟精魂常駐。只要放火系技能（例如 `烈焰之牆`）就會自動飛出一群狂靈咬怪，完全不用手動點 |
| **冷酷之宴 (Grim Feast)** | 神秘學 (Occult) · 未切割**精魂寶石** Lv 4+ | **30 精魂** · 智慧（正常升滿） | 按 `G` 開啟精魂常駐。小怪或召喚物死亡會掉落藍球，走過去撿取即可回復並**溢滿能量護盾至 200%**，生存核心技能！ |
| **劇痛獻祭 (Pain Offering)** | 神秘學 (Occult) · 未切割技能寶石 Lv 5+ | 0 精魂 · 智慧（正常升滿） | **打王專用爆發鍵**：對準一隻免費的 `骷髏戰士` 施放，把牠插在骨矛上，讓全場召喚物大幅增加傷害與攻速！ |
| **元素要害 (Elemental Weakness)** | **元素 (Elemental)** · 未切割技能寶石 Lv 7+ | 0 精魂 · 智慧（視魔力升級或壓等） | 切到「元素」分類刻印。打王／菁英丟腳下（或交給 `惡魔瑪格思` 自動施放），大幅降低敵人火焰抗性 |
| **屍術矢 (Unearth)** | 神秘學 (Occult) · 未切割技能寶石 Lv 1 | 0 精魂 · 前期過渡用 | **僅 Act 1 起步用**：打屍體會長出大量小骨蠍幫打，拿到 `骷髏縱火者` 後可收掉 |

---

## 四、技能連線完整路線（Act 1–6 拓荒 → Endgame 完全體）

> 所有寶石名稱皆對照 1.0 繁中與英文原文，方便遊戲內選擇未切割寶石與查國際服。

### 階段 1：Act 1（Lv 1–16）起步期 — 僅使用【1 級輔助寶石 (Tier 1)】
剛進遊戲先靠權杖免費送的 `骷髏戰士` + `屍術矢` 推圖；拿到 Lv 3 技能寶石刻出 **骷髏縱火者 (Skeletal Arsonist)**、打完迷霧之王拿 +30 精魂開出 **憤怒狂靈 (Raging Spirits)** 後，從此一路輾壓！本階段**全部只配 1 級輔助寶石 (T1)**，Act 1 就能直接湊齊：

- **主力輸出 — 骷髏縱火者 (Skeletal Arsonist)**
  - 連線：`多重射擊 I (Multishot I)` [T1] + `疾速攻擊 I (Rapid Attacks I)` [T1]（有第 3 孔補 `元素武裝 I (Elemental Armament I)` [T1] 或 `集中範圍 (Concentrated Area)` [T1]）
- **免費前排 — 骷髏戰士 (Skeletal Warrior，權杖內建)**
  - 連線：`肉盾 I (Meat Shield I)` [T1] + `臨終恐息 (Last Gasp)` [T1]
- **狂靈觸發器 — 烈焰之牆 (Flame Wall，壓 Lv 1–3)**
  - 連線：`堡壘 I (Fortress I)` [T1]（變圓形火牆，全方向加傷！）+ `秘能爆發 (Spell Cascade)` [T1]（若嫌耗魔可換 `效率 I (Efficiency I)` [T1]）
- **精魂技能 (Act 1 拿到 +30 精魂後開啟)：**
  - **憤怒狂靈 (Raging Spirits)** (30 精魂) — 連線：`疾速攻擊 I (Rapid Attacks I)` [T1] + `元素武裝 I (Elemental Armament I)` [T1]
- **前期過渡 — 屍術矢 (Unearth)**：打王前清小怪用，Act 2 之後可拔掉省快捷鍵。

### 階段 2：Act 2–3（Lv 17–45）成形期 — 解鎖【2 級 (Lv 16+) 與 3 級 (Lv 33+) 輔助寶石】
Act 2 拿到第一次昇華 **`忠誠獄犬 (Loyal Hellhound)`** 與 **2 級輔助寶石 (T2)**，並補上 **`骷髏牧師`** 與 **`劇痛獻祭`**；Act 3 拿到第二個 +30 精魂（累計 160+ 精魂）並解鎖 **3 級輔助寶石 (T3)**：

- **主力輸出 — 骷髏縱火者 (Skeletal Arsonist)**
  - 4 連：`多重射擊 I (Multishot I)` [T1] + `疾速攻擊 I (Rapid Attacks I)` [T1] + `元素武裝 I (Elemental Armament I)` [T1] + **Act 3 換上 `豢養狂熱 I (Feeding Frenzy I)` [T3]**（Act 2 先用 `集中範圍 (Concentrated Area)` [T1] 過渡）
- **憤怒狂靈 (Raging Spirits)** (30 精魂)
  - 連線：`疾速攻擊 I` [T1] + `元素武裝 I` [T1] + **Act 2 補 `煉獄軍團 I (Infernal Legion I)` [T2]**（Act 3 有孔可補 `豢養狂熱 I` [T3]）
- **免費地獄犬 — 召喚獄炎獵犬 (Summon Infernal Hound)**
  - 連線：`肉盾 I (Meat Shield I)` [T1] + `元素軍隊 (Elemental Army)` [T1] + `煉獄軍團 I (Infernal Legion I)` [T2]
- **隊伍奶媽 — 骷髏牧師 (Skeletal Cleric，精魂只招 1 隻)**
  - 連線：`臨終恐息 (Last Gasp)` [T1] + `肉盾 I (Meat Shield I)` [T1]
- **打王增傷 — 劇痛獻祭 (Pain Offering)**
  - 連線：`延長持續時間 I (Prolonged Duration I)` [T1] + `增幅光環 I (Magnified Area I)` [T1]
- **降抗詛咒 — 元素要害 (Elemental Weakness)**
  - 連線：`專注詛咒 (Focused Curse)` [T2] + **Act 3 補 `詛咒地面 (Cursed Ground)` [T3]**

### 階段 3：Act 4–6（Lv 46–65）懶人全自動期 — 解鎖【4 級 (Lv 45+) 與 5 級 (Lv 55+) 輔助寶石】
Act 5 拿到 +40 永久精魂（劇情總計 **100 精魂**），加上權杖與裝備輕鬆突破 **250–350+ 精魂**！同時拿到第 2 次昇華 **`克塔什的臣僕 (惡魔瑪格思)`** 與第 3 次昇華 **`忠誠獸群`（3 隻地獄犬）**，並陸續換上高階輔助寶石：

- **T4 (Lv 45+) 關鍵升級：** 幫 **`召喚獄炎獵犬`** 換上 **`火焰曝曬 (Fire Exposure)` [T4]**（咬怪自動降火抗！）。
- **T5 (Lv 55+) 關鍵升級：** 幫 **`元素要害`** 補上 **`增強詛咒 (Heightened Curse)` [T5]**、幫 **`劇痛獻祭`** 補上 **`召喚物專精 (Minion Mastery)` [T5]**，並把 `骷髏縱火者` 的 I 階輔助陸續升級為 **II 階**（`多重射擊 II`、`疾速攻擊 II`、`元素武裝 II`、`豢養狂熱 II`）。
- **開啟第二個精魂光環：** `冷酷之宴 (Grim Feast)` (30 精魂) — 走過戰場自動把能量護盾撐到雙倍，推圖幾乎不會掉血！
- **高階工匠石 (Greater Jeweller's Orb) 優先順序：**
  1. **骷髏縱火者 (Skeletal Arsonist)** 優先開 4→5 孔
  2. **憤怒狂靈 (Raging Spirits)** 開 4 孔
  3. **召喚獄炎獵犬 (Summon Infernal Hound)** 開 4 孔

### 階段 4：Endgame 完全體技能與精魂連線總表（含昇華／武器自帶技能・確定版）

| 技能（繁中 / English） | 來源與精魂定位 | 確定版 5–6 連輔助寶石（≤5D → 100D+ 血脈升級） |
| --- | --- | --- |
| **骷髏縱火者 (Skeletal Arsonist)** | 主動 · 剩餘全部精魂（8 / 11 / 14 隻） | `多重射擊 II` + `疾速攻擊 II` + `豢養狂熱 II` + `元素武裝 II` + **`火焰穿透 II`（≤5D）→ `達拉的渴望 (Dialla's Desire)`（100D+）** |
| **召喚獄炎獵犬 (Summon Infernal Hound)** | **昇華自帶** · 0 精魂（3 隻前排分傷） | `肉盾 II` + `元素軍隊` + `火焰曝曬` + `臨終恐息` |
| **惡魔瑪格思 (Demon Magus)** | **昇華「克塔什的臣僕」自帶** · 0 精魂 | Meta 召喚可串**多個不同法術**（享 50% 魔耗減免＋每種法術 +15% 更多傷害），固定同時放入：**`烈焰之牆 (Flame Wall)`（壓 Lv 3）＋ `元素要害 (Elemental Weakness)`** ＋ `增強詛咒 (Heightened Curse)` ＋ `詛咒地面 (Cursed Ground)` ＋ `延長持續時間 II (Prolonged Duration II)`（自動放火牆觸發狂靈並常駐降火抗！） |
| **骷髏戰士 (Skeletal Warrior)** | **雜響權杖自帶** · 0 精魂（2 隻祭品） | `肉盾 II` + `臨終恐息` + `元素軍隊`（專職前排卡位＋`劇痛獻祭` 免費祭品） |
| **骷髏風暴法師 (Skeletal Storm Mage)** | 主動 · 100D+ 固定分配 2 隻（感電） | `閃電同調` + `連鎖 III` + `疾速施法 II` + `元素武裝 II` |
| **骷髏牧師 (Skeletal Cleric)** | 主動 · 固定分配 1 隻（補血復活） | `臨終恐息` + `肉盾 II` + `元素軍隊` |
| **憤怒狂靈 (Raging Spirits)** | 精魂 · 30 精魂（隨火牆自動召喚） | `豢養狂熱 II` + `疾速攻擊 II` + `元素武裝 II` + `煉獄軍團 II` |
| **烈焰之牆 ＋ 劇痛獻祭** | 主動 · 0 精魂（烈焰之牆壓 Lv 3） | `烈焰之牆`：`堡壘 II` + `秘能爆發` + `延長持續時間 II`<br>`劇痛獻祭`：`延長持續時間 II` + `增幅光環 II` + `召喚物專精` |
| **冷酷之宴 ＋ 恢復期** | 精魂 · 各 30 精魂（復活＋救護盾） | `冷酷之宴`：固定裸開（不增加精魂保留）<br>`恢復期`：固定串 `冷卻時間恢復 I` |

#### 手殘黨 3 步驟實戰循環（平常散步，打王也超簡單！）
1. **平常刷圖：** 幾乎只需要**往前走＋每 2–3 秒腳下放一發 `烈焰之牆 (Flame Wall)`**（自動飛出 `憤怒狂靈`、縱火者穿牆射火彈、3 隻地獄犬往前咬），順路踩過藍色殘片讓 `冷酷之宴` 幫你補滿雙倍護盾。
2. **遇到稀有怪 / 頭目：** 丟一發 **`烈焰之牆`** → 對旁邊免費的骷髏戰士按一下 **`劇痛獻祭 (Pain Offering)`**（詛咒若沒交給 `惡魔瑪格思` 就順手補一發 `元素要害`）。
3. **剩下全程專心走位：** 躲開頭目紅光大招即可，讓 15–20 隻小弟幫你把王融化！

---

## 五、天賦樹與珠寶完整路線（Lv 1–80 主幹 → Lv 80–100 Endgame）

![獄火師召喚軍團 1.0 天賦樹核心路線](assets/infernalist-minion-army-1.0-tree.svg)

> 上圖由 `node tools/cli.mjs regen-trees infernalist` 從 `tools/lib/build-specs.mjs` 產生，與互動天賦樹共用同一份路線（**核心護盾＋召喚路線共 103 點**，藍→綠→金三階段 **1–21 編號（含 4 珠寶洞）**對應右側圖例；剩餘點數依裝備補能量護盾、格擋、抗性與珠寶插槽）。大點中文名稱取自 PoE2DB 官方繁中。

### 分段點法順序（對應天賦圖 1–21 編號（含 4 珠寶洞） · 輸出優先）
1. **階段 1：Act 1–2（藍線 · 召喚傷害＋攻速＋跑速）：**
   - **`1. 原始毀滅 (Raw Destruction)`**：增加 16% 法術傷害、召喚物增加 16% 傷害、+10 智慧
   - **`2. 亡者之力 (Power of the Dead)`**：女巫專屬替換節點，召喚物增加 20% 傷害、4% 攻擊與施法速度
   - **`3. 鼓舞領導 (Emboldening Lead)`**：近期有擊中敵人時召喚物增加 30% 傷害（放烈焰之牆／寒霜爆就能維持）
   - **`4. 無情殞落者 (Relentless Fallen)`**：自身 +3% 移速，召喚物 +20% 移速、+8% 攻擊與施法速度
   - **`5. 殞落狂熱 (Restless Dead)`**：召喚物復甦速度加快 25%
2. **階段 2：Act 2–3（綠線 · 炸彈範圍＋召喚物生存）：**
   - **`6. 人海戰術 (Growing Swarm)`**：召喚物增加 20% 範圍效果與 20% 冷卻時間恢復率
   - **`7. 惡毒療癒 (Vile Mending)`**：召喚物增加 20% 最大生命、每秒回復 3% 生命、+13% 混沌抗性
   - **`8. 結晶血肉 (Crystalline Flesh)`**：召喚物 +20% 全部元素抗性、+5% 全部最大元素抗性
3. **階段 3：Act 4–5（金線 · 自身護盾＋召喚上限）：**
   - **`9. 純粹能量 (Pure Energy)`**：增加 30% 最大能量護盾、+10 智慧
   - **`10. 減震護盾 (Dampening Shield)`**：增加 28% 最大能量護盾，最大 ES 的 12% 加到暈眩與異常門檻
   - **`11. 黑暗左手 (Left Hand of Darkness)`**：召喚物 20% 額外物理傷害減免、+23% 混沌抗性
   - **`12. 消耗軍團 (Expendable Army)`**：暫時召喚物技能的召喚上限 +2、召喚物持續時間增加 20%
   - **`13. 恐懼領主 (Lord of Horrors)`**：召喚物技能的保留效用增加 12%
14. **明察秋毫 (Insightfulness)** — 增加 18% 最大能量護盾、增加 12% 魔力回復率、增加 6% 智慧（Lv 80+ Endgame 延伸）。
15. **異能之志 (Eldritch Will)** — 最大能量護盾的 15% 加到暈眩門檻與異常門檻、增加 3% 最大生命、魔力與能量護盾。
16. **融合 (Melding)** — 增加 40% 最大能量護盾、減少 10% 最大魔力。
17. **無聲守護者 (Silent Guardian)** — 增加 20% 元素異常門檻、召喚物 +20% 全部元素抗性。
18. **珠寶插槽 ① ([Jewel] Socket)**（主幹旁僅 1 點）— ≤5D 插 4 詞藍玉；最終完全體插 `信仰棱鏡 (+3 骷髏縱火者)`。
19. **珠寶插槽 ② ([Jewel] Socket)** — 100D+ 插 `力抗黑暗 (+12 精魂＋召傷)`；≤5D 插 4 詞藍玉。
20. **珠寶插槽 ③ ([Jewel] Socket)** — 插 18–20% ES / 18–20% 召傷 / 8% 召速 / 8% 格擋藍玉。
21. **珠寶插槽 ④ ([Jewel] Socket)** — Lv 95–100 插鏡子級 4 詞藍玉或 `從無到有`。
4. **路線外可選（Lv 70+ 自由補點）：** `融合 (Melding)`（路線外可選：+40% 最大 ES、-10% 最大魔力）、`致命蜂群 (Deadly Swarm)`（路線外可選：召喚物 +15% 傷害）、格擋與珠寶插槽。

### 過路屬性點分配與裝備／技能需求指引 (Int / Str / Dex)
> PoE2 天賦樹的過路小點可自由選擇 **+5 力量 / +5 敏捷 / +5 智慧**。女巫起點為 `力 7 / 敏 7 / 智 15`，請照以下原則分配，保證一路不卡權杖、盾牌或輔助寶石需求：

- **黃金比例：`智慧 (Int)` 約 70% ／ `力量 (Str)` 約 20–25% ／ `敏捷 (Dex)` 僅補 5–10%（夠插綠輔助即可）！**
- **為什麼這樣點？**
  - **主手權杖 (`Sceptres`) 與副手紋章盾 (`Crest Shields`)：** 都是 **智慧＋力量雙需求**（例如終局高階權杖與紋章盾約需 **`135–165 智` ＋ `45–75 力`**），且紅色輔助寶石（`肉盾`、`煉獄軍團`、`火焰曝曬`、`效率`）每顆需 +5 力量。
  - **純能量護盾頭盔 / 胸甲 / 召喚主動寶石：** 全部吃高 **智慧 (Int)**（終局 Lv 19–20 寶石與頂級 ES 裝備約需 **`155–205 智`**）。
  - **綠色輔助寶石 (`多重射擊 I/II`、`疾速攻擊 I/II`)：** 每顆需要 +5 **敏捷 (Dex)**；女巫起始 7 敏，平常點 **2–3 顆過路敏捷** 或從戒指／項鍊補到 `20–35 敏` 就完全夠用！

| 階段 | 建議屬性目標 (智 Int / 力 Str / 敏 Dex) | 對應檢查重點 |
| --- | --- | --- |
| **Act 1–2 (Lv 1–25)** | 智 **35–55** ／ 力 **17–27** ／ 敏 **12–17** | 穿得上同級權杖＋紋章盾，且夠插 `多重射擊 I`、`疾速攻擊 I`、`肉盾 I` |
| **Act 3–5 (Lv 26–55)** | 智 **85–130** ／ 力 **35–55** ／ 敏 **17–27** | 穩定穿戴 ES 頭盔／胸甲、開齊 `憤怒狂靈` + `冷酷之宴` 與 T2–T4 輔助 |
| **Act 6 & 異界 (Lv 56+)** | 智 **160–205+** ／ 力 **55–75+** ／ 敏 **25–35** | 拿頂級權杖與純 ES 裝備，並全開 5–6 連紅／綠／藍輔助寶石 |

### Endgame 完全體天賦樹與珠寶洞配置（Lv 80 → 100）

| 階段 | 點數進度 | 延伸大點、珠寶洞與稀有／傳奇珠寶配置 |
| --- | --- | --- |
| **Lv 1–80 核心幹道** | 103 點（第五節路線） | 沿用第五節 1–21 編號（含 4 珠寶洞）官方路線（涵蓋召喚傷、復甦、保留、ES 核心）。 |
| **Lv 80–90（≤5D）** | +16 點（總 85 點） | 延伸 `明察秋毫 (Insightfulness)`、`異能之志 (Eldritch Will)`（皆路線外／可選）＋ 開 **2 珠寶洞**（主幹旁 1pt＋5pt）插 2 顆藍玉（`% ES / % 召傷 / % 召速 / % 召血`）。 |
| **Lv 90–95（~100D）** | +12 點（總 97 點） | 延伸 `融合 (Melding)`、`Deadly Swarm`（路線外／可選）＋ 開第 **3 珠寶洞**（5pt）：① `力抗黑暗 (Against the Darkness)`（+12 精魂＋召傷）＋ ②③ 2 顆 4 詞格擋／ES／召傷藍玉。 |
| **Lv 95–100（上不封頂）** | +11 點（總 108 點） | 補 `無聲守護者 (Silent Guardian)`（路線外／可選）＋ 開第 **4 珠寶洞**（5pt）：① `信仰棱鏡 (Prism of Belief)`（`+3 骷髏縱火者`）＋ ② 極品 `力抗黑暗` ＋ ③④ 2 顆鏡子藍玉（可選 `從無到有 (From Nothing)` 路線外／可選省點）。 |
| **項鍊塗油 (Anoint)** | — | 首選 `暗黑右手 (Right Hand of Darkness)`（路線外／塗油）或 `Self Sacrificing`（僅純召喚）。 |


---

## 六、裝備與市集採購完整路線（Act 1–6 拓荒 → Endgame 三價位畢業）

### 1. 拓荒第一鐵律：盯緊「權杖 (Sceptre)」、「+召喚物等級」與章節尾王抗性備裝
召喚師 70% 以上的輸出成長來自 **召喚物技能等級 (`+# to Level of all Minion Skills`)** 與 **精魂上限 (`+# to Spirit`)**，而拓荒不卡王的秘訣則是**提前依章節尾王準備對應抗性與移速鞋**：
- **Act 1 尾王（吉奧諾伯爵 — 冰冷＋物理）：** 必打 `貝拉 (+10% 冰抗)` 與 `迷霧之王 (+30 精魂)`；打王前提前找 **10–15% 移速鞋**、**藍玉戒指 (冰抗 30–50%+)**、**+1 召喚等級權杖 (`雜響權杖`)**。
- **Act 2 尾王（賈曼拉 — 閃電＋物理，拓荒第一大關）：** 先過絲克瑪試煉拿 **第 1 昇華 (`忠誠獄犬`)**；打王前務必準備 **2 顆黃玉戒指 (Topaz Ring)＋風暴符文把閃電抗性撐到 50–75%**，並開始找 `+1 召喚等級頭盔`、高精魂權杖 (`120+`) 或 `橡誓者`／`晨曦之擁`。
- **Act 3 尾王（多里亞尼 — 火焰＋閃電）：** 必打 `沼澤女巫 (+30 精魂)`、`黑顎 (+10% 火抗)` 與 `毒液地穴 (選暈眩門檻)`；打王前把 **火／電抗拉到 60–75%**、鞋子換 **20% 移速**、用第一顆高階工匠石把 `骷髏縱火者` 開到 4 孔（搭 `豢養狂熱 I [T3]`）。
- **Act 4–6 進異界前總檢核：** 拿滿劇情 **100 永久精魂**＋第 2/3 昇華，開 `冷酷之宴` 並備齊 **火／冰／電三抗 75%**、**總精魂 260–350+**、**+2 頭盔**、**+2~3 權杖**、**25% 移速鞋**。
- **每次升級逛商人一鍵繁中 Regex（零雜訊精準版，貼進 NPC 搜尋欄）：**
  ```text
  "召喚物技能|精魂|移動速度|雜響權杖|徵兆權杖|日耀項鍊|潛能之戒"
  ```

### 2. 拓荒崇高石花費指南（打到 1–15 顆崇高這樣花，第 1–6 章輕鬆推進！）

> 拓荒期（Act 1–6）在交易聯盟通常會撿到 **3–15+ 顆崇高石 (Exalted Orb)**（1.0 國際服行情：`1 混沌石 ≈ 2.3 崇高`、`3 點金 ≈ 1 崇高`）。**不要拿崇高亂點過渡裝備**，按以下順位去市集買核心裝（支援 **非同步即時直購 Instant Buyout**，不必等賣家上線！），推圖體感直接顯著提升：  
> 第一次用國際服市集買裝？看 → [PoE2 1.0 免組隊即時直購與崇高換點金指南](../07-economy/trade-guide-1.0.md)

| 購買順位 / 章節 | 推薦裝備（繁中 / English） | 預估花費 | 為什麼必買？實際效益 |
| --- | --- | --- | --- |
| **① 第 1 顆崇高必買**<br>Act 1–4 (Lv 1+) | **晨曦之擁 (Enfolding Dawn)**<br>`朝聖者法衣 Pilgrim Vestments` | **約 1 崇高**（1–3 點金） | **拓荒第一神衣！** Lv 1 就能穿，直接白送 **+100 精魂** ＋ 11–14% 全元素抗，Act 1 直接多招 **3 隻縱火者**！（注意：智慧不再加魔力，`烈焰之牆` 壓 Lv 1–3 省魔） |
| **② 跑圖體感質變**<br>Act 1–4 (Lv 1+) | **苦行之履 (Wanderlust)**<br>`裹腳便鞋 Wrapped Sandals` | **約 1 崇高**（1–3 點金） | Lv 1 直接拿 **20% 移動速度** ＋ **免疫緩速**，躲王紅光地板招極度順暢，一路穿到 Act 4–5 都不用換。 |
| **③ 傷害顯著提升核心**<br>Act 2–3 (Lv 15–35) | **黃權杖 (`+2 召喚物等級`)**<br>＋ **黃頭盔 (`+1~2 召喚物等級`)** | **各 1–2 崇高**（1 點金起） | 召喚物每 +1 等級約提升 **12–15% 傷害與血量**，花 2 崇高補上 `+2 權杖` ＋ `+1~2 頭盔`，賈曼拉與多里亞尼瞬間蒸發。 |
| **④ 選配雙持爆發**<br>Act 1–3 (Lv 10+) | **壕溝之音 (Trenchtimbre)**<br>`鈍釘木棒 Spiked Club` | **約 4–5 崇高**（2 混沌） | 主手單手錘 **+1~2 全部召喚物技能等級**，搭配副手 `雜響權杖` 在 Act 2 就達成 **+3~4 召喚等級**（若覺得軟可改回盾牌）。 |
| **⑤ 生存防禦救星**<br>Act 4–6 / 異界 | **鬧鬼 (Ghostwrithe)**（胸）<br>＋ **橡誓者 (Oaksworn)**（盾） | **各 1–2 崇高**（1 點金起） | `鬧鬼`：+100 ES ＋ +30% 混抗 ＋ **35% 最大生命轉能量護盾**，搭 `冷酷之宴` 200% 雙倍護盾變鋼板；`橡誓者`：高格擋＋+20% 混抗＋50% 生命回復率（1.0 已無 +50 精魂，但仍是最便宜硬盾）。 |

- **省錢避坑提醒：** 不必花 7–10 崇高買 `金縷帽`（買 1 崇高 `+2 召喚頭` 更強）；終局神鞋 **`烏勒爾之骨 (Bones of Ullr)`** 約 45+ 崇高（20 混沌），留到異界 T10+ 再買即可！

### 3. 各部位中後期詞綴優先級
| 部位 | 優先詞綴 (繁中 / English) |
| --- | --- |
| **權杖 (Sceptre)** | **全部召喚物技能 +# 等級 (`# to Level of all Minion Skills`)** ＞ **高精魂 (`#% increased Spirit` / `# to Spirit`)** ＞ 存在範圍內盟友增傷 / 攻速 / 額外火焰傷害 |
| **副手盾牌 (Shield)** | 高格擋率 ＋ 高能量護盾 (ES) ＋ 最大生命 ＋ 元素抗性（前期缺生存用 1 崇高 **`橡誓者 (Oaksworn)`** 拿高格擋＋混抗＋回血；拚極限輸出可主手 **`壕溝之音`**＋副手權杖） |
| **頭盔 (Helmet)** | **全部召喚物技能 +# 等級**（必找！）＋ 高能量護盾 ＋ 最大生命 ＋ 元素／混沌抗性 |
| **胸甲 (Body Armour)** | 劇情穿 **`晨曦之擁 (+100 精魂)`**；後期換 **`鬧鬼 (35% 生命轉 ES＋混抗)`** 或 高能量護盾 (ES) ＋ **精魂 (`# to Spirit`)** ＋ 生命 ＋ 抗性 |
| **項鍊 (Amulet)** | **全部召喚物技能 +# 等級** ＋ **精魂 (`# to Spirit`)**（基底首選 `日耀項鍊 Solar Amulet`）＋ 生命／護盾 ＋ 抗性 ／ 屬性 |
| **鞋子 (Boots)** | 劇情穿 **`苦行之履 (20% 移速＋免緩速)`**；後期換 **25–35% 移動速度** ＋ 高 ES ＋ 抗性（或終局用 **`烏勒爾之骨 (Bones of Ullr)`**） |
| **手套 / 戒指** | 補滿 **75% 火／冰／電三抗** 與 **混沌抗性** ＋ 最大生命／能量護盾 ＋ 力量／敏捷需求（給輔助寶石用） |

### 4. 用本專案工具一鍵查價／找國際服裝備
```powershell
# 查詢晨曦之擁 (+100精魂衣) / 苦行之履 (20%移速鞋) / 壕溝之音
node tools/cli.mjs trade 晨曦之擁 --live --limit 5
node tools/cli.mjs trade 苦行之履 --live --limit 5
node tools/cli.mjs trade 壕溝之音 --live --limit 5

# 查詢鬧鬼 (Ghostwrithe) / 橡誓者 (Oaksworn) / 烏勒爾之骨
node tools/cli.mjs trade 鬧鬼 --live --limit 5
node tools/cli.mjs trade 橡誓者 --live --limit 5
node tools/cli.mjs trade 烏勒爾之骨 --live --limit 5

# 搜尋便宜的「+2 召喚等級」拓荒權杖/頭盔，或終局「+3 召喚等級 + 40精魂」裝
node tools/cli.mjs trade --stat "全部召喚物技能等級>=2" --live --limit 5
node tools/cli.mjs trade --stat "全部召喚物技能等級>=3" --stat "精魂>=40"
```

---


### 5. 三價位裝備重點與國際服即時直購市集連結

- **🟢 T1–T15 異界起步（≤5D · 過渡農圖）：** 先收 `烏勒爾之骨 (Bones of Ullr)`（3–10 崇高）、`史瓦林 (Svalinn)`（3 崇高–5 混沌）、`奧爾羅斯的決心 (Olroth's Resolve)`（1–2 混沌）、`鬧鬼`；金裝補 `+3` 雜響權杖、`+2` ES 頭、`+2` 精魂項鍊。
- **🟠 T16／巔峰王畢業（~100D · 核心畢業）：** 優先搶買 `元素的庇護 (Prism Guardian)`（2–10D 稀缺）、`達拉的渴望 (Dialla's Desire)`（66.05D）、高 roll `獨創 (Ingenuity)`、高精魂 `賭神芬多 (Ventor's Gamble)`、`力抗黑暗`；金裝延後補 `+4` 權杖、520+ ES 精魂胸（或 `不敗亡者 (Morior Invictus)`）、`+3` 精魂項鍊。
- **🟣 最終完全體（上不封頂 · 鏡子極限）：** `信仰棱鏡 (Prism of Belief)`（`+3 骷髏縱火者`）、`卡蘭德之觸 (Kalandra's Touch)` 複製滿精魂 `賭神芬多`、刷圖替換 `獵首 (Headhunter)`（425D）、鏡子級 `+5` 權杖與 780+ ES 精魂胸。

| 價位階段 | 一鍵開啟國際服 Trade2 即時直購 (Instant Buyout) |
| --- | --- |
| **🟢 T1–T15 起步 (≤5D)** | [烏勒爾之骨 (Bones of Ullr)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Bones%20of%20Ullr%22%2C%22type%22%3A%22Lattice%20Sandals%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [史瓦林 (Svalinn)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Svalinn%22%2C%22type%22%3A%22Crucible%20Tower%20Shield%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [奧爾羅斯的決心 (Olroth's Resolve)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Olroth's%20Resolve%22%2C%22type%22%3A%22Ultimate%20Life%20Flask%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [召喚藍玉珠寶 (ES+召喚傷)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_2482852589%22%2C%22value%22%3A%7B%22min%22%3A12%7D%2C%22disabled%22%3Afalse%7D%2C%7B%22id%22%3A%22explicit.stat_1589917703%22%2C%22value%22%3A%7B%22min%22%3A12%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22type%22%3A%22Sapphire%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **🟠 T16/巔峰王 (~100D)** | [元素的庇護 (Prism Guardian)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Prism%20Guardian%22%2C%22type%22%3A%22Intricate%20Crest%20Shield%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [達拉的渴望 (Dialla's Desire)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Dialla's%20Desire%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [獨創 (Ingenuity)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Ingenuity%22%2C%22type%22%3A%22Utility%20Belt%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [賭神芬多 (Ventor's Gamble)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Ventor's%20Gamble%22%2C%22type%22%3A%22Gold%20Ring%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [不敗亡者 (Morior Invictus)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Morior%20Invictus%22%2C%22type%22%3A%22Grand%20Regalia%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [力抗黑暗 (Against the Darkness)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Against%20the%20Darkness%22%2C%22type%22%3A%22Time-Lost%20Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [+4 召喚等級權杖](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_2162097452%22%2C%22value%22%3A%7B%22min%22%3A4%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [+3 召喚等級＋精魂項鍊](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_2162097452%22%2C%22value%22%3A%7B%22min%22%3A3%7D%2C%22disabled%22%3Afalse%7D%2C%7B%22id%22%3A%22explicit.stat_3981240776%22%2C%22value%22%3A%7B%22min%22%3A35%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **🟣 最終完全體** | [信仰棱鏡 (Prism of Belief)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Prism%20of%20Belief%22%2C%22type%22%3A%22Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [卡蘭德之觸 (Kalandra's Touch)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Kalandra's%20Touch%22%2C%22type%22%3A%22Ring%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [從無到有 (From Nothing)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22From%20Nothing%22%2C%22type%22%3A%22Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [獵首 (Headhunter)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Headhunter%22%2C%22type%22%3A%22Heavy%20Belt%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
---

## 七、專屬客製化物品篩選器 (Custom Loot Filters)

本流派已內建 3 階段客製化篩選器（採用 **NeverSink PoE2 1.0 完整底座 ＋ 獄火師召喚「熾焰橘框 `RGB 251 146 60`」置頂客製層**），特別強化高亮 **權杖 (`Sceptres`)、ES 召喚頭盔、紋章盾 (`Crest Shields`)、ES 防具、移速鞋、日耀項鍊 (`Solar Amulet`)、紫晶戒指 (`Amethyst Ring`)、潛能之戒 (`Unset Ring`) 與核心傳奇**：

| 檔案 | 底座版本 | 適用階段 |
| --- | --- | --- |
| `filters/04-Infernalist-Minion-Campaign.filter` | NeverSink 1.0 Semi-Strict | 第 1–6 章劇情拓荒 |
| `filters/05-Infernalist-Minion-EarlyMaps.filter` | NeverSink 1.0 Strict | 異界初期 T1–T10 |
| `filters/06-Infernalist-Minion-Endgame.filter` | NeverSink 1.0 Very-Strict | 異界後期 T11–T15+ 高速刷圖 |

安裝方式：把 `.filter` 複製到 `Documents\My Games\Path of Exile 2\`，進遊戲按 `ESC → 選項 → 遊戲 → 物品篩選器` 選取即可。

---

## 八、常見問題排解 (FAQ)

- **Q1：召喚物進異界後常常死掉怎麼辦？**
  - 檢查 3 件事：① 確認有招 **1 隻 `骷髏牧師 (Skeletal Cleric)`**（會自動幫小弟補血＋復活）；② 天賦是否點出路線外可選的 **`Silent Guardian`**（召喚物 +20% 全抗）、**`Vile Mending`**（回血＋混抗）與 **`Left Hand of Darkness`**（物減＋混抗）；③ 提升 `骷髏縱火者` 的**寶石等級**（每升 1 級不只加傷害，也會大幅提高召喚物血量！）。
- **Q2：為什麼我的精魂不夠招更多隻縱火者？**
  - 確認 4 個來源：① 主線 Act 1 (+30) + Act 3 (+30) + Act 5 (+40) 的 **100 永久劇情精魂** 都拿齊了嗎？② 權杖是否有洗出 **140–180+ 精魂**？③ 副手是否裝了 **`橡誓者 (Oaksworn)` (+50 精魂)** 或胸甲／項鍊補精魂？④ 天賦點出 **`Lord of Horrors`**（減少召喚物保留消耗）並把 `骷髏縱火者` 升高等級（高等級單隻保留精魂會下降！）。
- **Q3：為什麼我放了 `烈焰之牆 (Flame Wall)` 卻沒有飛出 `憤怒狂靈 (Raging Spirits)`？**
  - 按 `G` 打開技能介面，檢查 `憤怒狂靈` 右側的**精魂開關是否已經打勾／開啟**（需要 30 點未保留精魂），且你的武器組 I / II 都有勾選啟用！
- **Q4：有辦法把操作變得更懶嗎？**
  - 可以！拿到第 2 次昇華 **`惡魔瑪格思 (Demon Magus)`** 後，把 `元素要害 (Elemental Weakness)` 或 `烈焰之牆` 交給牠自動施放；平常刷圖就真的只剩**走位＋撿藍球**，打王再補一個 `劇痛獻祭 (Pain Offering)` 即可！
