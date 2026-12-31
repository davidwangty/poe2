// Lv 94 → 100: one more shared point per level on top of the published Lv 96 code (116 points). Run ch-pub.mjs first, it writes the code.
import fs from 'node:fs';import {steps} from '../poison-spiral/lv100.mjs';
await steps({code:JSON.parse(fs.readFileSync('./ch-pub.json'))['96'].code,skill:'Eviscerate',damage:o=>o.TotalDPS,
plans:{route:[59390,11871,53471,39569,3458,45609,29959],'Cooked last':[59390,11871,53471,39569,3458,45609,56776],survival:[44776,14539,38728,51707]},banner:()=>({config:{bannerPlanted:true}})});
