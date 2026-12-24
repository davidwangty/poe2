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

const OVERLAYS = {
  campaign: {
    match: /2-semi-strict/i,
    out: 'filters/01-Pathfinder-Poison-Campaign.filter',
    stageTitle: '階段 1：第 1–6 章劇情拓荒 (NeverSink 1.0 Semi-Strict + 毒爆追獵者置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder)
# 階段 1：第 1–6 章劇情拓荒 — 本區塊置頂於 NeverSink 1.0 Semi-Strict 之上
# 翡翠毒綠框 = 本流派專屬裝備（毒弓 / 箭袋 / 移速鞋 / 純閃避裝 / 鐵符文 / 核心傳奇）
# 其餘全遊戲通貨、傳奇物價分層、1.0 新賽季物品皆由下方 NeverSink 1.0 完整底座負責！
# ==============================================================================

# [PF-1] 流派核心傳奇基底 (裂舌 / 瘟疫之指 / 蝮吻 / 明恩 / 鰥寡 / 驟雨 / 屍骨之靴)
Show
    Rarity Unique
    BaseType "Zealot Bow" "Gauze Wraps" "Spined Bracers" "Amethyst Ring" "Crude Bow" "Shortbow" "Dualstring Bow" "Iron Greaves"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 175 75 20 255
    PlayAlertSound 6 300
    PlayEffect Green
    MinimapIcon 0 Green Star

# [PF-2] 毒弓神級符文：鐵符文 (+20% 武器物理傷)
Show
    BaseType "Iron Rune"
    SetFontSize 40
    SetTextColor 74 222 128 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 12 45 25 245
    PlayAlertSound 2 240
    PlayEffect Green
    MinimapIcon 1 Green Diamond

# [PF-3] 稀有弓 (黃弓一律毒綠亮框＋綠光柱，拓荒每 10-15 級必換弓！)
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

# [PF-4] 高物理／雙弦藍弓基底 (拓荒隱藏一般白弓，保留藍弓檢視詞綴)
Show
    Class == "Bows"
    Rarity Magic
    BaseType "Dualstring Bow" "Twin Bow" "Gemini Bow" "Zealot Bow" "Warmonger Bow" "Obliterator Bow" "Artillery Bow" "Cavalry Bow" "Composite Bow" "Warden Bow" "Snakewood Shortbow" "Ironwood Shortbow" "Shortbow" "Recurve Bow" "Heavy Bow" "Warbow" "Greatbow"
    SetFontSize 37
    SetTextColor 165 243 190 255
    SetBorderColor 74 222 128 230
    SetBackgroundColor 10 30 18 225

# [PF-5] 毒弓核心箭袋 (黃箭袋＋優質白藍基底)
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

# [PF-6] 移速鞋候選 (拓荒藍/黃鞋高亮，優先翻 20-35% 移速)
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

# [PF-7] 純閃避 / EV-ES 稀有防具 (胸甲/頭/手，自動避開純護甲重裝)
Show
    Class == "Body Armours" "Helmets" "Gloves"
    Rarity Rare
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 110 255
    SetBorderColor 74 222 128 240
    SetBackgroundColor 14 32 20 230

# [PF-8] 精魂項鍊基底 (Solar Amulet) & 紫晶混抗戒 (Amethyst Ring)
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
# ==============================================================================

# [PF-1] 流派核心傳奇基底 (裂舌 / 瘟疫之指 / 蝮吻 / 明恩 / 屍骨之靴)
Show
    Rarity Unique
    BaseType "Zealot Bow" "Gauze Wraps" "Spined Bracers" "Amethyst Ring" "Iron Greaves" "Dualstring Bow"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 175 75 20 255
    PlayAlertSound 6 300
    PlayEffect Green
    MinimapIcon 0 Green Star

# [PF-2] 鐵符文 (高階/完美優先高亮)
Show
    BaseType "Iron Rune"
    SetFontSize 38
    SetTextColor 74 222 128 255
    SetBorderColor 250 204 21 255
    SetBackgroundColor 12 42 22 240
    PlayAlertSound 2 220
    PlayEffect Green
    MinimapIcon 1 Green Diamond

# [PF-3] 異界高階黃弓 & ilvl 75+ 頂級弓做裝胚子
Show
    Class == "Bows"
    Rarity Rare
    SetFontSize 41
    SetTextColor 74 222 128 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 10 38 22 245
    PlayEffect Green Temp
    MinimapIcon 1 Green Hexagon

Show
    Class == "Bows"
    Rarity <= Magic
    ItemLevel >= 75
    BaseType "Gemini Bow" "Twin Bow" "Dualstring Bow" "Zealot Bow" "Warmonger Bow" "Obliterator Bow" "Artillery Bow"
    SetFontSize 37
    SetTextColor 165 243 190 255
    SetBorderColor 74 222 128 240
    SetBackgroundColor 10 30 18 230

# [PF-4] 異界高階箭袋 & ilvl 75+ 頂級箭袋基底
Show
    Class == "Quivers"
    Rarity Rare
    SetFontSize 40
    SetTextColor 74 222 128 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 10 35 20 240
    MinimapIcon 2 Green Hexagon

Show
    Class == "Quivers"
    Rarity <= Magic
    ItemLevel >= 75
    BaseType "Toxic Quiver" "Broadhead Quiver" "Volant Quiver" "Penetrating Quiver" "Primed Quiver"
    SetFontSize 35
    SetTextColor 165 243 190 255
    SetBorderColor 74 222 128 210
    SetBackgroundColor 10 28 18 215

# [PF-5] 純閃避 / EV-ES 稀有防具
Show
    Class == "Boots" "Body Armours" "Helmets" "Gloves"
    Rarity Rare
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 110 255
    SetBorderColor 74 222 128 240
    SetBackgroundColor 14 32 20 230

# [PF-6] ilvl 72+ 精魂項鍊 & 紫晶混抗戒
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    ItemLevel >= 72
    BaseType "Solar Amulet" "Amethyst Ring"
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

  endgame: {
    match: /4-very-strict/i,
    out: 'filters/03-Pathfinder-Poison-Endgame.filter',
    stageTitle: '階段 3：異界後期 T11–T15+ (NeverSink 1.0 Very-Strict + 毒爆追獵者置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 毒爆箭矢追獵者 (Poisonburst Arrow Pathfinder)
# 階段 3：異界後期 T11–T15+ 高速刷圖 — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# ==============================================================================

# [PF-1] 流派核心傳奇基底
Show
    Rarity Unique
    BaseType "Zealot Bow" "Gauze Wraps" "Spined Bracers" "Amethyst Ring" "Iron Greaves" "Dualstring Bow"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 175 75 20 255
    PlayAlertSound 6 300
    PlayEffect Green
    MinimapIcon 0 Green Star

# [PF-2] ilvl 80+ 頂級毒弓做裝胚子 (Gemini / Twin / Dualstring / Zealot / Warmonger / Obliterator)
Show
    Class == "Bows"
    Rarity <= Rare
    ItemLevel >= 80
    BaseType "Gemini Bow" "Twin Bow" "Dualstring Bow" "Zealot Bow" "Warmonger Bow" "Obliterator Bow"
    SetFontSize 42
    SetTextColor 74 222 128 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 10 40 22 245
    PlayAlertSound 2 220
    PlayEffect Green
    MinimapIcon 1 Green Hexagon

# [PF-3] ilvl 80+ 頂級箭袋胚子
Show
    Class == "Quivers"
    Rarity <= Rare
    ItemLevel >= 80
    BaseType "Toxic Quiver" "Broadhead Quiver" "Volant Quiver" "Penetrating Quiver" "Primed Quiver"
    SetFontSize 40
    SetTextColor 74 222 128 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 10 36 20 240
    MinimapIcon 2 Green Hexagon

# [PF-4] ilvl 80+ 精魂項鍊 & 紫晶混抗戒
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    ItemLevel >= 80
    BaseType "Solar Amulet" "Amethyst Ring"
    SetFontSize 41
    SetTextColor 250 204 21 255
    SetBorderColor 74 222 128 255
    SetBackgroundColor 35 28 10 245
    PlayEffect Yellow Temp
    MinimapIcon 1 Yellow Circle

# [PF-5] ilvl 80+ 頂級閃避 / EV-ES 稀有防具
Show
    Class == "Boots" "Body Armours" "Helmets" "Gloves"
    Rarity Rare
    ItemLevel >= 80
    BaseEvasion > 0
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 110 255
    SetBorderColor 74 222 128 240
    SetBackgroundColor 14 32 20 235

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
# [CUSTOM OVERLAY] PoE2 1.0 女巫獄火師召喚軍團 (Infernalist Minion Army)
# 階段 1：第 1–6 章劇情拓荒 — 本區塊置頂於 NeverSink 1.0 Semi-Strict 之上
# 熾焰橘框 = 本流派專屬裝備（權杖 / 召喚頭盔 / 紋章盾 / ES 防具 / 移速鞋 / 精魂項鍊 / 無鑲嵌戒 / 核心傳奇）
# 其餘全遊戲通貨、傳奇物價分層、1.0 新賽季物品皆由下方 NeverSink 1.0 完整底座負責！
# ==============================================================================

# [INF-1] 會用到的傳奇基底：晨曦之擁、烏勒爾之骨、元素的庇護、嗜血英雄、萌芽希望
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

# [INF-2] 稀有權杖：看召喚物技能等級、精魂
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

# [INF-3] 魔法權杖底材。雜響權杖多送 2 隻骷髏戰士
Show
    Class == "Sceptres"
    Rarity Magic
    BaseType "Rattling Sceptre" "Omen Sceptre" "Shrine Sceptre" "Stoic Sceptre"
    SetFontSize 38
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 230
    SetBackgroundColor 38 18 10 225

# [INF-4] 能量護盾稀有頭盔：看召喚物技能等級
Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 41
    SetTextColor 251 146 60 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 42 18 12 240
    PlayEffect Orange Temp
    MinimapIcon 2 Orange Hexagon

# [INF-5] 能量護盾紋章盾
Show
    Class == "Crest Shields"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 38 18 12 235
    MinimapIcon 2 Orange Square

# [INF-6] 移速鞋候選 (拓荒藍/黃鞋高亮，優先翻 20-35% 移速)
Show
    Class == "Boots"
    Rarity Rare
    SetFontSize 39
    SetTextColor 255 235 120 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 40 22 12 235

Show
    Class == "Boots"
    Rarity Magic
    BaseEnergyShield > 0
    AreaLevel <= 65
    SetFontSize 34
    SetTextColor 180 215 255 255
    SetBorderColor 251 146 60 185
    SetBackgroundColor 24 18 28 210

# [INF-7] 能量護盾稀有防具（胸甲、手套）
Show
    Class == "Body Armours" "Gloves"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 38
    SetTextColor 255 225 130 255
    SetBorderColor 251 146 60 235
    SetBackgroundColor 34 18 14 230

# [INF-8] 精魂項鍊 (Solar Amulet)、紫晶混抗戒 (Amethyst Ring)、無鑲嵌戒 (Unset Ring 多 1 技能孔)
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    BaseType "Solar Amulet" "Amethyst Ring" "Unset Ring"
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 42 26 10 240
    MinimapIcon 2 Yellow Circle

${CLEAN_CAMPAIGN_WHITES}
# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  infEarlyMaps: {
    match: /3-strict/i,
    out: 'filters/05-Infernalist-Minion-EarlyMaps.filter',
    stageTitle: '階段 2：異界初期 T1–T10 (NeverSink 1.0 Strict + 獄火師召喚置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 女巫獄火師召喚軍團 (Infernalist Minion Army)
# 階段 2：異界初期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# ==============================================================================

# [INF-1] 會用到的傳奇基底：烏勒爾之骨、元素的庇護、嗜血英雄、萌芽希望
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

# [INF-2] 稀有權杖，和物品等級 75 以上的權杖底材
Show
    Class == "Sceptres"
    Rarity Rare
    SetFontSize 42
    SetTextColor 251 146 60 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 48 20 10 245
    PlayEffect Orange Temp
    MinimapIcon 1 Orange Hexagon

Show
    Class == "Sceptres"
    Rarity <= Magic
    ItemLevel >= 75
    BaseType "Rattling Sceptre" "Omen Sceptre" "Shrine Sceptre" "Stoic Sceptre"
    SetFontSize 38
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 240
    SetBackgroundColor 38 18 10 230

# [INF-3] 能量護盾稀有頭盔：召喚物技能等級 +2
Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 40
    SetTextColor 251 146 60 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 42 18 12 240
    MinimapIcon 2 Orange Hexagon

# [INF-4] 能量護盾稀有防具與紋章盾 (ES 胸甲 / 手套 / 鞋子 / 紋章盾)
Show
    Class == "Body Armours" "Gloves" "Boots" "Crest Shields"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 38
    SetTextColor 255 225 130 255
    SetBorderColor 251 146 60 235
    SetBackgroundColor 34 18 14 230

# [INF-5] ilvl 72+ 精魂項鍊 / 紫晶混抗戒 / 無鑲嵌戒
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    ItemLevel >= 72
    BaseType "Solar Amulet" "Amethyst Ring" "Unset Ring"
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 42 26 10 240
    MinimapIcon 2 Yellow Circle

# [INF-9] 藍寶石：召喚物傷害、最大能量護盾
Show
    Class == "Jewels"
    BaseType == "Sapphire"
    Rarity <= Rare
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 38 18 12 235
    MinimapIcon 2 Orange Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  infEndgame: {
    match: /4-very-strict/i,
    out: 'filters/06-Infernalist-Minion-Endgame.filter',
    stageTitle: '階段 3：異界後期 T11–T15+ (NeverSink 1.0 Very-Strict + 獄火師召喚置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 女巫獄火師召喚軍團 (Infernalist Minion Army)
# 階段 3：異界後期 T11–T15+ 高速刷圖 — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# ==============================================================================

# [INF-1] 會用到的傳奇基底：烏勒爾之骨、元素的庇護、嗜血英雄、萌芽希望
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

# [INF-2] 物品等級 80 以上的權杖：召喚物技能等級、精魂
Show
    Class == "Sceptres"
    Rarity <= Rare
    ItemLevel >= 80
    BaseType "Rattling Sceptre" "Omen Sceptre" "Shrine Sceptre" "Stoic Sceptre"
    SetFontSize 43
    SetTextColor 251 146 60 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 48 20 10 245
    PlayAlertSound 2 220
    PlayEffect Orange
    MinimapIcon 1 Orange Hexagon

# [INF-3] ilvl 80+ 頂級精魂項鍊 / 紫晶混抗戒 / 無鑲嵌戒
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    ItemLevel >= 80
    BaseType "Solar Amulet" "Amethyst Ring" "Unset Ring"
    SetFontSize 41
    SetTextColor 250 204 21 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 42 26 10 245
    PlayEffect Yellow Temp
    MinimapIcon 1 Yellow Circle

# [INF-4] 物品等級 80 以上的能量護盾稀有頭盔：召喚物技能等級 +2
Show
    Class == "Helmets"
    Rarity Rare
    ItemLevel >= 80
    BaseEnergyShield > 0
    SetFontSize 40
    SetTextColor 251 146 60 255
    SetBorderColor 251 146 60 255
    SetBackgroundColor 42 18 12 240
    MinimapIcon 2 Orange Hexagon

# [INF-5] ilvl 80+ 頂級能量護盾防具與紋章盾
Show
    Class == "Body Armours" "Gloves" "Boots" "Crest Shields"
    Rarity Rare
    ItemLevel >= 80
    BaseEnergyShield > 0
    SetFontSize 38
    SetTextColor 255 225 130 255
    SetBorderColor 251 146 60 235
    SetBackgroundColor 34 18 14 235

# [INF-9] 藍寶石：召喚物傷害、最大能量護盾
Show
    Class == "Jewels"
    BaseType == "Sapphire"
    Rarity <= Rare
    ItemLevel >= 75
    SetFontSize 40
    SetTextColor 253 186 116 255
    SetBorderColor 251 146 60 245
    SetBackgroundColor 38 18 12 235
    MinimapIcon 2 Orange Diamond

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  shamanCampaign: {
    match: /2-semi-strict/i,
    out: 'filters/07-Shaman-Minion-Campaign.filter',
    stageTitle: '階段 1：第 1–6 章劇情拓荒 (NeverSink 1.0 Semi-Strict + 薩滿精魂召喚置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 德魯伊薩滿海量精魂召喚大軍 (Shaman Spirit Minion Army)
# 階段 1：第 1–6 章劇情拓荒 — 本區塊置頂於 NeverSink 1.0 Semi-Strict 之上
# 靈翠青金框 = 本流派專屬裝備（權杖 / 多護符欄位腰帶 / ES 召喚頭盔 / 紋章盾 / ES 防具 / 移速鞋 / 精魂項鍊 / 無鑲嵌戒 / 核心傳奇）
# 其餘全遊戲通貨、傳奇物價分層、1.0 新賽季物品皆由下方 NeverSink 1.0 完整底座負責！
# ==============================================================================

# [SHM-1] 流派核心傳奇基底 (橡誓者 / 晨曦之擁 / 鬧鬼 / 烏勒爾之骨)
Show
    Rarity Unique
    BaseType "Sigil Crest Shield" "Pilgrim Vestments" "Tattered Robe" "Lattice Sandals"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 15 110 100 255
    PlayAlertSound 6 300
    PlayEffect Cyan
    MinimapIcon 0 Cyan Star

# [SHM-2] 稀有權杖 (召喚師本體！優先翻 +召喚物技能等級 與 高精魂)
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

# [SHM-3] 白藍權杖基底 (Rattling 送免費骷髏戰士，方便點蛻變/增幅/富豪做過渡權杖)
Show
    Class == "Sceptres"
    Rarity Magic
    BaseType "Rattling Sceptre" "Omen Sceptre" "Shrine Sceptre" "Stoic Sceptre"
    SetFontSize 38
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 230
    SetBackgroundColor 10 34 34 225

# [SHM-4] 薩滿關鍵：稀有腰帶 (必撿！優先翻多「護符欄位」解鎖 1.0 最高 6 空位 = +240 精魂！)
Show
    Class == "Belts"
    Rarity Rare
    SetFontSize 41
    SetTextColor 250 204 21 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 16 44 38 240
    PlayEffect Cyan Temp
    MinimapIcon 2 Cyan Diamond

# [SHM-5] 能量護盾稀有頭盔 (必撿！頭盔可洗出 +1~2 全部召喚物技能等級)
Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 41
    SetTextColor 45 212 191 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 10 38 40 240
    PlayEffect Cyan Temp
    MinimapIcon 2 Cyan Hexagon

# [SHM-6] 能量護盾紋章盾 (副手高格擋＋高護盾防禦核心)
Show
    Class == "Crest Shields"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 40
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 245
    SetBackgroundColor 10 34 36 235
    MinimapIcon 2 Cyan Square

# [SHM-7] 移速鞋候選 (拓荒藍/黃鞋高亮，優先翻 20-35% 移速)
Show
    Class == "Boots"
    Rarity Rare
    SetFontSize 39
    SetTextColor 255 235 120 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 14 36 34 235

Show
    Class == "Boots"
    Rarity Magic
    BaseEnergyShield > 0
    AreaLevel <= 65
    SetFontSize 34
    SetTextColor 180 235 245 255
    SetBorderColor 45 212 191 185
    SetBackgroundColor 12 26 30 210

# [SHM-8] 能量護盾稀有防具 (胸甲/手套，搭配冷酷之宴 200% 溢滿護盾)
Show
    Class == "Body Armours" "Gloves"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 38
    SetTextColor 255 225 130 255
    SetBorderColor 45 212 191 235
    SetBackgroundColor 12 32 34 230

# [SHM-9] 精魂項鍊 (Solar Amulet)、紫晶混抗戒 (Amethyst Ring)、無鑲嵌戒 (Unset Ring 多 1 技能孔)
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    BaseType "Solar Amulet" "Amethyst Ring" "Unset Ring"
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 28 36 16 240
    MinimapIcon 2 Yellow Circle

${CLEAN_CAMPAIGN_WHITES}
# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  shamanEarlyMaps: {
    match: /3-strict/i,
    out: 'filters/08-Shaman-Minion-EarlyMaps.filter',
    stageTitle: '階段 2：異界初期 T1–T10 (NeverSink 1.0 Strict + 薩滿精魂召喚置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 德魯伊薩滿海量精魂召喚大軍 (Shaman Spirit Minion Army)
# 階段 2：異界初期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# ==============================================================================

# [SHM-1] 流派核心傳奇基底 (橡誓者 / 鬧鬼 / 烏勒爾之骨 / 晨曦之擁)
Show
    Rarity Unique
    BaseType "Sigil Crest Shield" "Tattered Robe" "Lattice Sandals" "Pilgrim Vestments"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 15 110 100 255
    PlayAlertSound 6 300
    PlayEffect Cyan
    MinimapIcon 0 Cyan Star

# [SHM-2] 異界高階黃權杖 & ilvl 75+ 頂級權杖做裝胚子
Show
    Class == "Sceptres"
    Rarity Rare
    SetFontSize 42
    SetTextColor 45 212 191 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 10 42 42 245
    PlayEffect Cyan Temp
    MinimapIcon 1 Cyan Hexagon

Show
    Class == "Sceptres"
    Rarity <= Magic
    ItemLevel >= 75
    BaseType "Rattling Sceptre" "Omen Sceptre" "Shrine Sceptre" "Stoic Sceptre"
    SetFontSize 38
    SetTextColor 153 246 228 255
    SetBorderColor 45 212 191 240
    SetBackgroundColor 10 34 34 230

# [SHM-3] 薩滿關鍵：高階稀有腰帶 (翻多護符欄位＋高抗性/生命)
Show
    Class == "Belts"
    Rarity Rare
    ItemLevel >= 65
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 16 44 38 240
    MinimapIcon 2 Cyan Diamond

# [SHM-4] 能量護盾稀有頭盔 (+2 召喚物技能等級核心部位)
Show
    Class == "Helmets"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 40
    SetTextColor 45 212 191 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 10 38 40 240
    MinimapIcon 2 Cyan Hexagon

# [SHM-5] 能量護盾稀有防具與紋章盾 (ES 胸甲 / 手套 / 鞋子 / 紋章盾)
Show
    Class == "Body Armours" "Gloves" "Boots" "Crest Shields"
    Rarity Rare
    BaseEnergyShield > 0
    SetFontSize 38
    SetTextColor 255 225 130 255
    SetBorderColor 45 212 191 235
    SetBackgroundColor 12 32 34 230

# [SHM-6] ilvl 72+ 精魂項鍊 / 紫晶混抗戒 / 無鑲嵌戒
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    ItemLevel >= 72
    BaseType "Solar Amulet" "Amethyst Ring" "Unset Ring"
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 28 36 16 240
    MinimapIcon 2 Yellow Circle

# ==============================================================================
# [BASE FILTER] 以下為官方 NeverSink PoE2 1.0 完整底座
# ==============================================================================
`,
  },

  shamanEndgame: {
    match: /4-very-strict/i,
    out: 'filters/09-Shaman-Minion-Endgame.filter',
    stageTitle: '階段 3：異界後期 T11–T15+ (NeverSink 1.0 Very-Strict + 薩滿精魂召喚置頂客製層)',
    rules: `# ==============================================================================
# [CUSTOM OVERLAY] PoE2 1.0 德魯伊薩滿海量精魂召喚大軍 (Shaman Spirit Minion Army)
# 階段 3：異界後期 T11–T15+ 高速刷圖 — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# ==============================================================================

# [SHM-1] 流派核心傳奇基底 (橡誓者 / 鬧鬼 / 烏勒爾之骨)
Show
    Rarity Unique
    BaseType "Sigil Crest Shield" "Tattered Robe" "Lattice Sandals"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 15 110 100 255
    PlayAlertSound 6 300
    PlayEffect Cyan
    MinimapIcon 0 Cyan Star

# [SHM-2] ilvl 80+ 頂級權杖做裝胚子 (洗 +4/+5 全部召喚物技能等級與高精魂！)
Show
    Class == "Sceptres"
    Rarity <= Rare
    ItemLevel >= 80
    BaseType "Rattling Sceptre" "Omen Sceptre" "Shrine Sceptre" "Stoic Sceptre"
    SetFontSize 43
    SetTextColor 45 212 191 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 10 42 42 245
    PlayAlertSound 2 220
    PlayEffect Cyan
    MinimapIcon 1 Cyan Hexagon

# [SHM-3] ilvl 80+ 頂級腰帶 (薩滿多護符欄位＋雙抗高生命做裝/直掉)
Show
    Class == "Belts"
    Rarity Rare
    ItemLevel >= 80
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 16 44 38 245
    MinimapIcon 2 Cyan Diamond

# [SHM-4] ilvl 80+ 頂級精魂項鍊 / 紫晶混抗戒 / 無鑲嵌戒
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    ItemLevel >= 80
    BaseType "Solar Amulet" "Amethyst Ring" "Unset Ring"
    SetFontSize 41
    SetTextColor 250 204 21 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 28 36 16 245
    PlayEffect Yellow Temp
    MinimapIcon 1 Yellow Circle

# [SHM-5] ilvl 80+ 頂級能量護盾稀有頭盔 (+2 召喚等級做裝/直掉)
Show
    Class == "Helmets"
    Rarity Rare
    ItemLevel >= 80
    BaseEnergyShield > 0
    SetFontSize 40
    SetTextColor 45 212 191 255
    SetBorderColor 45 212 191 255
    SetBackgroundColor 10 38 40 240
    MinimapIcon 2 Cyan Hexagon

# [SHM-6] ilvl 80+ 頂級能量護盾防具與紋章盾
Show
    Class == "Body Armours" "Gloves" "Boots" "Crest Shields"
    Rarity Rare
    ItemLevel >= 80
    BaseEnergyShield > 0
    SetFontSize 38
    SetTextColor 255 225 130 255
    SetBorderColor 45 212 191 235
    SetBackgroundColor 12 32 34 235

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
# [CUSTOM OVERLAY] PoE2 1.0 暗影刺客潛伏者・破片穿刺飛鏢陷阱 (Infiltrator Trap)
# 階段 1：第 1–6 章劇情拓荒 — 本區塊置頂於 NeverSink 1.0 Semi-Strict 之上
# 幽影紫框 (RGB 168 85 247) = 本流派專屬裝備（陷阱武器 / 副手匕首 / EV-ES 雙防 / 移速鞋 / 核心傳奇）
# 其餘全遊戲通貨、傳奇物價分層、1.0 新賽季物品皆由下方 NeverSink 1.0 完整底座負責！
# ==============================================================================

# [INF-1] 流派核心傳奇基底 (苦行之履 / 迴光之跡 / 鬧鬼 / 阿茲里的蔑視 / 阿茲里的金履 / 明恩的慧心)
Show
    Rarity Unique
    BaseType "Wrapped Sandals" "Silk Slippers" "Tattered Robe" "Gold Circlet" "Cinched Boots" "Amethyst Ring"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 95 28 145 255
    PlayAlertSound 6 300
    PlayEffect Purple
    MinimapIcon 0 Purple Star

# [INF-2] 稀有陷阱武器 (主手核心！一律幽影紫亮框＋紫光柱，優先找 +全部陷阱技能等級 / 陷阱傷害 / 冷卻恢復)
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

# [INF-3] 白藍陷阱武器基底 (拓荒方便用蛻變→增幅→富豪點出 +陷阱等級武器)
# [INF-TRAP-4] 藍陷阱武器基底 (拓荒隱藏一般白裝)
Show
    Class == "Traps"
    Rarity Magic
    SetFontSize 37
    SetTextColor 233 213 255 255
    SetBorderColor 168 85 247 220
    SetBackgroundColor 24 12 38 225

# [INF-4] 稀有匕首 (武器組 II 副手開暗影斗篷 Shroud 用)
Show
    Class == "Daggers"
    Rarity Rare
    AreaLevel <= 65
    SetFontSize 38
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 220
    SetBackgroundColor 26 12 42 230
    MinimapIcon 2 Purple Triangle

# [INF-5] 高能量護盾稀有頭盔 (吃 Subterfuge Mask：每 1 ES 轉 +2 閃避！)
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

# [INF-6] 移速鞋候選 (拓荒藍/黃鞋高亮，優先翻 20-35% 移速)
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

# [INF-7] 閃避 / EV-ES 稀有防具 (胸甲吃 Spectral Ward ＋ 卡迪根的熔爐符文保護！自動避開純護甲重裝)
Show
    Class == "Body Armours" "Gloves"
    Rarity Rare
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 130 255
    SetBorderColor 168 85 247 235
    SetBackgroundColor 26 14 42 230

# [INF-8] 精魂項鍊基底 (Solar Amulet) & 紫晶混抗戒 (Amethyst Ring)
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    BaseType "Solar Amulet" "Amethyst Ring"
    SetFontSize 39
    SetTextColor 250 204 21 255
    SetBorderColor 168 85 247 245
    SetBackgroundColor 38 22 48 235
    MinimapIcon 2 Yellow Circle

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
# [CUSTOM OVERLAY] PoE2 1.0 暗影刺客潛伏者・破片穿刺飛鏢陷阱 (Infiltrator Trap)
# 階段 2：異界初期 T1–T10 — 本區塊置頂於 NeverSink 1.0 Strict 之上
# ==============================================================================

# [INF-1] 流派核心傳奇基底 (鬧鬼 / 阿茲里的蔑視 / 阿茲里的金履 / 明恩的慧心 / 迴光之跡)
Show
    Rarity Unique
    BaseType "Tattered Robe" "Gold Circlet" "Cinched Boots" "Amethyst Ring" "Silk Slippers"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 95 28 145 255
    PlayAlertSound 6 300
    PlayEffect Purple
    MinimapIcon 0 Purple Star

# [INF-2] 稀有陷阱武器 (一律高亮) 與 ilvl 75+ 白藍頂級陷阱做裝胚子
Show
    Class == "Traps"
    Rarity Rare
    SetFontSize 42
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 32 14 52 245
    PlayAlertSound 2 210
    PlayEffect Purple Temp
    MinimapIcon 1 Purple Hexagon

Show
    Class == "Traps"
    Rarity <= Magic
    ItemLevel >= 75
    SetFontSize 38
    SetTextColor 233 213 255 255
    SetBorderColor 168 85 247 235
    SetBackgroundColor 24 12 38 235
    MinimapIcon 2 Purple Hexagon

# [INF-3] 高能量護盾稀有頭盔 (吃 Subterfuge Mask 轉閃避)
Show
    Class == "Helmets"
    Rarity Rare
    ItemLevel >= 65
    BaseEnergyShield > 0
    SetFontSize 39
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 245
    SetBackgroundColor 30 14 48 235
    MinimapIcon 2 Purple Hexagon

# [INF-4] 閃避 / EV-ES 稀有胸甲、手套、移速鞋 (避開純護甲重裝)
Show
    Class == "Body Armours" "Gloves" "Boots"
    Rarity Rare
    ItemLevel >= 65
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 130 255
    SetBorderColor 168 85 247 230
    SetBackgroundColor 26 14 42 230

# [INF-5] ilvl 72+ 精魂項鍊 (Solar Amulet) & 紫晶混抗戒 (Amethyst Ring)
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    ItemLevel >= 72
    BaseType "Solar Amulet" "Amethyst Ring"
    SetFontSize 40
    SetTextColor 250 204 21 255
    SetBorderColor 168 85 247 245
    SetBackgroundColor 38 22 48 240
    PlayEffect Yellow Temp
    MinimapIcon 2 Yellow Circle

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
# [CUSTOM OVERLAY] PoE2 1.0 暗影刺客潛伏者・破片穿刺飛鏢陷阱 (Infiltrator Trap)
# 階段 3：異界後期 T11–T15+ 高速刷圖 — 本區塊置頂於 NeverSink 1.0 Very-Strict 之上
# 僅高亮流派核心傳奇與 ilvl 80+ 頂級陷阱武器／EV-ES 雙防／精魂項鍊與紫晶戒胚子
# ==============================================================================

# [INF-1] 終局核心傳奇基底 (阿茲里的蔑視 / 阿茲里的金履 / 鬧鬼 / 明恩的慧心)
Show
    Rarity Unique
    BaseType "Gold Circlet" "Cinched Boots" "Tattered Robe" "Amethyst Ring"
    SetFontSize 45
    SetTextColor 255 255 255 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 95 28 145 255
    PlayAlertSound 6 300
    PlayEffect Purple
    MinimapIcon 0 Purple Star

# [INF-2] ilvl 80+ 頂級陷阱武器做裝胚子與稀有直掉 (洗 +4/+5 陷阱技能等級 + 冷卻恢復)
Show
    Class == "Traps"
    Rarity <= Rare
    ItemLevel >= 80
    SetFontSize 43
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 32 14 52 245
    PlayAlertSound 2 220
    PlayEffect Purple
    MinimapIcon 1 Purple Hexagon

# [INF-3] ilvl 80+ 頂級精魂項鍊 / 紫晶混抗戒
Show
    Class == "Amulets" "Rings"
    Rarity <= Rare
    ItemLevel >= 80
    BaseType "Solar Amulet" "Amethyst Ring"
    SetFontSize 41
    SetTextColor 250 204 21 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 38 22 48 245
    PlayEffect Yellow Temp
    MinimapIcon 1 Yellow Circle

# [INF-4] ilvl 80+ 頂級能量護盾稀有頭盔 (吃 Subterfuge Mask)
Show
    Class == "Helmets"
    Rarity Rare
    ItemLevel >= 80
    BaseEnergyShield > 0
    SetFontSize 40
    SetTextColor 216 180 254 255
    SetBorderColor 168 85 247 255
    SetBackgroundColor 30 14 48 240
    MinimapIcon 2 Purple Hexagon

# [INF-5] ilvl 80+ 頂級 EV / EV-ES 稀有防具 (胸甲 / 手套 / 鞋子)
Show
    Class == "Body Armours" "Gloves" "Boots"
    Rarity Rare
    ItemLevel >= 80
    BaseArmour == 0
    SetFontSize 38
    SetTextColor 255 230 130 255
    SetBorderColor 168 85 247 235
    SetBackgroundColor 26 14 42 235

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
