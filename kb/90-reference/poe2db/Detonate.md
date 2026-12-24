# 引爆 / Detonate

> 來源 https://poe2db.tw/tw/Detonate · 擷取 2026-12-24T04:03:48.829Z

**說明:** 觸發大範圍內你已放置的陷阱，使其依照你放置的順序依序引爆。若你在潛行狀態下使用此技能，所有引爆皆視同伏擊，且此技能會消耗你的黑暗，將其傷害加成賦予陷阱。

**Description:** Trigger your placed Traps within a large area, causing them to detonate in the order in which you placed them. If you use this Skill from Stealth, all of the detonations count as Ambushing, and this Skill spends your Darkness to grant its damage bonus to the Traps. 

## 繁中內容

```text
SkillGemDetonate "> 
 引爆 
 法術 
 陷阱 , 引爆器 
 階級: 9 
 等級: (9 — 20) 
 消耗: (9 — 19) 魔力 
 施放時間: 0.50 秒 
 需求: 等級 (31 — 90) , (32 — 86) 敏捷 , (32 — 86) 智慧 
 需求: 陷阱 
 觸發 大範圍內你已放置的 陷阱 ，使其依照你放置的順序依序引爆。若你在 潛行 狀態下使用此技能，所有引爆皆視同 伏擊 ，且此技能會消耗你的 黑暗 ，將其傷害加成賦予 陷阱 。
 沒有插槽
 觸發的 陷阱 擁有 (8 — 30) %更多範圍效果
 觸發 範圍為 5.5 公尺
 base deal no damage [1] 
 base skill can ambush [1] 
 can perform skill while moving [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 來自品質的額外效果： 
 觸發的 陷阱 擁有 (0 — 10) %更多範圍效果
 觸發的 陷阱 造成 (0 — 10) %更多傷害 
 可以在技能面板管理技能。
 Detonate
 Show hidden stats 
 來自 /1
 未切割的技能寶石（等級 9） 
 Level Effect /32 
 等級 Requires 等級 智慧 敏捷 魔力 觸發的 陷阱 擁有{0}%更多範圍效果 
 9 31 32 32 9 8 
 10 36 37 37 10 10 
 11 41 41 41 11 12 
 12 46 46 46 12 14 
 13 52 51 51 12 16 
 14 58 57 57 13 18 
 15 64 62 62 14 20 
 16 66 64 64 15 22 
 17 72 70 70 16 24 
 18 78 75 75 17 26 
 19 84 80 80 18 28 
 20 90 86 86 19 30 
 21 20 32 
 22 21 34 
 23 23 36 
 24 24 38 
 25 25 40 
 26 26 42 
 27 28 44 
 28 29 46 
 29 31 48 
 30 32 50 
 31 34 52 
 32 35 54 
 33 37 56 
 34 38 58 
 35 40 60 
 36 42 62 
 37 44 64 
 38 46 66 
 39 48 68 
 40 50 70 
 關鍵字
 觸發 , 潛行 , 黑暗 , 伏擊 
 Id
 Detonate
 BaseType 
 引爆
 Class 
 技能寶石 
 TargetTypes
 地面, 
 Type
 Detonator, 法術
 ItemType
 Metadata/Items/Gems/SkillGemDetonate
 ActiveSkillsCode
 detonate
 Version history /12 
 版本 Changes 
 1.0.1 * 重新武裝的陷阱現在在觸發時一律會立即爆炸，而不會在與其他陷阱同時觸發時套用陷阱依序引爆機制。由潛伏者「 伊澤洛的原型 」技能引起的重新武裝為此改動的例外。
 * 集束陷阱：炸彈投射物現在可以立即引爆，無需等待短暫延遲。
 * 引爆：現在會觸發目標位置大範圍內的陷阱，而非你所有的陷阱。它現在也屬於法術。
 * 新增核心天賦「 爆破專家 」，賦予「增加 40% 陷阱暴擊傷害加成」與「減少 15% 陷阱引爆時間」。
 * 位於「 爆破專家 」前方的小型天賦點現在賦予「減少 10% 陷阱引爆時間」（原為陷阱冷卻恢復速度）。
 * 「 伊澤洛的原型 」技能不再與以其他方式觸發的陷阱共用引爆序列。
 * 當遭遇戰完成時，探險炸藥引爆器的放置按鈕現在會被移除。
 1.0.0C * 修正要塞地圖中的探險引爆器可能生成在無法抵達之地形中的問題。
 1.0.0 - 全新技能： 引爆 ：
 - 集束擲彈 ：現在擁有「獲得 10% 傷害的冰冷傷害」及「獲得 10% 傷害的閃電傷害」（原為減少 40% 引爆時間）。
 - 活體引爆 ：現在擁有 20% 更多範圍效果（原為 +0.4 公尺半徑）。
 - 新增了全新的昇華天賦「 共享教誨 」，賦予幻夢者之徑技能，讓你移動到你的黯焰看守者所在位置，並引爆你留下的軀體。你或你的看守者的近戰擊中會賦予對方黯焰之訓，每層使攻擊獲得額外混沌傷害。
 - 毒霧在接觸到被點燃的敵人時不再引爆。
 - 毒素領域 ：劇毒膿包爆炸現在於寶石等級 13-20 時造成 89-138% 傷害（原為 84-119%）。待在領域內時的生命回復現在為每秒 52.87-81.67 生命（原為 27.27-41.67）。膿包爆炸也已調整，讓提升寶石等級時的成長更加平順。先前膿包加速引爆所需的每級中毒傷害，可能導致玩家因膿包引爆過慢而放棄升級毒素領域。雖然這種情況仍可能發生，但已大幅改善。
 - 毒素植栽 ：現在發射 4 個膿包（原為 5 個），上限為 12 個（原為 5 個）。魔力消耗現在為 16-64（原為 24-98）。膿包爆炸現在於寶石等級 5-20 時造成 45-93% 攻擊傷害（原為 46-100%）。品質現在賦予施加的中毒擁有 0-20% 更多幅度（原為發射 +0-1 個膿包及上限 +0-1 個膿包）。膿包爆炸已調整，讓提升寶石等級時的成長更加平順。先前膿包加速引爆所需的每級中毒傷害，可能導致玩家因膿包引爆過慢而放棄升級毒素植栽。雖然這種情況仍可能發生，但已大幅改善。
 - 雷暴彈藥 ：現在被弧形射擊（例如電能彈藥的連鎖）擊中時可被引爆。爆炸現在於寶石等級 9-20 時造成 267-632% 攻擊傷害（原為 222-470%），且被引爆器引爆時擁有 30% 更多傷害。現在為第 11 階技能（原為第 9 階）。
 - 震地 ：不再擁有「增加 100% 其創造的碎裂地面幅度」。震地的碎裂地面爆發前的延遲，現在為引爆時間而非技能效果持續時間。震地不再受限於無法在現有區域上創造碎裂地面。現在擁有 100% 的基礎攻擊速度（原為 75%），且擁有 0.2 秒的附加攻擊時間。
 - 骷髏縱火者 ：因號令技能「爆炸之亡」效果而爆炸的召喚物，現在視為引爆器。
 - 風暴之槍 ：狂怒球充能版本現在於寶石等級 5-20 時造成 36-102% 攻擊傷害（原為 36-91%），引爆現在造成 189-531% 攻擊傷害（原為 185-405%）。
 - 鮮血之捷 ：不再摧毀被其引爆的敵人屍體。現在於寶石等級 4-20 時賦予「增加 10-29% 你施加的流血幅度」，且不再賦予「43-59% 機率使流血加劇」。
 - 長引線 I 與 II：不再擁有「被輔助技能的擲彈在引爆時間結束前無法爆炸」的限制。這意味著你可以提前引爆擲彈以獲得額外傷害。
 - 劇毒孢子 ：膿包爆炸現在於寶石等級 1-20 時造成 38-110% 攻擊傷害（原為 38-119%）。現在擁有 1 秒冷卻時間（原為 0.1 秒）。膿包爆炸已調整，讓提升寶石等級時的成長更加平順。先前膿包加速引爆所需的每級中毒傷害，可能導致玩家因膿包引爆過慢而放棄升級劇毒孢子輔助。雖然這種情況仍可能發生，但已大幅改善。
 - 修正了迴響的戰吼無法引爆碎地重擊尖刺的問題。
 - 修正了魯兹安的烙印無法被部分引爆器技能引爆的問題。
 0.5.2 * 修正了一個導致「戰爭使者」的昇華天賦「戰爭呼喚者的咆哮」有時可能無限次引爆同一具屍體的錯誤。
 0.5.0 * 新增21 種卡爾葛技能，可透過遺物製作：意志轉換、意志斷片、苦澀衰亡、傳導符文、活體引爆、永恆行軍、爆炸轉化、往昔碎片、霜火新星、恐怖之柱、空無披甲、地脈、維里西姆強化、駁斥、卡爾葛遺物、推斥波動、符文緩衝、三曲爆發、維里西姆顯化與伏打電盾。
 * 「 堅韌之吼 」：現在每引爆一個盾牆，只會消耗一層堅韌之吼，並在每個盾牆區段周圍產生一次衝擊波。單次盾牆產生的堅韌戰吼衝擊波無法多次擊中同一敵人。盾護衝擊波現在盾牌每有15 點護甲，則提供5-7 點附加物理傷害（原為6-8）。
 * 「 風暴凝聚 」：現在以完美時機衝刺命中時，可引爆風暴之鐘，在寶石等級13-20 時，造成相當於攻擊傷害的564-869% 的震波傷害。現在在風暴震波經過後留下感電地面，而非在完美衝刺時。風暴衝擊波的半徑為3.2 公尺。完美時機震波現在每次使用技能只能命中敵人一次。完美時機不再對風暴之鐘以外的技能所創造的物體造成衝擊波。震波上限現為50。品質現在可使完美時機判定延長0-20%，而非每次使用額外提供0-8 次震波。
 * 修正了一個導致「吞噬」與「閃電躍移」能夠吞噬或引爆某些不應被影響的屍體的問題。
 0.4.0 * 「 咒術枯萎 」現在每次施放最多可引爆10次（原為3次）。
 * 「 毒素領域 」現在在技能等級13–20時每秒回復54–82生命（原為27–41）。膿包爆炸的機制現在在各技能間一致，膿包具有15秒的基底引爆時間，並可透過對膿包施加中毒來加速引爆，造成更為劇烈的爆炸。
 0.3.0b * 「雷霆跳躍」的說明已修正，不再錯誤標示為僅能引爆長槍技能。與其他引爆類技能相同，它能引爆任何可被引爆的效果。
 0.3.0 - 新增敏捷技能寶石 — 劇毒領域：在你周圍的地面上創造一片毒花區域。當你身處其中時，你的技能消耗提高，並會回復生命；你的投射物攻擊會附著一顆毒玉，該毒玉可以被中毒。毒玉會在持續一段時間後，或當累積足夠的中毒時引爆，在其周圍造成傷害並施加中毒效果。
 - 碎地重擊 ：品質現在會使每個尖刺的擊中傷害提高0–6%，而非+0–3最大尖刺。引爆現在也會觸發現有的尖刺。
 - 寒霜爆 ：在寶石等級1時現在造成7–11冰冷傷害（原為16–23），在寶石等級20時提升至238–538（原為467–701）。現在冷卻時間為6秒（原為3.5），並且現在有4秒的引爆時間，而非3秒持續時間後爆炸。現在冰緩敵人時視同造成300%更多傷害，並且現在施加元素曝曬而非冰冷曝曬。最初施加20%元素曝曬，每次脈衝額外+2%，最高達50%。品質現在提供+0–10%更多最大元素曝曬效果（原為0–20%增加冰冷曝曬效果）。
 - 毒氣擲彈 ：不再具有停止彈跳時立即引爆的特殊行為。它現在會嚴格依照與其他擲彈相同的引爆時間。
 - 雷霆跳躍 ：品質現在提供0–30%機率在長矛引爆時留下感電地面，而非+0–0.5公尺震波半徑。
 - 雷霆跳躍 ：描述已更新，現在會提及它會引爆長鋒技能。
 - 修正了一個錯誤：「滲漏」地圖頭目場景中的爆炸真菌在部分情況下無法引爆。
 0.2.1 * 遺落的礦工的死亡動畫不再於屍體上留下即將引爆的擲彈了。
 0.2.0e * 現在 盾牆 可以被戰吼和重擊引爆。
 0.2.0 現在「戰爭呼喚者的咆哮」昇華天賦會讓戰吼引爆屍體，造成相當於其生命的 25% 物理傷害，不再是「你在場的屍體在你施放戰嚎時引爆，造成相當於其生命的 25% 物理傷害」。此改動使戰嚎範圍影響屍體爆炸的半徑。
 「爆炸擲彈」的冷卻時間現在為 7 秒（原為 3 秒）。爆炸範圍現在為 2 至 2.4 公尺（寶石等級 1-20，原為 1.8-2.4 公尺）。引爆時間現在為 3 秒（原為 2.5 秒）。
 現在「咒術枯萎」只能引爆其持續時間已過半的詛咒。這代表詛咒若為永久持續，將無法引爆。若你裝備了「咒術枯萎」技能，詛咒球在持續時間過半時會有不同的視覺效果。該技能的爆炸半徑現在為 2 公尺（先前為 1.6 公尺），每次施放最多引爆 3 次（先前為 9 次）。
 「電流擲彈」的冷卻時間現在為 6 秒（原為 3 秒）。爆炸範圍現在為 2 至 2.4 公尺（寶石等級 1-20，原為 1.8-2.4 公尺）。引爆時間現在為 2.5 秒（原為 1.2 秒）。
 修正「長引線」輔助沒有防止擲彈被引爆的錯誤。
 0.1.1 * 修正當寶石被設定為使用你目前未啟動的武器套裝時，寒冰之捷依然會引爆碎裂的敵人的錯誤。
 Supported By /22 
 效率 I 階級: 1
 輔助任何擁有消耗的技能，使其使用所需的消耗減少。無法輔助保留 精魂 的技能。
 引爆 
 效率 II 階級: 4 (物品等級 45)
 輔助任何技能，使其使用消耗減少。無法輔助保留 精魂 的技能。
 引爆 
 活栓 階級: 2 (物品等級 16)
 輔助任何技能，使其的魔力消耗轉換為消耗生命。無法輔助保留 精魂 的技能。
 引爆 
 阿特路伊的出血 輔助任何技能，使其一部分的魔力消耗轉換為消耗生命。被輔助的技能會 獲得 相當於部分生命消耗的額外 物理 傷害。無法輔助保留 精魂 的技能。
 引爆 
 烏特雷的出走 輔助擁有等級的技能，若被輔助的技能沒有搭配其他輔助寶石，則賦予其許多額外等級。
 引爆 
 烏特雷的徵兆 輔助可升級的技能，若被輔助的技能恰好搭配一顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 引爆 
 烏特雷的占卜術 輔助可升級的技能，若被輔助的技能恰好搭配兩顆其他輔助寶石，則賦予其額外等級。無法輔助無等級的技能。
 引爆 
 緩速強度 階級: 1
 輔助任何技能，使得施加的 緩速 效果更強。
 引爆 
 能量抑制 階級: 2 (物品等級 16)
 輔助由你自己使用或 觸發 的任何技能，若你擁有 能量球 ，則會使其造成更多傷害，但會防止其消耗 能量球 。無法輔助需要 能量球 才能使用的技能。
 引爆 
 疾速施法 I 階級: 1
 輔助 法術 ，使其施法速度加快。
 引爆 
 疾速施法 II 階級: 4 (物品等級 45)
 輔助 法術 ，使其施放得更快。
 引爆 
 變形疾速施法 階級: 5 (物品等級 55)
 輔助 法術 ，使你過去8秒每施展一個不同 法術 ，使其施放得更快。
 引爆 
 秘能波動 階級: 1
 輔助你自己施放的 法術 ，追蹤你施放法術所消耗的魔力。消耗足夠的魔力時，會獲得魔力回復和施法速度爆發。
 引爆 
 強力曝曬 階級: 2 (物品等級 16)
 輔助會對目標造成 曝曬 的技能，提高該施加 曝曬 的效果。
 引爆 
 細思施法 階級: 2 (物品等級 16)
 輔助會 擊中 目標和由自身施放的 法術 技能，犧牲施法速度來提高傷害。
 引爆 
 精神錯亂 階級: 4 (物品等級 45)
 輔助由自身使用、可造成傷害的技能。被輔助的技能會獲得一個等同於其魔力消耗的 能量護盾 消耗，並且造成更多非 異常狀態 的持續傷害。
 引爆 
 瀆神 階級: 1
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 引爆 
 全境瀆神 階級: 5 (物品等級 55)
 輔助由自身的技能。被輔助的技能在使用時會消耗一具 屍體 ，以造成更多 混沌 傷害。
 引爆 
 宣洩 已禁用，什麼都不會做。
 引爆 
 阿茲里的呼喚 [DNT-UNUSED] Supports Spells you use yourself which Hit targets. On Critical Hit with Supported Spells , Trigger Atziri's Storm at the location of the nearest target.
 引爆 
 緩行 階級: 3 (物品等級 33)
 輔助由你自身使用的技能，使周遭目標在使用技能時被略為 緩速 。
 引爆 
 欺詐者的碎片 輔助你所施放的非立即 法術 。被輔助的 法術 會觸發破碎仿身，創造一個會在你擁有足夠數量時施放該 法術 的破碎複製體。
 引爆 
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
SkillGemDetonate "> 
 Detonate 
 Spell 
 Trap , Detonator 
 Tier: 9 
 Level: (9 — 20) 
 Cost: (9 — 19) Mana 
 Cast Time: 0.50 sec 
 Requires: Level (31 — 90) , (32 — 86) Dex , (32 — 86) Int 
 Requires: Traps 
 Trigger your placed Traps within a large area, causing them to detonate in the order in which you placed them. If you use this Skill from Stealth , all of the detonations count as Ambushing , and this Skill spends your Darkness to grant its damage bonus to the Traps . 
 Has no Sockets
 Traps Triggered have (8 — 30) % more area of effect
 Trigger radius is 5.5 metres
 base deal no damage [1] 
 base skill can ambush [1] 
 can perform skill while moving [1] 
 movement speed +% final while performing action [-70] 
 movement speed acceleration +% per second while performing action [160] 
 movement speed while performing action locked duration % [50] 
 Additional Effects From Quality: 
 Traps Triggered have (0 — 10) % more area of effect
 Traps Triggered deal (0 — 10) % more damage 
 Skills can be managed in the Skills Panel.
 Show hidden stats 
 From /1
 Uncut Skill Gem (Level 9) 
 Level Effect /32 
 Level Requires Level Int Dex Mana Traps Triggered have {0}% more area of effect 
 9 31 32 32 9 8 
 10 36 37 37 10 10 
 11 41 41 41 11 12 
 12 46 46 46 12 14 
 13 52 51 51 12 16 
 14 58 57 57 13 18 
 15 64 62 62 14 20 
 16 66 64 64 15 22 
 17 72 70 70 16 24 
 18 78 75 75 17 26 
 19 84 80 80 18 28 
 20 90 86 86 19 30 
 21 20 32 
 22 21 34 
 23 23 36 
 24 24 38 
 25 25 40 
 26 26 42 
 27 28 44 
 28 29 46 
 29 31 48 
 30 32 50 
 31 34 52 
 32 35 54 
 33 37 56 
 34 38 58 
 35 40 60 
 36 42 62 
 37 44 64 
 38 46 66 
 39 48 68 
 40 50 70 
 Acronym
 Trigger , Stealth , Darkness , Ambushing 
 Id
 Detonate
 BaseType 
 Detonate
 Class 
 Skill Gems 
 TargetTypes
 Ground, 
 Type
 Detonator, Spell
 ItemType
 Metadata/Items/Gems/SkillGemDetonate
 ActiveSkillsCode
 detonate
 Version history /11 
 Version Changes 
 1.0.1 * Cluster Trap 's bomb projectiles can now be detonated immediately, rather than waiting until a short time before it can be detonated.
 * Detonate now triggers traps within a large radius of a target location, instead of all of your traps. It is also now a spell.
 1.0.0 - New Skill: Detonate .
 - Detonate Living : Now has 20% more Area of Effect (previously +0.4m to Radius).
 - Poison clouds no longer detonate when they are touching an ignited enemy.
 - Toxic Domain :Toxic Pustule explosion now deals 89-138% damage at Gem levels 13-20 (previously 84-119%). Life Regeneration while in the domain is now 52.87-81.67 life per second (previously 27.27—41.67).The Pustule Explosion has also been changed to allow for smoother progression when gaining gem levels. Previously the per level poison damage required for the pustules to detonate faster could result in players forgoing levelling up their Toxic Domain as pustules would take too long to Detonate. While this can still occur this has been significantly improved.
 - Toxic Growth :Now fires 4 Pustules (previously 5) with a limit of 12 (previously 5). Also now has a mana cost of 16-64 (previously 24-98). The Pustule Explosion now Deals 45-93% Attack Damage at gem levels 5-20 (previously 46-100%). Quality now grants 0-20% more magnitude of Poisons inflicted (Fires +0-1 Pustule and Limit +0-1 Pustule). The Pustule Explosion has been changed to allow for smoother progression when gaining gem levels. Previously the per level poison damage required for the pustules to detonate faster could result in players forgoing levelling up their Toxic Growth as pustules would take too long to Detonate. While this can still occur this has been significantly improved.
 - Stormblast Bolts :Can now be detonated if they are hit by an arcing shot, such as when chained to from Galvanic Rounds. Explosions now deal 267-632% Attack Damage at gem levels 9-20 (previously 222-470%), and now deal 30% more Damage when detonated by a Detonator. Is now a Tier 11 Skill (previously Tier 9).
 - Long Fuse I and II:No longer has the condition that Grenades from Supported Skills cannot explode before the end of their Detonation Time. This means you can detonate them early for bonus damage.
 - Poison Spores :The Pustule Explosion now Deals 38-110% Attack Damage at gem levels 1-20 (previously 38-119%). Now has a Cooldown of 1 second (previously 0.1 second). The Pustule Explosion has been changed to allow for smoother progression when gaining gem levels. Previously the per level poison damage required for the pustules to detonate faster could result in players forgoing levelling up their Poison Spores support as pustules would take too long to Detonate. While this can still occur this has been significantly improved.
 - Fixed a bug where Ruzhan's Brand couldn't be detonated by some Detonator skills
 0.5.0 * Added 21 Kalguuran Skills that can be crafted from Remnants: Animus Exchange, Animus Splinters, Bitter Dead, Conductive Runes, Detonate Living, Eternal March, Explosive Transmutation, Fragments of the Past, Frostflame Nova, Grim Pillars, Hollow Shell, Leylines, Powered by Verisium, Refutation, Remnants of Kalguur, Repulsion, Runic Reprieve, Skyfall, Triskelion Cascade, Verisium Manifestations, and Voltaic Barrier.
 * Fortifying Cry : Now only consumes one stack when you detonate a shield wall to create a shockwave around each shield wall segment. Fortifying Cry Shockwaves from a single Shield Wall cannot hit the same enemy multiple times. Shield Wave now deals 5 to 7 Added Physical Damage per 15 Armour on Shield (previously 6 to 8).
 * Added 21 Kalguuran Skills that can be crafted from Remnants: Animus Exchange, Animus Splinters, Bitter Dead, Conductive Runes, Detonate Living, Eternal March, Explosive Transmutation, Fragments of the Past, Frostflame Nova, Grim Pillars, Hollow Shell, Leylines, Powered by Verisium, Rain of Blades, Refutation, Remnants of Kalguur, Repulsion, Runic Reprieve, Skyfall, Triskelion Cascade, Verisium Manifestations, Voltaic Barrier, and Wardbound Minions.
 0.4.0 - Toxic Domain: Now grants Regenerate 54-82 life per second at Gem levels 13-20 (previously 27-41). Pustule explosion mechanics are now consistent across skills, pustules have a base Detonation duration of 15 seconds which can be caused to Detonate faster by poisoning the pustules, resulting in a more violent explosion.
 0.3.0b * Thunderous Leap's description no longer inaccurately mentions that it only detonates spear skills. As with any detonator skill, it detonates anything that is capable of being detonated.
 0.3.0 - Added a new Dexterity Skill Gem — Toxic Domain: Create an area of Toxic Bloom on the ground around you. While in the Bloom, you have increased Skill costs, regenerate Life, and your Projectile Attacks attach a Toxic Pustule, which can be Poisoned, Pustules will Detonate after a duration or when enough Poison has been applied, dealing damage and applying Poison in an area around it.
 - Gas Grenade: No longer has special behaviour causing it to detonate as soon as it stops bouncing. Instead it strictly obeys its detonation time like other Grenades.
 - Updated the description for Thunderous Leap to mention that it Detonates Spear skills.
 0.2.0g * Faridun Plaguebringer's detonate dead skill has had its damage slightly lowered, and the visual effects improved.
 0.2.0e * Shield Wall can now be detonated by Warcries as well as Slams.
 0.2.0 - Detonate Dead now deals Physical Damage equal to 8.8-10.7% of Corpse's maximum Life at Gem levels 7-20 (previously 20% at all Gem levels), scaling further past Gem level 20. It also now deals 41 to 61 Fire Damage at gem level 7 (previously 28 to 43), scaling up to 139 to 208 Fire Damage at gem level 20 (previously 169 to 254).
 - Hexblast can now only detonate Curses for which at least 50% of the duration has expired. This means it can never explode Curses that have an infinite duration. Curse orbs will be visually different when 50% of the Curse duration has expired if you have Hexblast equipped. The Explosion radius of Hexblast has been increased to 2 metres (previously 1.6 metres), and it now has a maximum of 3 Explosions per cast (previously 9).
 - Fixed a bug where Long Fuse Support did not prevent grenades from being Detonated.
 0.1.1 * Reduced how far away Faridun Plaguebringers can use their Detonate Dead skill from. The telegraphing for this skill has been improved.
 * Improved the telegraphing for Azak Shamans' Detonate Dead skill.
 * Fixed a bug where enemies could cast detonate dead on players minions when the player was using the Sacrifice Gem.
 0.1.0d * Updated the description on Hexblast to clarify that it only detonates a single Curse per Enemy in its radius.
 Supported By /22 
 Efficiency I Tier: 1
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Detonate 
 Efficiency II Tier: 4 (Item Level 45)
 Supports any Skill with a cost, making it cost less to use. Cannot Support Skills which reserve Spirit .
 Detonate 
 Lifetap Tier: 2 (Item Level 16)
 Supports any Skill, turning its Mana cost into a Life cost. Cannot Support Skills which reserve Spirit .
 Detonate 
 Atalui's Bloodletting Supports any Skill, turning a portion of its Mana cost into a Life cost. Supported Skills also Gain a portion of their Life cost as extra Physical damage. Cannot Support Skills which reserve Spirit .
 Detonate 
 Uhtred's Exodus Supports Skills which have levels, granting them many additional levels as long as no other Support Gems are Supporting the Skill.
 Detonate 
 Uhtred's Omen Supports Skills which have levels, granting them many additional levels as long as exactly one other Support Gem is Supporting the Skill.
 Detonate 
 Uhtred's Augury Supports Skills which have levels, granting them many additional levels as long as exactly two other Support Gems are Supporting the Skill.
 Detonate 
 Slow Potency Tier: 1
 Supports any Skill, causing Slows it inflicts to be more powerful.
 Detonate 
 Charge Inhibitor Tier: 2 (Item Level 16)
 Supports any Skill you use or Trigger yourself, causing it to deal more Damage if you have a Charge but prevents it from consuming Charges . Cannot Support Skills which require Charges to be used.
 Detonate 
 Rapid Casting I Tier: 1
 Supports Spells , causing them to cast faster.
 Detonate 
 Rapid Casting II Tier: 4 (Item Level 45)
 Supports Spells , causing them to cast faster.
 Detonate 
 Shifting Rapid Casting Tier: 5 (Item Level 55)
 Supports Spells , causing them to cast faster for each different Spell you've cast in the last eight seconds.
 Detonate 
 Arcane Surge Tier: 1
 Supports Spells you cast yourself, tracking the mana you spend to cast them. Spending enough mana grants a burst of Mana Regeneration and Cast Speed.
 Detonate 
 Potent Exposure Tier: 2 (Item Level 16)
 Supports Skills which can inflict Exposure on targets, increasing the effect of that Exposure .
 Detonate 
 Considered Casting Tier: 2 (Item Level 16)
 Supports Spell Skills that Hit and you cast yourself, boosting damage at the cost of Cast Speed.
 Detonate 
 Derange Tier: 4 (Item Level 45)
 Supports Skills which you use yourself which can deal damage. Supported Skills gain an Energy Shield cost equal to their Mana cost, while also dealing more non- Ailment damage over time.
 Detonate 
 Profanity Tier: 1
 Supports Skills you use yourself. Supported Skills consume a Corpse on use, dealing more Chaos damage if they do.
 Detonate 
 Pervasive Profanity Tier: 5 (Item Level 55)
 Supports Skills you use yourself. Supported Skills consume a Corpse on use, dealing more Chaos damage if they do.
 Detonate 
 Catharsis Disabled, does nothing.
 Detonate 
 Atziri's Call [DNT-UNUSED] Supports Spells you use yourself which Hit targets. On Critical Hit with Supported Spells , Trigger Atziri's Storm at the location of the nearest target.
 Detonate 
 Reprieve Tier: 3 (Item Level 33)
 Supports Skills you use yourself, causing nearby targets to be briefly Slowed on Skill use.
 Detonate 
 Trickster's Shard Supports non-instant Spells you cast yourself. Supported Spells will Trigger Fragment Self, creating a Fractured Mimic which will cast that Spell if you get enough of them.
 Detonate 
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
 Disclaimers 
 Patreon 
 Community
 /u/chuanhsing 
 Copyright &copy; 2014-2026 PoE2DB.
```
