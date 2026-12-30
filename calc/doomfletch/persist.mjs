// value of persistent skills and their supports for the user's build (skills are toggled in the XML)
import { startPob, me, CFG } from './lib.mjs';import { setup, BASE, VAR } from './search.mjs';import * as I from './items.mjs';
const RE=n=>new RegExp(`<Skill [^>]*>\\s*<Gem [^>]*nameSpec="${n}"[\\s\\S]*?</Skill>`);
export const off=(x,n)=>x.replace(RE(n),s=>s.replace('<Skill enabled="true"','<Skill enabled="false"'));
export const add=(x,n,lv,sup=[],q=0)=>x.replace('</SkillSet>',`<Skill enabled="true" includeInFullDPS="nil" label="" mainActiveSkill="1" mainActiveSkillCalcs="nil" set1="true" set2="true" set3="true">${[[n,lv,q],...sup.map(s=>[s,1,0])].map(([a,l,qq])=>`<Gem corruptLevel="0" corrupted="nil" count="1" enableGlobal1="true" enableGlobal2="true" enabled="true" level="${l}" nameSpec="${a}" quality="${qq}"/>`).join('')}</Skill></SkillSet>`);
export const nosup=(x,n)=>x.replace(RE(n),s=>{const g=s.match(/<Gem [^>]*\/>/g);return s.replace(/<Gem [\s\S]*\/>/,g[0]);});
const code=`local b=... local o=b.calcsTab.mainOutput local r={} for _,k in ipairs({"TotalDPS","TotalEHP","Life","Ward","EnergyShield","Evasion","EvadeChance","DeflectChance","Speed","ManaCost","ManaRegenRecovery","LifeRegenRecovery","SpiritReserved","Spirit","PhysicalMaximumHitTaken","FireMaximumHitTaken","ChaosMaximumHitTaken","LifeFlaskRecovery"}) do local v=o[k] if type(v)=="number" then r[k]=v end end return r`;
export const get=async(p,xml,cfg=CFG)=>{await p.ask({op:'load',xml,skill:'Spiral Volley',config:cfg,brief:true});return p.ask({op:'eval',code});};
if(process.argv[1].endsWith('persist.mjs')){
 const p=await startPob();const C={...CFG,conditionBeenHitRecently:false,conditionMoving:false,conditionFullLife:true};
 const base=me();const show=async(n,x)=>{const o=await get(p,x,C);console.log(n.padEnd(44),`DPS ${Math.round(o.TotalDPS/1e3)}k EHP ${Math.round(o.TotalEHP)} Life ${o.Life} Ward ${o.Ward??0} Eva ${o.Evasion} evade ${o.EvadeChance}% spd ${(o.Speed||0).toFixed(2)} mana ${o.ManaCost}/${Math.round(o.ManaRegenRecovery)} liferegen ${Math.round(o.LifeRegenRecovery)} reserve ${o.SpiritReserved}/${o.Spirit}`);return o;};
 await show('user now',base);
 for(const n of ['Remnants of Kalguur','Combat Frenzy','Herald of Ash','Wind Dancer','Leylines','Scapegoat'])await show('- '+n,off(base,n));
 await show('Remnants without supports',nosup(base,'Remnants of Kalguur'));
 for(const [n,l] of [['Charge Regulation',14],['Ghost Dance',14],['Herald of Ice',14],['Trinity',14]])await show('+ '+n+' '+l,add(base,n,l));
 await show('+ Charge Regulation 14 q20',add(base,'Charge Regulation',14,[],20));
 for(const s of ['Clarity I','Clarity II','Vitality I','Vitality II','Precision I','Precision II','Herbalism I','Herbalism II','Cannibalism II','Direstrike II','Cool Headed'])await show('  Remnants + '+s,nosup(base,'Remnants of Kalguur').replace(RE('Remnants of Kalguur'),m=>m.replace('</Skill>',`<Gem corruptLevel="0" corrupted="nil" count="1" enableGlobal1="true" enableGlobal2="true" enabled="true" level="1" nameSpec="${s}" quality="0"/></Skill>`)));
 p.close();process.exit(0);
}
