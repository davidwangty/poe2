# Fast, correct, cheap: how to answer a build question

Measured on 2026-12-30. Read this before a build calculation, a video or a comparison.

## Order of work

1. **Source:** `node tools/dev/video.mjs <url>` gives title, chapters, build links and the official names in the transcript (12 s, then 0.1 s from the cache). Read only the chapters that matter.
2. **Names:** all names in one `look.mjs` call.
3. **Idea without a PoB file:** `chain.mjs <spec>`: which step of the damage chain is worth the most, which parts touch it (0.1 s). Method: `kb/04-mechanics/damage-method-1.0.md`.
4. **PoB file or guide:** `pob.mjs <build> uniques supports nodes mods "…" --max <div> --ehp -10` in **one** call (about 20 s, minion builds 25 s). It is exact and subtracts the replaced item. Do not write a new script for a question it can answer.
5. **Read the condition column.** PoB treats conditions as always true (50 glory, 10 seconds of build-up). A top row with a condition is a question, not an answer. Then `support-constraints.json`, then `route.mjs` for points.
6. **Write** the result once, `check.mjs`, `ship.mjs`.

## Which PoB way (`tools/pob-headless/worker.lua`)

| Question | Op | Time per case |
| --- | --- | --- |
| a mod line, one more stat | `mods` | 4 ms |
| every unique in every slot | `uniques` (preview) | 4 ms |
| supports in one slot, passives | `supports`, `nodes`, `whatif` | 4 ms |
| real item swap, several slots at once | `gear` | 70 ms |
| other fight settings | `config` (`customMods` replaces, `addMods` adds) | 70 ms |
| another build | `load` | 0.4 s (a new worker: 1.4 s) |

- Many cases go into **one request**; many requests go into `startPool(8)`. The computer has 16 cores: not more than 14 workers.
- Fight settings live in `data/build-logic/fights.json`, not in scripts. Without them Rageforged II looks worthless, because the saved character has no rage.
- `tests/pob-fast.test.mjs` compares the fast ways with the full window frame on every guide's build, and checks that the character is unchanged after each swap (30 s). Run it after any change in `tools/pob-headless/` (`check.mjs` does it by itself then).

### Traps that cost time

- **Custom mods were ignored** when the loaded build already had some: PoB reads its own text blocks first. `config` now writes the blocks.
- **A two-handed weapon pushed the off-hand out** and the old `gear` did not put it back, so every later case in that batch had no shield. It now restores every slot and the weapon set boxes of the skills.
- **An item that grants a skill moved the main skill.** PoB removes that skill, later skills move up one place, and the main skill is only a number: from then on another skill was measured, sometimes only 14% off. `gear` now remembers the skill itself and puts the whole skill list back. Results of a batch made before 2026-12-30 with a weapon swap in it: calculate again before you quote them.
- **The preview is wrong** for weapons (PoB moves the main skill to the set that fits) and for a slot whose own skill has supports. `uniques` reports the second kind (`wrong`), and `pob.mjs` swaps both for real.
- **Compare two versions of the worker** with `POB_WORKER=<other file in tools/pob-headless>`: same script, same input, `diff` the output.
- **Do not cut the frame down to `BuildOutput`.** It was faster, passed once, and was wrong in the next run. A test that passes once is not a proof: run it three times, and compare the slow way with itself.

## Why PoB is not rewritten in Rust

- The calculation of one case takes 3–4 ms in PoB's LuaJIT. The slow part was our wrapper: it calculated the whole build twice for every change. That is fixed: 768 unique swaps take 1.2 s on 6 workers.
- A rewrite means porting about 42,000 lines (calculation, mod parser, items, tree), and again after each PoB update. Every mistake is a silent wrong number.
- Even an engine that takes no time would save less than 20 seconds per `pob.mjs` call. Thinking is 72% of the output in a session, and tools take a third of the time.
- Reconsider only for a search over millions of cases (whole tree and gear at once), and then only for the inner loop, checked against PoB.

## Shapes of the data (do not look them up again)

| File | Shape |
| --- | --- |
| `data/dict/uniques.json` | list of `{ slug, zh, en, baseZh, baseEn, kind, req, implicit, mods, modsEn }`, ranges as `(20—30)%` |
| `data/dict/gems.json` | list of `{ zh, en, type, tags, … }`, supports with their numeral |
| `data/tree/nodes-zh.json` | id → `{ zh, en, kind: small / notable / keystone, asc, … }`, texts in Chinese only |
| `data/dict/crafting.json` | `augments[]`: `{ zh, en, slot, lines[{ zh }] }` |
| `loadParts()` in `tools/lib/damage-chain.mjs` | all of the above as `{ zh, en, kind, slot, lines, price (exalted) }`, `perDiv` |
| `guideBuilds()` in `tools/pob-headless/pob.mjs` | `{ title, code }` of each guide's finished character |

## Output

- The terminal tool cuts a result at about 5.5 KB. That is **bytes**: a Chinese character is 3, so about 1,600 Chinese characters. A cut result means a second call.
- Own scripts print with `printFit` (`tools/lib/out.mjs`); other commands go through `| node tools/dev/fit.mjs`. The whole text is then in `data/.cache/out/`.
- No Python on this computer: scripts are Node.
