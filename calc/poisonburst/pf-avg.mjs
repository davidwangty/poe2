import { salvo } from './t82.mjs';
// average poison damage per second of Toxic Growth (3 of 4 pustules hit) plus the gas cloud over T seconds; m = with flask charges, e = without
export const avg = (m, e, T = 20) => { const a = m['Toxic Growth'], b = e['Toxic Growth'], g = m['Gas Arrow']; const o = { mana: a.Mana, regen: a.ManaRegenRecovery ?? a.Mana * 0.04 * 1.5, cost: a.ManaCost, speed: a.Speed, chargesShots: 10, perFull: a.per, perEmpty: b.per, cap: a.PoisonStacksMax, dur: a.PoisonDuration, pust: 3, gas: g.full, flaskMana: 550, T: T + 0.1, hitFull: a.TotalDPS / a.Speed, hitEmpty: b.TotalDPS / b.Speed }; return salvo(o)[T][0] / T; };
export const peak = (m) => { const a = m['Toxic Growth']; return a.full + m['Gas Arrow'].full + 3 * a.TotalDPS; };
