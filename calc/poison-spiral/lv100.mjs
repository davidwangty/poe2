// Lv 94 → 100: one more shared point per level on top of the published Lv 96 code (116 points), with the life of that level. Run sv-pub.mjs first, it writes the code.
//   node lv100.mjs     prints the route of the guide, the last steps with the war banner, and the points for survival
import fs from 'node:fs';import {fileURLToPath} from 'node:url';import {startPob,codeToXml} from '../../tools/pob-headless/pob.mjs';
const KEYS=['CombinedDPS','TotalDPS','PoisonDPS','PoisonStacksMax','PoisonDuration','PoisonChance','PoisonStackPotential','Speed'];// the short output of 'config' has no poison fields
export async function steps({code,skill,damage,plans,banner}){const xml=codeToXml(code),p=await startPob(),at=l=>xml.replace(/(<Build [^>]*\blevel=")\d+/,(_,a)=>a+l);const load=async(l,x=at(l))=>p.ask({op:'load',xml:x,skill});
const full=async(ids,x,l,config={})=>{await load(l,x);if(ids.length)await p.ask({op:'alloc',add:ids});const o=(await p.ask({op:'config',config})).output;const v=(await p.ask({op:'trees',trees:[{main:[],ws2:[]}],keys:KEYS,keep:true})).list[0];return{...o,...Object.fromEntries(KEYS.map((k,i)=>[k,v[i]]))}};let b;
const line=(t,o)=>{b??=o;const d=damage(o),f=damage(b);console.log(`${t} | ${Math.round(d/1e4)} | ${((d/f-1)*100).toFixed(1)}% | ehp ${Math.round(o.TotalEHP)} | life ${o.Life} es ${o.EnergyShield} | phys ${Math.round(o.PhysicalMaximumHitTaken)} fire ${Math.round(o.FireMaximumHitTaken)}`)};
line('Lv 96, 116 points',await full([],at(96),96));for(const[name,ids]of Object.entries(plans))for(let i=1;i<=ids.length;i++)line(`${name} Lv ${93+i} +${ids[i-1]}`,await full(ids.slice(0,i),at(93+i),93+i));
const route=Object.values(plans)[0];for(const[n,l]of[[0,96],[3,96],[7,100]]){const{x=at(l),config}=banner(at(l));line(`banner Lv ${l}, ${116+n} points`,await full(route.slice(0,n),x,l,config))}p.close()}
if(process.argv[1]===fileURLToPath(import.meta.url)){const{real}=await import('./svm.mjs');
await steps({code:JSON.parse(fs.readFileSync('./sv-pub.json'))['96'].code,skill:'Spiral Volley',damage:o=>real(o).d,
plans:{route:[2200,35689,34543,59390,53539,46705,23374],survival:[62841,17367,12761,12249]},
banner:x=>({x:x.replace(/<Skill [^>]*>\s*<Gem [^>]*nameSpec="War Banner"[\s\S]*?<\/Skill>/,s=>s.replace(/enabled="false"/g,'enabled="true"')),config:{bannerPlanted:true}})})}
