// tree search for one gear variant and budget: node search.mjs <variant> <budget> <weight> [level] [kicks]
import fs from 'node:fs';import { startPob, startPool, CFG, me, fmt } from './lib.mjs';import * as I from './items.mjs';
import { optimizeTree, treeModel } from '../../tools/pob-headless/optimize.mjs';
export const OUT='./search/';fs.mkdirSync(OUT,{recursive:true});
export const BASE={...CFG,conditionFullLife:true,...I.TRI};
const J=[I.RUBY3,I.EMER3,I.SAPP3,I.heart(),I.emerald(['3% increased Attack Speed','10% increased Projectile Damage','10% increased Damage with Bows','9% increased Attack Damage'])];
export const VAR={
 A:{Amulet:I.yoke(17)},                                        // runeforged bow, runes, Yoke, three-colour jewels
 L:{Amulet:I.yoke(17),Gloves:I.leopold()},                     // + Leopold's Applause
};
export async function setup(p,variant,{level,svLevel}={}){
 let xml=me();if(level)xml=xml.replace(/(<Build [^>]*?level=")\d+"/,`$1${level}"`);
 if(svLevel)xml=xml.replace(/<Gem [^>]*nameSpec="Spiral Volley"[^>]*>/g,g=>g.replace(/ level="\d+"/,` level="${svLevel}"`).replace(/ quality="\d+"/,' quality="20"'));
 await p.ask({op:'load',xml,skill:'Spiral Volley',config:BASE,brief:true});
 await p.ask({op:'equip',slot:'Weapon 1',item:I.bow(),brief:true});
 for(const [slot,item] of Object.entries(VAR[variant]))await p.ask({op:'equip',slot,item,brief:true});
 for(const [i,s] of [31683,36634,15438,32671,41263].entries())await p.ask({op:'equip',slot:'Jewel '+s,item:J[i],brief:true});
 for(const s of [38296,6230])await p.ask({op:'equip',slot:'Jewel '+s,item:J[4],brief:true});
 return p.ask({op:'info',brief:true});
}
export const SOCK=[31683,36634,15438,32671,41263,38296,6230];
export const PARRY=[33400,15030,20414];
