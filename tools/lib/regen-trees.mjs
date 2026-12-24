// One command to keep the 3 passive artefacts in sync: interactive tree data + static SVG,
// both generated from tools/lib/build-specs.mjs with the SAME weighted router.
// Run: node tools/cli.mjs regen-trees [slug]
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { ROOT } from './core.mjs';
import { BUILDS } from './build-specs.mjs';
import { renderTreeSvg } from './render-tree.mjs';
import { exportPlanner } from './export-build-planner.mjs';

export function regenTrees(onlySlug) {
  const out = [];
  execFileSync(process.execPath, [path.join(ROOT, 'tools/lib/export-interactive-tree.mjs'), ...(onlySlug ? [onlySlug] : [])], { stdio: 'inherit', cwd: ROOT });
  for (const b of BUILDS.filter((x) => !onlySlug || x.slug === onlySlug)) {
    const r = renderTreeSvg({
      className: b.className,
      targets: b.targets.map((t) => ({ nodeId: t.nodeId, name: t.name, label: t.label || t.zhName, stage: t.stage, ws: t.ws, nodes: t.nodes })),
      outFile: b.svg.out,
      title: b.svg.title,
      synergyRe: b.synergyRe,
      stageNames: b.svg.stageNames,
    });
    out.push(`${b.slug}: ${r.outFile} (${r.points} pts, ${r.targets} targets)`);
    const planner = exportPlanner(b); if (planner) out.push(`${b.slug}: ${planner} (in-game Build Planner)`);
  }
  return out;
}
