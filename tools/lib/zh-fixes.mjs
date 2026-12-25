// PoE2DB's Chinese cards sometimes drop or change a number. Each line here was compared with the English page (Dec 2026).
// { <English name>: [[wrong Chinese line, corrected line], …] }; an empty first entry adds a line that is missing.
export const GEM_FIXES = {
  "Arbiter's Reach": [['當被輔助的技能啟用時，你每6秒會使存在範圍內的友方 獲得等同於你10%最大生命的守護，持續6秒', '當被輔助的技能啟用時，你每6秒會使存在範圍內的友方 獲得等同於你10%最大生命的守護，持續4秒']],
  "Medved's Felling": [['被輔助的技能若能支付每 5 點盛怒消耗最大生命 1% 的代價，便會獲得梅德偉的殞落', '使用被輔助的技能時，每5點盛怒失去1%最大生命\n被輔助的技能近戰擊中時，獲得等同於10%最大盛怒的盛怒\n被輔助的技能每5點盛怒增加5%攻擊速度']],
  "Styrn's Mountain": [['當使用被輔助技能時，擁有25%更多沉重暈眩暈眩門檻', '當使用被輔助技能時，擁有50%更多沉重暈眩的暈眩門檻']],
  "Vruun's Inevitability": [['', '被輔助的技能若6秒內沒有產生連擊，就會失去連擊']],
  'Dagger Stab': [['', '伏擊時，兩把武器會分別擊中，但造成30%更少傷害']],
  Firestorm: [['顆球', '每0.2秒落下1顆']],
  Icestorm: [['顆球', '每0.15秒落下1顆']],
  Frostflame: [['擊中一名被元素異常狀態影響的稀有或傳奇目標時有5%機率召喚一個阿茲莫里群落', '受影響的點燃每秒造成的傷害，每達到敵人異常狀態門檻的1%，就有5%更多冰凍累積']],
  'Frostflame Nova': [['擊中一名被元素異常狀態影響的稀有或傳奇目標時有10%機率召喚一個阿茲莫里群落', '受影響的點燃每秒造成的傷害，每達到敵人異常狀態門檻的1%，就有10%更多冰凍累積']],
  Skewer: [['施加等同於8%目標最大生命的弱點', '施加等同於8%目標最大生命的弱點；目標處於沉重暈眩時為16%']],
  'Blazing Vortex': [['發射個額外投射物', '發射7個額外投射物']],
};
export const UNIQUE_FIXES = { Gamblesprint: [['擊中時隨機獲得40%的移動速度加成，直到再次擊中', '被擊中時隨機獲得0%至40%移動速度，直到再次被擊中']] };
export const CURRENCY_FIXES = { 'Carved Mischief': [['頭部: 承受殘暴打擊獲得等同於10%最大生命的守護', '頭部: 承受殘暴打擊時，獲得等同於10%最大生命的守護，持續4秒']],
  'Essence of the Sanguar': [['長杖或法杖: Empowered Spells inflict Corrupted Blood on', '長杖或法杖: 賦能法術會於擊中時'], ['Hit equal to (20—30)% of Damage Dealt', '施加等同於(20—30)%造成傷害的腐化之血']] };

/** Applies the fixes to a list of string arrays; returns the names whose wrong line is gone (PoE2DB corrected it: remove the entry). */
export function applyFixes(cards, fixes, arraysOf) {
  const stale = [];
  for (const [en, list] of Object.entries(fixes)) {
    const card = cards.find((c) => c.en === en); if (!card) { stale.push(`${en}: no such card`); continue; }
    for (const [from, to] of list) {
      const lines = to.split('\n'); const arrays = arraysOf(card);
      if (arrays.some((a) => lines.every((l) => a.includes(l)))) continue; // already right
      if (!from) { arrays.at(-1).push(...lines); continue; }
      const hit = arrays.filter((a) => a.includes(from)); if (!hit.length) { stale.push(`${en}: ${from}`); continue; }
      for (const a of hit) for (let i; (i = a.indexOf(from)) >= 0;) a.splice(i, 1, ...lines);
    }
  }
  return stale;
}
