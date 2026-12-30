import fs from 'node:fs'; import path from 'node:path';
import { startPob, startPool, codeToXml, xmlToCode, withQuestRewards } from '../../tools/pob-headless/pob.mjs';
export { codeToXml, xmlToCode };
// NOQ=1: without the seven choice rewards (how the first versions counted)
export const wqr = (x, o) => { const y = withQuestRewards(x, o); return process.env.NOQ ? y.replace(/<VariantOverride [^>]*>/g, "") : y; };
export { wqr as withQuestRewards };
// XMLDUMP=<dir>: write the PoB files every job loads, <batch>-<job>.json { label, xmls }
const dumpP = (P, push, pushA = () => {}) => new Proxy(P, { get: (o, k) => (k === 'ask' ? (m) => { if (m.op === 'load' && m.xml) push(m.xml); if (m.op === 'attrs' && m.set) pushA(m.set); return o.ask(m); } : typeof o[k] === 'function' ? o[k].bind(o) : o[k]) });
const pool0 = startPool; let batch = 0; const startPool2 = async (...a) => { const pool = await pool0(...a); const dir = process.env.XMLDUMP; if (!dir) return pool; fs.mkdirSync(dir, { recursive: true }); const run0 = pool.run.bind(pool); pool.run = (jobs, fn) => { const b = batch++; return run0(jobs.map((j, i) => ({ i, j })), async (p, w) => { const xmls = [], attrsets = []; const r = await fn(dumpP(p, (x) => xmls.push(x), (a) => attrsets.push(a)), w.j); fs.writeFileSync(`${dir}/${b}-${String(w.i).padStart(3, '0')}.json`, JSON.stringify({ label: Array.isArray(w.j) ? w.j.slice(0, 2) : [w.j.i, w.j.n ?? w.j.t ?? w.j.name].filter((x) => x != null), xmls, attrs: Object.assign({}, ...attrsets) })); return r; }); }; return pool; };
export { startPool2 as startPool }; let solo = 0; const startPob2 = async (...a) => { const p = await startPob(...a); const dir = process.env.XMLDUMP; if (!dir) return p; fs.mkdirSync(dir, { recursive: true }); let cur = null; const save = () => fs.writeFileSync(cur.f, JSON.stringify({ label: [], xmls: [cur.x], attrs: cur.a })); return dumpP(p, (x) => { cur = { f: `${dir}/s-${String(solo++).padStart(3, '0')}.json`, x, a: {} }; save(); }, (a) => { Object.assign(cur.a, a); save(); }); }; export { startPob2 as startPob };
export const R='../../';
export const D='./builds/';
export const CFG={conditionBeenHitRecently:true,conditionEnemyShocked:true,conditionShockedEnemyRecently:true,conditionIgnitedEnemyRecently:true,conditionChilledEnemyRecently:true,parryActive:true,DisableEHPGainOnBlock:true,conditionEnemyChilled:true,conditionEnemyIgnited:true,conditionMoving:true,multiplierNearbyEnemies:1,multiplierNearbyRareOrUniqueEnemies:1,useFrenzyCharges:true,windDancerStacks:3};


// the user's own character; Opportunity in flask 1 for the calculation because PoB only reads The Lethal Draw's flask from slot 1
export const me=(opt)=>withQuestRewards(fs.readFileSync(D+'me/'+(process.env.ME||'user8-fix')+'.xml','utf8'),opt);
export const fmt=o=>`DPS ${Math.round(o.TotalDPS/1e3)}k EHP ${Math.round(o.TotalEHP)} Life ${o.Life} ES ${o.EnergyShield} Eva ${o.Evasion} Defl ${Math.round(o.DeflectChance)} res ${o.FireResist}/${o.ColdResist}/${o.LightningResist}/${o.ChaosResist} over ${o.FireResistOverCap}/${o.ColdResistOverCap}/${o.LightningResistOverCap} spirit ${o.Spirit} Dex ${o.Dex}/${o.ReqDex} Str ${o.Str}/${o.ReqStr} Int ${o.Int}/${o.ReqInt} spd ${o.Speed?.toFixed(2)} mana ${o.ManaCost} frz ${o.FrenzyChargesMax}`;
