// shield of every sample armour, to compare with the trade filter
import { build, startPob, GEAR } from './ec.mjs'; import fs from 'node:fs';
const p = await startPob(); for (const s of [65, 80, 97]) { await build(p, s); const q = await p.ask({ op: 'eval', code: "local b=... b=b or build local r={} for _,n in ipairs({'Body Armour','Helmet','Gloves','Boots'}) do local i=b.itemsTab.items[b.itemsTab.slots[n].selItemId] r[n]=i.armourData.EnergyShield end return r" }); console.log(s, JSON.stringify(q.result ?? q)); } p.close();
