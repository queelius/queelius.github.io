---
title: "Building Borrowed Stars: World Architecture, De-Monolithizing, and Agentic Drift"
url: "https://metafunctor.com/borrowed-stars/building-borrowed-stars/"
section: "borrowed-stars"
date: "2026-11-30"
description: "Inside the Anima engine for Borrowed Stars across Phases 3 through 10: plain-text Markdown maps, live dev hot-swap, extracting a standalone engine boundary, plugin protocols, Behavior Tree vehicles, and what breaks when you build fast with coding agents."
tags:
  - "borrowed-stars"
  - "game-dev"
  - "python"
  - "architecture"
  - "behavior-trees"
  - "npc"
  - "ai-agents"
---

# Building Borrowed Stars: World Architecture, De-Monolithizing, and Agentic Drift

November 30, 2026
Alexander Richard Towell
9 min read
[borrowed-stars](/tags/borrowed-stars/)
[game-dev](/tags/game-dev/)
[python](/tags/python/)
[architecture](/tags/architecture/)
[behavior-trees](/tags/behavior-trees/)
[npc](/tags/npc/)
[ai-agents](/tags/ai-agents/)

[How this changed · Who can give you a lantern?](/dark-matter/borrowed-stars/)

![Vesperhold Grand Harbor with The Waxwing Packet moored beside the stone quay and Saffron Charter docks](/images/borrowed-stars/vesperhold-harbor.webp)
Live Anima capture of Vesperhold Grand Harbor: stone quays, moored ferry packet, Soliaric banners, and ECS harbor residents.

A game engine is mostly a set of dependency arrows. Decide which modules are allowed to know about which other modules, enforce those arrows in tests, and the rest of the work stays tractable. Ignore them during two weeks of rapid feature work, and a single coordinator class will swallow your simulation.

That is what happened while I was building *Borrowed Stars*, a browser-based pixel-art maritime RPG set in a world called Aethermoor. You explore ports, woods, and volcanic islands on foot or aboard a ship called the *Tern*, haul cargo across trade winds and overfalls between Windward Harbor, Vesperhold Grand Harbor, and Cinder Spire Isle, and play solo or co-op on a local server.

The game repository stays private while the campaign and story are still being written. The offline NPC language-model workshop is public at [borrowed-stars-npc-slm](https://github.com/queelius/borrowed-stars-npc-slm), and the local inference server it targets is public at [muse](https://github.com/queelius/muse). After tagging `v0.1.0` and pushing through cleanup Phases 7 through 10, this is a plain look at how the underlying engine (Anima) works, how three monoliths grew under high feature velocity, how I took them apart, and what breaks when you build a large codebase alongside coding agents.

## Plain-text worlds, headless validation, and `/dev`

Anima is a Python server (`src/anima/`) driving a shared HTML5 Canvas client (`src/anima/web/static/`) that runs in desktop and phone browsers with zero build step and strict Content Security Policy rules. Campaigns persist to SQLite (`saves/expeditions.sqlite3`).

Two structural rules kept the project viable before any cleanup began.

First, **content is plain text with headless validation.** Maps are Markdown files with YAML frontmatter, and local maps compose onto larger continuous surfaces like Aethermoor. I inspect terrain, collision footprints, and entity placements from the terminal with `python -m anima map lens wispwood --size 16 16`. Cross-references across maps, quests, items, and dialogues run through `make validate`, art provenance checks through `make art-check`, and headless simulation plus browser-module tests through `make test` and `node --test tests/web/*.test.mjs`.

Second, **dependencies run one way.** The tree separates `src/anima/` (the reusable server and client), `src/borrowed_stars/` (game-specific encounters and activities), `content/` and `lore/`, `tools/` (authoring, playtesting, and audit scripts), `npc-models/` (offline training), and `chorus/` (a separate GPU real-time speech server built on batched Qwen3-TTS, currently at milestone M0 and not yet wired into live play). `src/anima/` imports nothing from `src/borrowed_stars/` or `tools/`. The ML sidecars (`npc-models/` and `chorus/`) never import `anima`; the game talks to them only over explicit wire contracts.

Testing a 42-map world through the opening cutscene gets old fast, so the server exposes a disposable developer sandbox (`/dev`). Pressing `F7` opens a searchable map picker where you pick a map, calling, and appearance without touching your campaign save.

![Developer Sandbox map picker filtering Vesperhold maps with calling and appearance selectors](/images/borrowed-stars/dev-sandbox-picker.webp)
The `/dev` sandbox picker filters 42 authored maps and opens any scene with disposable state, leaving the active expedition save untouched.

In Phase 8, I added live dev hot-swap (`src/anima/web/hot_reload.py`): `GET /api/dev/rooms/{room_id}/live-view` exposes a read-only viewport context, and `POST /api/dev/rooms/{room_id}/reload` (strictly gated on `--dev`) pre-validates edited YAML before swapping dialogues, behavior subtrees, economy catalogs, and live `BehaviorAgent` trees in place while preserving durable state from `durable.py`. Editing a town routine or a Wispwood encounter no longer requires a server restart.

![Wispwood evening trail in the developer sandbox showing Lanternfen Crossing, The Singing Stones, a fox, and Bellglass samples](/images/borrowed-stars/wispwood-trail.webp)
Wispwood in the sandbox: held evening lighting, named region rings (Lanternfen Crossing and The Singing Stones), interactable Bellglass props, and wildlife running on the shared Behavior Tree runtime.

## How fast feature velocity built three monoliths

The top-level package boundary held. Inside `src/anima/`, rapid iteration produced three gravity wells.

By November 26, `src/anima/web/room.py` had reached 15,226 lines. Nearly every new feature (astronomy puzzles, procedural delves, boss fights, harbor trade, snapshots, dialogue choices, ferries, mounts, carriages) had been bolted straight onto `Room`. On the browser side, `src/anima/web/static/client.js` hit 6,143 lines. Meanwhile, `src/anima/agents/creature_ai.py` sat at 5,416 lines of bespoke wildlife logic running beside a newer behavior-tree engine.

On November 26, I paused feature work and ran a four-part audit of the living-world simulation (runtime correctness, architecture and reachability, authored specs versus loaders, and an independent second read). The findings were blunt:

- The behavior-tree core (`Selector`, `Sequence`, `ReactiveSequence`, `Retry`) worked properly, yet roughly 6,000 lines of the behavior library were reachable only from unit tests and never ran in play.

- Five separate movement engines moved actors even though a design note promised one.

- Perception was quadratic: every deciding agent scanned every positioned entity in `_build_senses`, burning 96% of each decision pass.

- Authoring typos failed silently. Writing `cooldown: {secs: 30}` or `flee: {safe_dist: 9}` either fell back to a default or threw a bare `TypeError` on the first live tick.

- Twelve household anchors stood inside walls, stalls, or fences because nothing validated anchors against their maps.

None of those bugs were subtle once someone looked. Each happened because adding a feature to `Room` was faster than checking whether the prior abstraction was actually being used.

## De-monolithizing across Phases 3 through 10

Instead of rewriting from scratch, I ran eight staged cleanup phases from November 28 to November 30, guarded by regression tests and implementation-agnostic gameplay contracts (`tests/contracts/test_gameplay_invariants.py`).

### Phases 3 and 4: Hot paths, strict parsers, and dead code

First I fixed the performance cliff and made authoring mistakes loud:

- Added a shared `PerceptionIndex` per `FixedStepAgents` pass (rebuilt only after a decision emits an event that can move or spawn bodies) and staggered decisions across eight phases. On a 1,600-agent / 17,600-entity benchmark, tick time dropped from 2,939 ms to 596 ms while matching the full scan exactly.

- Tightened behavior-tree and agent YAML parsers to reject unknown keys with tree-path diagnostics (`selector > sequence > 'flee' has unknown parameter(s) safe_dist`).

- Moved trade and convoy specs into YAML and pruned dead Python definitions, obsolete scripts, and rejected assets.

### Phases 5 and 6: Splitting `room.py` and `client.js`, retiring `creature_ai.py`, and unifying carriers

Phase 5 deleted the 5,416-line `creature_ai.py` outright and moved wildlife onto shared `anima.agents.tree.stdlib` reflexes driven by one authored food web. Extracting `room_snapshot.py`, `astronomy_controller.py`, and `delve_controller.py` dropped `room.py` from 15,226 to 12,835 lines. Splitting `client-render-helpers.mjs`, `diegetic-hud.mjs`, and `message-router.mjs` out of `client.js` cut it from 6,143 to 4,819 lines with dedicated Node tests.

Phase 6 introduced `@runtime_checkable` protocols so new systems stop editing `Room`:

- **`CarrierSystem` (`src/anima/web/occupancy.py`):** ferries, mounts, and carriages implement one protocol handling collider disabling, movement locks, scene transitions, disembark on death, and snapshots uniformly.

- **`EncounterPlugin`, `ActivityPlugin`, and `DialogueActionPlugin` (`src/anima/web/plugins.py`):** drop-in registries with `pkgutil.iter_modules` discovery so boss fights, harbor minigames, and specialized dialogue actions register cleanly outside `room.py`.

### Phases 7 and 8: The standalone Anima engine boundary

Phases 7 and 8 separated Anima from Borrowed Stars, enforced automatically by AST import checks in `tests/test_package_boundaries.py`. A game now declares an immutable `GameManifest` and exposes it through `anima_game.yaml`:

```yaml
bootstrap: borrowed_stars:bootstrap
```

At startup, `anima.engine.bootstrap` loads the manifest and discovers game-owned packages (`encounter_packages`, `activity_packages`, `map_source_packages`, `validator_packages`). A minimal standalone fixture (`tests/fixtures/tiny_game/game.py`) boots and passes the engine contract suite with zero Borrowed Stars imports.

Phase 7 also formalized four narrow ports between agents and the world: **Perceive** (immutable per-tick `AgentContext`), **Act / Emit** (typed `TreeAction`, `EventBus`, `StimulusBus`), **Project** (`visual_state()` and `DialogueContextProvider.dialogue_facts()`), and **Persist** (`Checkpointable` durable progress keyed by tree path and config digest).

Phase 8 extracted inline activities (`src/anima/web/activities/`), `checkpointing.py`, and `npc_interactions.py`, dropping `room.py` another 3,958 lines to 8,893. It also added `anima.lore` (`lore/canon.yaml` Kill-List and pronunciation rules validated inside `anima.validate`) and `anima.sdk` (`anima world-health --json`, deterministic `SimulationTape` replay, and declarative YAML `anima playtest` scenarios).

### Phase 9: `MapSourcePlugin`, `HarborDiceActivity`, and encounter retirement

Phase 9 tested those protocols against real game features:

- **`MapSourcePlugin` (`src/anima/world/map_sources.py`):** procedural delves and generated islands emit the same `CompiledMap` contract as hand-authored Markdown maps.

- **`HarborDiceActivity` (`src/borrowed_stars/activities/harbor_dice.py`):** “Three-Bell Hazard”, a Vesperhold sailor dice table, runs over a generic `ActivityCommand` wire pipe via `GameManifest.activity_packages` with zero edits to `room.py` or `protocol.py`.

- **Canonical encounter retirement:** `bellkeeper.py`, `ashmaw_caldera.py`, and `harbor_squall_watch.py` now live solely in `src/borrowed_stars/encounters/`, deleting the legacy copies inside `src/anima/web/encounters/`.

### Phase 10: Behavior Trees for ships, watercraft, carriages, and wild herds

Phase 10 addressed the remaining non-BT mobile actors. Stateless spline sampling for sea-lane merchants gave way to stateful `TreeNode` captains (`src/anima/world/shipping_bt.py`, `ship_captain_bt.py`) running a four-branch priority tree: `ParleyOrHoldBranch` (heave-to during hailing or surrender), `StormCautionBranch` (reef throttle to `<= 0.65` and wind-tack in gales while keeping avoidance active), `BerthDwellBranch` (dwell at endpoints), and `SafeVoyageBranch` (steer around player hulls and peer vessels with a hard `yield_way` guard). Road carriages (`carriage_driver_bt.py`), NPC watercraft, and wild horse herds (`content/subtrees/wild_herd_reflexes.yaml`, `mounts.py`) moved onto `TreeNode` logic too.

To be clear about what Phase 10 did not finish: these systems now express their decisions as testable `TreeNode` trees, yet they still run in dedicated tick loops rather than sharing the land `BehaviorAgent` scheduler. Unifying those runtimes is still open work.

## Offline NPC integration without surrendering canon

A narrative RPG with a language model breaks quickly if the model owns plot state. In Anima, authored `DialogueTree` scripts and `BehaviorTree` routines remain authoritative for canon beats and inventory transfers.

Free-form player lines that do not match an authored choice pass through `NpcSlmDialogueBridge` (`src/anima/dialogue/slm_bridge.py`). The bridge builds a compact `NpcContextCard` (~250 to 380 tokens), sends it to a local [muse](https://github.com/queelius/muse) `/completion` endpoint with a per-turn GBNF grammar (running fine-tuned sub-500 MB models from [borrowed-stars-npc-slm](https://github.com/queelius/borrowed-stars-npc-slm)), and checks every returned utterance and tool argument against schema rules, a 1 to 240 character cap, the Naming Kill-List, and out-of-character filters before display. If no model server is reachable, or if validation fails or times out, a deterministic local fallback answers straight from the context card.

## Agentic drift and what kept the codebase sane

Building with coding agents is fast, and it has a specific failure mode. Agents excel at mechanical extraction once a protocol exists, writing regression tests for audit bugs, maintaining headless validators, and building strict YAML loaders.

Where things drift is local optimization. An agent optimizes to make the current prompt pass. Ask for a volcano boss or dice game when no extension point exists, and the agent will append 400 lines to `room.py` with passing unit tests. Repeat that thirty times and you get a 15,000-line `Room`, 6,000 lines of tested-but-unreachable behavior code, and five movement loops. Green unit tests only prove that drifted code matches its own tests.

Four habits actually kept the codebase sane across hundreds of commits:

1. **AST import boundary tests** (`test_package_boundaries.py`) that fail the instant `src/anima/` touches game code or tools.

2. **Strict load-time parsers** (`extra="forbid"`, tree-path errors) that catch typos in CI rather than mid-voyage.

3. **Behavioral contract tests** (`test_gameplay_invariants.py`) that check walkability, finite JSON snapshots, trade conservation, and save/restore fidelity through public commands without poking private attributes.

4. **Small plugin protocols** (`EncounterPlugin`, `CarrierSystem`, `MapSourcePlugin`, `ActivityPlugin`) that make the right location for new code shorter than hacking `room.py`.

After Phase 10, `room.py` sits at 8,940 lines (down from 15,226), which is still big. Sea and vehicle trees still need tighter wiring into the shared sensing bus, and `chorus/` is still sitting beside the server waiting to be connected. The difference is that the boundaries are now explicit and enforced automatically before the next round of features lands.
