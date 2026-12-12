import fs from 'node:fs';

const VALID = new Set([
  'Show', 'Hide', 'Class', 'BaseType', 'Rarity', 'ItemLevel', 'AreaLevel',
  'WaystoneTier', 'Quality', 'Sockets', 'StackSize', 'BaseEvasion',
  'BaseArmour', 'BaseEnergyShield', 'SetFontSize', 'SetTextColor',
  'SetBorderColor', 'SetBackgroundColor', 'PlayAlertSound', 'PlayEffect',
  'MinimapIcon',
]);

let totalErrs = 0;
for (const f of fs.readdirSync('filters').filter((x) => x.endsWith('.filter'))) {
  const lines = fs.readFileSync(`filters/${f}`, 'utf8').split(/\r?\n/);
  let errs = 0;
  lines.forEach((l, i) => {
    const t = l.trim();
    if (!t || t.startsWith('#')) return;
    const kw = t.split(/\s+/)[0];
    if (!VALID.has(kw)) { console.error(`${f}:${i + 1} unknown keyword: ${kw}`); errs++; }
    if ((t.split('"').length - 1) % 2 !== 0) { console.error(`${f}:${i + 1} unbalanced quotes`); errs++; }
  });
  console.log(`${f}: ${errs === 0 ? 'SYNTAX OK' : `${errs} ERRORS`}`);
  totalErrs += errs;
}
process.exit(totalErrs ? 1 : 0);
