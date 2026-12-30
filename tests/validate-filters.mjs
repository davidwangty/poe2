import fs from 'node:fs';

const VALID = new Set([
  'Show', 'Hide', 'Minimal', 'Continue', 'Class', 'BaseType', 'Rarity',
  'ItemLevel', 'AreaLevel', 'WaystoneTier', 'Quality', 'Sockets', 'StackSize',
  'BaseEvasion', 'BaseArmour', 'BaseEnergyShield', 'SetFontSize',
  'SetTextColor', 'SetBorderColor', 'SetBackgroundColor', 'PlayAlertSound',
  'PlayEffect', 'MinimapIcon', 'DisableDropSound', 'CustomAlertSound',
  'HasExplicitMod', 'Corrupted', 'Mirrored', 'Identified', 'UnidentifiedItemTier',
  'DropLevel', 'Height', 'Width', 'GemLevel', 'TransfiguredGem', 'FracturedItem',
  'BaseDefencePercentile', 'AnyEnchantment', 'HasImplicitMod', 'LinkedSockets',
  'TwiceCorrupted', 'AlwaysShow', 'HasVaalUniqueMod', 'IsVaalUnique',
]);

let totalErrs = 0;
for (const f of fs.readdirSync('filters').filter((x) => x.endsWith('.filter'))) {
  const full = fs.readFileSync(`filters/${f}`, 'utf8');
  const [overlay, base = ''] = full.split('[BASE FILTER]');
  let errs = 0;
  full.split(/\r?\n/).forEach((l, i) => {
    const t = l.trim();
    if (!t || t.startsWith('#')) return;
    const kw = t.split(/\s+/)[0];
    if (!VALID.has(kw)) { console.error(`${f}:${i + 1} unknown keyword: ${kw}`); errs++; }
    if ((t.split('"').length - 1) % 2 !== 0) { console.error(`${f}:${i + 1} unbalanced quotes`); errs++; }
  });
  const hasBase = base.includes('NeverSink');
  const checks = f.includes('Infiltrator')
    ? ['Class == "Traps"', 'Class == "Daggers"', 'BaseEvasion', 'BaseEnergyShield', 'Solar Amulet', 'Amethyst Ring']
    : f.includes('Shaman')
      ? ['Class == "Sceptres"', '"Belts"', 'Crest Shields', 'BaseEnergyShield', 'Rattling Sceptre', 'Solar Amulet', 'Amethyst Ring', 'Unset Ring']
      : f.includes('Infernalist')
        ? ['Class == "Sceptres"', 'Crest Shields', 'BaseEnergyShield', 'Rattling Sceptre', 'Solar Amulet', 'Amethyst Ring', 'Unset Ring']
        : ['Class == "Bows"', 'Class == "Quivers"', 'BaseEvasion', 'Iron Rune', 'Solar Amulet', 'Amethyst Ring', 'Dualstring Bow'];
  const missingInBase = checks.filter((c) => !base.includes(c));
  console.log(`${f}: overlay ${errs === 0 ? 'OK' : errs + ' ERRS'} | NeverSink 1.0 base: ${hasBase ? 'YES' : 'NO'} | base cross-check missing: ${missingInBase.length ? missingInBase.join(', ') : 'none'}`);
  totalErrs += errs + (hasBase ? 0 : 1);
}
const readme = fs.readFileSync('filters/README.md', 'utf8');
for (const f of fs.readdirSync('filters').filter((x) => x.endsWith('.filter') && !readme.includes(x))) { totalErrs += 1; console.log(`✗ filters/README.md 沒有列出 ${f}，請加一列`); }
process.exit(totalErrs ? 1 : 0);
