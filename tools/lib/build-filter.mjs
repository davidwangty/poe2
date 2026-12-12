// Fetch official NeverSink PoE2 1.0 filters from GitHub and prepend
// Poisonburst Arrow Pathfinder (毒爆箭矢追獵者) custom highlight overlays.
import path from 'node:path';
import { ROOT, http, writeText } from './core.mjs';

const REPO_API = 'https://api.github.com/repos/NeverSinkDev/NeverSink-Filter-for-PoE2/contents';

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

# [PF-4] 高物理／雙弦白藍弓基底 (方便用蛻變→增幅→富豪點出拓荒弓)
Show
    Class == "Bows"
    Rarity <= Magic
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
    Rarity <= Magic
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
