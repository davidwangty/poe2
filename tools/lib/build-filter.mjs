// Fetch official NeverSink PoE2 1.0 filters from GitHub and prepend
// custom build highlight overlays (one group of files per build guide).
import path from 'node:path';
import { ROOT, http, writeText } from './core.mjs';

const REPO_API = 'https://api.github.com/repos/NeverSinkDev/NeverSink-Filter-for-PoE2/contents';

const CLEAN_CAMPAIGN_WHITES = `
# [CLEAN-WHITES] 拓荒隱藏無用白裝 (僅保留：藥水/護符、有洞或有品質拆解裝、高價機會石白底、以及 Lv 1–3 開局裝)
Show
    Rarity == Normal
    Class == "Amulets" "Rings" "Belts"
    BaseType == "Heavy Belt" "Stellar Amulet" "Sapphire Ring" "Gold Ring" "Breach Ring" "Solar Amulet" "Amethyst Ring" "Unset Ring"
    SetFontSize 38
    SetTextColor 255 255 255 255
    SetBorderColor 250 204 21 240
    SetBackgroundColor 45 35 12 235
    MinimapIcon 2 Yellow Circle

Hide
    Rarity == Normal
    Quality == 0
    Sockets == 0
    AreaLevel >= 4
    AreaLevel <= 64
    Class == "Bows" "Quivers" "Body Armours" "Boots" "Gloves" "Helmets" "Wands" "Foci" "Tower Shields" "Targes" "Crest Shields" "Sceptres" "Staves" "Crossbows" "Spears" "Bucklers" "One Hand Maces" "Two Hand Maces" "Talismans" "Quarterstaves" "One Hand Swords" "Two Hand Swords" "Daggers" "Traps" "Amulets" "Rings" "Belts"
`;

/** 賣給雷霆大跳 (Thunderous Leap) 玩家的單手錘。+4 近戰技能等級只在物品等級 81 以上出現，權重 100，約 221 把稀有出 1 把 (PoE2DB One_Hand_Maces，2026-12-28)。tier = 未鑑定階級下限。 */
const maceSaleRule = (id, tier = 0) => `# [${id}] 稀有單手錘，物品等級 81 以上${tier ? `、未鑑定階級 ${tier} 以上` : ''}：鑑定看有沒有「全部近戰技能等級 +4」。金框 = 只拿去賣
Show
    Class == "One Hand Maces"
    Rarity Rare
    ItemLevel >= 81${tier ? `\n    UnidentifiedItemTier >= ${tier}` : ''}
    SetFontSize 42
    SetTextColor 255 255 255 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 113 63 18 255
    PlayAlertSound 2 220
    PlayEffect Yellow Temp
    MinimapIcon 1 Yellow Cross
`;

/** 滅世螺旋弓 T15 嚴格版：防具只在未鑑定階級夠高時才放回來，其餘交給 NeverSink。jewelTier = 戒指與項鍊、armourTier = 手套與鞋子、bodyTier = 胸甲與頭盔（null = 不放回） */
const dfStrictRules = ({ level, jewelTier, armourTier, bodyTier, maceTier }) => {
  const style = (size) => `    SetFontSize ${size}
    SetTextColor 255 255 255 255
    SetBorderColor 56 189 248 255
    SetBackgroundColor 12 74 110 255
    PlayAlertSound 2 220
    PlayEffect Cyan Temp
    MinimapIcon 1 Cyan Diamond`;
  const rare = (cls, ilvl, tier, evasion) => `Show
    Class == ${cls}
    Rarity Rare
    ItemLevel >= ${ilvl}
    UnidentifiedItemTier >= ${tier}${evasion ? '\n    BaseEvasion > 0\n    BaseArmour == 0\n    BaseEnergyShield == 0' : ''}
${style(42)}`;
  return `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 滅世螺旋弓潛伏者 (Doomfletch Spiral Volley Infiltrator)
# T15 嚴格版 — 本區塊置頂於 NeverSink 1.0 ${level} 之上
# 冰藍框 = 本流派會用到，或拿去賣給同流派玩家的東西
# ==============================================================================

# [DS-1] 流派傳奇基底（與 14 號相同）
Show
    Rarity Unique
    BaseType "Composite Bow" "Sacral Quiver" "Sanctuary Sword" "Ultimate Life Flask" "Heavy Belt" "Bloodstone Amulet" "Grand Regalia" "Explorer Armour" "Embroidered Gloves" "Mail Belt" "Utility Belt" "Silver Charm" "Thawing Charm" "Gargantuan Mana Flask" "Transcendent Mana Flask"
${style(45)}

# [DS-2] 稀有珠寶：1 格，全部撿起來鑑定
Show
    Class == "Jewels"
    Rarity Rare
    BaseType == "Emerald" "Ruby" "Sapphire"
${style(45)}

# [DS-3] 稀有戒指與項鍊：1 格，未鑑定階級 ${jewelTier} 以上加框，其餘照 NeverSink
${rare('"Rings" "Amulets"', 75, jewelTier, false)}

# [DS-4] 稀有純閃避手套與鞋子：未鑑定階級 ${armourTier} 以上
${rare('"Gloves"', 75, armourTier, true)}

${rare('"Boots"', 80, armourTier, true)}
${bodyTier ? `
# [DS-5] 稀有純閃避胸甲與頭盔：未鑑定階級 ${bodyTier} 以上
${rare('"Body Armours" "Helmets"', 80, bodyTier, true)}
` : ''}
${maceSaleRule('DS-6', maceTier)}
# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`;
};

const OVERLAYS = {
  campaign: {
    match: /2-semi-strict/i,
    out: 'filters/01-Pathfinder-Poison-Campaign.filter',
    stageTitle: '階段 1：第 1–6 章劇情拓荒 (NeverSink 1.0 Semi-Strict + 毒爆追獵者置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder)
# 階段 1：第 1–6 章劇情拓荒 — 本區塊置頂於 NeverSink 1.0 Semi-Strict 之上
# 綠色框 = 這個流派會用到的裝備（弓、箭袋、移速鞋、閃避防具、鍛鐵符文、傳奇）
# 其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [PF-1] 會用到的傳奇基底：瘟疫之指、裂舌、滅世、致命抽取、契機、希望之火、嗜血英雄
Show
    Rarity Unique
    BaseType "Gauze Wraps" "Zealot Bow" "Composite Bow" "Sacral Quiver" "Ultimate Life Flask" "Tribal Bow" "Staunching Charm"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 175 75 20 255
    PlayAlertSound 6 300
    PlayEffect Green
    MinimapIcon 0 Green Star

# [PF-2] 鍛鐵符文：插在弓上，增加物理傷害
Show
    BaseType "Iron Rune"
    SetFontSize 40
    SetTextColor 74 222 128 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 12 45 25 245
    PlayAlertSound 2 240
    PlayEffect Green
    MinimapIcon 1 Green Diamond

# [PF-3] 稀有弓：物理傷害比手上的高就換
Show
    Class == "Bows"
    Rarity Rare
    SetFontSize 42
    SetTextColor 74 222 128 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 10 38 22 245
    PlayAlertSound 2 200
    PlayEffect Green Temp
    MinimapIcon 1 Green Hexagon

# [PF-4] 魔法弓：看物理傷害
Show
    Class == "Bows"
    Rarity Magic
    BaseType "Dualstring Bow" "Twin Bow" "Gemini Bow" "Zealot Bow" "Warmonger Bow" "Obliterator Bow" "Artillery Bow" "Cavalry Bow" "Composite Bow" "Warden Bow" "Snakewood Shortbow" "Ironwood Shortbow" "Shortbow" "Recurve Bow" "Heavy Bow" "Warbow" "Greatbow"
    SetFontSize 37
    SetTextColor 165 243 190 255
    SetBorderColor 74 222 128 230
    SetBackgroundColor 10 30 18 225

# [PF-5] 箭袋：弓技能的傷害、攻擊速度。Lv 39 起找劇毒箭袋
Show
    Class == "Quivers"
    Rarity Rare
    SetFontSize 40
    SetTextColor 74 222 128 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 10 35 20 240
    PlayEffect Green Temp
    MinimapIcon 2 Green Hexagon

Show
    Class == "Quivers"
    Rarity Magic
    BaseType "Toxic Quiver" "Broadhead Quiver" "Volant Quiver" "Penetrating Quiver" "Serrated Quiver" "Primed Quiver"
    SetFontSize 35
    SetTextColor 165 243 190 255
    SetBorderColor 74 222 128 200
    SetBackgroundColor 10 28 18 215

# [PF-6] 鞋子：看移動速度
Show
    Class == "Boots"
    Rarity Rare
    SetFontSize 39
    SetTextColor 255 235 120 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 20 35 18 235

Show
    Class == "Boots"
    Rarity Magic
    BaseEvasion > 0
    AreaLevel <= 65
    SetFontSize 34
    SetTextColor 160 220 255 255
    SetBorderColor 74 222 128 180
    SetBackgroundColor 12 24 22 210

# [PF-7] 閃避或閃避混護盾的稀有防具
Show
    Class == "Body Armours" "Helmets" "Gloves"
    Rarity Rare
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 110 255
    SetBorderColor 74 222 128 240
    SetBackgroundColor 14 32 20 230

# [PF-8] 日耀項鍊（精魂）、紫晶戒指（混沌抗性）
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    BaseType "Solar Amulet" "Amethyst Ring"
    SetFontSize 39
    SetTextColor 250 204 21 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 35 28 10 235
    MinimapIcon 2 Yellow Circle
${CLEAN_CAMPAIGN_WHITES}
# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  earlyMaps: {
    match: /3-strict/i,
    out: 'filters/02-Pathfinder-Poison-EarlyMaps.filter',
    stageTitle: '階段 2：異界初期 T1–T10 (NeverSink 1.0 Strict + 毒爆追獵者置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder)
# 階段 2：異界初期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# 綠色框 = 這個流派會用到的裝備。弓和箭袋用傳奇，所以不標稀有弓
# ==============================================================================

# [PF-1] 會用到的傳奇基底：瘟疫之指、滅世、致命抽取、契機、希望之火、嗜血英雄
Show
    Rarity Unique
    BaseType "Gauze Wraps" "Composite Bow" "Sacral Quiver" "Ultimate Life Flask" "Tribal Bow" "Staunching Charm"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 175 75 20 255
    PlayAlertSound 6 300
    PlayEffect Green
    MinimapIcon 0 Green Star

# [PF-2] 綠寶石：你施加中毒的幅度、投射物傷害
Show
    Class == "Jewels"
    BaseType == "Emerald"
    Rarity <= Rare
    SetFontSize 40
    SetTextColor 74 222 128 255
    SetBorderColor 74 222 128 245
    SetBackgroundColor 10 35 20 235
    MinimapIcon 2 Green Diamond

# [PF-3] 閃避稀有防具：胸甲看精魂和生命，鞋子看移動速度（手套用瘟疫之指，不用撿）
Show
    Class == "Body Armours" "Helmets" "Boots"
    Rarity Rare
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 110 255
    SetBorderColor 74 222 128 240
    SetBackgroundColor 14 32 20 230

# [PF-4] 日耀項鍊（精魂）、紫晶戒指（攻擊附加物理傷害）、實用腰帶（護符欄）
Show
    Class == "Amulets" "Rings" "Belts"
    Rarity <= Rare
    BaseType "Solar Amulet" "Amethyst Ring" "Utility Belt"
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 35 28 10 240
    MinimapIcon 2 Yellow Circle

# [PF-5] 防具插的符文：肉體符文（生命）、鍛鐵符文（閃避）
Show
    BaseType "Body Rune" "Iron Rune"
    SetFontSize 38
    SetTextColor 74 222 128 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 12 42 22 240
    PlayAlertSound 2 220
    PlayEffect Green
    MinimapIcon 1 Green Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  endgame: {
    match: /4-very-strict/i,
    out: 'filters/03-Pathfinder-Poison-Endgame.filter',
    stageTitle: '階段 3：異界後期 T11–T15+ (NeverSink 1.0 Very-Strict + 毒爆追獵者置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder)
# 階段 3：異界後期 T11–T15+ — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# 綠色框 = 這個流派會用到的裝備。弓和箭袋用傳奇，所以不標稀有弓
# ==============================================================================

# [PF-1] 會用到的傳奇基底：瘟疫之指、滅世、致命抽取、契機、希望之火、嗜血英雄
Show
    Rarity Unique
    BaseType "Gauze Wraps" "Composite Bow" "Sacral Quiver" "Ultimate Life Flask" "Tribal Bow" "Staunching Charm"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 175 75 20 255
    PlayAlertSound 6 300
    PlayEffect Green
    MinimapIcon 0 Green Star

# [PF-2] 綠寶石：你施加中毒的幅度、投射物傷害
Show
    Class == "Jewels"
    BaseType == "Emerald"
    Rarity <= Rare
    ItemLevel >= 75
    SetFontSize 40
    SetTextColor 74 222 128 255
    SetBorderColor 74 222 128 245
    SetBackgroundColor 10 35 20 235
    MinimapIcon 2 Green Diamond

# [PF-3] 閃避稀有防具：胸甲看精魂和生命，鞋子看移動速度（手套用瘟疫之指，不用撿）
Show
    Class == "Body Armours" "Helmets" "Boots"
    Rarity Rare
    ItemLevel >= 80
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 110 255
    SetBorderColor 74 222 128 240
    SetBackgroundColor 14 32 20 230

# [PF-4] 日耀項鍊（精魂）、紫晶戒指（攻擊附加物理傷害）、實用腰帶（護符欄）
Show
    Class == "Amulets" "Rings" "Belts"
    Rarity <= Rare
    ItemLevel >= 80
    BaseType "Solar Amulet" "Amethyst Ring" "Utility Belt"
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 35 28 10 240
    MinimapIcon 2 Yellow Circle

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  infCampaign: {
    match: /2-semi-strict/i,
    out: 'filters/04-Infernalist-Minion-Campaign.filter',
    stageTitle: '階段 1：第 1–6 章劇情拓荒 (NeverSink 1.0 Semi-Strict + 獄火師召喚置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 召喚軍團 獄火師 (Minion Army Infernalist)
# 階段 1：第 1–6 章劇情 — 本區塊置頂於 NeverSink 1.0 Semi-Strict 之上
# 橘色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [INF-1] 會用到的傳奇基底：晨曦之擁（朝聖者法衣）、烏勒爾之骨（格子便鞋）、元素的庇護（錯綜紋章盾）、嗜血英雄、萌芽希望
Show
    Rarity Unique
    BaseType "Pilgrim Vestments" "Lattice Sandals" "Intricate Crest Shield" "Staunching Charm" "Thawing Charm"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 175 55 15 255
    PlayAlertSound 6 300
    PlayEffect Orange
    MinimapIcon 0 Orange Star

# [INF-2] 稀有權杖：看召喚物技能等級，和友方的額外攻擊火焰、冰冷、閃電傷害
Show
    Class == "Sceptres"
    Rarity Rare
    SetFontSize 43
    SetTextColor 251 146 60 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 48 20 10 245
    PlayAlertSound 2 220
    PlayEffect Orange Temp
    MinimapIcon 1 Orange Hexagon

# [INF-3] 白色和魔法的雜響權杖：100 精魂，多送 2 隻骷髏戰士
Show
    Class == "Sceptres"
    BaseType == "Rattling Sceptre"
    Rarity Normal Magic
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Hexagon

# [INF-4] 稀有腰帶：力量、生命、抗性
Show
    Class == "Belts"
    Rarity Rare
    SetFontSize 38
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235

# [INF-5] 稀有項鍊、能量護盾稀有頭盔：看召喚物技能等級
Show
    Class == "Amulets"
    Rarity Rare
    SetFontSize 42
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 1 Orange Circle

Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 41
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Hexagon

# [INF-6] 稀有鞋子（移動速度）、戒指（抗性）
Show
    Class == "Boots" "Rings"
    Rarity Rare
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Circle

Show
    Class == "Boots"
    Rarity Magic
    BaseEnergyShield > 0
    AreaLevel <= 65
    SetFontSize 34
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 185
    SetBackgroundColor 42 20 12 210

# [INF-7] 能量護盾稀有胸甲、手套、紋章盾：精魂、生命、抗性
Show
    Class == "Body Armours" "Gloves" "Crest Shields"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 38
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235

# [INF-8] 要插的魔偶和符文：巨熊魔偶、雄鹿魔偶，插權杖。Lv 12 傷害變 2 倍以上
Show
    BaseType "Bear Idol" "Stag Idol"
    SetFontSize 42
    SetTextColor 253 186 116 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 42 20 12 245
    PlayAlertSound 2 220
    PlayEffect Orange
    MinimapIcon 1 Orange Diamond

${CLEAN_CAMPAIGN_WHITES}
# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  infEarlyMaps: {
    match: /3-strict/i,
    out: 'filters/05-Infernalist-Minion-EarlyMaps.filter',
    stageTitle: '階段 2：輿圖初期 T1–T10 (NeverSink 1.0 Strict + 獄火師召喚置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 召喚軍團 獄火師 (Minion Army Infernalist)
# 階段 2：輿圖初期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# 橘色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [INF-1] 會用到的傳奇基底：烏勒爾之骨（格子便鞋）、元素的庇護（錯綜紋章盾）、嗜血英雄、萌芽希望
Show
    Rarity Unique
    BaseType "Lattice Sandals" "Intricate Crest Shield" "Staunching Charm" "Thawing Charm"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 175 55 15 255
    PlayAlertSound 6 300
    PlayEffect Orange
    MinimapIcon 0 Orange Star

# [INF-2] 稀有權杖：看召喚物技能等級，和友方的額外攻擊火焰、冰冷、閃電傷害
Show
    Class == "Sceptres"
    Rarity Rare
    SetFontSize 43
    SetTextColor 251 146 60 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 48 20 10 245
    PlayAlertSound 2 220
    PlayEffect Orange Temp
    MinimapIcon 1 Orange Hexagon

# [INF-3] 稀有項鍊，哪種底材都行：召喚物技能等級 +3
Show
    Class == "Amulets"
    Rarity Rare
    SetFontSize 42
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 1 Orange Circle

# [INF-4] 能量護盾稀有頭盔：召喚物技能等級 +2
Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 41
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Hexagon

# [INF-5] 能量護盾稀有胸甲：精魂 50 以上、生命、能量護盾
Show
    Class == "Body Armours"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Square

# [INF-6] 稀有戒指：召喚物傷害、召喚物的冷卻時間恢復率、生命、抗性。能量護盾稀有手套
Show
    Class == "Rings"
    Rarity Rare
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Circle

Show
    Class == "Gloves"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 38
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 235
    SetBackgroundColor 42 20 12 230

# [INF-7] 藍寶石：召喚物傷害、最大能量護盾
Show
    Class == "Jewels"
    BaseType == "Sapphire"
    Rarity <= Rare
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Triangle

# [INF-9] 稀有腰帶：召喚物技能的保留效用、生命、抗性
Show
    Class == "Belts"
    Rarity Rare
    SetFontSize 38
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235

# [INF-8] 要插的魔偶和符文：巨熊魔偶（權杖）、埃格林魔偶（頭盔）、高階肉體符文（胸甲）
Show
    BaseType "Bear Idol" "Idol of Egrin" "Greater Body Rune"
    SetFontSize 42
    SetTextColor 253 186 116 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 42 20 12 245
    PlayAlertSound 2 220
    PlayEffect Orange
    MinimapIcon 1 Orange Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  infEndgame: {
    match: /4-very-strict/i,
    out: 'filters/06-Infernalist-Minion-Endgame.filter',
    stageTitle: '階段 3：輿圖後期 T11–T15+ (NeverSink 1.0 Very-Strict + 獄火師召喚置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 召喚軍團 獄火師 (Minion Army Infernalist)
# 階段 3：輿圖後期 T11 以上 — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# 橘色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [INF-1] 會用到的傳奇基底：烏勒爾之骨（格子便鞋）、元素的庇護（錯綜紋章盾）、嗜血英雄、萌芽希望
Show
    Rarity Unique
    BaseType "Lattice Sandals" "Intricate Crest Shield" "Staunching Charm" "Thawing Charm"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 175 55 15 255
    PlayAlertSound 6 300
    PlayEffect Orange
    MinimapIcon 0 Orange Star

# [INF-2] 稀有權杖：看召喚物技能等級，和友方的額外攻擊火焰、冰冷、閃電傷害
Show
    Class == "Sceptres"
    Rarity Rare
    ItemLevel >= 78
    SetFontSize 43
    SetTextColor 251 146 60 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 48 20 10 245
    PlayAlertSound 2 220
    PlayEffect Orange Temp
    MinimapIcon 1 Orange Hexagon

# [INF-3] 稀有項鍊，哪種底材都行：召喚物技能等級 +3
Show
    Class == "Amulets"
    Rarity Rare
    ItemLevel >= 78
    SetFontSize 42
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 1 Orange Circle

# [INF-4] 能量護盾稀有頭盔：召喚物技能等級 +2
Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    ItemLevel >= 78
    SetFontSize 41
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Hexagon

# [INF-5] 能量護盾稀有胸甲：精魂 50 以上、生命、能量護盾
Show
    Class == "Body Armours"
    Rarity Rare
    BaseEnergyShield > 0
    ItemLevel >= 78
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Square

# [INF-6] 稀有戒指：召喚物傷害、召喚物的冷卻時間恢復率、生命、抗性。能量護盾稀有手套
Show
    Class == "Rings"
    Rarity Rare
    ItemLevel >= 78
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Circle

Show
    Class == "Gloves"
    Rarity Rare
    BaseEnergyShield > 0
    ItemLevel >= 78
    SetFontSize 38
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 235
    SetBackgroundColor 42 20 12 230

# [INF-7] 藍寶石：召喚物傷害、最大能量護盾
Show
    Class == "Jewels"
    BaseType == "Sapphire"
    Rarity <= Rare
    ItemLevel >= 75
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235
    MinimapIcon 2 Orange Triangle

# [INF-9] 稀有腰帶：召喚物技能的保留效用、生命、抗性
Show
    Class == "Belts"
    Rarity Rare
    ItemLevel >= 78
    SetFontSize 38
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 42 20 12 235

# [INF-8] 要插的魔偶和符文：巨熊魔偶（權杖）、埃格林魔偶（頭盔）、高階肉體符文（胸甲）
Show
    BaseType "Bear Idol" "Idol of Egrin" "Greater Body Rune"
    SetFontSize 42
    SetTextColor 253 186 116 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 42 20 12 245
    PlayAlertSound 2 220
    PlayEffect Orange
    MinimapIcon 1 Orange Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  shamanCampaign: {
    match: /2-semi-strict/i,
    out: 'filters/07-Shaman-Minion-Campaign.filter',
    stageTitle: '階段 1：第 1–6 章劇情拓荒 (NeverSink 1.0 Semi-Strict + 召喚軍團薩滿置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 召喚軍團 狂徒薩滿 (Minion Army Shaman)
# 階段 1：第 1–6 章劇情 — 本區塊置頂於 NeverSink 1.0 Semi-Strict 之上
# 青綠色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [SHM-1] 會用到的傳奇基底：晨曦之擁（朝聖者法衣）、烏勒爾之骨（格子便鞋）、寶石之源（雙層腰帶）
Show
    Rarity Unique
    BaseType "Pilgrim Vestments" "Lattice Sandals" "Double Belt"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 15 110 100 255
    PlayAlertSound 6 300
    PlayEffect Cyan
    MinimapIcon 0 Cyan Star

# [SHM-2] 稀有權杖：看召喚物技能等級，和友方的額外攻擊火焰、冰冷、閃電傷害
Show
    Class == "Sceptres"
    Rarity Rare
    SetFontSize 43
    SetTextColor 45 212 191 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 10 42 42 245
    PlayAlertSound 2 220
    PlayEffect Cyan Temp
    MinimapIcon 1 Cyan Hexagon

# [SHM-3] 白色和魔法的雜響權杖：100 精魂，多送 2 隻骷髏戰士
Show
    Class == "Sceptres"
    BaseType == "Rattling Sceptre"
    Rarity Normal Magic
    SetFontSize 40
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Hexagon

# [SHM-4] 腰帶：固定屬性有 2 個護符欄位的留著。Lv 22 點了神聖流向，每個空欄 +40 精魂
Show
    Class == "Belts"
    Rarity Magic Rare
    SetFontSize 41
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Diamond

# [SHM-5] 稀有項鍊、能量護盾稀有頭盔：看召喚物技能等級
Show
    Class == "Amulets"
    Rarity Rare
    SetFontSize 42
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 1 Cyan Circle

Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 41
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Hexagon

# [SHM-6] 稀有鞋子（移動速度）、戒指（抗性）
Show
    Class == "Boots" "Rings"
    Rarity Rare
    SetFontSize 40
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Circle

Show
    Class == "Boots"
    Rarity Magic
    BaseEnergyShield > 0
    AreaLevel <= 65
    SetFontSize 34
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 185
    SetBackgroundColor 10 34 36 210

# [SHM-7] 能量護盾稀有胸甲、手套、紋章盾：精魂、生命、抗性
Show
    Class == "Body Armours" "Gloves" "Crest Shields"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 38
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235

# [SHM-8] 要插的魔偶和符文：巨熊魔偶、雄鹿魔偶，插權杖。Lv 12 傷害變 2 倍以上
Show
    BaseType "Bear Idol" "Stag Idol"
    SetFontSize 42
    SetTextColor 153 246 228 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 10 34 36 245
    PlayAlertSound 2 220
    PlayEffect Cyan
    MinimapIcon 1 Cyan Diamond

${CLEAN_CAMPAIGN_WHITES}
# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  shamanEarlyMaps: {
    match: /3-strict/i,
    out: 'filters/08-Shaman-Minion-EarlyMaps.filter',
    stageTitle: '階段 2：輿圖初期 T1–T10 (NeverSink 1.0 Strict + 召喚軍團薩滿置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 召喚軍團 狂徒薩滿 (Minion Army Shaman)
# 階段 2：輿圖初期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# 青綠色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [SHM-1] 會用到的傳奇基底：烏勒爾之骨（格子便鞋）、寶石之源（雙層腰帶）、元素的庇護（錯綜紋章盾）
Show
    Rarity Unique
    BaseType "Lattice Sandals" "Double Belt" "Intricate Crest Shield"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 15 110 100 255
    PlayAlertSound 6 300
    PlayEffect Cyan
    MinimapIcon 0 Cyan Star

# [SHM-2] 稀有權杖：看召喚物技能等級，和友方的額外攻擊火焰、冰冷、閃電傷害
Show
    Class == "Sceptres"
    Rarity Rare
    SetFontSize 43
    SetTextColor 45 212 191 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 10 42 42 245
    PlayAlertSound 2 220
    PlayEffect Cyan Temp
    MinimapIcon 1 Cyan Hexagon

# [SHM-3] 稀有項鍊，哪種底材都行：召喚物技能等級 +3
Show
    Class == "Amulets"
    Rarity Rare
    SetFontSize 42
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 1 Cyan Circle

# [SHM-4] 能量護盾稀有頭盔：召喚物技能等級 +2
Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 41
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Hexagon

# [SHM-5] 能量護盾稀有胸甲：精魂 50 以上、生命、能量護盾
Show
    Class == "Body Armours"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 40
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Square

# [SHM-6] 稀有戒指：召喚物的冷卻時間恢復率、召喚物傷害、生命、抗性。能量護盾稀有手套
Show
    Class == "Rings"
    Rarity Rare
    SetFontSize 40
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Circle

Show
    Class == "Gloves"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 38
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 235
    SetBackgroundColor 10 34 36 230

# [SHM-7] 藍寶石：召喚物傷害、最大能量護盾
Show
    Class == "Jewels"
    BaseType == "Sapphire"
    Rarity <= Rare
    SetFontSize 40
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Triangle

# [SHM-8] 要插的魔偶和符文：巨熊魔偶（權杖）、埃格林魔偶（頭盔）、高階肉體符文（胸甲）
Show
    BaseType "Bear Idol" "Idol of Egrin" "Greater Body Rune"
    SetFontSize 42
    SetTextColor 153 246 228 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 10 34 36 245
    PlayAlertSound 2 220
    PlayEffect Cyan
    MinimapIcon 1 Cyan Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  shamanEndgame: {
    match: /4-very-strict/i,
    out: 'filters/09-Shaman-Minion-Endgame.filter',
    stageTitle: '階段 3：輿圖後期 T11–T15+ (NeverSink 1.0 Very-Strict + 召喚軍團薩滿置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 召喚軍團 狂徒薩滿 (Minion Army Shaman)
# 階段 3：輿圖後期 T11 以上 — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# 青綠色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [SHM-1] 會用到的傳奇基底：烏勒爾之骨（格子便鞋）、寶石之源（雙層腰帶）、元素的庇護（錯綜紋章盾）
Show
    Rarity Unique
    BaseType "Lattice Sandals" "Double Belt" "Intricate Crest Shield"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 15 110 100 255
    PlayAlertSound 6 300
    PlayEffect Cyan
    MinimapIcon 0 Cyan Star

# [SHM-2] 稀有權杖：看召喚物技能等級，和友方的額外攻擊火焰、冰冷、閃電傷害
Show
    Class == "Sceptres"
    Rarity Rare
    ItemLevel >= 78
    SetFontSize 43
    SetTextColor 45 212 191 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 10 42 42 245
    PlayAlertSound 2 220
    PlayEffect Cyan Temp
    MinimapIcon 1 Cyan Hexagon

# [SHM-3] 稀有項鍊，哪種底材都行：召喚物技能等級 +3
Show
    Class == "Amulets"
    Rarity Rare
    ItemLevel >= 78
    SetFontSize 42
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 1 Cyan Circle

# [SHM-4] 能量護盾稀有頭盔：召喚物技能等級 +2
Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    ItemLevel >= 78
    SetFontSize 41
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Hexagon

# [SHM-5] 能量護盾稀有胸甲：精魂 50 以上、生命、能量護盾
Show
    Class == "Body Armours"
    Rarity Rare
    BaseEnergyShield > 0
    ItemLevel >= 78
    SetFontSize 40
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Square

# [SHM-6] 稀有戒指：召喚物的冷卻時間恢復率、召喚物傷害、生命、抗性。能量護盾稀有手套
Show
    Class == "Rings"
    Rarity Rare
    ItemLevel >= 78
    SetFontSize 40
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Circle

Show
    Class == "Gloves"
    Rarity Rare
    BaseEnergyShield > 0
    ItemLevel >= 78
    SetFontSize 38
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 235
    SetBackgroundColor 10 34 36 230

# [SHM-7] 藍寶石：召喚物傷害、最大能量護盾
Show
    Class == "Jewels"
    BaseType == "Sapphire"
    Rarity <= Rare
    ItemLevel >= 75
    SetFontSize 40
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Triangle

# [SHM-8] 要插的魔偶和符文：巨熊魔偶（權杖）、埃格林魔偶（頭盔）、高階肉體符文（胸甲）
Show
    BaseType "Bear Idol" "Idol of Egrin" "Greater Body Rune"
    SetFontSize 42
    SetTextColor 153 246 228 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 10 34 36 245
    PlayAlertSound 2 220
    PlayEffect Cyan
    MinimapIcon 1 Cyan Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  // ============================================================================
  // 暗影刺客・潛伏者破片穿刺飛鏢陷阱 (Shadow Infiltrator Shrapnel & Dart Trap)
  // 幽影紫框 RGB 168 85 247 — 專門高亮陷阱武器、副手匕首、EV/ES 雙防、精魂項鍊、紫晶戒與核心傳奇
  // ============================================================================
  infiltratorCampaign: {
    match: /2-semi-strict/i,
    out: 'filters/10-Infiltrator-Trap-Campaign.filter',
    stageTitle: '階段 1：第 1–6 章劇情拓荒 (NeverSink 1.0 Semi-Strict + 潛伏者陷阱置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 陷阱潛伏者 (Trap Infiltrator)
# 階段 1：第 1–6 章劇情拓荒 — 本區塊置頂於 NeverSink 1.0 Semi-Strict 之上
# 紫色框 = 這個流派會用到的裝備（陷阱、匕首、閃避和能量護盾防具、移速鞋、鍛鐵符文、傳奇）
# 其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [INF-1] 會用到的傳奇基底：嗜血英雄（止血護符）、萌芽希望（解凍護符）、瑟絲可的湯匙（巫婆小刀）
Show
    Rarity Unique
    BaseType "Staunching Charm" "Thawing Charm" "Crone Knife"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 95 28 145 255
    PlayAlertSound 6 300
    PlayEffect Purple
    MinimapIcon 0 Purple Star

# [INF-2] 稀有陷阱：物理每秒傷害比手上的高就換
Show
    Class == "Traps"
    Rarity Rare
    SetFontSize 43
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 32 14 52 245
    PlayAlertSound 2 220
    PlayEffect Purple Temp
    MinimapIcon 1 Purple Hexagon

# [INF-3] 魔法陷阱：看物理傷害
Show
    Class == "Traps"
    Rarity Magic
    SetFontSize 37
    SetTextColor 233 213 255 255
    SetBorderColor 168 85 247 220
    SetBackgroundColor 24 12 38 225

# [INF-4] 稀有匕首：放武器組 II，用虛空匕首和暗影斗篷
Show
    Class == "Daggers"
    Rarity Rare
    AreaLevel <= 65
    SetFontSize 38
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 220
    SetBackgroundColor 26 12 42 230
    MinimapIcon 2 Purple Triangle

# [INF-5] 能量護盾稀有頭盔：看生命和抗性
Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 40
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 30 14 48 240
    PlayEffect Purple Temp
    MinimapIcon 2 Purple Hexagon

# [INF-6] 鞋子：看移動速度
Show
    Class == "Boots"
    Rarity Rare
    SetFontSize 39
    SetTextColor 255 235 120 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 32 18 46 235

Show
    Class == "Boots"
    Rarity Magic
    BaseEvasion > 0
    AreaLevel <= 65
    SetFontSize 34
    SetTextColor 190 220 255 255
    SetBorderColor 168 85 247 180
    SetBackgroundColor 22 14 36 210

# [INF-7] 閃避、能量護盾的稀有胸甲和手套
Show
    Class == "Body Armours" "Gloves"
    Rarity Rare
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 130 255
    SetBorderColor 168 85 247 235
    SetBackgroundColor 26 14 42 230

# [INF-8] 日耀項鍊（陷阱技能等級）、紫晶戒指（攻擊附加物理傷害）
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    BaseType "Solar Amulet" "Amethyst Ring"
    SetFontSize 39
    SetTextColor 250 204 21 255
    SetBorderColor 168 85 247 245
    SetBackgroundColor 38 22 48 235
    MinimapIcon 2 Yellow Circle

# [INF-9] 要插的符文：鍛鐵符文（陷阱的物理傷害）、肉體符文（生命）
Show
    BaseType "Iron Rune" "Body Rune"
    SetFontSize 38
    SetTextColor 216 180 254 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 30 14 48 240
    PlayAlertSound 2 220
    PlayEffect Purple
    MinimapIcon 1 Purple Diamond

${CLEAN_CAMPAIGN_WHITES}
# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  infiltratorEarlyMaps: {
    match: /3-strict/i,
    out: 'filters/11-Infiltrator-Trap-EarlyMaps.filter',
    stageTitle: '階段 2：異界初期 T1–T10 (NeverSink 1.0 Strict + 潛伏者陷阱置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 陷阱潛伏者 (Trap Infiltrator)
# 階段 2：異界初期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# 紫色框 = 這個流派會用到的裝備
# ==============================================================================

# [INF-1] 會用到的傳奇基底：嗜血英雄（止血護符）、萌芽希望（解凍護符）、瑟絲可的湯匙（巫婆小刀）
Show
    Rarity Unique
    BaseType "Staunching Charm" "Thawing Charm" "Crone Knife"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 95 28 145 255
    PlayAlertSound 6 300
    PlayEffect Purple
    MinimapIcon 0 Purple Star

# [INF-2] 稀有陷阱：物理每秒傷害 350 以上才換
Show
    Class == "Traps"
    Rarity Rare
    SetFontSize 43
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 32 14 52 245
    PlayAlertSound 2 220
    PlayEffect Purple Temp
    MinimapIcon 1 Purple Hexagon

# [INF-3] 致命陷阱、傑作陷阱、機械陷阱的底材：自己做武器用
Show
    Class == "Traps"
    BaseType == "Lethal Trap" "Masterwork Trap" "Mechanised Trap"
    Rarity <= Magic
    ItemLevel >= 75
    SetFontSize 38
    SetTextColor 233 213 255 255
    SetBorderColor 168 85 247 235
    SetBackgroundColor 24 12 38 235
    MinimapIcon 2 Purple Hexagon

# [INF-4] 綠寶石：穿刺幅度、暴擊傷害、危險傷害
Show
    Class == "Jewels"
    BaseType == "Emerald"
    Rarity <= Rare
    SetFontSize 40
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 245
    SetBackgroundColor 26 12 42 235
    MinimapIcon 2 Purple Diamond

# [INF-5] 閃避、能量護盾的稀有防具：頭盔和胸甲看生命和抗性，手套看附加物理和暴擊率，鞋子看移動速度
Show
    Class == "Body Armours" "Helmets" "Boots" "Gloves"
    Rarity Rare
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 130 255
    SetBorderColor 168 85 247 235
    SetBackgroundColor 26 14 42 230

# [INF-6] 日耀項鍊（陷阱技能等級）、紫晶戒指（攻擊附加物理傷害）、實用腰帶（護符欄）
Show
    Class == "Amulets" "Rings" "Belts"
    Rarity <= Rare
    BaseType "Solar Amulet" "Amethyst Ring" "Utility Belt"
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 168 85 247 245
    SetBackgroundColor 38 22 48 240
    MinimapIcon 2 Yellow Circle

# [INF-7] 要插的符文：鍛鐵符文（陷阱的物理傷害）、肉體符文（生命）
Show
    BaseType "Iron Rune" "Body Rune"
    SetFontSize 38
    SetTextColor 216 180 254 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 30 14 48 240
    PlayAlertSound 2 220
    PlayEffect Purple
    MinimapIcon 1 Purple Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  infiltratorEndgame: {
    match: /4-very-strict/i,
    out: 'filters/12-Infiltrator-Trap-Endgame.filter',
    stageTitle: '階段 3：異界後期 T11–T15+ 高速刷圖 (NeverSink 1.0 Very-Strict + 潛伏者陷阱置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 陷阱潛伏者 (Trap Infiltrator)
# 階段 3：異界後期 T11–T15+ — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# 紫色框 = 這個流派會用到的裝備
# ==============================================================================

# [INF-1] 會用到的傳奇基底：嗜血英雄（止血護符）、萌芽希望（解凍護符）、瑟絲可的湯匙（巫婆小刀）
Show
    Rarity Unique
    BaseType "Staunching Charm" "Thawing Charm" "Crone Knife"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 95 28 145 255
    PlayAlertSound 6 300
    PlayEffect Purple
    MinimapIcon 0 Purple Star

# [INF-2] 稀有陷阱：看物理每秒傷害、攻擊技能等級、暴擊率
Show
    Class == "Traps"
    Rarity Rare
    ItemLevel >= 74
    SetFontSize 43
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 32 14 52 245
    PlayAlertSound 2 220
    PlayEffect Purple Temp
    MinimapIcon 1 Purple Hexagon

# [INF-3] 致命陷阱、傑作陷阱、機械陷阱的底材：自己做武器用
Show
    Class == "Traps"
    BaseType == "Lethal Trap" "Masterwork Trap" "Mechanised Trap"
    Rarity <= Magic
    ItemLevel >= 80
    SetFontSize 38
    SetTextColor 233 213 255 255
    SetBorderColor 168 85 247 235
    SetBackgroundColor 24 12 38 235
    MinimapIcon 2 Purple Hexagon

# [INF-4] 綠寶石：穿刺幅度、暴擊傷害、危險傷害
Show
    Class == "Jewels"
    BaseType == "Emerald"
    Rarity <= Rare
    ItemLevel >= 75
    SetFontSize 40
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 245
    SetBackgroundColor 26 12 42 235
    MinimapIcon 2 Purple Diamond

# [INF-5] 閃避、能量護盾的稀有防具：頭盔和胸甲看生命和抗性，手套看附加物理和暴擊率，鞋子看移動速度
Show
    Class == "Body Armours" "Helmets" "Boots" "Gloves"
    Rarity Rare
    ItemLevel >= 80
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 130 255
    SetBorderColor 168 85 247 235
    SetBackgroundColor 26 14 42 230

# [INF-6] 日耀項鍊（陷阱技能等級）、紫晶戒指（攻擊附加物理傷害）、實用腰帶（護符欄）
Show
    Class == "Amulets" "Rings" "Belts"
    Rarity <= Rare
    ItemLevel >= 80
    BaseType "Solar Amulet" "Amethyst Ring" "Utility Belt"
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 168 85 247 245
    SetBackgroundColor 38 22 48 240
    MinimapIcon 2 Yellow Circle

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },
  // ---- 滅世螺旋弓潛伏者 (Doomfletch): starts at Lv 80, so there is no campaign file ----
  doomfletchEarlyMaps: {
    match: /3-strict/i,
    out: 'filters/13-Infiltrator-Doomfletch-EarlyMaps.filter',
    stageTitle: '輿圖前期 T1–T10 (NeverSink 1.0 Strict + 滅世螺旋弓置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 滅世螺旋弓潛伏者 (Doomfletch Spiral Volley Infiltrator)
# 輿圖前期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# 冰藍框 = 本流派會用到，或拿去賣給同流派玩家的東西
# ==============================================================================

# [DF-1] 流派傳奇基底 (滅世 / 致命抽取 / 綠獠牙 / 契機 / 腰閥 / 磨難之軛 / 不敗亡者 / 里歐波德的掌聲 / 懦夫的遺產 / 斧頭之隕 / 萌芽希望 / 魔血)
Show
    Rarity Unique
    BaseType "Composite Bow" "Sacral Quiver" "Sanctuary Sword" "Ultimate Life Flask" "Heavy Belt" "Bloodstone Amulet" "Grand Regalia" "Explorer Armour" "Embroidered Gloves" "Mail Belt" "Utility Belt" "Silver Charm" "Thawing Charm" "Gargantuan Mana Flask" "Transcendent Mana Flask"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 56 189 248 255
    SetBackgroundColor 12 74 110 255
    PlayAlertSound 6 300
    PlayEffect Cyan
    MinimapIcon 0 Cyan Star

# [DF-2] 稀有珠寶：全部撿起來鑑定。「擊中時虛弱／致盲／施加曝曬」三種後綴自己要用，也很好賣
Show
    Class == "Jewels"
    Rarity Rare
    BaseType == "Emerald" "Ruby" "Sapphire"
    SetFontSize 45
    SetTextColor 224 242 254 255
    SetBorderColor 56 189 248 255
    SetBackgroundColor 8 47 73 255
    PlayAlertSound 2 260
    PlayEffect Cyan
    MinimapIcon 0 Cyan Diamond

# [DF-3] 稀有手套與戒指 (要攻擊附加物理 14 以上：物品等級 65 起就會出現、生命、抗性)
Show
    Class == "Gloves"
    Rarity Rare
    ItemLevel >= 65
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 41
    SetTextColor 186 230 253 255
    SetBorderColor 56 189 248 245
    SetBackgroundColor 12 38 58 240
    MinimapIcon 2 Cyan Hexagon

Show
    Class == "Rings"
    Rarity Rare
    ItemLevel >= 65
    SetFontSize 41
    SetTextColor 186 230 253 255
    SetBorderColor 56 189 248 245
    SetBackgroundColor 12 38 58 240
    MinimapIcon 2 Cyan Circle

# [DF-4] 稀有閃避鞋 (物品等級 65 起有 30% 移動速度)
Show
    Class == "Boots"
    Rarity Rare
    ItemLevel >= 65
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 40
    SetTextColor 254 240 138 255
    SetBorderColor 56 189 248 235
    SetBackgroundColor 20 34 48 235
    MinimapIcon 2 Cyan Triangle

# [DF-5] 稀有閃避胸甲與頭盔
Show
    Class == "Body Armours" "Helmets"
    Rarity Rare
    ItemLevel >= 65
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 130 255
    SetBorderColor 56 189 248 225
    SetBackgroundColor 18 28 40 230

# [DF-6] 稀有項鍊 (看精魂、生命、全抗)
Show
    Class == "Amulets"
    Rarity Rare
    ItemLevel >= 65
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 56 189 248 240
    SetBackgroundColor 38 32 16 240
    MinimapIcon 2 Yellow Circle

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  doomfletchEndgame: {
    match: /4-very-strict/i,
    out: 'filters/14-Infiltrator-Doomfletch-Endgame.filter',
    stageTitle: '輿圖後期 T11 以上 (NeverSink 1.0 Very-Strict + 滅世螺旋弓置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 滅世螺旋弓潛伏者 (Doomfletch Spiral Volley Infiltrator)
# 輿圖後期 T11 以上 — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# 冰藍框 = 本流派會用到，或拿去賣給同流派玩家的東西
# ==============================================================================

# [DF-1] 流派傳奇基底 (滅世 / 致命抽取 / 綠獠牙 / 契機 / 腰閥 / 磨難之軛 / 不敗亡者 / 里歐波德的掌聲 / 懦夫的遺產 / 斧頭之隕 / 萌芽希望 / 魔血)
Show
    Rarity Unique
    BaseType "Composite Bow" "Sacral Quiver" "Sanctuary Sword" "Ultimate Life Flask" "Heavy Belt" "Bloodstone Amulet" "Grand Regalia" "Explorer Armour" "Embroidered Gloves" "Mail Belt" "Utility Belt" "Silver Charm" "Thawing Charm" "Gargantuan Mana Flask" "Transcendent Mana Flask"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 56 189 248 255
    SetBackgroundColor 12 74 110 255
    PlayAlertSound 6 300
    PlayEffect Cyan
    MinimapIcon 0 Cyan Star

# [DF-2] 稀有珠寶：全部撿起來鑑定。「擊中時虛弱／致盲／施加曝曬」三種後綴自己要用，也很好賣
Show
    Class == "Jewels"
    Rarity Rare
    BaseType == "Emerald" "Ruby" "Sapphire"
    SetFontSize 45
    SetTextColor 224 242 254 255
    SetBorderColor 56 189 248 255
    SetBackgroundColor 8 47 73 255
    PlayAlertSound 2 260
    PlayEffect Cyan
    MinimapIcon 0 Cyan Diamond

# [DF-3] 稀有手套與戒指 (要攻擊附加物理 14 以上：物品等級 75 起最高階、生命、抗性)
Show
    Class == "Gloves"
    Rarity Rare
    ItemLevel >= 75
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 42
    SetTextColor 186 230 253 255
    SetBorderColor 56 189 248 245
    SetBackgroundColor 12 38 58 240
    MinimapIcon 2 Cyan Hexagon

Show
    Class == "Rings"
    Rarity Rare
    ItemLevel >= 75
    SetFontSize 42
    SetTextColor 186 230 253 255
    SetBorderColor 56 189 248 245
    SetBackgroundColor 12 38 58 240
    MinimapIcon 2 Cyan Circle

# [DF-4] 稀有閃避鞋 (物品等級 80 起有 30% 移動速度)
Show
    Class == "Boots"
    Rarity Rare
    ItemLevel >= 80
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 40
    SetTextColor 254 240 138 255
    SetBorderColor 56 189 248 235
    SetBackgroundColor 20 34 48 235
    MinimapIcon 2 Cyan Triangle

# [DF-5] 稀有閃避胸甲與頭盔
Show
    Class == "Body Armours" "Helmets"
    Rarity Rare
    ItemLevel >= 80
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 130 255
    SetBorderColor 56 189 248 225
    SetBackgroundColor 18 28 40 230

# [DF-6] 稀有項鍊 (看精魂、生命、全抗)
Show
    Class == "Amulets"
    Rarity Rare
    ItemLevel >= 75
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 56 189 248 240
    SetBackgroundColor 38 32 16 240
    MinimapIcon 2 Yellow Circle

${maceSaleRule('DF-7')}
# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  doomfletchT15Strict: {
    match: /5-uber-strict/i,
    out: 'filters/24-Infiltrator-Doomfletch-T15-Strict.filter',
    stageTitle: 'T15 嚴格 (NeverSink 1.0 Uber-Strict + 滅世螺旋弓置頂客製層)',
    rules: dfStrictRules({ level: 'Uber-Strict', jewelTier: 3, armourTier: 4, bodyTier: 5 }),
  },

  doomfletchT15Strictest: {
    match: /6-uber-plus-strict/i,
    out: 'filters/25-Infiltrator-Doomfletch-T15-Strictest.filter',
    stageTitle: 'T15 最嚴格 (NeverSink 1.0 Uber-Plus-Strict + 滅世螺旋弓置頂客製層)',
    rules: dfStrictRules({ level: 'Uber-Plus-Strict', jewelTier: 4, armourTier: 5, bodyTier: null, maceTier: 3 }),
  },

  gasArrowCampaign: {
    match: /2-semi-strict/i,
    out: 'filters/15-Infiltrator-GasArrow-Campaign.filter',
    stageTitle: '階段 1：第 1–6 章劇情 (NeverSink 1.0 Semi-Strict + 毒氣箭漩渦置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 毒氣箭漩渦潛伏者 (Gas Arrow + Blazing Vortex Infiltrator)
# 階段 1：第 1–6 章劇情 — 本區塊置頂於 NeverSink 1.0 Semi-Strict 之上
# 紅色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [GA-1] 會用到的傳奇基底：希望之火（部落弓）、憤怒的誕生（岩石脛甲）、萌芽希望（解凍護符）
Show
    Rarity Unique
    BaseType "Tribal Bow" "Stone Greaves" "Thawing Charm"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 239 68 68 255
    SetBackgroundColor 153 27 27 255
    PlayAlertSound 6 300
    PlayEffect Red
    MinimapIcon 0 Red Star

# [GA-2] 稀有弓：每秒傷害比手上的高就換，Lv 50 換希望之火
Show
    Class == "Bows"
    Rarity Rare
    AreaLevel <= 55
    SetFontSize 43
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235
    MinimapIcon 1 Red Hexagon

# [GA-3] 魔法弓：看物理傷害
Show
    Class == "Bows"
    Rarity Magic
    AreaLevel <= 45
    SetFontSize 37
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 225
    SetBackgroundColor 52 14 14 215

# [GA-4] 箭袋：弓技能傷害、攻擊速度
Show
    Class == "Quivers"
    Rarity Magic Rare
    SetFontSize 40
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235
    MinimapIcon 2 Red Triangle

# [GA-5] 鞋子：看移動速度。Lv 33 穿憤怒的誕生
Show
    Class == "Boots"
    Rarity Magic Rare
    AreaLevel <= 33
    SetFontSize 38
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235

# [GA-6] 項鍊（全部投射物技能等級、琥珀護身符給力量）、戒指（攻擊附加傷害）、腰帶（力量）
Show
    Class == "Amulets" "Rings" "Belts"
    Rarity Rare
    SetFontSize 40
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235
    MinimapIcon 2 Red Circle

# [GA-7] 閃避、能量護盾的稀有防具：看生命和抗性
Show
    Class == "Body Armours" "Helmets" "Gloves"
    Rarity Rare
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 235
    SetBackgroundColor 52 14 14 225

# [GA-8] 要插的符文：鍛鐵符文（練等的弓）、爵士邁爾克的盛夏符文（希望之火）
Show
    BaseType "Iron Rune" "Thane Myrk's Rune of Summer"
    SetFontSize 40
    SetTextColor 254 202 202 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 52 14 14 245
    PlayAlertSound 2 220
    PlayEffect Red
    MinimapIcon 1 Red Diamond

${CLEAN_CAMPAIGN_WHITES}
# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  gasArrowEarlyMaps: {
    match: /3-strict/i,
    out: 'filters/16-Infiltrator-GasArrow-EarlyMaps.filter',
    stageTitle: '階段 2：輿圖初期 T1–T10 (NeverSink 1.0 Strict + 毒氣箭漩渦置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 毒氣箭漩渦潛伏者 (Gas Arrow + Blazing Vortex Infiltrator)
# 階段 2：輿圖初期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# 紅色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [GA-1] 會用到的傳奇基底：希望之火（部落弓）、憤怒的誕生（岩石脛甲）、萌芽希望（解凍護符）
Show
    Rarity Unique
    BaseType "Tribal Bow" "Stone Greaves" "Thawing Charm"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 239 68 68 255
    SetBackgroundColor 153 27 27 255
    PlayAlertSound 6 300
    PlayEffect Red
    MinimapIcon 0 Red Star

# [GA-2] 稀有珠寶：全部撿起來鑑定。「擊中時虛弱／致盲／施加曝曬」三種後綴自己要用，也很好賣
Show
    Class == "Jewels"
    Rarity Rare
    BaseType == "Emerald" "Ruby" "Sapphire"
    SetFontSize 45
    SetTextColor 254 226 226 255
    SetBorderColor 239 68 68 255
    SetBackgroundColor 69 10 10 255
    PlayAlertSound 2 260
    PlayEffect Red
    MinimapIcon 0 Red Diamond

# [GA-3] 稀有箭袋：弓技能傷害、攻擊附加火焰傷害、攻擊速度
Show
    Class == "Quivers"
    Rarity Rare
    ItemLevel >= 65
    SetFontSize 42
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235
    MinimapIcon 1 Red Triangle

# [GA-4] 稀有手套和戒指：攻擊附加火焰傷害、生命、抗性。戒指要智慧
Show
    Class == "Gloves" "Rings"
    Rarity Rare
    ItemLevel >= 65
    SetFontSize 42
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235
    MinimapIcon 2 Red Circle

# [GA-5] 稀有項鍊：全部投射物技能等級 +2、敏捷。稀有腰帶：生命、力量、抗性
Show
    Class == "Amulets" "Belts"
    Rarity Rare
    ItemLevel >= 65
    SetFontSize 42
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235
    MinimapIcon 2 Red Circle

# [GA-6] 稀有胸甲：閃避、精魂。稀有頭盔：能量護盾
Show
    Class == "Body Armours" "Helmets"
    Rarity Rare
    ItemLevel >= 65
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 235
    SetBackgroundColor 52 14 14 225

# [GA-7] 要插在弓上的符文：爵士邁爾克的盛夏符文、費爾羅的狩獵符文
Show
    BaseType "Thane Myrk's Rune of Summer" "Farrul's Rune of the Hunt"
    SetFontSize 40
    SetTextColor 254 202 202 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 52 14 14 245
    PlayAlertSound 2 220
    PlayEffect Red
    MinimapIcon 1 Red Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  gasArrowEndgame: {
    match: /4-very-strict/i,
    out: 'filters/17-Infiltrator-GasArrow-Endgame.filter',
    stageTitle: '階段 3：輿圖後期 T11 以上 (NeverSink 1.0 Very-Strict + 毒氣箭漩渦置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 毒氣箭漩渦潛伏者 (Gas Arrow + Blazing Vortex Infiltrator)
# 階段 3：輿圖後期 T11 以上 — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# 紅色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [GA-1] 會用到的傳奇基底：希望之火（部落弓）、憤怒的誕生（岩石脛甲）、萌芽希望（解凍護符）
Show
    Rarity Unique
    BaseType "Tribal Bow" "Stone Greaves" "Thawing Charm"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 239 68 68 255
    SetBackgroundColor 153 27 27 255
    PlayAlertSound 6 300
    PlayEffect Red
    MinimapIcon 0 Red Star

# [GA-2] 稀有珠寶：全部撿起來鑑定。「擊中時虛弱／致盲／施加曝曬」三種後綴自己要用，也很好賣
Show
    Class == "Jewels"
    Rarity Rare
    BaseType == "Emerald" "Ruby" "Sapphire"
    SetFontSize 45
    SetTextColor 254 226 226 255
    SetBorderColor 239 68 68 255
    SetBackgroundColor 69 10 10 255
    PlayAlertSound 2 260
    PlayEffect Red
    MinimapIcon 0 Red Diamond

# [GA-3] 稀有弓的底：狂戰者之弓。全部投射物技能等級 +4 以上才贏過希望之火
Show
    Class == "Bows"
    Rarity Rare
    BaseType == "Warmonger Bow"
    ItemLevel >= 81
    SetFontSize 43
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235
    MinimapIcon 1 Red Hexagon

# [GA-4] 稀有箭袋：全部投射物技能等級 +1、攻擊速度 8%、攻擊附加火焰傷害
Show
    Class == "Quivers"
    Rarity Rare
    ItemLevel >= 80
    SetFontSize 42
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235
    MinimapIcon 1 Red Triangle

# [GA-5] 稀有手套和戒指：攻擊附加火焰傷害、生命、抗性。戒指要智慧
Show
    Class == "Gloves" "Rings"
    Rarity Rare
    ItemLevel >= 80
    SetFontSize 40
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235
    MinimapIcon 2 Red Circle

# [GA-6] 稀有項鍊：全部投射物技能等級 +2 或 +3。稀有腰帶：生命、力量、抗性
Show
    Class == "Amulets" "Belts"
    Rarity Rare
    ItemLevel >= 80
    SetFontSize 40
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 245
    SetBackgroundColor 52 14 14 235
    MinimapIcon 2 Red Circle

# [GA-7] 稀有胸甲：閃避、精魂。稀有頭盔：能量護盾
Show
    Class == "Body Armours" "Helmets"
    Rarity Rare
    ItemLevel >= 80
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 254 202 202 255
    SetBorderColor 239 68 68 235
    SetBackgroundColor 52 14 14 225

# [GA-8] 要插在弓上的符文：爵士邁爾克的盛夏符文、費爾羅的狩獵符文
Show
    BaseType "Thane Myrk's Rune of Summer" "Farrul's Rune of the Hunt"
    SetFontSize 40
    SetTextColor 254 202 202 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 52 14 14 245
    PlayAlertSound 2 220
    PlayEffect Red
    MinimapIcon 1 Red Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  bladeVortexEarlyMaps: {
    match: /3-strict/i,
    out: 'filters/18-Pathfinder-BladeVortex-EarlyMaps.filter',
    stageTitle: '階段 2：輿圖初期 T1–T10 (NeverSink 1.0 Strict + 飛刃風暴追獵者置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 飛刃風暴追獵者 (Blade Vortex Pathfinder)
# 階段 2：輿圖初期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# 粉紅色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [BV-1] 會用到的傳奇基底：蝮吻（棘刺護腕）、拒絕命運（翠玉護身符）、瑞斯拉薩之纏（華麗腰帶）
Show
    Rarity Unique
    BaseType "Spined Bracers" "Jade Amulet" "Ornate Belt"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 236 72 153 255
    SetBackgroundColor 157 23 77 255
    PlayAlertSound 6 300
    PlayEffect Pink
    MinimapIcon 0 Pink Star

# [BV-2] 稀有五指短劍：全部撿起來鑑定。看物理傷害。它固定多抽 1 層穿刺，別的匕首沒有
Show
    Class == "Daggers"
    Rarity Rare
    BaseType == "Cinquedea"
    ItemLevel >= 61
    SetFontSize 45
    SetTextColor 252 231 243 255
    SetBorderColor 236 72 153 255
    SetBackgroundColor 80 7 36 255
    PlayAlertSound 2 260
    PlayEffect Pink
    MinimapIcon 0 Pink Diamond

# [BV-3] 稀有戒指：攻擊附加物理傷害、生命、抗性
Show
    Class == "Rings"
    Rarity Rare
    ItemLevel >= 65
    SetFontSize 42
    SetTextColor 251 207 232 255
    SetBorderColor 236 72 153 245
    SetBackgroundColor 50 12 32 235
    MinimapIcon 2 Pink Circle

# [BV-4] 稀有項鍊：精魂 35、生命（換上拒絕命運前）。稀有腰帶：生命、抗性
Show
    Class == "Amulets" "Belts"
    Rarity Rare
    ItemLevel >= 65
    SetFontSize 40
    SetTextColor 251 207 232 255
    SetBorderColor 236 72 153 245
    SetBackgroundColor 50 12 32 235
    MinimapIcon 2 Pink Circle

# [BV-5] 稀有防具，符文保護高的底：生命、抗性
Show
    Class == "Body Armours" "Helmets" "Boots"
    Rarity Rare
    BaseType "Sleek Jacket" "Death Mask" "Bladed Shoes"
    ItemLevel >= 65
    SetFontSize 40
    SetTextColor 251 207 232 255
    SetBorderColor 236 72 153 245
    SetBackgroundColor 50 12 32 235
    MinimapIcon 2 Pink Hexagon

# [BV-6] 稀有綠寶石：你施加中毒的幅度、攻擊傷害
Show
    Class == "Jewels"
    Rarity Rare
    BaseType == "Emerald"
    SetFontSize 42
    SetTextColor 251 207 232 255
    SetBorderColor 236 72 153 245
    SetBackgroundColor 50 12 32 235
    MinimapIcon 1 Pink Triangle

# [BV-7] 要插的符文：高階鍛鐵符文（匕首）、增援保護符文（胸甲）
Show
    BaseType "Greater Iron Rune" "Warding Rune of Reinforcement"
    SetFontSize 40
    SetTextColor 251 207 232 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 50 12 32 245
    PlayAlertSound 2 220
    PlayEffect Pink
    MinimapIcon 1 Pink Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  bladeVortexEndgame: {
    match: /4-very-strict/i,
    out: 'filters/19-Pathfinder-BladeVortex-Endgame.filter',
    stageTitle: '階段 3：輿圖後期 T11 以上 (NeverSink 1.0 Very-Strict + 飛刃風暴追獵者置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 飛刃風暴追獵者 (Blade Vortex Pathfinder)
# 階段 3：輿圖後期 T11 以上 — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# 粉紅色框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [BV-1] 會用到的傳奇基底：蝮吻（棘刺護腕）、拒絕命運（翠玉護身符）、瑞斯拉薩之纏（華麗腰帶）
Show
    Rarity Unique
    BaseType "Spined Bracers" "Jade Amulet" "Ornate Belt"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 236 72 153 255
    SetBackgroundColor 157 23 77 255
    PlayAlertSound 6 300
    PlayEffect Pink
    MinimapIcon 0 Pink Star

# [BV-2] 稀有五指短劍：全部撿起來鑑定。看物理傷害。它固定多抽 1 層穿刺，別的匕首沒有
Show
    Class == "Daggers"
    Rarity Rare
    BaseType == "Cinquedea"
    ItemLevel >= 75
    SetFontSize 45
    SetTextColor 252 231 243 255
    SetBorderColor 236 72 153 255
    SetBackgroundColor 80 7 36 255
    PlayAlertSound 2 260
    PlayEffect Pink
    MinimapIcon 0 Pink Diamond

# [BV-3] 稀有戒指：攻擊附加物理傷害、生命、抗性
Show
    Class == "Rings"
    Rarity Rare
    ItemLevel >= 80
    SetFontSize 42
    SetTextColor 251 207 232 255
    SetBorderColor 236 72 153 245
    SetBackgroundColor 50 12 32 235
    MinimapIcon 2 Pink Circle

# [BV-4] 稀有項鍊：精魂 35、生命（換上拒絕命運前）。稀有腰帶：生命、抗性
Show
    Class == "Amulets" "Belts"
    Rarity Rare
    ItemLevel >= 80
    SetFontSize 40
    SetTextColor 251 207 232 255
    SetBorderColor 236 72 153 245
    SetBackgroundColor 50 12 32 235
    MinimapIcon 2 Pink Circle

# [BV-5] 稀有防具，符文保護高的底：生命、抗性
Show
    Class == "Body Armours" "Helmets" "Boots"
    Rarity Rare
    BaseType "Sleek Jacket" "Grinning Mask" "Daggerfoot Shoes"
    ItemLevel >= 80
    SetFontSize 40
    SetTextColor 251 207 232 255
    SetBorderColor 236 72 153 245
    SetBackgroundColor 50 12 32 235
    MinimapIcon 2 Pink Hexagon

# [BV-6] 稀有綠寶石：你施加中毒的幅度、攻擊傷害
Show
    Class == "Jewels"
    Rarity Rare
    BaseType == "Emerald"
    SetFontSize 42
    SetTextColor 251 207 232 255
    SetBorderColor 236 72 153 245
    SetBackgroundColor 50 12 32 235
    MinimapIcon 1 Pink Triangle

# [BV-7] 要插的符文：高階鍛鐵符文（匕首）、增援保護符文（胸甲）
Show
    BaseType "Greater Iron Rune" "Warding Rune of Reinforcement"
    SetFontSize 40
    SetTextColor 251 207 232 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 50 12 32 245
    PlayAlertSound 2 220
    PlayEffect Pink
    MinimapIcon 1 Pink Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },
  oilIgniteEarly: {
    match: /3-strict/i,
    out: 'filters/20-Gemling-OilIgnite-EarlyMaps.filter',
    stageTitle: '輿圖初期 T1–T10 (NeverSink 1.0 Strict + 燃油點燃置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 燃油點燃古靈軍團 (Oil Grenade Ignite Gemling)
# 輿圖初期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# 金黃框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [OG-1] 會用到的傳奇基底：獸腹（探索者護甲）、黯炎（紫晶戒指）
Show
    Rarity Unique
    BaseType "Explorer Armour" "Amethyst Ring"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 113 63 18 255
    PlayAlertSound 6 300
    PlayEffect Yellow
    MinimapIcon 0 Yellow Star

# [OG-2] 稀有十字弓：物品等級 81 起有最高階的附加火焰傷害；冰冷、閃電附加傷害高的也撿，可以用阿德爾的熱情改成火焰
Show
    Class == "Crossbows"
    Rarity Rare
    ItemLevel >= 75
    SetFontSize 43
    SetTextColor 254 249 195 255
    SetBorderColor 250 204 21 250
    SetBackgroundColor 66 32 6 245
    PlayAlertSound 2 240
    PlayEffect Yellow
    MinimapIcon 1 Yellow Diamond

# [OG-3] 稀有項鍊：投射物技能等級 +3 從物品等級 75 開始出現
Show
    Class == "Amulets"
    Rarity Rare
    ItemLevel >= 75
    SetFontSize 42
    SetTextColor 254 249 195 255
    SetBorderColor 250 204 21 245
    SetBackgroundColor 66 32 6 240
    MinimapIcon 1 Yellow Circle

# [OG-4] 稀有戒指、腰帶：看攻擊附加火焰、生命、抗性
Show
    Class == "Rings" "Belts"
    Rarity Rare
    ItemLevel >= 70
    SetFontSize 40
    SetTextColor 254 249 195 255
    SetBorderColor 250 204 21 235
    SetBackgroundColor 50 26 8 235
    MinimapIcon 2 Yellow Circle

# [OG-5] 稀有護甲加閃避防具：看生命、抗性、護甲也套用至元素傷害
Show
    Class == "Body Armours" "Helmets" "Gloves" "Boots"
    Rarity Rare
    ItemLevel >= 70
    BaseArmour > 0
    BaseEvasion > 0
    SetFontSize 39
    SetTextColor 254 240 138 255
    SetBorderColor 250 204 21 225
    SetBackgroundColor 40 24 10 230
    MinimapIcon 2 Yellow Hexagon

# [OG-6] 要插的符文：高階肉體符文（胸甲）、普希瓦爾靈魂核心、費爾羅的狩獵符文、阿德爾的熱情（十字弓）
Show
    BaseType "Greater Body Rune" "Soul Core of Puhuarte" "Farrul's Rune of the Hunt" "Passion of Aldur"
    SetFontSize 42
    SetTextColor 254 249 195 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 66 32 6 245
    PlayAlertSound 2 240
    PlayEffect Yellow
    MinimapIcon 1 Yellow Star

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  oilIgniteEndgame: {
    match: /4-very-strict/i,
    out: 'filters/21-Gemling-OilIgnite-Endgame.filter',
    stageTitle: '輿圖後期 T11 以上 (NeverSink 1.0 Very-Strict + 燃油點燃置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 燃油點燃古靈軍團 (Oil Grenade Ignite Gemling)
# 輿圖後期 T11 以上 — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# 金黃框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [OG-1] 會用到的傳奇基底：獸腹（探索者護甲）、黯炎（紫晶戒指）
Show
    Rarity Unique
    BaseType "Explorer Armour" "Amethyst Ring"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 113 63 18 255
    PlayAlertSound 6 300
    PlayEffect Yellow
    MinimapIcon 0 Yellow Star

# [OG-2] 稀有十字弓：物品等級 81 起有最高階的附加火焰傷害；冰冷、閃電附加傷害高的也撿，可以用阿德爾的熱情改成火焰
Show
    Class == "Crossbows"
    Rarity Rare
    ItemLevel >= 81
    SetFontSize 43
    SetTextColor 254 249 195 255
    SetBorderColor 250 204 21 250
    SetBackgroundColor 66 32 6 245
    PlayAlertSound 2 240
    PlayEffect Yellow
    MinimapIcon 1 Yellow Diamond

# [OG-3] 稀有項鍊：投射物技能等級 +3 從物品等級 75 開始出現
Show
    Class == "Amulets"
    Rarity Rare
    ItemLevel >= 75
    SetFontSize 42
    SetTextColor 254 249 195 255
    SetBorderColor 250 204 21 245
    SetBackgroundColor 66 32 6 240
    MinimapIcon 1 Yellow Circle

# [OG-4] 稀有戒指、腰帶：看攻擊附加火焰、生命、抗性
Show
    Class == "Rings" "Belts"
    Rarity Rare
    ItemLevel >= 78
    SetFontSize 40
    SetTextColor 254 249 195 255
    SetBorderColor 250 204 21 235
    SetBackgroundColor 50 26 8 235
    MinimapIcon 2 Yellow Circle

# [OG-5] 稀有護甲加閃避防具：看生命、抗性、護甲也套用至元素傷害
Show
    Class == "Body Armours" "Helmets" "Gloves" "Boots"
    Rarity Rare
    ItemLevel >= 80
    BaseArmour > 0
    BaseEvasion > 0
    SetFontSize 39
    SetTextColor 254 240 138 255
    SetBorderColor 250 204 21 225
    SetBackgroundColor 40 24 10 230
    MinimapIcon 2 Yellow Hexagon

# [OG-6] 要插的符文：高階肉體符文（胸甲）、普希瓦爾靈魂核心、費爾羅的狩獵符文、阿德爾的熱情（十字弓）
Show
    BaseType "Greater Body Rune" "Soul Core of Puhuarte" "Farrul's Rune of the Hunt" "Passion of Aldur"
    SetFontSize 42
    SetTextColor 254 249 195 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 66 32 6 245
    PlayAlertSound 2 240
    PlayEffect Yellow
    MinimapIcon 1 Yellow Star

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },
  eviscerateEarly: {
    match: /3-strict/i,
    out: 'filters/22-Assassin-Eviscerate-EarlyMaps.filter',
    stageTitle: '輿圖初期 T1–T10 (NeverSink 1.0 Strict + 剔骨刺客置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 剔骨刺客 (Eviscerate Assassin)
# 紫框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [EA-1] 會用到的傳奇基底：仁（指揮官劍）、不敗亡者（宏偉華服）、懦夫的遺產（鎖甲腰帶）、群魔殿（海玉護身符）、精華收割器（隱秘裹手）
Show
    Rarity Unique
    BaseType "Commander Sword" "Grand Regalia" "Mail Belt" "Lapis Amulet" "Furtive Wraps"
    SetFontSize 45
    SetTextColor 245 235 255 255
    SetBorderColor 192 80 255 250
    SetBackgroundColor 60 10 95 255
    PlayAlertSound 6 300
    PlayEffect Purple
    MinimapIcon 0 Purple Star

# [EA-2] 稀有珠寶：藍寶石看混沌傷害、暴擊傷害、能量護盾；紅寶石看攻擊傷害、暴擊傷害、盛怒
Show
    Class == "Jewels"
    BaseType == "Sapphire" "Ruby"
    Rarity Rare
    SetFontSize 42
    SetTextColor 245 235 255 255
    SetBorderColor 192 80 255 250
    SetBackgroundColor 48 8 76 240
    MinimapIcon 1 Purple Circle

# [EA-3] 稀有戒指：生命、火焰、閃電、混沌抗性
Show
    Class == "Rings"
    Rarity Rare
    ItemLevel >= 70
    SetFontSize 40
    SetTextColor 245 235 255 255
    SetBorderColor 192 80 255 250
    SetBackgroundColor 38 8 60 235
    MinimapIcon 2 Purple Circle

# [EA-4] 稀有頭盔：有能量護盾的，看能量護盾、暴擊率、火焰抗性
Show
    Class == "Helmets"
    Rarity Rare
    ItemLevel >= 70
    BaseEnergyShield > 0
    SetFontSize 39
    SetTextColor 245 235 255 255
    SetBorderColor 192 80 255 250
    SetBackgroundColor 30 8 48 230
    MinimapIcon 2 Purple Hexagon

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },
  eviscerateEndgame: {
    match: /4-very-strict/i,
    out: 'filters/23-Assassin-Eviscerate-Endgame.filter',
    stageTitle: '輿圖後期 T11 以上 (NeverSink 1.0 Very-Strict + 剔骨刺客置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 剔骨刺客 (Eviscerate Assassin)
# 紫框 = 這個流派會用到的裝備。其他物品照下面的 NeverSink 1.0 原版規則顯示
# ==============================================================================

# [EA-1] 會用到的傳奇基底：仁（指揮官劍）、不敗亡者（宏偉華服）、懦夫的遺產（鎖甲腰帶）、群魔殿（海玉護身符）、精華收割器（隱秘裹手）
Show
    Rarity Unique
    BaseType "Commander Sword" "Grand Regalia" "Mail Belt" "Lapis Amulet" "Furtive Wraps"
    SetFontSize 45
    SetTextColor 245 235 255 255
    SetBorderColor 192 80 255 250
    SetBackgroundColor 60 10 95 255
    PlayAlertSound 6 300
    PlayEffect Purple
    MinimapIcon 0 Purple Star

# [EA-2] 稀有珠寶：藍寶石看混沌傷害、暴擊傷害、能量護盾；紅寶石看攻擊傷害、暴擊傷害、盛怒
Show
    Class == "Jewels"
    BaseType == "Sapphire" "Ruby"
    Rarity Rare
    SetFontSize 42
    SetTextColor 245 235 255 255
    SetBorderColor 192 80 255 250
    SetBackgroundColor 48 8 76 240
    MinimapIcon 1 Purple Circle

# [EA-3] 稀有戒指：生命、火焰、閃電、混沌抗性
Show
    Class == "Rings"
    Rarity Rare
    ItemLevel >= 78
    SetFontSize 40
    SetTextColor 245 235 255 255
    SetBorderColor 192 80 255 250
    SetBackgroundColor 38 8 60 235
    MinimapIcon 2 Purple Circle

# [EA-4] 稀有頭盔：有能量護盾的，看能量護盾、暴擊率、火焰抗性
Show
    Class == "Helmets"
    Rarity Rare
    ItemLevel >= 78
    BaseEnergyShield > 0
    SetFontSize 39
    SetTextColor 245 235 255 255
    SetBorderColor 192 80 255 250
    SetBackgroundColor 30 8 48 230
    MinimapIcon 2 Purple Hexagon

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },
};

export async function buildFilters() {
  console.log('  GET NeverSink-Filter-for-PoE2 repo listing...');
  const files = await http(REPO_API, { cacheTtlMs: 3600e3 });
  const filterFiles = files.filter((f) => f.name.endsWith('.filter'));
  console.log('  Found NeverSink files:', filterFiles.map((f) => f.name).join(', '));

  const built = [];
  for (const [key, cfg] of Object.entries(OVERLAYS)) {
    const src = filterFiles.find((f) => cfg.match.test(f.name));
    if (!src) throw new Error(`Cannot find NeverSink base matching ${cfg.match} in ${filterFiles.map((f) => f.name)}`);
    process.stdout.write(`  GET ${src.name} ... `);
    const baseText = await http(src.download_url, { as: 'text', cacheTtlMs: 3600e3 });
    const verMatch = baseText.match(/VERSION:\s*([^\r\n]+)/i);
    const ver = verMatch ? verMatch[1].trim() : '1.0';
    console.log(`ok (${baseText.split(/\r?\n/).length} lines, ${ver})`);

    const merged = `${cfg.rules}\n${baseText}`;
    writeText(path.join(ROOT, cfg.out), merged);
    built.push({ key, out: cfg.out, base: src.name, version: ver, lines: merged.split(/\r?\n/).length });
  }
  return built;
}
