# 進逼地面 / Encroaching Ground

> 來源 https://poe2db.tw/tw/Encroaching_Ground · 擷取 2026-12-25T02:28:57.865Z

**說明:** 輔助能創造地表的技能，讓那些地面隨時間經過而擴大，直至達到大小限制。

**Description:** Supports Skills that create Ground Surfaces, causing those Surfaces to grow over time.

## 繁中內容

```text
SupportGemSuffuse "> 
 進逼地面 
 輔助 
 範圍效果 
 階級: 2 (物品等級 16) 
 類別 : 進逼地面 
 消耗加成: 110% 
 輔助需求 ： +5 智慧 
 輔助能創造地表的技能，讓那些地面隨時間經過而擴大，直至達到大小限制。
 由被輔助技能所創造的地面效果會每秒獲得 10 %更多範圍，至多 50 %
 將此寶石放入技能面板中的輔助寶石插槽，以將其效果套用至該技能。你無法在一個技能中同時插入多個同一類別的輔助寶石。
 Encroaching Ground
 Show hidden stats 
 技能寶石 /5 
 階級 寶石 
 1 震地 , 骷髏狙擊手 
 3 染疫齊射 
 7 毒氣箭矢 , 劇毒陷阱 
 9 黏油轟擊 , 雷刃聚導 
 13 風暴凝聚 , 日耀長矛 
 來自 /1
 未切割的輔助寶石（等級 2） 
 Level Effect /1 
 Id
 EncroachingGroundSupport
 BaseType 
 進逼地面
 Class 
 輔助寶石 
 ItemType
 Metadata/Items/Gem/SupportGemSuffuse
 Version history /1 
 版本 Changes 
 1.0.0 - 進逼地面 ：現在賦予每秒擁有 10% 更多半徑，上限最高 50%（原為每秒增加 20% 效果範圍，上限最高 100%）。
 Supported Gem /36 
 震地 猛擊地面，對一片區域造成傷害並留下會緩速敵人的 碎裂地面 。在其 引爆時間 結束後， 碎裂地面 將爆發強力的 餘震 。若生效中的地面已達到數量上限，則無法創造 碎裂地面 。
 踐踏 向前衝鋒劃開地面，每一步都會留下一塊 碎裂地面 。衝鋒結束後，一次巨大的跳躍 重擊 會對敵人造成傷害，並使附近所有 碎裂地面 爆炸，對站在上方的敵人造成傷害。此技能的速度會受到移動速度而不是 攻擊 速度影響。
 毒氣箭矢 向地面發射一支毒性箭矢，創造出一片可燃毒霧，對其中的敵人施加 壞死劇毒 。被任何 引爆 技能擊中時都會引爆毒霧，造成猛烈的火焰爆炸。
 爆炸長矛 投出一把彈頭 長矛 ，穿透敵人並刺入其落地的地形。 長矛 會在 引爆時間 結束或被 引爆 時爆炸。擁有 狂怒球 時會將其消耗以立即產生爆炸，在 X 型範圍內造成更多傷害，並製造 點燃地面 。
 刺骨寒冰 施展一次寒冰刺擊，對已經失衡的敵人造成額外效果。擊中 受招架 的目標時會 消耗 減益效果 ，引發寒冰爆炸並留下 冰緩地面 。
 日耀長矛 透過對敵人施加 冰凍 、 感電 或 點燃 來累積 榮耀 。當你達到最大 榮耀 時，可以呼喚阿茲莫里日耀女神，向後跳躍並將你的 長矛 擲向空中。長矛落地時會在區域內造成巨額傷害，隨後降下神聖天光，週期性脈動並創造出不斷擴散的 燃燒地面 。此技能不會受到 投射物 數量修正詞綴的影響。
 風暴之槍 投擲一支帶電的 長矛 ，其會插在地面上並週期性釋放 閃電 電流擊中附近的敵人。若此 長矛 被其他技能 引爆 ，則會立刻釋放一連串電流並隨即消散。在可能的情況下會消耗一個 狂怒球 ，使其在較短時間內更頻繁地射出電流，並在持續時間結束時自動引爆，於引爆時創造 感電地面 。
 冰霜新星 朝所有方向施展一道寒冰之潮，根據敵人與你的距離造成 擊退 。如果在寒冰彈 投射物 附近施放冰霜新星，則會改為從寒冰彈釋放，而非你身上。情況許可時，會 消耗 一道 冰冷 灌注 ，產生一塊 冰緩地面 。
 閃電傳送 如果一名敵人處於 撲殺 門檻內，則傳送至目標體內，使其發生劇烈爆炸；反之則為其施加 減益效果 ，使其在減益持續時間內若生命降至 撲殺 門檻時觸發同樣的效果。此技能也可以對天雷之珠的 投射物 使用。傳送時目標會被摧毀，且爆炸會對周圍的敵人造成 閃電 傷害。以敵人為目標時，該爆炸也會創造出 感電地面 。成功使用時會產生一道 閃電 灌注 。會對 撲殺 門檻內的敵人以醒目提示標註。
 燒毀 透過任何技能消耗魔力來獲得燃料，接著使用累積的燃料從手中喚出一道 火焰 洪流，對你前方的敵人施加 點燃 。若允許，會 消耗 一個 火焰 灌注 來同時產生 點燃地面 。使用此技能時無法獲得燃料。
 天雷之珠 發射一個緩慢移動、可穿越敵人的 投射物 。該 投射物 本身無法 擊中 敵人，但會不斷對附近敵人釋放 閃電 。情況許可時，會消耗 火焰 灌注 來造成持續緩速，在行進過程中產生 點燃地面 ，並在消散後爆炸，對一個區域造成 火焰 傷害。
 骷髏狙擊手 啟動以召喚遠距離攻擊的 復甦 骷髏狙擊手，可經由 號令 命其發射毒氣箭矢。
 骷髏狙擊手召喚物
 號令：{0} 
 毒氣箭矢
 骷髏風暴法師 啟動以召喚 復甦 的骷髏風暴法師，可經由 號令 命其對陣亡的骷髏所在處施放閃電風暴。
 骷髏風暴法師召喚物
 號令：{0} 
 死寂風暴
 凜冬裂片 召喚一枚懸浮在你頭頂的冰凍裂片，每次重新施放此法術都會使其變大。經過一小段時間後，裂片會朝一名敵人射出，優先鎖定最後指定為目標的敵人，並在撞擊時造成範圍 冰冷 傷害。裂片體積越大，撞擊的作用範圍就越大。若允許，會 消耗 一個 冰冷 灌注 以創造 冰緩地面 並 觸發 寒冰碎片 。冰凍裂片不會與敵人發生碰撞。
 凜冬裂片
 寒冰碎片
 分解 消耗一具 屍體 以創造出一片可燃毒霧，對其中的敵人施加 壞死劇毒 。 引爆 技能會引爆毒霧，造成猛烈的火焰爆炸。
 阿茲莫里巨狼 召喚一隻遠古的 復甦 阿茲莫里巨狼，被 號令 時將會嚎叫並呼喚魂靈開始永恆狩獵。其攻擊時將會 癱瘓 目標，且可以猛撲撕咬以施加 流血 ，或嚎叫並啟發周遭友方。
 阿茲莫里巨狼
 號令：{0} 
 奉獻 在你周圍創造一片 奉獻地面 。
 裂地刃落 將你的刀刃插入地面，對周遭敵人造成傷害並釋放出多道裂隙，裂隙的尾端會 觸發 埋藏之刃。 引導 結束後，所有埋藏之刃會爆炸。額外 引導 一次攻擊時間會使埋藏之刃進入蓄能狀態，使其爆炸造成更高傷害並擁有更大範圍。從 血腥姿態 或 沙戮姿態 下使用此技能時，會在埋藏之刃周遭創造多個 血池 或是沙盤，在直到你結束 引導 前持續對周遭敵人造成傷害。
 裂地刃落
 埋藏之刃
 暴怒 變形成 巨熊型態 並向前猛襲，在奔跑過程中 重擊 地面。 引導 會在短暫時間後結束，但可以透過消耗 盛怒 延長。
 毒氣擲彈 發射一顆會在引信燃燒完畢時爆發 毒性 氣體的彈跳 擲彈 ，對敵人造成傷害並留下不斷擴大的毒霧，對其中的敵人施加 壞死劇毒 。 引爆 技能會使毒霧引發猛烈的火焰爆炸。
 燃油擲彈 發射一顆彈跳 擲彈 ，在引信燃盡或撞擊敵人時爆發出 油 ，造成少量傷害，但 油 會覆蓋在 地面 和附近的敵人身上。透過此方式製造的油可以被 引爆器 技能或 點燃地面 點燃 。
 寒冰軌跡 向後方跳躍並以你的長杖擊碎地面以呼喚 冰晶 ，在周圍創造出可由你和敵人傷害的 冰緩地面 。 冰晶 遭摧毀時會產生寒冰爆炸。這個技能可以在使用其他技能時使用。
 分解 消耗一具 屍體 以創造出一片可燃毒霧，對其中的敵人施加 壞死劇毒 。 引爆 技能會引爆毒霧，造成猛烈的火焰爆炸。
 最終幻象．納維拉 召喚納維拉，一名聽從你的號令的無敵水之巨靈 召喚物 。納維拉僅會在你對她發出 號令 時行動，以 法術 為你和你的 友方 降下恢復性的賜福。
 最終幻象．納維拉
 號令：{0} 
 風暴凝聚 向後翻身並 引導 ，為你的 細杖 注入 閃電 。釋放時會朝目標位置衝刺，對沿途敵人造成傷害。在 完美時機 釋放時，會施展由 閃電 輔助的衝刺，並從你衝刺穿過的敵人身上釋放震波。 完美時機 的衝刺也會在擊中時引爆風暴之鐘，產生造成更多傷害且範圍更大的震波，並在其後方留下 感電地面 。此技能無法受到 先祖強化 。
 靈現奔竄 呼喚靈鹿之魂，令其向前躍動。每一隻靈鹿在著地時都會釋放傷害性的震波，且任何行進至最大可行近距離的靈鹿都會留下 感電地面 。
 黏油轟擊 變形 成 飛龍型態 並對敵人噴吐 油 ，在 投射物 著地的位置造成 油滑地面 。 如果可以，則會消耗一顆 暴擊球 來改為 引導 連續但不會造成的 油滑地面 通電 油 。 投射物 會以一連串的形式發射，使複數 投射物 能 擊中 同一目標。
 火焰吐息 變形 成 飛龍型態 並飛向高空，以一道火焰吐息燃盡敵人。會在短暫時間後結束 引導 ，但可以透過消耗 盛怒 延長。如果可以，則會消耗一顆 暴擊球 來 賦能 技能， 獲得 額外 閃電 傷害並減少消耗 盛怒 的速度。
 荊棘叢 啟動時，儲存你造成的一部分 物理 攻擊 傷害。施放 法術 會使用儲存的傷害並創造一片 荊棘地面 並對移動的敵人造成 法術 傷害。
 恐怖之柱 消耗 符文保護 以使傷害性 冰晶 之槍從你周遭的地面破土而出。這些長槍可以被破壞，造成一陣 冰冷 傷害的爆炸。
 雷刃聚導 以你的 劍 傳導 閃電 ，在你周遭呼喚一道奔騰的 新星 ，並留下 感電地面 。
 劇毒陷阱 投擲一個 觸發 時會噴出 毒性 氣體的 陷阱 。毒霧會於被 引爆 技能擊中時引爆，造成猛烈的火焰爆炸。
 劇毒陷阱
 劇毒陷阱
 毒素釋放 當 陷阱 被 觸發 時釋放一朵 毒性 氣體雲霧。該毒霧若被 引爆 技能擊中時會發生引爆，造成劇烈的火焰爆炸。
 震盪陷阱 投擲一個 觸發 時會釋放一道強力衝擊波的 陷阱 ，造成顯著的 沉重暈眩 累積。被 擊中 的 冰凍 目標其冰霜外殼會碎裂並引爆；被 點燃 的目標會釋放出在碰撞時爆炸，並將 點燃 擴散 為 點燃地面 的 投射物 ；且範圍內的任何毒霧都會擴張。
 震盪陷阱
 震盪陷阱
 火焰行者 啟動期間，在拿瑪呼的榮耀庇佑下大步前行，每踏出一步都會留下一道 點燃地面 的軌跡。此技能施加的 點燃 能夠 擴散 。
 染疫齊射 向後跳躍並投擲多把飛刀，飛刀會刺入目標或地形並在短暫延遲後引爆。嵌入 中毒 敵人的飛刀會在同一區域創造毒霧，將該敵人身上效果最強的 中毒 以 壞死劇毒 的形式 擴散 。若毒霧被 引爆 技能擊中則將會引爆，產生火焰爆炸。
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
SupportGemSuffuse "> 
 Encroaching Ground 
 Support 
 AoE 
 Tier: 2 (Item Level 16) 
 Category : Encroaching Ground 
 Cost Multiplier: 110% 
 Support Requirements : +5 Int 
 Supports Skills that create Ground Surfaces, causing those Surfaces to grow over time.
 Ground Surfaces created by Supported Skills gain 10 % more Radius per second, up to a maximum of 50 %
 Place into a Skill's Support Gem socket in the Skills Panel to apply its effects to that Skill. You cannot have multiple Support Gems of the same Category socketed within one Skill.
 Show hidden stats 
 Skill Gems /5 
 Tier Gems 
 1 Earthquake , Skeletal Sniper 
 3 Pestilent Volley 
 7 Gas Arrow , Poison Trap 
 9 Oil Barrage , Blade Conduit 
 13 Gathering Storm , Spear of Solaris 
 From /1
 Uncut Support Gem (Level 2) 
 Level Effect /1 
 Id
 EncroachingGroundSupport
 BaseType 
 Encroaching Ground
 Class 
 Support Gems 
 ItemType
 Metadata/Items/Gem/SupportGemSuffuse
 Version history /1 
 Version Changes 
 1.0.0 - Encroaching Ground support: now grants 10% more radius per second up to a maximum of 50% (previously 20% increased area of effect up to a maximum of 100%).
 Supported Gem /36 
 Earthquake Smash the ground, dealing damage in an area and leaving behind Jagged Ground that slows enemies. The Jagged Ground erupts in a powerful Aftershock after its Detonation Time . Cannot create Jagged Ground if you already have the maximum number of active patches.
 Stampede Charge forward, cracking the earth and leaving a patch of Jagged Ground with every footstep. At the end of your charge, a massive leaping Slam damages enemies and causes all nearby patches of Jagged Ground to explode, damaging enemies standing on them. The speed of this Skill is affected by movement speed instead of Attack speed.
 Gas Arrow Fire a noxious arrow at the ground, creating a cloud of flammable gas that inflicts Necrotic Poison on enemies within it. The cloud will detonate if hit by a Detonator Skill, creating a fiery blast.
 Explosive Spear Hurl a single payload Spear that pierces through enemies and lodges in terrain where it lands. The Spear will explode at the end of its Detonation Time or if Detonated . Consumes a Frenzy Charge if you have one to explode immediately, dealing more damage in a cross-shaped area and creating Ignited Ground .
 Fangs of Frost Perform an icy stab that exploits enemies who are already off balance. Hitting a Parried target Consumes the Debuff to cause an explosion of frost and leave Chilled Ground .
 Spear of Solaris Build Glory by inflicting Freeze , Shock or Ignite on enemies. When you have maximum Glory you may call forth the Azmeri goddess Solaris, jumping backwards and throwing your Spear in the air. On landing the spear deals heavy damage in an area, then calls a divine skybeam that pulses periodically and creates expanding Ignited Ground . Modifiers to number of Projectiles fired do not apply to this skill.
 Storm Lance Throw an electrified Spear that lodges in the ground and periodically zaps nearby enemies with Lightning bolts. If the Spear is Detonated by another Skill, it immediately unleashes a volley of bolts and expires. Consumes a Frenzy Charge if possible to fire bolts more frequently for a shorter duration, automatically Detonate at the end of its duration, and create Shocked Ground on Detonation.
 Ice Nova Conjure a wave of ice in all directions, Knocking Back enemies based on how close they are to you. Casting Ice Nova targeting near a Frostbolt Projectile will cause it to originate from the Frostbolt instead of you. Consumes a Cold Infusion if possible to leave a patch of Chilled Ground .
 Lightning Warp Target an enemy to either teleport inside the target's body if they are under the Cull threshold, causing it to violently explode, or to apply a Debuff to them, which will cause the same effect if that enemy falls under the Cull threshold during its duration. Can also be used on Ball Lightning Projectiles . On teleport, the target is destroyed, and the explosion deals Lightning damage to surrounding enemies. If targeting an enemy, the explosion also creates Shocked Ground . Creates a Lightning Infusion on successful use. Highlights enemies that can be Culled .
 Incinerate Gain fuel by spending Mana on any Skill, then use the accumulated fuel to conjure a torrent of Fire from your hand, Igniting enemies in front of you. Consumes a Fire Infusion if possible to also create Ignited Ground . Cannot gain fuel while using this skill.
 Ball Lightning Fire a slow-moving Projectile that moves through enemies. The Projectile itself does not Hit enemies, but repeatedly discharges bolts of Lightning at nearby enemies. Consumes a Fire Infusion if possible to slow down over time, create Ignited Ground as it travels, and explode dealing Fire damage in an Area after it dissipates.
 Skeletal Sniper Activate to summon long-ranged, Reviving Skeletal Snipers that can fire a gas arrow on Command .
 Skeletal Sniper Minion
 Command: {0} 
 Gas Arrow
 Skeletal Storm Mage Activate to summon Reviving Skeletal Storm Mages that can call down a lightning strike on dead Skeletons on Command .
 Skeletal Storm Mage Minion
 Command: {0} 
 Death Storm
 Shard of Winter Conjure a Frozen Shard that hovers above you and grows each time you recast this spell. After a short duration, the Shard launches at an enemy, dealing Cold damage in an area on impact and prioritising the last enemy targeted. The area of the impact grows the larger the Shard becomes. Consumes a Cold Infusion if possible to create Chilled Ground and Trigger Ice Fragments . The Frozen Shard does not collide with enemies.
 Shard of Winter
 Ice Fragments
 Decompose Consume a Corpse to create a cloud of flammable gas that inflicts Necrotic Poison on enemies within it. Detonator Skills will explode the gas cloud, creating a fiery blast.
 Azmerian Wolf Summons an ancient Reviving Azmerian Wolf that can howl, calling to spirits convening an Eternal Hunt on Command . It Maims when attacking foes, and can lunge to bite and inflict Bleeding , or howl to inspire nearby allies. Azmerian Wolf can be Buffed by Lunar Blessing.
 Azmerian Wolf
 Command: {0} 
 Consecrate Create an area of Consecrated Ground around you.
 Blade Plunge Plunge your blade into the ground, damaging nearby targets and sending out multiple fissures that Trigger Buried Blade when they end. All Buried Blades explode after you finish Channelling . Channelling for an additional attack time primes the Buried Blades, causing their explosions to deal more damage in a larger area. Using this Skill from Blood Stance or Sand Stance creates Blood Pools or sand disks around the Buried Blades, damaging nearby enemies for as long as you hold the Skill.
 Blade Plunge
 Buried Blade
 Rampage Shapeshift into a Bear and charge forward, Slamming the ground as you run. Channelling ends after a short amount of time but can be prolonged by spending Rage .
 Gas Grenade Fire a bouncing Grenade that causes a burst of Poison gas when its fuse expires, damaging enemies and leaving behind a growing gas cloud that inflicts Necrotic Poison on enemies within it. Detonator skills will cause the cloud to explode in a fiery blast.
 Oil Grenade Fire a bouncing Grenade that bursts in a spray of Oil when the fuse expires or when it impacts an Enemy, dealing minimal damage but covering the ground and nearby enemies in Oil . Oil created this way can be Ignited by Detonator Skills or Ignited Ground .
 Frozen Locus Leap backward and crack the ground with your staff to call forth an Ice Crystal which can be damaged by you and enemies. If the Crystal is destroyed it causes an icy explosion. This skill can be used while using other skills.
 Decompose Consume a Corpse to create a cloud of flammable gas that inflicts Necrotic Poison on enemies within it. Detonator Skills will explode the gas cloud, creating a fiery blast.
 Navira, the Last Mirage Summon Navira, an invulnerable Water Djinn Minion to do your bidding. Navira will only act when you Command her to do so, bestowing restorative blessings upon you and your Allies with her Spells .
 Navira, the Last Mirage
 Command: {0} 
 Gathering Storm Flip backward and Channel to charge your Quarterstaff with Lightning . Releasing causes you to dash towards the target location, damaging enemies along the way. Releasing with Perfect Timing performs a Lightning -assisted dash that releases shockwaves from enemies you dash through. Perfectly Timed dash also explodes Tempest Bells on hit creating a shockwave that deals more damage and has a larger area, leaving Shocked Ground in its wake. This skill cannot be Ancestrally Boosted .
 Vivid Stampede Call upon Spirits of the Stag, sending them leaping forward. Each Stag releases a damaging shockwave each time it lands, and any Stags that travel the maximum possible distance also leave behind Shocked Ground .
 Oil Barrage Shapeshift into a Wyvern and spit Oil at enemies, creating Oil Ground where the Projectiles land. Consumes Power Charges if possible to instead Channel a sustained barrage of electrified Oil that does not create Oil Ground . Projectiles are fired in sequence, allowing multiple Projectiles to Hit the same target.
 Flame Breath Shapeshift into a Wyvern and take to the skies, immolating enemies with a jet of fire. Channelling ends after a short amount of time but can be prolonged by spending Rage . Consumes a Power Charge if possible to Empower the Skill, Gaining extra Lightning damage and spending Rage more slowly.
 Briarpatch While active, a portion of the Physical Attack damage you deal is stored. Casting a Spell uses the stored damage to create a patch of Thorny Ground that deals Spell damage to moving enemies.
 Grim Pillars Spend Runic Ward to cause damaging Ice-Crystal spears to erupt from the ground around you. These spears can be destroyed for an explosion of Cold damage.
 Blade Conduit Use your Sword as a conduit for Lightning , calling down a surging Nova around you, leaving behind Shocked Ground .
 Poison Trap Throw a Trap that spews Poisonous gas when Triggered . The cloud will explode if hit by a Detonator Skill, creating a fiery blast.
 Poison Trap
 Poison Trap
 Release Toxins Releases a cloud of Poisonous gas when a Trap is Triggered . The cloud will explode if hit by a Detonator Skill, creating a fiery blast.
 Concussive Trap Throw a Trap that emits a forceful blast wave when Triggered , causing significant Heavy Stun buildup. Frozen targets Hit have their icy coating shattered into an explosion, Ignited targets release Projectiles that explode and Spread the Ignite as Ignited Ground on impact, and any gas clouds in the area are expanded.
 Concussive Trap
 Concussive Trap
 Flamewalker While active, stride forth with the glorious aid of Ngamahu leaving a trail of Ignited Ground with every step. Ignites inflicted by this skill are able to Spread . 
 Pestilent Volley Jump back and throw multiple knives, which stick into their target or terrain and explode after a short delay. Knives lodged in a Poisoned enemy create a Gas Cloud in the same area, Spreading the strongest Poison affecting the enemy the knife lodged in as Necrotic Poison . The cloud will explode if hit by a Detonator Skill, creating a fiery blast.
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
