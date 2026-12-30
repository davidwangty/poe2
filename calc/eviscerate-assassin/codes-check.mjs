// The three published PoB codes of this guide: damage of one use, damage with all stacks, effective life. Prints the numbers of kb/06-builds/pob-codes-1.0.md
import fs from 'node:fs';import * as V from './model.mjs';import {codeToXml} from '../../tools/pob-headless/pob.mjs';
const t=fs.readFileSync('../../kb/06-builds/pob-codes-1.0.md','utf8').replace(/\r\n/g,'\n'),s=t.split(/^## /m).find((x)=>x.startsWith('剔骨 刺客'));
const codes=[...s.matchAll(/^### (.+)$[\s\S]*?```text\n(\S+)\n```/gm)].map((m)=>[m[1],m[2]]);
const {A,B}=V;
const rows=await Promise.all(codes.map(async([name,code])=>{const p=await V.startPob(),x=codeToXml(code);const o=await V.calc(p,x,A),f=await V.calc(p,x,B),e=await V.calc(p,x,{...A,conditionEnemyBlinded:true});p.close();
return `${name}\n  用一次 ${o.use.toFixed(0)} 萬 · 疊滿 ${f.use.toFixed(0)} 萬 · 每次 ${o.sec.toFixed(2)} 秒 · 生命 ${o.Life} · 護盾 ${o.EnergyShield} · 有效生命（敵人致盲）${e.TotalEHP.toFixed(0)}`}));
console.log(rows.join('\n'));process.exit(0);
