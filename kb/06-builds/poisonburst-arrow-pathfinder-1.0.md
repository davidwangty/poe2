# PoE2 1.0 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder) 1 級到異界完整攻略

> 適用版本：**Patch 1.0.0 — Conquerors of Wraeclast（瓦爾克拉斯征服者）** · 國際服 + 繁體中文  
> 職業 / 昇華：**遊俠 (Ranger)** → **追獵者 (Pathfinder)**  
> 定位：高機動刷圖、低造價拓荒、走射流暢，可一路推進至 T15+ 異界  
> 研究來源與差異對照：[pathfinder-sources.md](research/pathfinder-sources.md)

---

## 一、核心機制與 1.0 必懂觀念

### 1. 為什麼毒爆箭矢追獵者在 1.0 適合開荒？
- **連鎖擴散清怪：** `毒爆箭矢 (Poisonburst Arrow)` 命中後產生毒爆範圍，搭配 `瘟疫之捷 (Herald of Plague)`（擊殺中毒怪擴散至周圍 1.6–1.8 公尺）與 `爆裂瘟疫 (Bursting Plague)`（累積中毒 DPS 並在死亡時觸發物理範圍爆發），推圖節奏明快。
- **高機動走射：** 追獵者昇華提供「不受緩速影響 (`無情追獵`)」＋「衝刺無法被沉重暈眩、移動中使用技能 40% 更少移速懲罰 (`衝刺突擊`)」，走位與拉打容錯高。
- **不依賴暴擊：** 1.0 移除大量天賦樹泛用暴擊率，毒爆流以物理底傷、中毒幅度與多層疊毒為核心，拓荒裝備門檻較低。
- **缺點與前置提醒：** 傷害高度吃**弓的物理底傷**與**箭袋詞綴**；若章節裝備未定期更新，單體打王會偏慢，需靠 `毒素植栽 (Toxic Growth)` 與 `藤蔓箭矢 (Vine Arrow)` 補單體輸出。

### 2. 新手最常踩的 3 個機制陷阱（必看！）
1. **只有「物理傷害 (Physical)」與「混沌傷害 (Chaos)」能計算中毒基礎傷：**
   - 武器上的火／冰／電點傷**預設無法貢獻中毒傷害**（除非穿上 `瘟疫之指 (Plaguefinger)` 才讓所有擊中傷害貢獻中毒，代價為無法施加元素異常）。
   - **結論：拓荒挑弓只看「物理 DPS（高物理點傷 + 高 % 物理傷 + 攻速）」！**
2. **不要堆 `增加混沌傷害 (Increased Chaos Damage)`：**
   - 在 PoE2 中，中毒傷害取決於擊中前的基礎傷害與**異常狀態幅度 (Magnitude)**；詞綴「增加混沌傷害」主要只加直接混沌擊中，對中毒效益偏低。
   - **正確增傷詞綴：** 物理點傷、投射物技能等級 (`+# to Level of all Projectile Skills`)、弓技能傷害、投射物傷害、箭袋詞綴加成、中毒幅度 (`Magnitude of Poison`)、額外中毒上限 (`+1 Poison`)。
3. **中毒上限與持續時間平衡：**
   - 基礎目標只能同時承受 **1 層中毒**；點出昇華 `懾人劇毒 (Overwhelming Toxicity)`（上限變為 2 倍，代價 50% 更少中毒持續時間）＋天賦 `蓄積毒素 (Building Toxins)` (+1，代價持續 -20%) ＋ `疊加毒素 (Stacking Toxins)` (+1，代價幅度 -20%) ＋輔助 `遞增之毒 (Escalating Poison)` (+1，代價持續 -20%) 後，打王可同時疊到 **6–8 層**。
   - 因為昇華與疊層天賦都會縮短持續時間，天賦務必補齊 `持久毒素 (Lasting Toxins)`、`遞增毒素 (Escalating Toxins)` 與 `劇毒泥漿 (Toxic Sludge)`，確保在持續時間內疊滿層數。


### 三價位 Endgame 強度評測與 PoB2 實測（對照 1.0 全流派平均）

> **採購策略：** 手上有神聖石時**優先搶買「看漲的畢業傳奇、傳奇珠寶與血脈輔助」**，金裝可晚點等跌價再補。跨流派完整搶購表（含全部 12 種 1.0 傳奇珠寶與市集直連）見 → [PoE2 1.0 畢業傳奇提前採購清單](../07-economy/endgame-uniques-buying-guide-1.0.md)
> **PoB2 實跑驗證基準：** 以下三價位皆由 **Path of Building 2 (v0.26.0 · PoE2 1.0)** 載入完整天賦（含 8 昇華＋2/3/4 珠寶洞）、5–6 連技能與裝備實跑驗證（設定：巔峰頭目 Pinnacle Boss、10 層凋零＋緩速＋目標中毒啟用，僅計 `毒爆箭矢` 單技 FullDPS（未計入打王 `毒素植栽`＋`毒氣箭矢`＋`病疫之難` 額外爆發）。）。
> **評分標準：** **以 1.0 全流派 Endgame 平均水準（★★★☆☆）為基準橫向比較**，不因造價提高就盲目加星，誠實呈現流派本身短板與代價。

三價位 PoB2 實測數據與跨流派真實評分

| 指標 / 橫向評分（★★★☆☆ = 1.0 全流派平均） | 🟢 T1–T15 異界起步（≤5D · Lv 90 · 非完全體） | 🟠 T16／巔峰王畢業（~100D · Lv 95） | 🟣 最終完全體（上不封頂 · Lv 100） |
| --- | --- | --- | --- |
| **PoB2 巔峰頭目 FullDPS** | **26,813**（2 珠寶洞） | **79,456**（3 珠寶洞） | **211,678**（4 珠寶洞） |
| **PoB2 生命 / ES / 總 EHP** | 2,016 / 0 / **8,594** | 2,291 / 0 / **12,600** | 2,541 / 0 / **18,783** |
| **PoB2 精魂 / 格擋 / 閃避 / 移速** | 180 精魂 · 格擋 0% · 閃避 40% · +29% | 220 精魂 · 格擋 0% · 閃避 51% · +33% | 220 精魂 · 格擋 0% · 閃避 63% · +33% |
| **傷害輸出強度** | ★★★☆☆（26.8k，裂舌＋2 綠寶石略高於平均） | ★★★★☆（79.5k，瑞佛的狂暴＋箭袋綠寶石大幅領先平均） | ★★★★★（211.7k 單技巔峰 DPS，全遊戲 T0 輸出） |
| **生存坦度強度** | ★★☆☆☆（2,016 血／0 ES／8.6k EHP，一擊線偏低） | ★★★☆☆（2,291 血／12.6k EHP，中規中矩靠風箏） | ★★★☆☆（2,541 血／18.8k EHP，純血閃避依然遜於 ES 格擋流） |
| **清怪速度** | ★★★★☆（裂舌分裂穿透＋瘟疫之捷，低造價即高於平均） | ★★★★★（額外箭矢雙弦弓一箭清群，T0 清怪） | ★★★★★（雙額外箭矢鏡子弓＋獵首，頂級清圖） |
| **打王表現** | ★★★☆☆（需打毒莢完整循環且容錯偏低，約平均） | ★★★★☆（79.5k 持續毒傷＋10 層凋零，高於平均） | ★★★★★（21.1 萬單技＋毒素植栽極速壓血） |
| **刷圖速度** | ★★★★☆（+29% 移速＋追獵者衝刺防重暈，高於平均） | ★★★★★（+33% 移速；換森林之后可達 +75%，T0 速刷） | ★★★★★（獵首 60 秒偷詞，全遊戲最頂尖速刷） |
| **續航能力** | ★★★★☆（裂舌自帶 7% 血偷＋6% 魔偷，反而最省心） | ★★★☆☆（換黃弓後微降，須靠飾品擊殺回魔補魔） | ★★★★☆（高速擊殺回魔＋無限藥劑充能） |
| **操作難度** | ★★☆☆☆（偏簡單：刷圖單鍵、打王丟毒莢） | ★★☆☆☆（偏簡單：留意武器套裝 II 綁定） | ★★☆☆☆（偏簡單：高機動風箏） |

### 完全體 PoB2 匯入碼（PoB2 v0.26.0 實跑驗證）

> 直接複製代碼貼進 PoB2「Import/Export Build → Import from code」，全部 12 套總集亦收錄於 [pob-codes-1.0.md](pob-codes-1.0.md)。

<details><summary>🟢 低價位（≤5D · Lv 90 · FullDPS 26,813 / EHP 8,594）PoB2 匯入碼</summary>

```text
eJzVWVtv2zgWftevIAQU-2DuhneRRdJBkqZNBsk0jdsZYF8GjEU73FKkR6KSyb9fUJLvTut2Bxjsi0EensNzvnMjKR__9GflwKOpGxv8SY7_hXJg_CSU1s9O8s-f3v1T5j-9yY5vdXz4MD1rrUsr5E0GwHE3A848GneSK5SDqOuZib8uNkO_4xxMnG6aX3RlTvI77WemzoFuJsaX56uFtPnU-jItVtr6cZh8MfF9Hdr5SY5z8GjN000ozUl-fnp9Ps6POvWfamOAnkT7aMZzM0mciQ7AcZqCaKMzJ_mFL2e6Mr-78JSDWBuzNA__jgbzrsqTnGzYNVB8KE1zknPEuIJcCI4h5YQySLkQCGLJmYREKkUgFkwgKIqCQIE44lBwhFRiZAwyjhWFDEkKGRVFAYniuICUFAhDIriSEDPBJSQk0bnqhIjiChKJOIKCSikh5QphKAgTDOJCcgYxIZxCSnDaWSklIKVMUMg4RQwKVEgoMMYKCsoohkJxDAkVKJELhiHDCBcQMyIIxFwUuBsXCVMhIKG0YJBwhKBAFEHMlRSQMJasoAVXUGDKBcSEKQkpogxDohiXkFOuOKRSEAk5JwWHmEiFICMYS4hRQSmkEhEOsVIIEkkKAknBcfeLEMRYEg45U5JByhDmEDMpCeQoeVykOAglIEYEQc4ExZAiTAkkuGAiOVlhmPxUQC4Q48kLSkAuKVGQYsURlFwoyApcFBBjURBIFaIF5EWBEWSMi6Q3QVG0EJAJmsaIEQq54KyAmGCpICWSK4g5xgxyhCWDTCChoEApXlRJBZliMuHHBYNYSsEgKZJFpPOopBAzjiQkChUMqkKl2CiFIaUFTd6WQkKqiCKQoSHDU453NdIs5ktKl7MpfTvlObDRVGmKcSqbbaZkxBoP6Uur2-5oQ8PxUSqqru6OUuF1o_EX61yzqME0GZu4XocDCdhyRV3QgfH63pnyJI91a_rCP13t1BW-9RPXlubKv2ude3s7XvA6fZ96zm2wTfD3bd1EcFrX4Sl_kx2_NxXwuhp6wi4LmPVgb0zUpY766Cqaqjl6n346ze9N1UudJalBaOhyBOXgj1Y7G5_7ySaIox39b40u3TPoNwRXVwep74V6mXE7n4c6fnoKP27E-MlOIzidTp2dRHu4HZ3cSuyvMKXzqfUzcOv0LIXyEDN6vQvRheSPmnBppvEgvYlx0P3j2u703JbgNEY9-dIc6vhOaJD5Ma_3W6WC__Fam2rXrIrtrWnm2ta7JbZYOCyzB96_E8mlqbUrQZguknBPimxxHJYuSejD9Pvz86-H-JuND6bu6qw2jfGTPSD38BwCcym2khqQyr8FqC_BW-0nZk9mri8eBs2XC_bvj95wTA5nXn9U9idkN-70DWdlGm8elYmyPCbvdG3j82vw-Zerj58vsrGzj6aOwc9ak_3baBciOAtP2cferteAoOy0LBvAJIgBFATcPjw3dqIdeKsrPTPZSLxKK-e1jR350kZw_pCQZtfGTB5A8apL9oVY33oGaaAbcG2nC1bxDdYb7XXWnZoNeBfqL4vxrTX1xADtHPjUvRMaoKfR1B2T9bPsuAvJm2zlC7Lmi7vTu4tsuMyDszro8sHoEnxsk2-yHcJVNXd2YmPzGuDeOTR5QGy7JhGHRtuzYZZI5KuMlL9KiVkb3Zhysf5k40MKC-hjno1wErlOaZQclnDf1uE_ZhKtMwsmjNZ3Gnw5nhtTZiOB0gaV_tNWbdVHYNdF9CUXXfwKLo2rTMwuW5_cfBlCuZEyIyo7DRePOj2IwJ1Op2s2knxH74jKLoHe2dqAO9PYJnbJs6CfB1du0Anv6Q86NOsLuwDYVwCchfI5G1ftbOZMDc6DjpsAMOZ7EWC0D0JHG89tbWM2Ymg_oIF-bWcP0afeuIFKHoqK76lir7-YextNNp5bb0pwVuuJqZstSEnBzWB4fwNsQPDgwpvKmiZLJky6yk2Mw7Uy-FTR2QiL_faNxK4_dm0WL0Wif7eDsxBik13rSbK9G69bTjcy-SY8msr4uMjlvTlF9gaPka9EgPK9-bYLpvgGmNOqdSZm4-D0crLRM0Z4I1_IAcU8omhdZB_moS6S_IXrPKTdGpDlHlc-GufszOxHJ19Cl5oWuEtew9lpZeLDcxO7-Q64_Zmy3gLZ11rgSO52p-_tEru41Ldxkf8BVxdEsnM8HorrhabADwgYRrsN4e65cTo-6H804DxYl32ovY4GnBkXs5HaTR62ceq8c7r50i2AOzMJj6Z-BrWOJksdrAq1WXWRvUd1V7DONA24sf5rfHvA4BfD1Peji6q_P-NsGGWYbHQHPfM2tqXpbhK9zHNogfXdU3OL-4XzdfPovA--bUwDZrrrrdM6VODij9bO52Z5J8BsXWKr7-yB-eL1Ywsm-T-Eubx07vs8ky6Yvvsy-5vR8-ABXvtG1H9G2mEhKxayzdJfRFYMdJshHfTgtK5CW6-42DbXexceTbNi4LvbhLi2LrbX-z6_Yii2GfrOuWKQexnWoKodE4xbU4DR9vrP5sk48MK3uW22l77O9UFcPjK6l0U3PA9-amfDI6OfbD4zlrTtmF_5ebtQbrypnq-as9A0OWhi3f0VcGu91xPXP3nWuavWRTt31tT9y9CU49Q-zkPrYw58W92beumJdcFJ8KVN35XS3eZ57MKTKXNwH4Iz2q-9r16W6Wtqr1TvpiXc3lH9ND3Ztv_O-C82Ps_I
```

</details>

<details><summary>🟠 中價位（~100D · Lv 95 · FullDPS 79,456 / EHP 12,600）PoB2 匯入碼</summary>

```text
eJzVWVlv3DgSftevIAQE--CaNW-RgZ2Br9geOBnHncw8DugWu80NJfVIlB3_-wUltfv2dLIDDPalwaOKVV-dpPro52-FR4-2blxVHqfk3zhFthxXuSunx-mXz-9_UunP75KjWxMefp2cts7HHfouQeiomyFvH60_TrVIUTD11Ibf5ofhP0iKxt40zUdT2OP0zpRTW6fINGNb5meLjXj4xJV53CyMK0fV-KsNl3XVzo5TkqJHZ58-VLk9Ts9Obs5G6WEn_nNtLTLj4B7taGbHkTKuI3QUpyi44O1xelHmU1PYPwqXpyjU1r6oR_7Ag3rX-XFKV_QaVsoqt81xKjAXGoSUggATlHFgQkoMRAmugCqtKRDJJQaZZRQkFliAFBjrSMg5cEE0A44VA85klgHVgmTAaIYJUCm0AsKlUEBpXBe6Y6JaaKAKCwySKaWACY0JSMolB5IpwYFQKhgwSuLJWmsJjHHJgAuGOUicKZCEEA2ScUZAakGAMonjcsYJcIJJBoRTSYEImZFunEVMmQTKWMaBCoxBYoaBCK0kUM6jFiwTGiRhQgKhXCtgmHECVHOhQDChBTAlqQIhaCaAUKUxcEqIAoIzxoApTAUQrTFQRTMKNBOk-8UYCFFUgOBacWAcEwGEK0VB4GhxGf0gtQSCKQbBJSPAMGEUKMm4jEbWBKKdMhAScxGtoCUIxagGRrTAoITUwDOSZUCIzCgwjVkGIssIBs6FjHIjFM0yCVyyOMacMhBS8AwIJUoDo0poIIIQDgITxYFLLDVIrBRwRYgEyYimICnWEqjihAPPlIiRgGUExzMFjGmlgWuuoqVIxoEoJTnQLOpOGQYuMkKBsYxq4Jzi6HtJCDAiFQMi4g8XWAHVOOOgMx19rDWJPCx6TUkFTFNNgeMhU2KudLnWzOcvK13sxzToVEuRC7aIU0Ji-q0TRRWXaOg2mk7TJSLW53En83BFjaPDmMFdkh_GLO9Go6_O-2ae8HEysmE56Ycl5PLF6nwd2dLce5sfp6FubV9lThYndVXGlWPf5va6fN96f347mtN6cx8L3G3lmqq8b-smoJO6rp7Sd8nRpS1QaYqhAG2SoGkP9oMNJjfBHF4HWzSHl_Gnk3xpi57rNHINTENJpThFf7bGu_DcT1ZBHG7IP7cm98-oPxBdX-8lvmfqeUbtbFbV4fNT9eNKjJ7cJKCTycS7cXD769HxLdj-DlU6m7pyim69mUZX7qNGL3fOOuf8URWu7CTsJTcSDrJ_XNqdmz4Zn_-rQe9tXY1deN5L9sDWzJl-QI_-rJj0P55uE-ObRb6d22ZmXL2ZZfON_YJ7oP0nkVzZ2vgcVZN5HG6JkjWK_SImMv06-f4Q_fsh_u7Cg627VKttY8vxFpBbaPaB-cK24BqQqn8EaJmjc1OO7ZbIXN7cD1qZz8m_33tDpxzaXt8t-ybZjTt5Q7uM49VuGVdeOuWdqV14fovuTu4ukuHCjM5b45vQ-eu0ekrWpp96Hd8iipPrYubd2IXmLSLJafWETkIw468NmrjaIlMik-cu1nTj-7aYECneRFPX1jQ2R7cPz40bG4_OTWGmNjnJ8wZxikKFMrWxe8Dixk20V8wY4z26rav_2HFw3qLeAglRywJ6hdBoZm2eHFARDzi334KNuJOjzjfvkoVR6C6jnNaVyR-sydGn1j3aOtlYWDFGB6RTV67DiIuDnXoy2uHl-DVCQZdRDftPLjxEn8yhH9B97MN320d39inMN1e0BbpxE7vFRGyXiS5-Q1fWFzYkV20ZbI2uqipfiZcDoXCUcPFo4ksM3ZnYaZMDQvCG4AOm3sTF9zGU7mzjmhAT5mX9rPL5yjoV_fqDqZrljU0E_BUEp1X-nIyKdjr1tkZnlQmrCEgmtkNgm7Y7EN3aaOZqF5IDjrcDGtZv3PQhlDHNVlCpfVGJXaiGW-Glrx5tk4xmrrQ5Oq3N2NbNCrguGomK8hh9LRpfiyGCt_iSbvf7DlduYpO7sPVfFtBpVYUmuTHjiKwbL-NiKzXnQ_VoC1uGF4XpFoUF3aowp6-4iok90WR_geakaL0Nyajy5mWyUl0OyEpg7VMWD_qwnbNsBT1kUDzgwnc2Mn4JSZMcsI7rugzWeze12-GpnYH48Nygu2g2kpwUNjw8N6Gbb6DbHvNL1ZJtdIfl-DwgZEs2fmdB2QSm_xoY_R-AdbZlr_aLVyvljgIi9nAZwUvQvny8_vTlIrkup7ZsY5v8ElzMJXRqfUiuTGxsZw-mLtDIx1Sj-E2Mu_feNF_RnR1Xj7Z-RmY2887m6LqMmgT_nNCVznxflW1jGzQ1XT2a1FWBLv5s3Wxmc3RjJ4MBv4PpLuLvubYgJJsIT-IxTUDhwaJzU38tbdMkn11hf7qpmoDOnSmqMk9uXOGCzVGoohPvTO7a5i0aFcb75GMV4i0N3ZqmcY_zbEMuloxIh4xvKjStTRnQpXEl4p2tBs-aBl18C7UZImK45nzPmbsL8RYT7LzcDB3iouhfIzQZRglZrZxmWrrQ5rZ7r_Q8z1WLXNm93deod1xSVnvHqw4dLlYxvhYcayV5C8ydF5Q1mOz_EObLFX7b9y5fhe5Ncpz-bs2sKhFZ-ujWf5jbIKELErpO0t_mFgRsnSBeltBJXVRtvaDi61T9xWNBIDaPqcLSvlzf71vggiBbJ-h7yoJAbSVYgqo3VLB-SQDB6_u_2Cfr0Y4voutk27-Jbhy266to7-uXl133nOuGZ1U5cdPhZddPVt92L2vroXFdztq5dFva4vm6Oa2aJkX9w-44vXVlaca-f2cuUxetDy5W8rp_jtt8FIvMWdWWIUVlW9zb-sVgy4zjquzffhdR3shXTzZP0X1VeWvKpUftbp4-9bZy9WZ6gdsbqp_Gd_L6f1b_BRFMZuQ=
```

</details>

<details><summary>🟣 最終完全體（Lv 100 · FullDPS 211,678 / EHP 18,783）PoB2 匯入碼</summary>

```text
eJzVWetv3DYS_66_ghBQ9IOnZ75FBnYKv5L4zmldb9p-LJgVd5cXSdyKXDv-7w-UtN6XnHNyBYr7siCHM5z5DedBak9-_FxX6N62wfnmNCf_wDmyzdSXrpmf5r9-ePODyn98nZ3cmrj4eXa-clVaoa8zhE66Garsva1Oc4JxjqJp5zb-tt4N_0FyNK1MCD-Z2p7md6aZ2zZHJkxtU15sFtLuM9eUabE2rpn46Scb37Z-tTzNSY7unX1470t7ml-c3VxM8uNO_4fWWmSm0d3bydJOE2eiI3SSpii6WNnT_Kop56a2f9Tmc45ia-2TeeQPPJh3XZ7mdMeugdL40obTXGAuNAgpBQEmKOPAhJQYiBJcAVVaUyCSSwyyKChILLAAKTDWiZFz4IJoBhwrBpzJogCqBSmA0QIToFJoBYRLoYDSRBe6E6JaaKAKCwySKaWACY0JSMolB1IowYFQKhgwStLOWmsJjHHJgAuGOUhcKJCEEA2ScUZAakGAMokTueAEOMGkAMKppECELEg3LhKmQgJlrOBABcYgMcNAhFYSKOfJClYIDZIwIYFQrhUwzDgBqrlQIJjQApiSVIEQtBBAqNIYOCVEAcEFY8AUpgKI1hioogUFWgjS_WIMhCgqQHCtODCOiQDClaIgcPK4TOcgtQSCKQbBJSPAMGEUKCm4TE7WBJKfChASc5G8oCUIxagGRrTAoITUwAtSFECILCgwjVkBoigIBs6FTHoTFM0KCVyyNMacMhBS8AIIJUoDo0poIIIQDgITxYFLLDVIrBRwRYgEyYimICnWEqjihAMvlEiRgGUCxwsFnKbTlymsEp1zKASVIEk6BqI0ZUCK5DqmFOHANNUKKKEFB4KJBi6S7bpgSYaRFJScAWNaaeCaq-R_kpiVkhxokTxCGQYuCkKBsYJq4JziFFGSEGBEKgaUkLSqtGZASDKISck4EKEYEC6wAqpxwUEXOkWU1iTtxVKMKKk6MylwPORlyswus8N6_kTpMi0lXWdyjly0dZoSkpJ9nymZvsVDx3g6BFtMbJQpwdli4n1p6Qw73rH15DgVla7uHKfC040mn1xVhXUNSpOJjdt1aCAhV26oazqyjflY2fI0j-3K9oXvbLNTV_hcM61Wpb1u3qyq6vJ2suatzMdUdG-9C775uGpDRGdt6x_y19nJW1ujxtRDTTxkQfMe7HsbTWmiOb6Otg7Hb9NPp_mtrXup8yQ1CA1lnpIc_bkylYuPpzntmsU2iOMD_ZfWlNUj6jdE19cvUt8L9TKT1XLp2_jhwW-MwF9pxOTBzSI6m80qN43u5XZ0chuxv8KUzqeumaPbyszTUb7EjF7vWnQt-a0mvLOz-CK9iXHQ_e3a7tz8wVTl9wG9sa2fuvj4It2DWFgLfYMd_V4p6b893WamCpt8u7RhaVx7mGXrhZcF98D7dyJ5Z1tTlcjP1nE4EiV7HC-LmCT08-zrQ_Svh_i7iwvbdqnW2mCb6QjIEZ6XwHwS20gNSNXfArQp0aVppnYkMrcXXwatKdfsX396Q6cc2l7fLfsm2Y07fUO7TOPdbpkoT53yzrQuPr5Cd2d3V9l717a-RZcrU4XYHde5f8j2pr_0Jr5CFGfX9bJyUxfDK0Syc_-AzmI0008BzVxrkWmQKUuXSrqp-q6YUSq-S55urQm2RLeLx-CmpkKXpjZzm52VZUCSougRIfRg-UiklZvkr5QxpqrQbev_bafRVRb1Hsgo39bQW4QmS2vLQxPpgYUhO-nO63W2cRTdd9Tw2EHnrTflwpoS_bJy97bNDgg7HurQsQRB7kNLxMGyga1zgvgio1TbSIf1BxcX6aDW7jiiL_AZUc_67Eh3Tq_NZ1evanTjZnbERew5F139ht7ZqrYxe7dqom3RO-_LnSA6KhROGq7uTXowojuTum92RNih4iOmvkvEN-nw7mxwIaYkeqJf-KrcoadwS_SF8WF74RAB_wKCc18-ZpN6NZ9XtkUX3sRdBJTjcQhyBILoaJOla13MjjgeBzTQb9x8EZuUezuo1EtRiedQDTfFt5W_tyGbLF1jS3Temqltww64LhqpTPr4F6PxSzFE6IgjOB112jNHeYhNPoet_wCCzr2PIbsx04SsG2_jYjuF6L2_t7Vt4sZgPHJy4wZz-oWjYuKFaIr_guasXlU2ZhNfmafJTnU5IjuBxV6Q9kcCb4uMgh4yKG1wVXU-MtUWkpAdsU7quom2qtzcjsNTzwbi4jGgu-Q2kp3VNi4eQ-zmB-jGY76vlp0J4qBjbMfnESH_e0E5BKa3gP360_Uvv15l_zKVacrWfB_QB7-aLrIOzp2dVXYaA_LLpQ8u2h7l4Y4EH275zppy0RXQNLx_ROe2iutasouIqO5MY2ubeVys55f2c7Rpy-z3hW3Qo1-h7mJk0J1pLap9E6JtoVuYG9cgFwN670s3c7YNaOZbJDEKduqbcqxHEnJo9G3rQp2i79xWzs6yS2dq35TZjatdtCWKvjvZkUjdf02vA_bCt-1qGW05ZgE9tOAsQQkRxYVFl6b91NgQsg-utj_c-BDRuEF3pnSr8ApNalNV2U8-pmsYujUhuPt16iCX8j_xIVMFj-ataSJ6mxzHv0swhvgzAV19jq0Z4na4x3zNns_fZkZc8GwbHsr9Vd0_N1g2jDKyWwbNvHFxVdruQdLLpIhwTfc436vxz9w4drf86JtVsKELKluiWetrdPXnyi2X9umWRPG2xF59HYH5bK_eg8n_D2E-3dHHPmhVPnaPjtP8d2uWvkFk66ta_-XtgIVuWOg-S3812zCwfYZ080Fnbe1X7YaL73P1t4gNgzjcxsetdbm_3vezDUOxz9A3iA2DGmXYgqoPTLDVlgKC99f_aR9shZ75LrrPNv5l9GCz8W-jB2zPfR3tQ-Lphdc967rhhW9mbj688PrJ7hvvibYfQdfNcrXWbhtbP16Hcx9CjvoX3ml-65rGTKv-vbnNXa-q6JaVs23_LLflJNWiC79qYo6aVf3Rtk9-3RZMHaN7Yl0lfZPKP9gyRx-9r6xpth63z8v0GToq1bvpCW7vqH6a3sv7_6f9BwUiiEU=
```

</details>

> **代價提醒：** `瘟疫之指` 無法施加元素異常且手套無血抗；`森林之后` 扣 10–15% 火抗且其他移速詞無效；`瑞佛的狂暴` 務必綁定**武器套裝 II** 才能吃到 +30% 更多傷害。
---

## 二、昇華天賦順序 (Pathfinder — 8 點完整路線)

> 完整昇華節點雙語原文見 [ranger.md](../02-classes/ranger.md) 與 [Pathfinder.md](../90-reference/poe2db/Pathfinder.md)。  
> *註：部分繁中攻略會選 `汙穢傳染` 或 `旅者的智慧`；因清圖已常駐 `瘟疫之捷 (Herald of Plague)` 負責中毒擴散，本攻略優先走高單體上限＋高機動＋元素減傷路線。*

| 順序 | 昇華節點（繁中 / English） | 效果與代價 |
| --- | --- | --- |
| **第 1 次 (2點)** | **懾人劇毒 (Overwhelming Toxicity)** | 目標可同時承受的中毒層數**變為雙倍 (×2)**；**代價：50% 更少中毒持續時間**。最優先點出以拉高打王上限。 |
| **第 2 次 (4點)** | **無情追獵 (Relentless Pursuit)** | **你的速度不受緩速影響**。無視冰緩地面、時空鎖鍊與減速效果，大幅改善章節與異界生存。 |
| **第 3 次 (6點)** | **衝刺突擊 (Running Assault)** | **衝刺時無法被沉重暈眩**，且移動中使用技能有 **40% 更少移動速度懲罰**。核心走射機動節點。 |
| **第 4 次 (8點)** | **永續實踐 (Sustainable Practices)** | **閃避值的 60% 也會賦予元素傷害減免**。終局高階圖應對元素傷害的核心防禦。 |

- **第 4 次備選：** 若你偏好靠生命藥劑硬扛持續傷，第 4 次可改點 **耐久靈藥 (Enduring Elixirs)**（未保留生命已滿時生命藥劑效果不會移除、生命藥劑效果不用依序等待生效）。

---

## 三、全技能取得來源、精魂與操作總表（先看這張就不會找不到寶石！）

> 所有等級、魔力、精魂與屬性需求皆對照 repo 內 PoE2DB 1.0 原文；特別標註**跨職業分類（神秘學）**與**壓等**要點：

| 技能（繁中 / English） | 取得來源與解鎖等級 | 精魂 / 魔力 / 屬性 | 實戰操作與注意事項 |
| --- | --- | --- | --- |
| **毒爆箭矢 (Poisonburst Arrow)** | 弓 · 技能寶石 **Lv 1**（角色 Lv 1） | 0 精魂 · 5–38 魔力 · 敏捷 4–157 | 主力清怪箭矢，命中產生毒爆範圍（標籤：`Attack / Projectile / AoE / Chaos / Duration`） |
| **藤蔓箭矢 (Vine Arrow)** | 弓 · 技能寶石 **Lv 3**（角色 Lv 6） | 0 精魂 · 9–47 魔力 · 敏捷 14–157 | 上限 1–3 株，持續 12 秒，緩速敵人 **40%**；毒爆箭矢射在藤蔓上會觸發額外混沌持續傷 |
| **毒素植栽 (Toxic Growth)** | 弓 · 技能寶石 **Lv 5**（角色 Lv 14） | 0 精魂 · 16–64 魔力 · 敏捷 28–157 | 每發射出 4 顆毒莢（上限 12 顆），落地後用毒爆／毒氣箭矢對毒莢施加中毒可加速並強化引爆 |
| **毒氣箭矢 (Gas Arrow)** | 弓 · 技能寶石 **Lv 7**（角色 Lv 22） | 0 精魂 · 19–62 魔力 · 敏捷 41–157 | 製造可燃毒雲並施加**壞死劇毒**，串 `衰敗 (Corrosion)` 同時破甲 |
| **絕望 (Despair)** | **神秘學 (Occult)** · 技能寶石 **Lv 9**（角色 Lv 31） | 0 精魂 · **57+ 智慧** | 切到「神秘學」分類刻印；降低敵人混沌抗性。**注意：寶石等級決定可生效的怪物等級上限**，裝備需補智慧才跟得上高階圖怪物等級 |
| **病疫之難 (Plague Bearer)** | 敏捷 · **精魂寶石 Lv 4**（角色 Lv 10） | **30 精魂** · 敏捷 21–157 | **兩步驟操作：**① 技能欄開啟精魂常駐，自動儲存 6% 中毒每秒傷害（上限 296–22886）② **把主動施放鍵拖到快捷列**，蓄滿按一下釋放不可縮放的物理範圍傷害並必定施加壞死劇毒 |
| **瘟疫之捷 (Herald of Plague)** | 敏捷 · **精魂寶石 Lv 8**（角色 Lv 26） | **30 精魂** · 敏捷 48–157 | 開啟常駐；擊殺中毒敵人時將中毒擴散至周圍 1.6–1.8 公尺敵人（17–29% 機率阻礙）。**本身不造成傷害**，別串傷害類輔助 |
| **凋零光環 (Withering Presence)** | **神秘學 (Occult)** · **精魂寶石 Lv 4**（角色 Lv 10） | **30 精魂** · **純智慧（Lv 4 僅 21 智，壓 Lv 4–8！）** | 切到「神秘學」刻印並開啟常駐；貼近敵人自動疊「凋零」（最高 10 層 = **+50% 混沌／中毒承傷**），串 `延長持續時間 I (Prolonged Duration I)` 壓等用即可 |
| **風魔舞者 (Wind Dancer)** | 敏捷 · **精魂寶石 Lv 4**（角色 Lv 10） | **30 精魂** · 敏捷 | 開啟常駐；隨時間疊加高額閃避，被近戰擊中時觸發擊退反擊 |
| **鬼魂之舞 (Ghost Dance)** | 敏／智 · **精魂寶石 Lv 4**（角色 Lv 10） | **30 精魂** · 敏＋智 | 給 EV/ES 複合防禦流派使用；失去帷幕後**每秒依閃避值 2% 回復能量護盾**（並非瞬間補滿） |

---

## 四、技能連線完整路線（Act 1–6 拓荒 → Endgame 完全體）

> 輔助寶石均依插槽優先度排序（`①②` 基礎 2 孔 → `③④⑤` 工匠石解鎖），並標註實際取得階級（`T1`–`T5`）與代價。

### 階段 1：Act 1（Lv 1–16）起步期
Act 1 前段先以毒爆箭矢＋藤蔓箭矢推進，Lv 14 取得 `毒素植栽 (Toxic Growth)` 補單體；擊敗迷霧之王拿 +30 精魂後開啟 `病疫之難 (Plague Bearer)`。

- **主清怪 — 毒爆箭矢 (Poisonburst Arrow)**
  - 連線：`穿透 I (Pierce I)` [T1，代價：穿透後 20% 更少傷害] + `疾速攻擊 I (Rapid Attacks I)` [T1，+15% 攻速]（ilvl 16 取得 T2 輔助並開第 3 孔後補 `爆裂瘟疫 (Bursting Plague)` [T2] 或 `致命毒藥 I (Deadly Poison I)` [T2]）
- **單體輔助 — 藤蔓箭矢 (Vine Arrow)**（Lv 6 解鎖）
  - 連線：`延長持續時間 I (Prolonged Duration I)` [T1，+30% 持續時間，120% 耗魔] + `增幅光環 I (Magnified Area I)` [T1]
  - *技巧：* 對頭目腳下射藤蔓箭矢，可緩速 40% 並讓毒爆箭矢觸發額外混沌持續傷。
- **精魂技能（Act 1 拿 +30 精魂，Lv 10 刻 Lv 4 精魂寶石）：**
  - **病疫之難 (Plague Bearer)**（30 精魂）— 開啟常駐蓄毒，把主動施放鍵拖到快捷列，蓄滿 100% 按一下收掉菁英／頭目。
  - *為什麼 Act 1 先選 `病疫之難`？* ① `瘟疫之捷 (Herald of Plague)` 要 **角色 Lv 26 / Lv 8 精魂寶石** 才解鎖，Act 1 拿不到；② `凋零光環 (Withering Presence)` Lv 4 需 21 智慧（遊俠起始 7 智）且要貼臉疊層，Act 1 較容易暴斃。

### 階段 2：Act 2–3（Lv 17–45）成形期
Act 2 取得第 1 次昇華 (`懾人劇毒`) 並拿到 **T2 輔助寶石**（ilvl 16 起解鎖 `爆裂瘟疫`、`致命毒藥 I`），Lv 22 解鎖 `毒氣箭矢`、Lv 26 解鎖 `瘟疫之捷`；Act 3 累計 **60 精魂**。

- **主清怪 — 毒爆箭矢 (Poisonburst Arrow)**
  - 4 連：`多重射擊 II (Multishot II)` [T2，ilvl 16 即可在推薦欄直接刻，+2 投射物，**代價：25% 更少傷害、20% 更少技能速度**；若想在 Act 1 提早用 `多重射擊 I (Multishot I)` [T1，-35% 傷] 需勾選「顯示全部寶石」搜尋] + `爆裂瘟疫 (Bursting Plague)` [T2，120% 耗魔，死亡物理爆發無法中毒] + `穿透 I (Pierce I)` [T1] + `疾速攻擊 I (Rapid Attacks I)` [T1]
  - *打王切換：* 打王可將 `多重射擊 II` 暫換為 `致命毒藥 I (Deadly Poison I)` [T2，+75% 更多中毒幅度，**代價：25% 更少擊中傷害**] 或 `極速苦痛 I (Swift Affliction I)` [T1，+30% 更多異常幅度，**代價：20% 更少持續時間**]。
- **打王爆發 — 毒素植栽 (Toxic Growth)**
  - 連線：`集中範圍 (Concentrated Area)` [T1] + `致命毒藥 I (Deadly Poison I)` [T2] + `遞增之毒 (Escalating Poison)` [T1，+1 中毒上限，**代價：20% 更少中毒持續時間**]
- **地面破甲 — 毒氣箭矢 (Gas Arrow)**（Lv 22 解鎖）
  - 連線：`衰敗 (Corrosion)` [T1，中毒傷害的 30% 破壞護甲，110% 耗魔] + `極速苦痛 I (Swift Affliction I)` [T1] + `增幅光環 I (Magnified Area I)` [T1]
- **詛咒 — 絕望 (Despair)**（Lv 31 / 神秘學分類，需 57+ 智慧）
  - 連線：`專注詛咒 (Focused Curse)` [T2] + `詛咒地面 (Cursed Ground)` [T3] + `延長持續時間 I (Prolonged Duration I)` [T1]（`增強詛咒 (Heightened Curse)` 為 **T5 / ilvl 55** 才解鎖，Act 5 後再補）
- **精魂銜接 (30 → 60 精魂)：**
  - **Lv 17–25（30 精魂）：** 續用 `病疫之難 (Plague Bearer)` (30)。
  - **Lv 26+ 拿到 Lv 8 精魂寶石：** 立刻刻出 **`瘟疫之捷 (Herald of Plague)` (30)**（無 AoE 標籤**無法插增幅光環**；劇情 30／60 精魂階段直接裸開即可，等有剩餘精魂再插 `清晰 I (+10 精魂)` 或 `食人 I (+15 精魂)`）。
  - **Act 3 累計 60 精魂：** 推薦 **`瘟疫之捷 (30)` + `風魔舞者 (Wind Dancer, 30)`**（穩健閃避）或 **`瘟疫之捷 (30)` + `病疫之難 (30)`**（爆發推圖）；若智慧已達 21，打王可改開 `凋零光環 (30)`。

### 階段 3：Act 4–6（Lv 46–65）推圖加速期
Act 5 拿到 +40 永久精魂（劇情總計 **100 精魂**），同時補齊第 2、3 次昇華與 4–5 連技能孔（`高階工匠石 Greater Jeweller's Orb` 優先開 `毒爆箭矢`）。

- **100 精魂標準配置：**
  1. `瘟疫之捷 (Herald of Plague)` (30) — 清圖中毒擴散
  2. `凋零光環 (Withering Presence)` (30) — 附近敵人自動疊「凋零 (Withered)」，最高 10 層 **+50% 混沌／中毒承傷**（打王核心）
  3. `風魔舞者 (Wind Dancer)` (30) 或 `鬼魂之舞 (Ghost Dance)` (30，僅 EV/ES 複合防禦使用)
  - *(剩餘 10 精魂可留給輔助消耗，或靠項鍊／胸甲補到 120–150 精魂再加開 `病疫之難`)*

> **💡 重要技巧：`凋零光環 (Withering Presence)` 取得與「壓等」**
> - **去哪裡刻：** 屬於**神秘學 (Occult)** 精魂寶石，使用 **Lv 4+ 未切割精魂寶石** 時請切到「神秘學」或勾選「顯示全部寶石」。
> - **務必壓等：** 它是純智慧寶石——**Lv 4 僅需 21 智慧**，升到 Lv 20 則需 **157 智慧**。遊俠壓在現有智慧穿得上的等級（Lv 4–8）並串 `延長持續時間 I (Prolonged Duration I)` 即可穩定疊滿 10 層，不要盲目升級。

### 階段 4：Endgame 完全體技能與精魂連線總表（含昇華／武器自帶技能・確定版）

| 技能（繁中 / English） | 來源與精魂定位 | 確定版 5–6 連輔助寶石（≤5D → 100D+ 血脈升級） |
| --- | --- | --- |
| **毒爆箭矢 (Poisonburst Arrow)** | 主動 · 主力清圖（100D+ 綁定**武器套裝 II**） | `致命毒藥 II` + `極速苦痛 II` + `爆裂瘟疫` + `分量` + **`疾速攻擊 II`（≤5D）→ `瑞佛的狂暴 (Rigwald's Ferocity)`（100D+）** |
| **毒素植栽 (Toxic Growth)** | 主動 · 頭目毒莢爆發（武器套裝 I） | `集中範圍` + `遞增之毒` + `致命毒藥 II` + `極速苦痛 II` + `分量` |
| **藤蔓箭矢 (Vine Arrow)** | 主動 · 緩速觸發劇毒泥漿＋疊凋零 | `延長持續時間 II` + `增幅光環 II` + `凋零之觸` |
| **毒氣箭矢 (Gas Arrow)** | 主動 · 破甲毒雲 | `衰敗` + `增幅光環 II` + `極速苦痛 II` |
| **絕望 (Despair)** | 主動 · 降混沌抗性 | `增強詛咒` + `詛咒地面` + `延長持續時間 II` |
| **病疫之難 (Plague Bearer)** | 精魂 · 30 精魂（拖到快捷欄手動引爆） | `增幅光環 II` + `混沌專精` |
| **常駐精魂光環（90 精魂）** | 合計 120 精魂常駐 | `瘟疫之捷` (30：`混沌專精`) + `凋零光環` (壓 Lv 8，30：`延長持續時間 II`) + `風魔舞者` (30：`偷襲`) |

#### 頭目實戰輸出循環 (Boss Rotation)
1. 靠近頭目讓 `凋零光環 (Withering Presence)` 開始疊層 → 丟 **絕望 (Despair)** 降混沌抗性
2. 腳下放 **藤蔓箭矢 (Vine Arrow)**（40% 緩速，同時觸發 `劇毒泥漿 (Toxic Sludge)` +40% 中毒持續時間）
3. 連射 **毒素植栽 (Toxic Growth)** 在頭目腳下種毒莢
4. 用 **毒爆箭矢 (Poisonburst Arrow)** / **毒氣箭矢 (Gas Arrow)** 引爆毒莢並疊滿 6–8 層中毒
5. 毒池蓄滿時按 **病疫之難 (Plague Bearer)** 補刀，搭配 `衝刺突擊` 邊移動邊射擊。

---

## 五、天賦樹與珠寶完整路線（Lv 1–80 主幹 → Lv 80–100 Endgame）

![毒爆箭矢追獵者 1.0 天賦樹順序路線圖](assets/poisonburst-arrow-pathfinder-tree.svg)

> 上圖由 `node tools/cli.mjs regen-trees pathfinder` 從 `tools/lib/build-specs.mjs` 產生，與互動天賦樹共用同一份路線（**核心路線共 110 點、21 目標（含 4 珠寶洞）**；分章節進度：`Act 1 = 20 點`、`Act 2 = 36 點`、`Act 3 = 50 點`、`Act 4 = 62 點`、`Act 5 = 73 點`、`Act 6 = 110 點`）。請對照圖上編號 **`起` → `1` → … → `21`** 依序點出。

### 階段 1：Act 1–2（天藍路線 · 進攻、攻速與跑速優先）
1. **`1. 敏銳本能 (Honed Instincts)`**：增加 10% 投射物速度、增加 6% 攻擊速度、+10 敏捷（遊俠起點內圈順路只多 1 點）
2. **`2. 致殘毒素 (Crippling Toxins)`**：增加 25% 中毒幅度；對中毒敵人的攻擊擊中有 25% 機率癱瘓 (Maim)
3. **`3. 低容忍 (Low Tolerance)`**：對未中毒目標施加的中毒幅度增加 60%（強化第一發毒爆箭矢清小怪）
4. **`4. 逃逸速度 (Escape Velocity)`**：增加 3% 移動速度、增加 30% 閃避值（主幹旁只多 2 點，兼具跑速與閃避）
5. **`5. 偷取毒素 (Leeching Toxins)`**：增加 30% 中毒幅度；擊殺中毒敵人時回復 3% 最大生命

### 階段 2：Act 2–3（翠綠路線 · 持續時間、疊毒上限與箭袋放大）
6. **`6. 持久毒素 (Lasting Toxins)`**：增加 10% 技能效果持續時間、增加 40% 中毒持續時間（抵銷第 1 昇華的 50% 持續懲罰）
7. **`7. 蓄積毒素 (Building Toxins)`**：目標可同時受你的中毒影響 +1 層；**代價：中毒持續時間減少 20%**
8. **`8. 疊加毒素 (Stacking Toxins)`**：目標可同時受你的中毒影響 +1 層；**代價：中毒幅度減少 20%**（打王層數多時總傷為正）
9. **`9. 箭矢大師 (Master Fletching)`**：從裝備的箭袋獲得的加成增加 20%（主幹旁只多 3 點，大幅放大箭袋物理點傷、弓傷與投射物等級）

### 階段 3：Act 4–5（金橘路線 · 終局持續時間、猛攻與雙箭袋加成）
10. **`10. 遞增毒素 (Escalating Toxins)`**：近期每施加 1 次中毒，中毒持續時間增加 10%，最多 100%
11. **`11. 深秋密林 (Autumn Forest)`**：生命藥劑每秒獲得 0.25 充能、增加 20% 物理傷害、植物技能持續 +20%（**解鎖 `維里迪的恩賜` 前置 ①**）
12. **`12. 暖秋密林 (Spring Forest)`**：魔力藥劑每秒獲得 0.25 充能、喝藥強化存在範圍植物（**解鎖 `維里迪的恩賜` 前置 ②**）
13. **`13. 維里迪的恩賜 (Viridi's Boon)`**：**★ 隱藏雙前置大點**——必須同時點出左邊 **`暖秋密林`** 與右邊 **`深秋密林`**，中間這個點才會浮現解鎖！使用藥劑時獲得猛攻 (Onslaught)；使用生命藥劑時移除自身中毒
14. **`14. 劇毒泥漿 (Toxic Sludge)`**：對被緩速敵人施加的中毒持續時間增加 40%（搭配 `藤蔓箭矢` 40% 緩速）
15. **`15. 纏繞箭袋 (Wrapped Quiver)`**：從裝備的箭袋獲得的加成增加 20%（與 `箭矢大師` 合計 +40% 箭袋詞綴效果）
16. **`16. 毒蛇之羈絆 (Bond of the Viper)`** — 增加 16% 技能效果持續時間、增加 16% 中毒幅度（Lv 80+ Endgame 延伸）。
17. **`17. 容錯裝置 (Tolerant Equipment)`** — 增加 15% 護甲與閃避值、高閃避頭盔免疫中毒。
18. **`18. 珠寶插槽 ① ([Jewel] Socket)`**（主幹旁僅 1 點 ★必開）— ≤5D 插箭袋加成＋中毒幅度綠寶石；最終完全體插 `信仰棱鏡 (+3 毒爆箭矢)`。
19. **`19. 珠寶插槽 ② ([Jewel] Socket)`** — 100D+ 插 `力抗黑暗 (4% 額外混沌傷＋4% 攻速)`；≤5D 插箭袋加成綠寶石。
20. **`20. 珠寶插槽 ③ ([Jewel] Socket)`** — 插 15% 裝備箭袋加成 / 15% 中毒幅度 / 18% 弓傷 / 20% 閃避綠寶石。
21. **`21. 珠寶插槽 ④ ([Jewel] Socket)`** — Lv 95–100 插滿 15% 箭袋加成鏡子綠寶石或 `從無到有`。

### 過路屬性點分配與智慧達標指引 (Dex / Int / Str)
> 遊俠起始屬性為 **力量 7 ／ 敏捷 15 ／ 智慧 7**；天賦樹上的過路屬性點可自由選 **+5 力量 / +5 敏捷 / +5 智慧**（城鎮 NPC 也可隨時用金幣單點改屬性）：

| 階段 | 建議屬性目標 (敏 / 智 / 力) | 過路屬性點怎麼點？ |
| --- | --- | --- |
| **Act 1–2 (Lv 1–25)** | 敏 **45+** ／ 智 **21+** ／ 力 **12+** | 主點 **敏捷** 穿弓與升技能；順手點 **3 顆 `+5 智慧`**（`7 + 15 = 22 智`）即可在 Act 2–3 馬上開壓等 Lv 4 `凋零光環`（僅需 21 智）；點 **1 顆 `+5 力量`** 給 `延長持續時間 I`。 |
| **Act 3–4 (Lv 26–55)** | 敏 **80–115** ／ 智 **57+** ／ 力 **17–22** | 維持主點 **敏捷**；想在 Lv 31 立刻用 `絕望 (Despair)`（需 57 智）就從項鍊／戒指找 1–2 條 `+智慧／+全屬性` 並搭配過路智慧點（不想硬撐可先開 21 智 `凋零光環`，等 Act 4 裝備帶智再用 `絕望`）。 |
| **Act 5+ / 異界 (Lv 56+)** | 敏 **130–157+** ／ 智 **70–100+** ／ 力 **20–25+** | 敏捷拉滿 157 穿終局弓與 Lv 20 技能；智慧跟上高階 `絕望` 與藍色輔助（每顆 +5 智）；力量夠插 `延長持續時間 II`、`分量` 即可。 |

### Endgame 完全體天賦樹與珠寶洞配置（Lv 80 → 100）

| 階段 | 點數進度 | 延伸大點、珠寶洞與稀有／傳奇珠寶配置 |
| --- | --- | --- |
| **Lv 1–80 核心幹道** | 110 點（第五節路線） | 沿用第五節 21 目標（含 4 珠寶洞）官方路線（必含 `箭矢大師`＋`纏繞箭袋` 放大箭袋 40%、中毒上限＋持續）。 |
| **Lv 80–90（≤5D）** | +30 點（總 102 點） | 延伸 `First Sting`（路線外／可選）＋ **必開 2 個珠寶洞**（主幹旁 1pt＋5pt）插 **2 顆綠寶石**（`% 裝備箭袋加成 / % 中毒幅度 / % 弓傷 / % 閃避`），PoB2 DPS 直接 +40.8%！ |
| **Lv 90–95（~100D）** | +12 點（總 114 點） | 延伸 `毒蛇之羈絆 (Bond of the Viper)`（路線外／可選）＋ 開第 **3 珠寶洞**（5pt）：① `力抗黑暗 (Against the Darkness)`（4% 額外混沌傷＋4% 攻速）＋ ②③ 2 顆 14–15% 箭袋加成綠寶石（DPS 暴漲 +54.6%！）。 |
| **Lv 95–100（上不封頂）** | 含省點珠寶 4 洞 | 補 `容錯裝置 (Tolerant Equipment)`（路線外／可選）並以 `從無到有 (From Nothing)`（路線外／可選）省點，開滿 **4 珠寶洞**：① `信仰棱鏡 (Prism of Belief)`（`+3 毒爆箭矢`）＋ ② 極品 `力抗黑暗` ＋ ③④ 2 顆滿 15% 箭袋加成鏡子綠寶石。 |
| **項鍊塗油 (Anoint)** | — | 缺續航塗 `Infused Edge`，拚上限塗 `Instilled Venom`（皆路線外／塗油）。 |


---

## 六、裝備與市集採購完整路線（Act 1–6 拓荒 → Endgame 三價位畢業）

### 1. 拓荒第一原則：每 10–15 級必換高物理底傷弓！
中毒流約八成傷害取決於**弓的物理傷害**與**箭袋詞綴**：
- 撿取高等級白／藍弓基底（優先自帶額外箭矢的雙弦弓 `Dualstring Bow` 系列或高物理底傷弓），用 **蛻變石 → 增幅石 → 富豪石 → 崇高石** 點出「物理點傷 (`Adds # to # Physical Damage`)」或「% 增加物理傷害 (`#% increased Physical Damage`)」。
- 務必用工匠石／拆解打滿 **2 個符文孔**，塞入 **鍛鐵符文 (Iron Rune，+20% 武器物理傷害)**。
- **每次升級翻城鎮商人與賭博 NPC**，直接貼這條 **無雜訊繁中商店 Regex**（含雙引號，已排除「品質／插槽」雜訊）：
  ```text
  "移動速度|物理傷害|投射物技能|精魂|弓技能|攻擊速度|擊殺.*魔力|雙弦|雙子"
  ```
- **挑弓／挑箭袋口訣：** 弓看 **物理傷害平均 × 攻速**（前期特別看單發高物理傷）；箭袋優先 **寬頭箭袋 (`Broadhead Quiver`) ＋ 附加物理點傷 ＋ % 弓技能傷害**，未穿 `瘟疫之指` 前火／冰／電點傷一律先忽略。
- **回收資源：** 有洞／有品質的淘汰裝丟城鎮 **拆解台 (Salvage Bench)** 拆工匠石／磨刀石碎片；無用低等傳奇找 NPC **分解 (Disenchant)** 換機會石碎片。
- **專屬 1.0 篩選器（NeverSink 1.0 底座＋毒爆追獵者置頂客製層）：** 見 [filters/README.md](../../filters/README.md)（分 3 階段：`01-Campaign` → `02-EarlyMaps` → `03-Endgame`）。

### 2. 拓荒崇高石花費指南（預算 1–6 顆崇高，依 PoE2DB 1.0 需求等級整理）

> 拓荒期通常會撿到 **3–15+ 顆崇高石 (Exalted Orb)**（1.0 參考行情：`1 混沌石 ≈ 2.3 崇高`、`3 點金 ≈ 1 崇高`）。前期最吃**武器底傷＋跑速**，可透過國際服**非同步即時直購 (Instant Buyout)** 依序補齊核心過渡裝。  
> 第一次用國際服市集買裝？看 → [PoE2 1.0 免組隊即時直購與崇高換點金指南](../07-economy/trade-guide-1.0.md)

| 購買順位 / 需求等級 | 推薦裝備（繁中 / English） | 預估花費 | 官方效果重點與代價 |
| --- | --- | --- | --- |
| **① 第 1 顆崇高首選**<br>Act 1–3 (**需 Lv 1**) | **鰥寡之托 (Widowhail)**<br>`粗製弓 Crude Bow` | **約 1 崇高**（1 點金起） | **從裝備的箭袋獲得的加成增加 150–250%！** Lv 1 可拿，搭配物理點傷／弓傷／+投射物等級箭袋可穩定撐過前 3 章。（備選：`驟雨之弦 (Quill Rain)`，需 Lv 5，+100% 攻速，**代價：40% 更少攻擊傷害**） |
| **② 40% 移速組合**<br>Act 1–4 (**需 Lv 4 / Lv 11**) | **狐毛鎧 (Foxshade)**（胸，需 **Lv 4**）<br>＋ **苦行之履 (Wanderlust)**（鞋，需 **Lv 11**） | **各 1 崇高**（1 點金起） | `狐毛鎧`：滿血 **+20% 移速、+100% 閃避值**；`苦行之履`：**+20% 移速、免疫緩速**。兩件合計 +40% 移速，**代價：防具抗性與血量較低，進 Act 3–4 需留意補抗**。 |
| **③ 元素傷轉毒解鎖**<br>Act 1–終局 (**需 Lv 4 · 6 敏 6 智**) | **瘟疫之指 (Plaguefinger)**<br>`紗布裹手 Gauze Wraps` | **約 1–2 崇高**（1 機會石起） | **所有擊中傷害（含火／冰／電）皆可貢獻中毒幅度** ＋ **20–30% 擊中中毒機率** ＋ 4–6% 攻速。**代價：無法施加元素異常**，且手套無生命／抗性。 |
| **④ 高性價比過渡弓**<br>Act 4–T15 (**需 Lv 39 · 70 敏**) | **裂舌 (Slivertongue)**<br>`狂熱者之弓 Zealot Bow` | **約 1–2 崇高**（1 機會石起） | 附加 **40–48 至 65–72 物理傷害**、+4–6% 暴率、**5–8% 物理生命偷取＋4–7% 物理魔力偷取**（有效緩解缺魔）、**箭矢分裂且分裂後穿透所有目標**。可一路用到異界換頂級黃弓。 |

### 3. 各部位中後期詞綴優先級
| 部位 | 優先詞綴 (繁中 / English) |
| --- | --- |
| **弓 (Bow)** | 前期 `鰥寡之托`、Lv 39+ 換 `裂舌`；終局黃弓找 高物理點傷 + 高 % 物理傷（穿 `瘟疫之指` 可找高元素總 DPS）＞ 投射物技能等級 (`+# to Level of all Projectile Skills`) ＞ 攻擊速度 ＞ 額外箭矢 |
| **箭袋 (Quiver)** | 弓技能傷害 (`#% increased Damage with Bow Skills`) + 物理點傷 + 投射物技能等級 + 攻擊速度 + 投射物速度（搭配天賦 `箭矢大師`＋`纏繞箭袋` +40% 放大！） |
| **胸甲 (Body Armour)** | 前期 `狐毛鎧`（Lv 4）；中後期換 高閃避 (EV) 或 閃避/護盾 (EV/ES) ＋ 最大生命 ＋ 精魂 (`+# to Spirit`) ＋ 元素／混沌抗性 |
| **鞋子 (Boots)** | 前期 `苦行之履`（Lv 11）；後期換 **25–35% 移動速度** ＋ 最大生命 ＋ 元素抗性 ＋ 閃避 |
| **頭盔 / 手套** | 最大生命 ＋ 閃避/護盾 ＋ 抗性；手套可選 `瘟疫之指`（Lv 4）或 `蝮吻 (Snakebite)`（Lv 33，+1 中毒上限、20–30% 中毒機率、+7–17% 混抗），黃手套找物理點傷、攻速、擊殺回魔 |
| **項鍊 (Amulet)** | **投射物技能等級** ＋ **精魂 (Spirit)** ＋ 最大生命 ＋ 抗性 ／ 智慧（補 `絕望` 57+ 智慧需求） |
| **戒指 (Rings)** | 物理點傷 ＋ 最大生命 ＋ 元素／混沌抗性 ＋ 擊殺回魔 (`Gain # Mana per Enemy Killed`) |

### 4. 用本專案工具一鍵查價／找國際服裝備
```powershell
# 查詢過渡核心傳奇：鰥寡之托 / 狐毛鎧 / 苦行之履（約 1 崇高）
node tools/cli.mjs trade 鰥寡之托 --live --limit 5
node tools/cli.mjs trade 狐毛鎧 --live --limit 5
node tools/cli.mjs trade 苦行之履 --live --limit 5

# 查詢中後期傳奇：瘟疫之指 / 裂舌 / 蝮吻
node tools/cli.mjs trade 瘟疫之指 --live --limit 5
node tools/cli.mjs trade 裂舌 --live --limit 5
node tools/cli.mjs trade 蝮吻 --live --limit 5

# 搜尋高移速 + 生命 + 火焰抗性鞋子（直接產生國際服交易連結）
node tools/cli.mjs trade --stat "移動速度>=25" --stat "最大生命>=70" --stat "火焰抗性>=25"
```

---


### 5. 三價位裝備重點與國際服即時直購市集連結

- **🟢 T1–T15 異界起步（≤5D · 過渡農圖）：** 先收 `裂舌 (Slivertongue)`（1–2 崇高，分裂穿透＋物理雙偷）、`蝮吻 (Snakebite)`（或元素毒換 `瘟疫之指 (Plaguefinger)`）、40% 高 roll `瑞斯拉薩之纏 (Ryslatha's Coil)`、`奧爾羅斯的決心 (Olroth's Resolve)`；金裝補物理點傷＋弓傷 `寬頭箭袋`。
- **🟠 T16／巔峰王畢業（~100D · 核心畢業）：** 第一順位搶買 **`瑞佛的狂暴 (Rigwald's Ferocity)`**（33.41D）、高 roll `獨創 (Ingenuity)`（28–30%）、`力抗黑暗`；速刷選配 `森林之后 (Queen of the Forest)`＋`亡者呼喚 (Death Rush)`；金裝延後換 `+3` `雙弦弓`、`+1` 高物傷弓傷 `寬頭箭袋`（1.0 一般箭袋上限 `+1`、僅 ilvl 65+ 勢力詞綴可 `+2`）與 `+3` 精魂項鍊。
- **🟣 最終完全體（上不封頂 · 鏡子極限）：** `獵首 (Headhunter)`（425D 速刷；打王切 30% `獨創`）、`信仰棱鏡 (Prism of Belief)`（`+3 毒爆箭矢`）、`達拉的渴望 (Dialla's Desire)`（66.05D）、`卡蘭德之觸 (Kalandra's Touch)` 複製極品物點戒、鏡子級雙額外箭矢 `+5` `雙弦弓`。

| 價位階段 | 一鍵開啟國際服 Trade2 即時直購 (Instant Buyout) |
| --- | --- |
| **🟢 T1–T15 起步 (≤5D)** | [裂舌 (Slivertongue)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Slivertongue%22%2C%22type%22%3A%22Zealot%20Bow%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [蝮吻 (Snakebite)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Snakebite%22%2C%22type%22%3A%22Spined%20Bracers%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [瘟疫之指 (Plaguefinger)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Plaguefinger%22%2C%22type%22%3A%22Gauze%20Wraps%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [瑞斯拉薩之纏 (Ryslatha's Coil)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Ryslatha's%20Coil%22%2C%22type%22%3A%22Ornate%20Belt%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [奧爾羅斯的決心 (Olroth's Resolve)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Olroth's%20Resolve%22%2C%22type%22%3A%22Ultimate%20Life%20Flask%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [毒箭綠寶石 (箭袋加成+中毒幅度)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_1200678966%22%2C%22value%22%3A%7B%22min%22%3A10%7D%2C%22disabled%22%3Afalse%7D%2C%7B%22id%22%3A%22explicit.stat_4012215578%22%2C%22value%22%3A%7B%22min%22%3A10%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22type%22%3A%22Emerald%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **🟠 T16/巔峰王 (~100D)** | [瑞佛的狂暴 (Rigwald's Ferocity)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Rigwald's%20Ferocity%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [獨創 (Ingenuity)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Ingenuity%22%2C%22type%22%3A%22Utility%20Belt%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [力抗黑暗 (Against the Darkness)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Against%20the%20Darkness%22%2C%22type%22%3A%22Time-Lost%20Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [森林之后 (Queen of the Forest)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Queen%20of%20the%20Forest%22%2C%22type%22%3A%22Smuggler%20Coat%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [亡者呼喚 (Death Rush)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Death%20Rush%22%2C%22type%22%3A%22Emerald%20Ring%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [+3 投射物等級雙弦弓](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_1202301673%22%2C%22value%22%3A%7B%22min%22%3A3%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22type%22%3A%22Dualstring%20Bow%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [+1 投射物等級＋弓傷寬頭箭袋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_1202301673%22%2C%22value%22%3A%7B%22min%22%3A1%7D%2C%22disabled%22%3Afalse%7D%2C%7B%22id%22%3A%22explicit.stat_1241625305%22%2C%22value%22%3A%7B%22min%22%3A30%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22type%22%3A%22Broadhead%20Quiver%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
| **🟣 最終完全體** | [獵首 (Headhunter)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Headhunter%22%2C%22type%22%3A%22Heavy%20Belt%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [達拉的渴望 (Dialla's Desire)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22type%22%3A%22Dialla's%20Desire%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [信仰棱鏡 (Prism of Belief)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Prism%20of%20Belief%22%2C%22type%22%3A%22Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [卡蘭德之觸 (Kalandra's Touch)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Kalandra's%20Touch%22%2C%22type%22%3A%22Ring%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) · [從無到有 (From Nothing)](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22From%20Nothing%22%2C%22type%22%3A%22Diamond%22%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |
---

## 七、專屬客製化物品篩選器 (Custom Loot Filters)

本流派已內建 3 階段客製化篩選器（採用 **NeverSink PoE2 1.0 完整底座 ＋ 毒爆追獵者「劇毒翠綠框」置頂客製層**），詳見 [filters/README.md](../../filters/README.md)：

| 檔案 | 底座版本 | 適用階段 |
| --- | --- | --- |
| `filters/01-Pathfinder-Poison-Campaign.filter` | NeverSink 1.0 Semi-Strict | 第 1–6 章劇情拓荒 |
| `filters/02-Pathfinder-Poison-EarlyMaps.filter` | NeverSink 1.0 Strict | 異界初期 T1–T10 |
| `filters/03-Pathfinder-Poison-Endgame.filter` | NeverSink 1.0 Very-Strict | 異界後期 T11–T15+ 高速刷圖 |

---

## 八、常見問題排解 (FAQ)

- **Q1：拓荒一直缺魔力 (Mana) 怎麼辦？**
  - 優先在戒指或手套找一條 **擊殺回復魔力 (`Gain # Mana per Enemy Killed`)**，Lv 39 換上 `裂舌 (Slivertongue)` 後也有 4–7% 物理魔力偷取；打王時留意輔助寶石的耗魔倍率（如 `爆裂瘟疫`、`分量`、`延長持續時間` 皆為 120% 耗魔）。
- **Q2：進異界後突然很容易暴斃？**
  - 檢查 4 件事：① 火／冰／電三抗是否滿 **75%**、混沌抗性至少拉到 **0%～30%+**；② 閃避值是否有開 `風魔舞者` 並把第 4 次昇華 `永續實踐`（60% 閃避提供元素減免）點出來；③ 胸甲與頭盔基底是否太久沒換（別一直穿著低防禦的 `狐毛鎧` 進紅圖）；④ 善用翻滾與走射拉開距離。
- **Q3：什麼時候從「物理毒弓」轉成「瘟疫之指 (Plaguefinger) 元素毒弓」？**
  - `瘟疫之指` 雖然 Lv 4 就能穿，但沒有生命與抗性且無法施加元素異常；建議剛進異界先用高物傷黃弓或 `裂舌 (Slivertongue)` 穩定拓荒，等你能入手總元素 DPS 明顯高於同價位物理弓的武器、且其餘部位已補滿抗性時再轉型。
