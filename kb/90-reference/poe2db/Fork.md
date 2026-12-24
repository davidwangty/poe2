# 分裂 / Fork

> 來源 https://poe2db.tw/tw/Fork · 擷取 2026-12-24T04:04:31.513Z

**說明:** 輔助投射物技能，使投射物分裂。

**Description:** Supports Projectile Skills, making their Projectiles Fork.

## 繁中內容

```text
SupportGemFork "> 
 分裂 
 輔助 
 投射物 
 階級: 3 (物品等級 33) 
 類別 : 分裂 
 消耗加成: 110% 
 輔助需求 ： +5 敏捷 
 輔助 投射物 技能，使 投射物 分裂 。
 來自被輔助技能的 投射物 分裂 
 被輔助技能的 投射物 會
在 分裂 後造成 30 %更少傷害
 terrain arrow attachment chance reduction +% [100] 
 將此寶石放入技能面板中的輔助寶石插槽，以將其效果套用至該技能。你無法在一個技能中同時插入多個同一類別的輔助寶石。
 Fork
 Show hidden stats 
 技能寶石 /4 
 階級 寶石 
 1 閃電箭矢 , 充能斬 
 5 餘燼齊射 , 毒蛇鞭笞 
 7 迴旋之刃 
 13 凜冬之眼 
 來自 /1
 未切割的輔助寶石（等級 3） 
 Level Effect /1 
 關鍵字
 投射物 , 分裂 
 Id
 ForkSupport
 BaseType 
 分裂
 Class 
 輔助寶石 
 ItemType
 Metadata/Items/Gems/SupportGemFork
 Version history /9 
 版本 Changes 
 1.0.1 * 分裂彈藥：減少約 10%。
 1.0.0B * 修正了「分裂彈藥」會引發比預期更多次冰凍消耗爆炸的問題。
 1.0.0 - 寒霜之鏢 ：現在擁有「額外分裂 1 次」（原為額外分裂 2 次）。
 - 分裂彈藥 ：源自傳奇敵人的爆炸不再擁有「擊中擁有 50% 更多傷害」。
 - 殘片圖騰 I ：不再擁有「被輔助技能創造的圖騰每分裂一次，擁有 10% 更少技能速度」，或「被輔助技能創造的圖騰每分裂一次，擁有 20% 更少最大生命」。
 - 殘片圖騰 II ：不再擁有「被輔助技能創造的圖騰每分裂一次，擁有 7% 更少技能速度」，或「被輔助技能創造的圖騰每分裂一次，擁有 15% 更少最大生命」。
 0.5.0 * 以下後綴現已改為前綴：之毀滅、之即逝、之衝擊、之穿透、之穿孔、之粉碎、之分裂、之猛毒。
 * 新增傳奇物品：人格分裂
 * 「 分裂彈藥 」：技能品質現在改為賦予每次射擊 +0–2 碎片（原為造成 0–20% 更多物理傷害）。
 * 雄鹿魔偶 現在限1，鑲嵌在頭盔中時，現在可使投射物有15% 機率分裂（原為增加 50%荊棘暴擊率）。頭盔的羈絆詞綴現在提供「分裂時有30% 機率額外發射一個投射物」（原為荊棘傷害有 40% 機率無視敵人護甲）。
 0.4.0 * 「 分裂彈藥 」現在在技能等級1時使弩箭貫穿2個目標，並在技能等級24時貫穿5個目標（原為所有技能等級皆為2個）。基礎投射物速度增加50%。
 * 「 電鍊箭矢 」的投射物現在會將80%的物理傷害轉換為閃電傷害（原為20%）。震鏈箭不再釋放會持續分裂的次級光束。現在初始投射物會消耗感電以創造一枚可連鎖的次級投射物，該投射物在最後一次連鎖後會在其最後目標附近的地面創造一根雷霆之杖。此次級投射物不會對擊中的目標消耗感電。震波現在在技能等級11–20時造成293–507%攻擊傷害（原為306–572%）。
 0.3.0 - 冰晶現在會因能夠消耗冰凍的擊中而立即粉碎。由於這已成為預設行為，冰川之刺與分裂彈藥將不再特別提及此效果。
 - 分裂彈藥 ：對冰凍敵人的爆炸現在會將所有物理傷害轉換為冰冷傷害，並且會對其擊中的冰凍敵人造成額外爆炸（但無法再進一步傳導）。爆炸半徑現在為2公尺（原為1.8）。對冰凍敵人的擊中現在對傳奇敵人造成100%更多傷害。
 0.2.1 * 「分裂之」額外投射物地圖詞綴現在只會在階級 6 以上的地圖出現。
 0.2.0e * 現在 魔力暴風 可以透過所有法術使用，且改為使強化的法術分裂至額外的目標，而不是連鎖或分岔。
 * 修正分裂關鍵字彈出視窗表明分裂的投射物會射向 4 公尺內的多名目標，但實際的範圍是 6 公尺的錯誤。
 0.2.0 「分裂彈藥」的基礎爆炸範圍現在在所有寶石等級皆為 1.8 公尺（原為等級 1-20 的時候為 1.4-1.6 公尺）。
 現在「龍捲射擊」的分裂效果也會套用至投擲的長矛。
 「分裂」現在會使其輔助技能的投射物在分裂後造成的傷害降低 30%（原為 50%）。
 Supported Gem /92 
 熔火爆破 刺穿地上的熔融岩石並投向目標。該 投射物 會在撞擊時爆炸，對敵人造成傷害，對其後方扇形範圍發散出破片。
 先祖戰吼 運用透過 點燃 敵人所獲得的 榮耀 並施展一次 戰吼 ，讓你成為岡姆的化身。在岡姆的化身作用期間，你踏過的地方會 觸發 熔火步伐， 近戰 打擊 和 重擊 會受到 先祖強化 ，且你的 近戰 打擊 會 觸發 火山迸發。
 先祖戰吼
 熔火步伐
 火山迸發
 閃電箭矢 對目標射出一發充滿閃電能量的箭矢，擊中敵人或牆壁時，箭矢會向附近的敵人發射 連鎖 的 閃電 光束。
 閃電長矛 投出所持長矛的一個複製品。它會在擊中敵人時爆發，對大範圍內多個其他敵人射出第二發閃電箭 投射物 。在可能的情況下會消耗一個 狂怒球 ，使主要長矛在衝擊時分裂成多個複製品，隨後每個複製品都會爆炸。
 冰川之槍 投擲一把 穿透 長槍，在其路徑上留下寒冰碎片。碎片會 冰緩 附近的敵人。在可能的情況下會消耗一個 狂怒球 ，使第一個 投射物 產生的冰霜碎片在短時間後向外爆發，以彈片擊打敵人。
 螺旋之弦 為你的 弓 裝填 大量的附魔箭矢，並在你向前方旋轉前進時以環形射出，在可能的情況下會直接朝著目標射擊。消耗 狂怒球 可使箭矢造成更多傷害，並且 連鎖 攻擊其他目標。每一目標只能 擊中 一次。
 爆破箭矢 經過 引導 充能後，射出一發燃燒箭矢。在最大階段下，箭矢會在抵達飛行終點時 引爆 。
 毒爆箭矢 發射一支劇毒弩箭，擊中時會產生 毒 爆，影響區域內的所有敵人。
 毒素植栽 朝空中發射劇毒膿包之雨。毒囊在衝擊時造成傷害，接著在一段延遲後 引爆 。它們可以被施加 中毒 ，使其 引爆 效果加快和加劇。
 風暴呼喚箭矢 發射一支箭矢嵌入擊中處，持續短暫時間。時間結束後， 閃電 彈會擊中箭矢，將其摧毀並對敵人造成傷害，且有極高的機率使其 感電 。由此閃電彈對任何敵人造成的 感電 時， 感電 會擴散至衝擊點附近的所有敵人。
 狙擊 引導 來為你的弓充能，接著放出一發強力射擊。在 完美時機 釋放會使箭矢在撞擊時爆炸，並在直接 擊中 時 消耗 冰凍 。 消耗 冰凍 會進一步強化爆炸。
 毒氣箭矢 向地面發射一支毒性箭矢，創造出一片可燃毒霧，對其中的敵人施加 壞死劇毒 。被任何 引爆 技能擊中時都會引爆毒霧，造成猛烈的火焰爆炸。
 旋風 揮動 長矛 來掀起一道龍捲風。龍捲風會不規則地向前移動，使其中的敵人遭到 致盲 ，並重複 擊中 他們。如果龍捲風接觸到你其他技能生成的 旋風 ，它會消耗 旋風 並生成造成更多傷害的額外龍捲風。越過 元素地面 或消耗元素 旋風 時，會賦予龍捲風該元素的額外傷害。
 爆炸長矛 投出一把彈頭 長矛 ，穿透敵人並刺入其落地的地形。 長矛 會在 引爆時間 結束或被 引爆 時爆炸。擁有 狂怒球 時會將其消耗以立即產生爆炸，在 X 型範圍內造成更多傷害，並製造 點燃地面 。
 電鍊箭矢 發射一支帶有 閃電 能量的箭矢，會自動追蹤受到 閃電異常狀態 的敵人。擊中這類敵人會使箭矢充能，釋放出造成傷害的衝擊波，並 連鎖 至附近目標。若這些 連鎖 的箭矢 擊中 另一名受到 閃電異常狀態 的敵人，會重複此過程。在最後 連鎖 後，箭矢會掉落至地面並形成雷霆之杖。此技能會 消耗 敵人身上的 感電 ，但不會消耗 觸電 。
 冰霜射擊 射出一支冰箭，在擊中一個目標時朝扇形範圍內噴出碎冰。
 旋風之槍 以足夠的力道投擲一把 長矛 ，在其落地處掀起一道 旋風 ，使其效果範圍內的敵人 緩速 和 致盲 。進入 旋風 會使其瓦解，造成傷害和 擊退 。在可能的情況下會消耗一個 狂怒球 ，創造出比平常最大疊層數還要多一層的 旋風 。
 日耀長矛 透過對敵人施加 冰凍 、 感電 或 點燃 來累積 榮耀 。當你達到最大 榮耀 時，可以呼喚阿茲莫里日耀女神，向後跳躍並將你的 長矛 擲向空中。長矛落地時會在區域內造成巨額傷害，隨後降下神聖天光，週期性脈動並創造出不斷擴散的 燃燒地面 。此技能不會受到 投射物 數量修正詞綴的影響。
 風暴之槍 投擲一支帶電的 長矛 ，其會插在地面上並週期性釋放 閃電 電流擊中附近的敵人。若此 長矛 被其他技能 引爆 ，則會立刻釋放一連串電流並隨即消散。在可能的情況下會消耗一個 狂怒球 ，使其在較短時間內更頻繁地射出電流，並在持續時間結束時自動引爆，於引爆時創造 感電地面 。
 火彈 朝目標發射一個火焰 投射物 。該 投射物 會在擊中時爆炸，並對小範圍內的敵人造成傷害。
 電球 發射飛散的閃爍 投射物 ，它們會在地面上不規則移動，直到擊中敵人或消失為止。情況許可時，會 消耗 一道 冰冷 灌注 ，發射呈環狀分布的許多電球。
 電球 發射飛散的閃爍 投射物 ，它們會在地面上不規則移動，直到擊中敵人或消失為止。情況許可時，會 消耗 一道 冰冷 灌注 ，發射呈環狀分布的許多電球。
 電弧 從施放者向目標敵人延伸出一道 閃電 之弧，並對其他附近敵人 連鎖 。情況許可時，會 消耗 閃電 灌注 來造成更多傷害並進一步 連鎖 。
 天雷之珠 發射一個緩慢移動、可穿越敵人的 投射物 。該 投射物 本身無法 擊中 敵人，但會不斷對附近敵人釋放 閃電 。情況許可時，會消耗 火焰 灌注 來造成持續緩速，在行進過程中產生 點燃地面 ，並在消散後爆炸，對一個區域造成 火焰 傷害。
 靈魂吸取 發射一個 投射物 ，對擊中的敵人施加強力的 混沌 持續傷害減益效果。
 寒冰彈 發射一個緩慢移動、會 穿透 敵人的 投射物 ，有效對敵人造成 冰緩 ，並在碰撞到地形時爆炸。
 骷髏狙擊手 啟動以召喚遠距離攻擊的 復甦 骷髏狙擊手，可經由 號令 命其發射毒氣箭矢。
 骷髏狙擊手召喚物
 號令：{0} 
 毒氣箭矢
 骷髏霜寒法師 啟動以召喚 復甦 骷髏寒霜法師，其可經由 號令 為你的 召喚物 施加冰霜護盾。
 骷髏霜寒法師召喚物
 號令：{0} 
 寒冰炸彈
 骷髏縱火者 啟動以召喚投擲炸彈的 復甦 骷髏縱火者，可經由 號令 命其引爆其他 召喚物 。
 骷髏縱火者召喚物
 號令：{0} 
 爆炸之亡
 靈體撕裂 發射一枚會追蹤敵人的 穿透 投射物 。被擊中的敵人會受到一個 減益效果 影響，在短時間內造成 混沌 持續傷害。移除敵人身上的 衰敗 可造成大幅提升的傷害。
 凜冬之眼 發射一個本身不會 擊中 敵人的眼球 投射物 。眼球在飛行過程中會持續釋放出呈螺旋形分布、造成傷害的碎片 投射物 。如果眼球通過 元素地面 或 球體 ，則會獲得該地表的效果，使碎片造成對應 類型 且更高的傷害。
 混沌弩箭 對目標發射一道 混沌 能量。
 寂纏彈 同時朝目標發射一發 物理 和一發 混沌 投射物 。這些投射物可以沒有上限的從 受詛咒 的目標處 連鎖 。
 骸骨風暴 引導 並在空中施展出骨刺，接著釋放以將其射向敵人並爆炸。破片會 穿刺 被 擊中 的敵人，使後續對這些目標的 攻擊 擊中 造成額外傷害。消耗 暴擊球 使爆炸更為劇烈。
 火球 發射一顆大型 火焰 球體，在撞擊時爆炸。在可能的情況下，此爆炸會 消耗 一道 火焰 灌注 以釋出一圈小型火焰彈。
 冰凍裂片 發射寒冰 投射物 掃射弧形範圍。同一敵人可能遭多個 投射物 擊中。
 餘燼齊射 召喚出在你上方盤旋的熾熱餘燼。在短時間後，餘燼飛向敵人，擊中時對一片範圍造成 火焰 傷害，並優先挑選最後一個作為目標的敵人為目標。重新施放此法術會重置所有現有餘燼的持續時間。在同一次齊射中發射的多個餘燼會嘗試以不同的敵人為目標。情況許可時，會 消耗 一道 閃電 灌注 ，使所有齊射產生 連鎖 至敵人的光束。
 餘燼齊射 召喚出在你上方盤旋的熾熱餘燼。在短時間後，餘燼飛向敵人，擊中時對一片範圍造成 火焰 傷害，並優先挑選最後一個作為目標的敵人為目標。重新施放此法術會重置所有現有餘燼的持續時間。在同一次齊射中發射的多個餘燼會嘗試以不同的敵人為目標。情況許可時，會 消耗 一道 閃電 灌注 ，使所有齊射產生 連鎖 至敵人的光束。
 寒霜之鏢 朝目標施放一定數量的寒冰 投射物 。 Projectiles|投射物 擊中 受 冰緩 或 冰凍 的目標時，會產生冰岩，在撞擊地面時造成額外傷害。情況許可時，會 消耗 一道 冰冷 灌注 ，使得每一個 投射物 卡入敵人體內，接著爆炸。
 崩雷鳴 為你的 細杖 浸染電能，接著 重擊 地面，對前方大片扇形範圍內的敵人造成傷害。消耗你現有的 暴擊球 從撞擊中向前方發射 閃電 投射物 。
 熔岩翻騰 變形 成 飛龍型態 並拋投出撞擊地面時會爆炸的岩漿球。此技能會 連鎖 ，向前彈跳並造成多次傷害。若其撞擊到 熔岩裂縫 或火山，則會視同 被重擊 一樣觸發它們。
 阿茲莫里巨狼 召喚一隻遠古的 復甦 阿茲莫里巨狼，被 號令 時將會嚎叫並呼喚魂靈開始永恆狩獵。其攻擊時將會 癱瘓 目標，且可以猛撲撕咬以施加 流血 ，或嚎叫並啟發周遭友方。
 阿茲莫里巨狼
 號令：{0} 
 迷霧渡鴉 召喚一隻神秘、且不可受傷的迷霧渡鴉。被 號令 時將會向目標地點俯衝，在沿途粉碎一面異界之鏡，並對範圍內的敵人造成傷害。渡鴉每 撲殺 一名敵人即會賦予你一顆 狂怒球 。
 迷霧渡鴉
 號令：{0} 
 狂鴉碎裂
 攻城炮台 召喚一個對空中發射箭矢的 砲塔 圖騰 ，箭矢會在落地後不久爆炸。
 攻城炮台
 砲火
 火山 從大地抬升出一座火山，對站立其中的一人造成傷害並噴發一陣熔岩 投射物 。當火山存在時， 重擊 它會造成額外的投射物噴發。 引導 此技能會使其在初次噴發時更加殘暴，但不影響後續的 投射物 。
 爆炸擲彈 發射一顆彈跳 擲彈 ，引信燃燒完畢後，會造成極具破壞性的猛烈爆炸。
 閃光擲彈 發射一顆彈跳 擲彈 ，引信燃燒完畢後引發會 致盲 且 擊暈 的爆炸。
 毒氣擲彈 發射一顆會在引信燃燒完畢時爆發 毒性 氣體的彈跳 擲彈 ，對敵人造成傷害並留下不斷擴大的毒霧，對其中的敵人施加 壞死劇毒 。 引爆 技能會使毒霧引發猛烈的火焰爆炸。
 燃油擲彈 發射一顆彈跳 擲彈 ，在引信燃盡或撞擊敵人時爆發出 油 ，造成少量傷害，但 油 會覆蓋在 地面 和附近的敵人身上。透過此方式製造的油可以被 引爆器 技能或 點燃地面 點燃 。
 電流擲彈 發射一顆彈跳 擲彈 ，在引信燃燒完畢時釋放出會施加 觸電 的 閃電 爆發，使得所有對敵人的 閃電 擊中 在一段時間內貢獻至 觸電 累積。
 撼敵之掌 衝向一名敵人並對其進行 打擊 ，立即使 可暈眩 的敵人遭到 沉重暈眩 。如果你的目標被 沉重暈眩 ，則額外衝刺並 打擊 至周遭範圍內 可暈眩 的敵人。以此技能使敵人 沉重暈眩 會賦予你一個 增益效果 ，使你的 細杖 攻擊 在短時間內也會發射 投射物 。對額外敵人造成 沉重暈眩 會延長 增益效果 的持續時間。
 撼敵之掌
 投射物
 幻影箭矢 發射一支箭矢嵌入擊中處，並持續一小段時間。持續時間結束後，箭矢會以靈體烈焰的形式爆炸，化為灰燼並對敵人造成傷害，且有高機率使其 點燃 。若該爆炸 點燃 任何敵人，則也會對範圍內的敵人施加 點燃 。
 高速彈藥 以 穿透 弩箭 裝填你的十字弓 ，其會對 完全破甲 的敵人施加 碎甲 ，使任何對該敵人的 擊中 造成額外傷害。
 裝填高速彈藥
 高速彈藥
 分裂彈藥 使用分裂彈藥 裝填 你的十字弓 。其會發射飛行時分裂的 穿透 弩箭。弩箭擊中 冰凍 的敵人時會 消耗 冰凍 效果，並引發寒冰碎片爆炸。這些碎片可 融合 。
 裝填分裂彈藥
 分裂彈藥
 穿甲彈藥 使用穿甲彈藥 裝填 你的十字弓 。 其可以迅速射出多發能 破壞敵人護甲 的弩箭。再次使用此技能以重新 裝填 彈匣。
 裝填穿甲彈藥
 穿甲彈藥
 爆炸箭矢 使用擊中時引發爆炸的燃燒弩箭 裝填你的十字弓 。爆炸也會引爆其效果範圍內的任何 擲彈 。
 裝填爆炸箭矢
 爆炸箭矢
 烈焰射擊 使用烈焰射擊 裝填 你的十字弓 。其會在飛行時分裂，對被擊中的敵人及最終目標後方小型扇形區域造成傷害並 點燃 。這些碎片可 融合 。
 裝填烈焰射擊
 烈焰射擊
 疾射 為你的十字弓裝填 一個裝有高熱矢的大容量彈匣。發射時會在你的 十字弓 上累積 熱能 ，其他技能可消耗 熱能 以獲得額外加成。再次使用此技能會 重新裝填 彈匣。
 裝填疾射
 疾射
 冰川弩箭 使用寒冰弩箭 裝填你的十字弓 ，抵達飛行終點時會豎立起兩道 冰晶 之牆。
 裝填冰川弩箭
 冰川弩箭
 永凍弩箭 使用永凍弩箭 裝填 你的十字弓 。其會對被擊中的敵人及最終目標後方小型扇形區域造成傷害。弩箭上的冰冷塗層在對敵人造成 冰凍 上極其有效。這些碎片可 融合 。
 裝填永凍弩箭
 永凍弩箭
 寒冰碎片 使用寒冰碎片 裝填 你的十字弓 。 其會迅速向地面射出冰冷的弩箭，在擊中處留下一段時間後會武裝的寒冰碎片。在碎片武裝後，當敵人踩到寒冰碎片時會使其爆炸，武裝時間越長則造成更多傷害，直到達最大值。再次使用此技能以重新 裝填 彈匣。
 裝填寒冰碎片
 寒冰碎片
 電漿強擊矢 使用電漿強擊矢 裝填你的十字弓 ，其需要較長的發射時間，但會造成毀滅性的傷害並在擊中地形時爆炸，但只有在完全充能時才能擊發。與其他 十字弓 技能不同的是，額外的投射物會以擴散狀射出。
 電漿強擊矢彈藥
 電漿強擊矢
 震爆碎片 使用震爆碎片 裝填 你的十字弓 。其會在 擊中 受到 閃電異常狀態 影響的敵人時會釋放出傷害脈衝。這些碎片可 融合 。
 裝填震爆碎片
 震爆碎片
 電能彈藥 使用電能彈藥 裝填 你的十字弓 。其會在 擊中 敵人時會釋放出 連鎖 閃電 光束。再次使用此技能以重新 裝填 彈匣。
 裝填電能彈藥
 電能彈藥
 長矛投擲 猛力投出你的 長矛 。若你有 狂怒球 便會將其消耗，使 長矛 在抵達飛行終點時爆炸。
 弓箭射擊 以你的弓射出一支箭矢。
 十字弓射擊 使用十字弓發射一支弩箭。
 十字弓射擊
 基礎弩箭
 元素表現 製造烈炎爆炸、電弧弩箭或冰之波動的投射物。爆炸的機率與你的 力量 成正比；弩箭的機率與你的 敏捷 成正比；波動的機率與你的 智慧 成正比。
 赤炎利劍．魯兹安 召喚魯兹安，一名聽從你的號令的無敵火之巨靈 召喚物 。魯兹安會在你使用傷害型技能時現身並以巨劍 打擊 敵人，並且在你對他下 號令 時施放破壞性的 火焰 法術 。
 赤炎利劍．魯兹安
 號令：{0} 
 魯兹安的豪賭 號令：{0} 
 魯兹安的陷阱
 魯兹安的怒火 號令：{0} 
 魯兹安的怒火
 黯染飛砂．克拉里 召喚克拉里，一名聽從你的號令的無敵沙之巨靈 召喚物 。克拉里僅會在你對他發出 號令 時行動，做出極易 暴擊 的迅捷 擊中 。
 黯染飛砂．克拉里
 號令：{0} 
 先祖之魂 此技能會於你召喚 圖騰 時[Triggered|觸發]，召喚一個先祖之靈 召喚物 為你作戰。若召喚出召喚物的圖騰死亡，由其觸發的先祖之靈也會死亡。
 黏油轟擊 變形 成 飛龍型態 並對敵人噴吐 油 ，在 投射物 著地的位置造成 油滑地面 。 如果可以，則會消耗一顆 暴擊球 來改為 引導 連續但不會造成的 油滑地面 通電 油 。 投射物 會以一連串的形式發射，使複數 投射物 能 擊中 同一目標。
 黯光懼靈 召喚一個會使被 擊中 的敵人陷入觀察者的凝視的無敵黯光懼靈 召喚物 。擊殺這些敵人，或是在敵人為 稀有 或 傳奇 時 擊中 它們，會[Triggers|觸發]汙穢之眼以召喚暫時的 召喚物 。
 充能斬 向你的前方劈斬，造成 感電 擊中 。若在 準備姿態 下使用，則向前旋轉並生成會 連鎖 的電能 投射物 。會於 擊中 時充能埋藏之刃。
 午夜飛掠 將你的 盾牌 當作 投射物 擲出，其會於飛行至最大距離時 迴旋 。此技能在 盾牌 飛行途中會被夜殞之擁取代。以夜殞之擁破壞 冰晶 或接住 迴旋 的 盾牌 會無視此技能的冷卻時間。
 維里西姆顯化 啟動時，以 攻擊 擊中 會消耗 符文保護 以召喚一個維里西姆顯化，一個會迅速 攻擊 周遭敵人、無視號令的短暫 暫時召喚物 。敵人不會主動與這些 召喚物 交戰，並可穿越它們。
 往昔碎片 消耗 符文保護 以創造一座維里西姆火山，在初始噴發時造成傷害並 觸發 寒冰碎片 。
 往昔碎片
 寒冰碎片
 往昔碎片 消耗 符文保護 以創造一座維里西姆火山，在初始噴發時造成傷害並 觸發 寒冰碎片 。
 往昔碎片
 寒冰碎片
 完美颮風 引導 為你的弓充能，隨後釋放出強力的射擊。若在 完美時機 釋放，箭矢將轉化為咆哮的狂颮 投射物 。在命中或到達持續時間結束時，狂颮 投射物 會爆裂成一組較小且軌跡不定的小狂颮。若小狂颮觸及來自你其他技能的 旋風 ，將會消耗該 旋風 以創造額外且造成更多傷害的小狂颮。穿過 元素地面 或消耗元素 旋風 會賦予狂颮該對應元素的額外傷害。
 嗜血潛獵 鎖定你的獵物並逼近取其性命，進入 潛行 狀態並創造一個 幽影 。系統會隨機選擇附近一名敵人作為你的獵物，而附近所有其他敵人則會受到死神之觸影響，縮短其偵測範圍。擊殺你的獵物會治療你，並 觸發 一把浸血匕首在受死神之觸影響的敵人之間 連鎖 彈射。此技能可在使用其他技能期間施放以中斷當前技能。
 嗜血潛獵
 死神匕首
 震盪陷阱 投擲一個 觸發 時會釋放一道強力衝擊波的 陷阱 ，造成顯著的 沉重暈眩 累積。被 擊中 的 冰凍 目標其冰霜外殼會碎裂並引爆；被 點燃 的目標會釋放出在碰撞時爆炸，並將 點燃 擴散 為 點燃地面 的 投射物 ；且範圍內的任何毒霧都會擴張。
 震盪陷阱
 震盪陷阱
 支配 在短暫延遲後 詛咒 區域內的所有目標，並將短時間內被擊殺的任何怪物召喚至你的控制之下。
 支配
 支配召喚物
 虛空匕首 向後空翻並扇形投擲一排匕首，可多次 擊中 同一目標並對其造成 穿刺 。在 潛行 狀態下使用此技能不會打破 潛行 或進行後空翻，且會以更緊密的散射範圍投擲幽影飛刀。幽影飛刀不會 擊中 或造成傷害，但會施加強力的 靈體穿刺 。
 染疫齊射 向後跳躍並投擲多把飛刀，飛刀會刺入目標或地形並在短暫延遲後引爆。嵌入 中毒 敵人的飛刀會在同一區域創造毒霧，將該敵人身上效果最強的 中毒 以 壞死劇毒 的形式 擴散 。若毒霧被 引爆 技能擊中則將會引爆，產生火焰爆炸。
 迴旋之刃 向前旋轉並朝周圍以螺旋軌跡投擲出一排飛刀，對 擊中 的目標造成 穿刺 。多把飛刀可擊中同一名目標。處於 伏擊 狀態時，會根據消耗的 黑暗 量投擲額外飛刀。
 集束陷阱 投擲一個在 觸發 時會發射大量小型炸彈 投射物 的 陷阱 。炸彈會在延遲後或被 引爆 時爆炸。陷阱與炸彈在爆炸時皆會以破片 穿刺 敵人。
 集束陷阱
 集束陷阱
 毒蛇鞭笞 投擲一枚會吞噬 中毒 的蛇形 投射物 。若該 投射物 擊中 處於 中毒 狀態的目標，便會在目標之間 連鎖 ，並將該目標身上的非 壞死 中毒 擴散 至每個後續被 擊中 的目標。
 飛鏢陷阱 此技能會在你的 危險 被啟動時 觸發 ，並朝十字方向發射可造成 癱瘓 與 中毒 的飛鏢。
 馬雷葛蘿的抽取 引導 馬雷葛蘿之力，伸出手臂將前方目標身上的 穿刺 強行扯出，把碎片吸入手中。釋放技能時會將這些碎片發射出去。
 雷霆震懾 透過施加 感電 來累積 榮耀 。當 榮耀 達到上限時，為你的武器賦予 閃電 增益 ，持續一段時間，在 近戰 擊中 時 觸發 蓄能雷彈，並使 攻擊 附加額外 閃電 傷害。
 雷霆震懾
 蓄能雷彈
 Fork Ref /35 
 分裂 
分裂 投射物 會在首次擊中敵人時一分為二，且不會 裂化 或 穿透 。
 弓 戒指 
 蛇巢 珍珠戒指 
 戒指
 需求: 等級 32 
 增加 (7 — 10) %施法速度
 增加 (20 — 30) % 法術 傷害
 增加 (10 — 15) %施法速度
 左手戒指欄位： 法術 的 投射物 無法 連鎖 
 左手戒指欄位： 法術 的 投射物 會 分裂 
 右手戒指欄位： 法術 的 投射物 + 1 次 連鎖 
 右手戒指欄位： 法術 的 投射物 無法 分裂 
 法術 的 投射物 無法 穿透 
 裂舌 狂熱者之弓 
 弓
 需求: 等級 39 , 70 敏捷 
 附加 (40 — 48) 至 (65 — 72) 物理 傷害
 +(4 — 6) % 暴擊 率
 以 (5 — 8) % 物理 傷害 偷取 生命
 以 (4 — 7) % 物理 傷害 偷取 魔力
 箭矢會 分裂 
 箭矢 分裂 後會 穿透 所有目標
 阿茲里的輕視 增加 (100 — 150) % 攻擊 元素 傷害
 +(2 — 4) % 暴擊 率
 擊中 有 (15 — 30) %的機率將敵方怪物的 元素 抗性 數值視為顛倒
 如果你在過去8秒內以 近戰 擊中 ，則 投射物 有 (50 — 75) %機率 分裂 
 智者織衫 Can Roll: 來自 法術 的 投射物 分裂 
 骷髏馬克的掌握 Can Roll: 投射物 分裂 時有 (40 — 50) %機率發射1個額外投射物
 Can Roll: 投射物 分裂 時有 (40 — 50) %機率發射1個額外投射物
 投射物 有 (15 — 20) %機率從地形額外 連鎖 一次
 雄鹿魔偶 堆疊數量: 1 / 10 
 僅限: 1 
 頭部 : 投射物 有 15 %機率會 分裂 
 權杖 : 處於你 存在範圍 中的 友方 造成 1 至 40 額外 攻擊 閃電 傷害
 命定 :
 頭部 : 投射物 分裂 時有 25 %機率發射1個額外投射物
 權杖 : 變形 期間增加 40 % 攻擊 傷害
 符鍛短弓 物理 傷害: 44-81 
 暴擊 率: 5% 
 每秒攻擊次數: 1.4 
 需求: 等級 55 , 97 敏捷 
 投射物 分裂 時有 50 %機率發射1個額外投射物
 分裂 
 輔助 , 投射物 
 階級: 3 (物品等級 33)
輔助 投射物 技能，使 投射物 分裂 。
 閃電長矛 
 攻擊 , 投射物 , 範圍效果 , 閃電 , 可重複 
 階級: 3
投出所持長矛的一個複製品。它會在擊中敵人時爆發，對大範圍內多個其他敵人射出第二發閃電箭 投射物 。在可能的情況下會消耗一個 狂怒球 ，使主要長矛在衝擊時分裂成多個複製品，隨後每個複製品都會爆炸。
 冰川之槍 
 攻擊 , 投射物 , 範圍效果 , 冰冷 , 持續時間 , 可重複 
 階級: 7
投擲一把 穿透 長槍，在其路徑上留下寒冰碎片。碎片會 冰緩 附近的敵人。在可能的情況下會消耗一個 狂怒球 ，使第一個 投射物 產生的冰霜碎片在短時間後向外爆發，以彈片擊打敵人。
 盾牌投擲 
 攻擊 , 投射物 
將你的 盾牌 投出並對周遭的敵人連鎖並造成 目眩 ，隨後返回你的位置。若 引導 舉盾或招架時使用此技能，則會使你衝刺至目標，造成傷害並為 擊中 的 目眩 敵人施加 受招架 減益。此技能會在投出後經過一段固定時間才 返回 。
 爆炸擲彈 
 攻擊 , 投射物 , 範圍效果 , 擲彈 , 火焰 , 引爆器 
 階級: 1
發射一顆彈跳 擲彈 ，引信燃燒完畢後，會造成極具破壞性的猛烈爆炸。
 閃光擲彈 
 攻擊 , 投射物 , 範圍效果 , 擲彈 
 階級: 3
發射一顆彈跳 擲彈 ，引信燃燒完畢後引發會 致盲 且 擊暈 的爆炸。
 毒氣擲彈 
 攻擊 , 投射物 , 範圍效果 , 擲彈 , 火焰 , 混沌 , 持續時間 
 階級: 5
發射一顆會在引信燃燒完畢時爆發 毒性 氣體的彈跳 擲彈 ，對敵人造成傷害並留下不斷擴大的毒霧，對其中的敵人施加 壞死劇毒 。 引爆 技能會使毒霧引發猛烈的火焰爆炸。
 燃油擲彈 
 攻擊 , 投射物 , 範圍效果 , 擲彈 , 火焰 , 持續時間 
 階級: 9
發射一顆彈跳 擲彈 ，在引信燃盡或撞擊敵人時爆發出 油 ，造成少量傷害，但 油 會覆蓋在 地面 和附近的敵人身上。透過此方式製造的油可以被 引爆器 技能或 點燃地面 點燃 。
 電流擲彈 
 攻擊 , 投射物 , 範圍效果 , 擲彈 , 閃電 , 持續時間 
 階級: 7
發射一顆彈跳 擲彈 ，在引信燃燒完畢時釋放出會施加 觸電 的 閃電 爆發，使得所有對敵人的 閃電 擊中 在一段時間內貢獻至 觸電 累積。
 硫酸爆彈 
 攻擊 , 投射物 , 範圍效果 , 擲彈 , 閃電 , 持續時間 
發射一枚彈跳 擲彈 ，在引信耗盡時釋放硫酸衝擊波，造成可 觸電 的 閃電 傷害。你與衝擊波範圍內的 友方 將獲得 醉硫酸 增益效果 。
 爆彈投擲 
 攻擊 , 投射物 , 範圍效果 , 擲彈 , 物理 , 持續時間 
發射一枚彈跳的 擲彈 ，會於引信過期時釋放彈片爆破。
 集束擲彈 
 攻擊 , 投射物 , 範圍效果 , 擲彈 , 火焰 
 階級: 13
發射一顆彈跳 擲彈 ，在引信燃燒完畢後爆炸，並擲出一圈迷你 擲彈 ，這些迷你擲彈將在停下時爆炸。
 罪的哀嘆 
 輔助 , 族裔 , 投射物 , 冰冷 
輔助可發射 投射物 的技能。當最初的 投射物 擊中 冰凍 的目標時，被輔助的技能的 投射物 必定會 分裂 ，但被輔助的技能本身不會累積 冰凍 。
 博弈射擊 
 輔助 , 投射物 
 階級: 3 (物品等級 33)
輔助發射 投射物 、非以地面為目標的技能。來自被輔助的技能的 投射物 會隨機 分裂 、 連鎖 或 穿透 。
 午夜飛掠 
 攻擊 , 近戰 , 重擊 , 投射物 , 範圍效果 , 物理 , 冰冷 , 快行 
將你的 盾牌 當作 投射物 擲出，其會於飛行至最大距離時 迴旋 。此技能在 盾牌 飛行途中會被夜殞之擁取代。以夜殞之擁破壞 冰晶 或接住 迴旋 的 盾牌 會無視此技能的冷卻時間。
 集束陷阱 
 攻擊 , 觸發 , 陷阱 , 投射物 , 範圍效果 , 物理 , 危險 
 階級: 13
投擲一個在 觸發 時會發射大量小型炸彈 投射物 的 陷阱 。炸彈會在延遲後或被 引爆 時爆炸。陷阱與炸彈在爆炸時皆會以破片 穿刺 敵人。
 炸裂撤離 
 輔助 , 攻擊 , 觸發 , 投射物 , 範圍效果 , 物理 , 火焰 , 引爆器 
 階級: 2 (物品等級 16)
輔助可使你進入 潛行 狀態的技能，使其在進入該狀態時於你腳下投擲一枚 引爆 炸彈 投射物 。
 可適應攻擊 
 液態情感 : 忌妒 , 罪惡 , 忌妒 
 若你過去8秒內造成一次 投射物 攻擊 擊中 ， 近戰 打擊 範圍 +0.4 公尺
 如果你在過去8秒內以 近戰 擊中 ，則 投射物 有 25 %機率 分裂 
 分裂射擊 
 液態情感 : 怒意 , 恐懼 , 偏執 
 投射物 分裂 時有 75 %機率發射1個額外投射物
 遠目獻祭 
 不朽恨意 : Ulaman 
 投射物 將會隨機進行下列其中一個行為：
•額外 分裂 一次
•額外 連鎖 一次
•從地形額外 連鎖 一次
•無法與地形碰撞
 骸骨削切 
 每有10貢禮，投射物 分裂 時有 10 %機率發射一個額外投射物
 連鎖 
連鎖效果會在擊中一名敵人時重新導向另一個目標。
 投射物 的 裂化 、 穿透 、或 分裂 效果會優先於連鎖觸發。
投射物的基礎連鎖距離為 6 公尺，其他效果的連鎖距離為 4 公尺。同一次連鎖只能 擊中 敵人一次。
 擲彈技能 
擲彈技能只有在使用 十字弓 時才能使用。這類技能有冷卻時間，但是通常會造成高額傷害或強大的功能。
擲彈技能有引信時間，而且通常要等到引信時間結束才會爆炸，因此在你仔細瞄準並預測敵人動向時，這類技能最為強大。
擲彈不能 分裂 或 連鎖 。
 元素波動 
當你使用非 近戰 投射物 攻擊 來浸染該 攻擊 所發射的 投射物 時，便會消耗元素波動，使其在抵達飛行終點時觸發一次波動爆發。
預設下，你的武器最多可同時讓 6 種波動生效。波動會持續 15 秒。波動為當前武器的特定效果，所以不會影響非武器傷害，且不會在切換武器後繼承。
會 裂化 或 分裂 的 投射物 不會獲得波動的增益效果。
 投射物 分裂 時有 (25 — 50) %機率發射1個額外投射物
 Gloves_str Kolr's Hunt 
 Gloves_dex Kolr's Hunt 
 Gloves_int Kolr's Hunt 
 Gloves_str_dex Kolr's Hunt 
 Gloves_str_int Kolr's Hunt 
 Gloves_dex_int Kolr's Hunt 
 投射物 分裂 時有 (51 — 100) %機率發射1個額外投射物
 Gloves_str Kolr's Hunt 
 Gloves_dex Kolr's Hunt 
 Gloves_int Kolr's Hunt 
 Gloves_str_dex Kolr's Hunt 
 Gloves_str_int Kolr's Hunt 
 Gloves_dex_int Kolr's Hunt 
 投射物 分裂 時有 (10 — 15) %機率發射1個額外投射物
 Emerald Suffix
 Diamond Suffix
 範圍內核心天賦也會賦予 投射物 分裂 時有 (5 — 7) %機率發射1個額外投射物
 Time-Lost_Emerald Suffix
 Time-Lost_Diamond Suffix
 關鍵字 "> 
 分裂 
分裂 投射物 會在首次擊中敵人時一分為二，且不會 裂化 或 穿透 。
 技能寶石 /13 
 閃電長矛 
投出所持長矛的一個複製品。它會在擊中敵人時爆發，對大範圍內多個其他敵人射出第二發閃電箭 投射物 。在可能的情況下會消耗一個 狂怒球 ，使主要長矛在衝擊時分裂成多個複製品，隨後每個複製品都會爆炸。
 冰川之槍 
投擲一把 穿透 長槍，在其路徑上留下寒冰碎片。碎片會 冰緩 附近的敵人。在可能的情況下會消耗一個 狂怒球 ，使第一個 投射物 產生的冰霜碎片在短時間後向外爆發，以彈片擊打敵人。
 盾牌投擲 
將你的 盾牌 投出並對周遭的敵人連鎖並造成 目眩 ，隨後返回你的位置。若 引導 舉盾或招架時使用此技能，則會使你衝刺至目標，造成傷害並為 擊中 的 目眩 敵人施加 受招架 減益。此技能會在投出後經過一段固定時間才 返回 。
 爆炸擲彈 
發射一顆彈跳 擲彈 ，引信燃燒完畢後，會造成極具破壞性的猛烈爆炸。
 閃光擲彈 
發射一顆彈跳 擲彈 ，引信燃燒完畢後引發會 致盲 且 擊暈 的爆炸。
 毒氣擲彈 
發射一顆會在引信燃燒完畢時爆發 毒性 氣體的彈跳 擲彈 ，對敵人造成傷害並留下不斷擴大的毒霧，對其中的敵人施加 壞死劇毒 。 引爆 技能會使毒霧引發猛烈的火焰爆炸。
 燃油擲彈 
發射一顆彈跳 擲彈 ，在引信燃盡或撞擊敵人時爆發出 油 ，造成少量傷害，但 油 會覆蓋在 地面 和附近的敵人身上。透過此方式製造的油可以被 引爆器 技能或 點燃地面 點燃 。
 電流擲彈 
發射一顆彈跳 擲彈 ，在引信燃燒完畢時釋放出會施加 觸電 的 閃電 爆發，使得所有對敵人的 閃電 擊中 在一段時間內貢獻至 觸電 累積。
 硫酸爆彈 
發射一枚彈跳 擲彈 ，在引信耗盡時釋放硫酸衝擊波，造成可 觸電 的 閃電 傷害。你與衝擊波範圍內的 友方 將獲得 醉硫酸 增益效果 。
 爆彈投擲 
發射一枚彈跳的 擲彈 ，會於引信過期時釋放彈片爆破。
 集束擲彈 
發射一顆彈跳 擲彈 ，在引信燃燒完畢後爆炸，並擲出一圈迷你 擲彈 ，這些迷你擲彈將在停下時爆炸。
 午夜飛掠 
將你的 盾牌 當作 投射物 擲出，其會於飛行至最大距離時 迴旋 。此技能在 盾牌 飛行途中會被夜殞之擁取代。以夜殞之擁破壞 冰晶 或接住 迴旋 的 盾牌 會無視此技能的冷卻時間。
 集束陷阱 
投擲一個在 觸發 時會發射大量小型炸彈 投射物 的 陷阱 。炸彈會在延遲後或被 引爆 時爆炸。陷阱與炸彈在爆炸時皆會以破片 穿刺 敵人。
 輔助寶石 /4 
 分裂 
輔助 投射物 技能，使 投射物 分裂 。
 罪的哀嘆 
輔助可發射 投射物 的技能。當最初的 投射物 擊中 冰凍 的目標時，被輔助的技能的 投射物 必定會 分裂 ，但被輔助的技能本身不會累積 冰凍 。
 博弈射擊 
輔助發射 投射物 、非以地面為目標的技能。來自被輔助的技能的 投射物 會隨機 分裂 、 連鎖 或 穿透 。
 炸裂撤離 
輔助可使你進入 潛行 狀態的技能，使其在進入該狀態時於你腳下投擲一枚 引爆 炸彈 投射物 。
 物品 詞綴 /2 
 名稱 等級 Pre/Suf Description Weight 
 狩獵之 45 後綴 投射物 分裂 時有 (25 — 50) %機率發射1個額外投射物 marksman 1
 default 0
 狩獵之 75 後綴 投射物 分裂 時有 (51 — 100) %機率發射1個額外投射物 marksman 1
 default 0
 其他 詞綴 /2 
 名稱 等級 Domain Pre/Suf Description Weight 
 分岔之 1 Jewel 後綴 投射物 分裂 時有 (10 — 15) %機率發射1個額外投射物 dexjewel 1
 default 0
 分岔之 1 Jewel 後綴 範圍內核心天賦也會賦予 投射物 分裂 時有 (5 — 7) %機率發射1個額外投射物 dex_radius_jewel 1
 default 0
 物品 /3 
 雙生鏈錘 物理 傷害: 8-18 
 暴擊 率: 10% 
 每秒攻擊次數: 1.4 
 武器範圍: 1.3 
 需求: 等級 20 , 30 力量 , 14 智慧 
 暴擊擊中會二分 
 符鍛短弓 物理 傷害: 44-81 
 暴擊 率: 5% 
 每秒攻擊次數: 1.4 
 需求: 等級 55 , 97 敏捷 
 投射物 分裂 時有 50 %機率發射1個額外投射物
 雄鹿魔偶 堆疊數量: 1 / 10 
 僅限: 1 
 頭部 : 投射物 有 15 %機率會 分裂 
 權杖 : 處於你 存在範圍 中的 友方 造成 1 至 40 額外 攻擊 閃電 傷害
 命定 :
 頭部 : 投射物 分裂 時有 25 %機率發射1個額外投射物
 權杖 : 變形 期間增加 40 % 攻擊 傷害
 傳奇 /2 
 弓 戒指 
 蛇巢 珍珠戒指 
 戒指
 需求: 等級 32 
 增加 (7 — 10) %施法速度
 增加 (20 — 30) % 法術 傷害
 增加 (10 — 15) %施法速度
 左手戒指欄位： 法術 的 投射物 無法 連鎖 
 左手戒指欄位： 法術 的 投射物 會 分裂 
 右手戒指欄位： 法術 的 投射物 + 1 次 連鎖 
 右手戒指欄位： 法術 的 投射物 無法 分裂 
 法術 的 投射物 無法 穿透 
 裂舌 狂熱者之弓 
 弓
 需求: 等級 39 , 70 敏捷 
 附加 (40 — 48) 至 (65 — 72) 物理 傷害
 +(4 — 6) % 暴擊 率
 以 (5 — 8) % 物理 傷害 偷取 生命
 以 (4 — 7) % 物理 傷害 偷取 魔力
 箭矢會 分裂 
 箭矢 分裂 後會 穿透 所有目標
 Passive /3 
 可適應攻擊 
 液態情感 : 忌妒 , 罪惡 , 忌妒 
 若你過去8秒內造成一次 投射物 攻擊 擊中 ， 近戰 打擊 範圍 +0.4 公尺
 如果你在過去8秒內以 近戰 擊中 ，則 投射物 有 25 %機率 分裂 
 分裂射擊 
 液態情感 : 怒意 , 恐懼 , 偏執 
 投射物 分裂 時有 75 %機率發射1個額外投射物
 突擊火花 
 Genesis: 腰帶 
 被生育的物品有 10 %機率為歧路腰帶
 永恆珠寶 Passive /2 
 遠目獻祭 
 不朽恨意 : Ulaman 
 投射物 將會隨機進行下列其中一個行為：
•額外 分裂 一次
•額外 連鎖 一次
•從地形額外 連鎖 一次
•無法與地形碰撞
 骸骨削切 
 每有10貢禮，投射物 分裂 時有 10 %機率發射一個額外投射物
 Edit 
 Wikis Content is available under CC BY-NC-SA 3.0 unless otherwise noted.
 Sites
 poedb.tw 
 tlidb.com 
 poe2db.tw 
 paldb.cc 
 News
 GGG Tracker 
 Concurrent Players 
 About Site
 Privacy 
 Patreon 
 Community
 編年史 Discord 
 /u/chuanhsing 
 Copyright &copy; 2014-2026 流亡2編年史.
```

## English

```text
SupportGemFork "> 
 Fork 
 Support 
 Projectile 
 Tier: 3 (Item Level 33) 
 Category : Fork 
 Cost Multiplier: 110% 
 Support Requirements : +5 Dex 
 Supports Projectile Skills, making their Projectiles Fork .
 Projectiles from Supported Skills Fork 
 Projectiles from Supported Skills deal
 30 % less Damage after Forking 
 terrain arrow attachment chance reduction +% [100] 
 Place into a Skill's Support Gem socket in the Skills Panel to apply its effects to that Skill. You cannot have multiple Support Gems of the same Category socketed within one Skill.
 Show hidden stats 
 Skill Gems /4 
 Tier Gems 
 1 Lightning Arrow , Charged Slash 
 5 Ember Fusillade , Cobra Lash 
 7 Whirling Blades 
 13 Eye of Winter 
 From /1
 Uncut Support Gem (Level 3) 
 Level Effect /1 
 Acronym
 Projectile , Fork 
 Id
 ForkSupport
 BaseType 
 Fork
 Class 
 Support Gems 
 ItemType
 Metadata/Items/Gems/SupportGemFork
 Version history /6 
 Version Changes 
 1.0.0 - Frost Darts : Now has Forks 1 Additional Time (previously Forks 2 Additional Times).
 - *(NEW)* The Implicit Modifier on Forked Spear and Pronged Spear is now Final Strikes can be performed twice in succession. This does not affect existing items.
 0.5.2 * Fixed a bug where Aldur's Legacy could not be socketed into the Runeseeker's Call Unique Runic Fork.
 0.5.0 * Stag Idol now has a limit of 1. It now grants Projectiles have 15% chance to Fork when socketed in Helmets (previously 50% increased Thorns Critical Hit Chance). The Bonded Modifier for Helmets now grants 30% chance for an additional Projectile when Forking (previously Thorns Damage has 40% chance to ignore Enemy Armour).
 0.4.0 - Forked Spear now has 1.55 Attacks per second (previously 1.6), and now deals 13-38 damage (previously 17-32).
 0.2.0e * Mana Tempest can now be used with all spells, and has been changed to cause empowered spells to split to additional targets instead of chaining or forking.
 * Fixed a bug where Whirlwind Lance just skedaddled when supported by Fork .
 0.2.0 - Fork now causes Projectiles from Supported Skills to deal 30% less Damage after Forking (previously 50%).
 - Fork now causes Projectiles from Supported Skills to deal 30% less Damage after Forking (previously 50%).
 Supported Gem /92 
 Molten Blast Gouge molten rock from the ground and fling it at the target. The Projectile explodes on collision, damaging enemies and scattering shrapnel in a cone behind it.
 Ancestral Cry Perform a Warcry using Glory gained by Igniting enemies to turn you into an embodiment of Kaom. While embodying Kaom, you Trigger Volcanic Steps while travelling, Melee Strikes and Slams you use are Ancestrally Boosted , and your Melee Strikes Trigger Volcanic Eruption.
 Ancestral Cry
 Volcanic Steps
 Volcanic Eruption
 Lightning Arrow Fire a charged arrow at the target. On hitting an enemy or wall, the arrow will fire Chaining Lightning beams at nearby enemies.
 Lightning Spear Throw a single copy of your spear. When it hits an enemy it bursts, firing secondary lightning bolt Projectiles at multiple other enemies within a large area around it. Consumes a Frenzy Charge if possible to cause the main spear to split into multiple copies on impact, each of which then bursts.
 Glacial Lance Throw a single Piercing lance that leaves icy fragments in its wake. The fragments Chill nearby enemies. Consumes a Frenzy Charge if possible to cause the glacial fragments created by the first Projectile to explode outwards after a short duration, peppering enemies with shrapnel.
 Spiral Volley Load your Bow with a volley of enchanted arrows and fire them in a circle as you spin forward, firing directly at targets if possible. Consumes Frenzy Charges to cause the arrows to deal more damage and Chain to other targets. Each target can only be Hit once.
 Detonating Arrow Channel to charge up before firing off a burning arrow. At maximum stages, the arrow will create a Detonating explosion at the end of its flight.
 Poisonburst Arrow Fire a virulent arrow that creates a burst of Poison on hit, affecting all enemies in an area.
 Toxic Growth Fire a rain of Toxic Pustules into the air. The Pustules deal damage on impact, then Detonate after a delay. They can also be Poisoned , causing them to Detonate faster and more violently.
 Stormcaller Arrow Fire an arrow that embeds where it lands for a short duration. At the end of the duration, a Lightning Bolt strikes the arrow, disintegrating it and damaging enemies, with a high chance to Shock . Shocking any enemy with the Bolt also applies Shock to all enemies near the impact.
 Snipe Channel to charge up your bow before releasing a powerful shot. Releasing with Perfect Timing causes the arrow to explode on impact and Consume Freeze on directly Hitting . Consuming Freeze enhances the explosion.
 Gas Arrow Fire a noxious arrow at the ground, creating a cloud of flammable gas that inflicts Necrotic Poison on enemies within it. The cloud will detonate if hit by a Detonator Skill, creating a fiery blast.
 Twister Whip up a twister with a flick of your Spear . The twister moves forward erratically, Blinding and repeatedly Hitting enemies within. If a twister touches a Whirlwind from your other skills, it Consumes the Whirlwind to create additional twisters that deal more damage. Passing over Elemental Ground Surfaces or Consuming an elemental Whirlwind will grant twisters extra damage of that element.
 Explosive Spear Hurl a single payload Spear that pierces through enemies and lodges in terrain where it lands. The Spear will explode at the end of its Detonation Time or if Detonated . Consumes a Frenzy Charge if you have one to explode immediately, dealing more damage in a cross-shaped area and creating Ignited Ground .
 Shockchain Arrow Fire a Lightning -charged arrow that homes in on enemies afflicted by Lightning Ailments . Hitting such an enemy will cause your arrow to release a damaging shockwave and Chain towards nearby targets, with those Chaining Hits also releasing a shockwave. After the final Chain , the arrow lodges into the ground as a Lightning Rod. Consumes Shock from enemies it Hits , but not Electrocution .
 Ice Shot Fire an icy arrow that sprays a cone of ice shards when it hits a target.
 Whirlwind Lance Throw a Spear with enough force to kick up a Whirlwind where it lands, Slowing enemies and Blinding them in its area of effect. Entering the Whirlwind collapses it, dealing damage and causing Knockback . Consumes a Frenzy Charge if possible to create the Whirlwind with one more than its normal maximum number of stages.
 Spear of Solaris Build Glory by inflicting Freeze , Shock or Ignite on enemies. When you have maximum Glory you may call forth the Azmeri goddess Solaris, jumping backwards and throwing your Spear in the air. On landing the spear deals heavy damage in an area, then calls a divine skybeam that pulses periodically and creates expanding Ignited Ground . Modifiers to number of Projectiles fired do not apply to this skill.
 Storm Lance Throw an electrified Spear that lodges in the ground and periodically zaps nearby enemies with Lightning bolts. If the Spear is Detonated by another Skill, it immediately unleashes a volley of bolts and expires. Consumes a Frenzy Charge if possible to fire bolts more frequently for a shorter duration, automatically Detonate at the end of its duration, and create Shocked Ground on Detonation.
 Firebolt Launch a fiery Projectile towards a target. The Projectile explodes on impact, damaging foes in a small area.
 Spark Launch a spray of sparking Projectiles that travel erratically along the ground until they hit an enemy or expire. Consumes a Cold Infusion if possible to fire many sparks in a circle.
 Spark Launch a spray of sparking Projectiles that travel erratically along the ground until they hit an enemy or expire. Consumes a Cold Infusion if possible to fire many sparks in a circle.
 Arc An arc of Lightning stretches from the caster to a targeted enemy and Chains on to other nearby enemies. Consumes a Lightning Infusion if possible to deal more damage and Chain further.
 Ball Lightning Fire a slow-moving Projectile that moves through enemies. The Projectile itself does not Hit enemies, but repeatedly discharges bolts of Lightning at nearby enemies. Consumes a Fire Infusion if possible to slow down over time, create Ignited Ground as it travels, and explode dealing Fire damage in an Area after it dissipates.
 Essence Drain Fire a Projectile that applies a powerful Chaos damage over time debuff to enemies it hits.
 Frostbolt Fire a slow-moving Piercing Projectile that is effective at Chilling enemies and explodes on colliding with terrain.
 Skeletal Sniper Activate to summon long-ranged, Reviving Skeletal Snipers that can fire a gas arrow on Command .
 Skeletal Sniper Minion
 Command: {0} 
 Gas Arrow
 Skeletal Frost Mage Activate to summon Reviving Skeletal Frost Mages that can envelop your Minions in an icy shield on Command .
 Skeletal Frost Mage Minion
 Command: {0} 
 Ice Bomb
 Skeletal Arsonist Activate to summon bomb-throwing, Reviving Skeletal Arsonists that can detonate other Minions on Command .
 Skeletal Arsonist Minion
 Command: {0} 
 Explosive Demise
 Soulrend Fire a Piercing Projectile that seeks out enemies. Enemies hit are inflicted with a Debuff that deals Chaos damage over time for a short duration. Removes Decay on the enemy to do massively increased Damage
 Eye of Winter Fire a single Eye Projectile which does not Hit enemies. The Eye constantly releases damaging shard Projectiles in a spiral as it flies. If the Eye passes over an Elemental Ground Surface or Orb , it will take on that surface's effect causing shards to deal more damage of the corresponding Type .
 Chaos Bolt Fire a burst of Chaos energy at the target.
 Coiling Bolts Simultaneously fires a Physical Projectile and a Chaos Projectile at the target. These projectiles Chain through any number of Cursed targets.
 Bonestorm Channel to conjure a swarm of bone spikes in the air, then release to fire them at enemies and explode. Shrapnel Impales enemies Hit , causing subsequent Attack Hits against those targets to deal extra damage. Consumes your Power Charges to cause much larger explosions.
 Fireball Launch a large ball of Fire which explodes on impact. The explosion Consumes a Fire Infusion if possible to launch a ring of smaller firebolts.
 Freezing Shards Launch icy Projectiles in a sweeping arc. Multiple Projectiles can hit the same enemy.
 Ember Fusillade Conjure a blazing Ember that hovers above you. After a short duration, the Ember launches at an enemy, dealing Fire damage in an area on impact and prioritising the last enemy targeted. Recasting this spell resets the duration for all active Embers. Multiple Embers fired in the same Fusillade will attempt to target different enemies. Consumes a Lightning Infusion if possible to cause the entire Fusillade to create beams that Chain to enemies.
 Ember Fusillade Conjure a blazing Ember that hovers above you. After a short duration, the Ember launches at an enemy, dealing Fire damage in an area on impact and prioritising the last enemy targeted. Recasting this spell resets the duration for all active Embers. Multiple Embers fired in the same Fusillade will attempt to target different enemies. Consumes a Lightning Infusion if possible to cause the entire Fusillade to create beams that Chain to enemies.
 Frost Darts Conjures a number of icy Projectiles that launch towards the target. Projectiles that Hit a Chilled or Frozen target create chunks of ice that deal additional damage on impacting the ground. Consumes a Cold Infusion if possible to cause each Projectile to lodge into the enemy then explode.
 Falling Thunder Suffuse your Quarterstaff with electrical energy, then Slam the ground to deal damage in a large cone in front of you. Consumes your Power Charges to fire Lightning Projectiles forwards from the impact.
 Rolling Magma Shapeshift into a Wyvern and lob a ball of magma that deals area damage as it hits the ground. The skill Chains , bouncing forward to deal damage multiple times. Impacts on Molten Fissures or Volcanos will activate them as though they were Slammed .
 Azmerian Wolf Summons an ancient Reviving Azmerian Wolf that can howl, calling to spirits convening an Eternal Hunt on Command . It Maims when attacking foes, and can lunge to bite and inflict Bleeding , or howl to inspire nearby allies. Azmerian Wolf can be Buffed by Lunar Blessing.
 Azmerian Wolf
 Command: {0} 
 Mist Raven Summons a mysterious undamageable Mist Raven that can be Commanded to dive at target location, crashing through an otherworldly mirror and damaging enemies in an area. The raven grants you a Frenzy Charge for each enemy it Culls .
 Mist Raven
 Command: {0} 
 Mirror Breaker
 Siege Ballista Deploy a Ballista Totem that fires bolts skyward, to explode a short time after landing.
 Siege Ballista
 Artillery
 Volcano Uplift a volcano from the earth, damaging enemies standing on it and releasing a spray of molten Projectiles . While the volcano persists, Slamming it will cause another Projectile spray. Channelling this Skill for longer makes the initial eruption more violent, but does not affect subsequent Projectile sprays.
 Explosive Grenade Fire a bouncing Grenade that unleashes a devastating fiery blast when its fuse expires.
 Flash Grenade Fire a bouncing Grenade that unleashes a Blinding , Stunning explosion when its fuse expires.
 Gas Grenade Fire a bouncing Grenade that causes a burst of Poison gas when its fuse expires, damaging enemies and leaving behind a growing gas cloud that inflicts Necrotic Poison on enemies within it. Detonator skills will cause the cloud to explode in a fiery blast.
 Oil Grenade Fire a bouncing Grenade that bursts in a spray of Oil when the fuse expires or when it impacts an Enemy, dealing minimal damage but covering the ground and nearby enemies in Oil . Oil created this way can be Ignited by Detonator Skills or Ignited Ground .
 Voltaic Grenade Fire a bouncing Grenade that discharges an Electrocuting Lightning blast when its fuse expires, causing all Lightning Hits against enemies to contribute to Electrocution buildup for a duration.
 Staggering Palm Dash to an enemy and Strike them, instantly Heavily Stunning enemies which are Primed for Stun and performing additional dashing Strikes to other Primed targets in range if your first target was Stunned . Heavy Stunning an enemy with this Skill grants you a Buff that causes your Quarterstaff Attacks to also fire Projectiles for a short duration. Heavy Stunning additional enemies adds to the Buff 's duration.
 Staggering Palm
 Projectile
 Phantasmal Arrow Fires an arrow that embeds where it lands for a short duration. At the end of the duration, the arrow explodes in spectral flame, turning it to ashes and damaging enemies, with a high chance to Ignite . Igniting any enemy with the Explosion also applies Ignite to enemies within range.
 High Velocity Rounds Load your Crossbow with Piercing bolts that apply Riven Armour to enemies with Fully Broken Armour , causing any Hits against those enemies to deal extra damage.
 Load High Velocity Rounds
 High Velocity Rounds
 Fragmentation Rounds Load your Crossbow with Piercing bolts that fragment in flight. Bolts that hit a Frozen enemy Consume the Freeze and cause an explosion of shrapnel. Bolts that hit an Ice Crystal cause it to explode. These fragments can Merge .
 Load Fragmentation Rounds
 Fragmentation Rounds
 Armour Piercing Rounds Load your Crossbow with a clip of bolts that can be fired rapidly and Break enemy Armour . Using this Skill again Reloads the clip.
 Load Armour Piercing Rounds
 Armour Piercing Rounds
 Explosive Shot Load your Crossbow with flaming bolts that explode on impact. The explosion will cause any Grenades in its area of effect to also explode.
 Load Explosive Shot
 Explosive Shot
 Incendiary Shot Load your Crossbow with flaming bolts that fragment in flight, damaging and Igniting enemies on hit and in a small cone behind their final target. These fragments can Merge .
 Load Incendiary Shot
 Incendiary Shot
 Rapid Shot Load your Crossbow with a large clip of heated bolts. Heat builds up on your Crossbow as you fire them. Other Skills can Consume Heat for extra benefits. Using this Skill again Reloads the clip.
 Load Rapid Shot
 Rapid Shot
 Glacial Bolt Load your Crossbow with icy bolts that create two walls of Ice Crystals at the end of their flight.
 Load Glacial Bolt
 Glacial Bolt
 Permafrost Bolts Load your Crossbow with icy bolts that fragment in flight, damaging enemies on hit and in a small cone behind their final target. The icy coating on the bolts makes them extremely potent at Freezing enemies. These fragments can Merge .
 Load Permafrost Bolts
 Permafrost Bolts
 Ice Shards Load your Crossbow with a clip of icy bolts that rapidly fire at the ground, leaving a shard of ice at the impact location that arms after a duration. After arming, the ice shards explode when enemies step on them, dealing more damage the longer they have been armed, up to a maximum. Using this Skill again Reloads the clip.
 Load Ice Shards
 Ice Shards
 Plasma Blast Load your Crossbow with unstable bolts that require a lengthy charging period to fire but deal devastating damage, Pierce through enemies, and explode upon hitting terrain. Additional Projectiles are fired in a spread, unlike other Crossbow Skills.
 Load Plasma Blast
 Plasma Blast
 Shockburst Shards Load your Crossbow with charged bolts that fragment in flight, releasing damaging pulses upon Hitting an enemy affected by a Lightning Ailment . These fragments can Merge .
 Load Shockburst Shards
 Shockburst Shards
 Galvanic Rounds Load your Crossbow with a clip of charged bolts which emit Chaining Lightning beams when they Hit enemies. Using this Skill again Reloads the clip.
 Load Galvanic Rounds
 Galvanic Rounds
 Spear Throw Hurl your Spear with force. Consumes a Frenzy Charge if you have one to cause the Spear to explode at the end of its flight.
 Bow Shot Fire an arrow with your Bow.
 Crossbow Shot Fire a bolt from your crossbow.
 Crossbow Shot
 Basic Bolt
 Elemental Expression Create a fiery explosion, an arcing bolt of lightning, or an icy wave of projectiles. The chance for an explosion is proportional to your Strength , for a bolt proportional to your Dexterity , and for a wave proportional to your Intelligence .
 Ruzhan, the Blazing Sword Summon Ruzhan, an invulnerable Flame Djinn Minion , to do your bidding. Ruzhan emerges to Strike enemies with his greatsword whenever you use a damaging Skill, and casts devastating Fire Spells when Commanded to do so.
 Ruzhan, the Blazing Sword
 Command: {0} 
 Ruzhan's Gambit Command: {0} 
 Ruzhan's Gambit
 Ruzhan's Fury Command: {0} 
 Ruzhan's Fury
 Kelari, the Tainted Sands Summon Kelari, an invulnerable Sand Djinn Minion , to do your bidding. Kelari will only act when you Command him to do so. Kelari delivers swift Hits with massive Critical Hit potential.
 Kelari, the Tainted Sands
 Command: {0} 
 Ancestral Spirits This skill is Triggered each time you summon a Totem , summoning an Ancestral Spirit Minion to fight for you. If the Totem dies then the Ancestral Spirit triggered by it's summoning will die too.
 Oil Barrage Shapeshift into a Wyvern and spit Oil at enemies, creating Oil Ground where the Projectiles land. Consumes Power Charges if possible to instead Channel a sustained barrage of electrified Oil that does not create Oil Ground . Projectiles are fired in sequence, allowing multiple Projectiles to Hit the same target.
 Lightless Stalker Summons an immortal Lightless Stalker Minion which puts enemies it Hits under the Watcher's Gaze. Killing those enemies, or Hitting them if Rare or Unique , Triggers Foul Eye to summon a temporary Minions .
 Charged Slash Slash in front of you, dealing Shocking Hits . If used from Ready Stance , instead perform a spinning slash that creates Chainin
```
