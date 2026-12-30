// The upgraded state as Lua blocks, applied to the user's real build. Every block can be used alone.
import { load, rawOf, L, USER_RUNES } from './raw.mjs';
export const both = (raw) => `EQUIP("Weapon 1", ${L(raw)}); build.itemsTab.slots["Weapon 1 Swap"]:SetSelItemId(build.itemsTab.slots["Weapon 1"].selItemId)`;
export const XB = load('xbowC')[1]; // Gemini 170-291 fire, +4, 25% ailments, 1 div
export const amu = (n, i, anoint) => `EQUIP("Amulet", ${L(rawOf(load(n)[i], { anoint }))})`;
export const black = `EQUIP("Ring 1", ${L(rawOf(load('black')[2]).replace('RARE', 'UNIQUE'))})`;
export const despair = (l = 18, q = 0, sup = '"Cursed Ground", "Magnified Area II"') => `REMOVESKILL("Elemental Weakness"); ADDSKILL("Despair", ${l}, ${q}, {${sup}})`;
export const ring2 = `EQUIP("Ring 2", ${L(rawOf(load('ring3')[3]))})`, belt = `EQUIP("Belt", ${L(rawOf(load('belt2')[2]))})`;
export const OIL = (l) => `SUPPORTS("Oil Grenade", {${l.map((x) => JSON.stringify(x)).join(',')}}); OILGROUND()`, INC = (l) => `SUPPORTS("Incendiary Shot", {${l.map((x) => JSON.stringify(x)).join(',')}})`;
export const STRSK = `ADDSKILL("Infernal Cry", 9, 0); ADDSKILL("Seismic Cry", 9, 0)`;
