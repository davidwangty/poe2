import {R} from './svm.mjs';import hi from './g-hi3.mjs';
const Helmet=R('H','Ancestral Tiara','+50 to all Attributes','+65 to maximum Energy Shield','40% increased Energy Shield','95% increased Energy Shield','+35% to Fire Resistance','+35% to Lightning Resistance').replace('Item Level: 80','Quality: 20\nItem Level: 80');
const Body=R('C','Slipstrike Vest','+240 to Evasion Rating','+75 to Evasion Rating','105% increased Evasion Rating','40% increased Evasion Rating','Gain Deflection Rating equal to 18% of Evasion Rating','+38% to Fire Resistance','+17% to Chaos Resistance').replace('Item Level: 80','Quality: 20\nItem Level: 80');
export const mor={...hi,Helmet};export default process.env.BODY==='M'?mor:{...hi,Helmet,'Body Armour':Body};
