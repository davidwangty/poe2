# Passive points with weapon sets

Read this before you name a single passive point to a player or put `ws` in `tools/lib/build-specs.mjs`. Code: `tools/lib/weapon-sets.mjs`. Sources: PoB `PassiveSpec.lua`, `kb/90-reference/poe2db/Weapon_Sets.md`, and a player report from 2026-12-28.

## The rules of the game

| Point to spend | It can continue from | It cannot continue from |
| --- | --- | --- |
| Shared (normal) | shared nodes | weapon set I nodes, weapon set II nodes |
| Weapon set I | shared nodes, weapon set I nodes | weapon set II nodes |
| Weapon set II | shared nodes, weapon set II nodes | weapon set I nodes |

1. Every node needs an unbroken line back to the class start, made only of nodes from the middle column.
2. Keystones and jewel sockets are always shared. They need a shared line.
3. Points used = shared + the larger of the two sets. A point in the smaller set is free until both are equal.
4. A Pathfinder with Path of the Sorceress or Path of the Warrior has a second class start. Shared nodes may hang on either start. The passive gives 4 points and the small passive in front of it 1, so the total goes up by 5 (`SECOND_START` in the code).
5. The campaign gives 24 points per set. Endgame rewards make it 27 at most (Doryani's book 2, Olroth 1).
6. A refund must not cut off a node behind it. Refund from the outside in.
7. A node does not change its line by itself. To make a weapon set node shared: refund everything behind it, refund the node, take it again as shared, then take the rest back.

## What to do

- **Before you give any point to the player**, run `node tools/dev/route.mjs <build> <plan>` on their current PoB code. Give the plan only when it ends with `✓` and exit code 0.
- **Name the node it connects from**, its line and the direction, as the tool prints them. A notable that is only close by is not a landmark if it is on another line.
- **PoB does not protect you.** Its normal allocation silently turns a weapon set line into shared points. Use `ops.alloc` in `tools/pob-headless/worker.lua`, which refuses that, and give it the whole path.
- **A list of reachable nodes must carry the line** of the node each path starts from (`ops.nodes` returns `from` and `line`).
- **In a guide**, when a target takes a weapon set node over into the main tree, say how many points to refund.
