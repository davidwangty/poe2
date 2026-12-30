// builds a clean PoB file: mkXml({ level, nodes, items: { slot: text }, jewels: { nodeId: text }, groups: [{ label, gems: [{ name, level, q, count, minion, ms }], main }], spectres, classId, ascId, cls, asc, ascInternal, classInternal })
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&apos;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const gemXml = (g) => `<Gem corruptLevel="0"${/^Spectre: /.test(g.name) ? ' gemId="Metadata/Items/Gems/SkillGemSummonSpectre" skillId="SummonSpectrePlayer"' : g.gemId ? ` gemId="${g.gemId}" skillId="${g.skillId}" variantId="${g.variantId}"` : ''} count="${g.count || 1}" enableGlobal1="true" enableGlobal2="true" enabled="${g.off ? 'false' : 'true'}" level="${g.level || 1}" nameSpec="${esc(g.name)}" quality="${g.q ?? 0}"${g.minion ? ` skillMinion="${g.minion}" skillMinionCalcs="${g.minion}"` : ''}${g.ms ? ` skillMinionSkill="${g.ms}" skillMinionSkillCalcs="${g.ms}"` : ''}/>`;
export function mkXml(o) {
  const items = [], slots = [], socks = []; let id = 0;
  for (const [slot, text] of Object.entries(o.items || {})) { items.push(`<Item id="${++id}">\n${esc(text)}\n</Item>`); slots.push(`<Slot name="${slot}" itemId="${id}"/>`); }
  for (const [node, text] of Object.entries(o.jewels || {})) { items.push(`<Item id="${++id}">\n${esc(text)}\n</Item>`); socks.push(`<Socket nodeId="${node}" itemId="${id}"/>`); }
  const groups = (o.groups || []).map((g) => `<Skill enabled="true" includeInFullDPS="${g.full ? 'true' : 'false'}" label="${esc(g.label || '')}" mainActiveSkill="1" mainActiveSkillCalcs="1"${g.slot ? ` slot="${g.slot}"` : ''}${g.source ? ` source="${g.source}"` : ''}>${g.gems.map(gemXml).join('')}</Skill>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<PathOfBuilding2>
<Build ascendClassName="${o.asc}" characterLevelAutoMode="false" className="${o.cls}" level="${o.level}" mainSocketGroup="${o.main || 1}" targetVersion="0_1" viewMode="TREE">${(o.spectres || []).map((s) => `<Spectre id="${s}"/>`).join('')}</Build>
<Tree activeSpec="1"><Spec ascendClassId="${o.ascId}" ascendancyInternalId="${o.ascInternal}" classId="${o.classId}" classInternalId="${o.classInternal}" masteryEffects="" nodes="${(o.nodes || []).join(',')}" treeVersion="${o.treeVersion}"><Sockets>${socks.join('')}</Sockets>${o.overrides ? '<Overrides></Overrides>' : ''}</Spec></Tree>
<Skills activeSkillSet="1" defaultGemLevel="normalMaximum" defaultGemQuality="0"><SkillSet id="1">${groups}</SkillSet></Skills>
<Items activeItemSet="1" useSecondWeaponSet="false">${items.join('\n')}<ItemSet id="1" useSecondWeaponSet="false">${slots.join('')}</ItemSet></Items>
<Config activeConfigSet="1"><ConfigSet id="1">${Object.entries(o.config || {}).map(([k, v]) => `<Input name="${k}" ${typeof v === 'boolean' ? 'boolean' : typeof v === 'number' ? 'number' : 'string'}="${v}"/>`).join('')}</ConfigSet></Config>
</PathOfBuilding2>`;
}
export const WITCH = { cls: 'Witch', asc: 'Infernalist', classId: 1, ascId: 1, classInternal: '1', ascInternal: 'Witch1' };
export const DRUID = { cls: 'Druid', asc: 'Shaman', classId: 11, ascId: 2, classInternal: '11', ascInternal: 'Druid2' };
