# 03 · Technical architecture (Lens Studio + CLAD)

> **Rule reminder:** the agent builds the Lens through CLAD and the Lens Studio MCP. This doc is a **target shape** to steer the agent and to review its output. Don't hand-write the Lens yourself. When the agent's own structure is cleaner, keep it and update this doc.

## 1. Stack
| Layer | Choice | CLAD skill(s) |
|---|---|---|
| Project | Lens Studio → SPECS → **Base Template** (SPECS 27 APIs) | `lens-studio-router`, `specs-project-init` |
| Language | TypeScript components | `lens-api`, `script-author` agent |
| Interaction | **Spectacles Interaction Kit (SIK)**: Interactable, pinch, InteractableManipulation, hand menu | `specs-interaction-recipes`, `update-lens-packages` |
| UI | **SPECS UI Kit**: Frame/Container, buttons, text | `specs-build-ui`, `font-selector`, `icon-selector` |
| Placement | **World Query** hit test | `specs-world-query` |
| Voice | **ASR module** | `specs-asr` |
| Audio | AudioComponent + spatial audio; generated chimes and music | `specs-audio`, `build-sfx`, `build-music` |
| Visuals | Unlit emissive ring shader, steam particles | `shader-graph`, `materials`, `vfx-graph`, `build-mesh` (stand-in kitchen) |
| Tests | **LEAF** scenarios, run in Preview | `specs-leaf-install-packages`, `specs-leaf-write-scenarios`, `specs-leaf-run-in-preview`, `live-lens-tester` agent |
| Debug | Logger checks and Preview queries | `verify-preview`, `lens-log-analysis`, `specs-debug`, `specs-preview-interaction` |
| Perf (Day 3) | Trace and attribute frame time | `specs-capture-perf-trace`, `specs-lens-perf-attribution` |

## 2. Scene graph (target)
```
Scene
├─ Camera (SPECS camera, origin)
├─ SIK (SpectaclesInteractionKit prefab)
├─ CookLensApp            [AppController.ts]
│   ├─ Services           [RecipeStore.ts, Conductor.ts, CookClock.ts, AudioCues.ts, InputRouter.ts]
│   ├─ Placement          [StationPlacer.ts]  + PlacementGhost (ring preview)
│   ├─ Stations
│   │   ├─ Station_Board  [StationRing.ts]  (+ Ghosts: GarlicSlice, DiceGrid, PastaBundle) [ScaleGhosts.ts]
│   │   ├─ Station_Pot    [StationRing.ts]
│   │   └─ Station_Pan    [StationRing.ts]
│   ├─ NowCard (UI Kit Frame) [NowCard.ts]
│   ├─ WelcomeCard / DoneCard / PauseOverlay [ScreenCards.ts]
│   ├─ EdgeChevron        [AttentionRouter.ts]
│   └─ HandMenu           [HandMenu.ts]
├─ PreviewStandInKitchen  [enabled only in Preview; PreviewOnly.ts]
└─ LEAF (test harness + scenarios)
```

## 3. Modules
**RecipeStore.ts** holds pure data, with no scene references:
```ts
type StationId = "board" | "pot" | "pan";
interface Task {
  id: string; station: StationId; label: string;      // ≤ 6 words
  kind: "manual" | "timed";                             // manual = user confirms; timed = runs a countdown then needs ack
  durationSec?: number;                                 // timed only (recipe time)
  after?: string[];                                     // dependency ids
  finishWith?: string;                                  // conductor aligns this task's END with that task's END
  ghost?: "garlicSlice" | "diceGrid" | "pastaBundle";
  priority: number;                                     // tie-break when two are due
}
```
The demo recipe is `aglio_olio_for_two`:
- **Board:** `slice_garlic` (manual, ghost garlicSlice), `chop_parsley` (manual), `portion_pasta` (manual, ghost pastaBundle)
- **Pot:** `boil_water` (timed 240 s), `cook_pasta` (timed 540 s, after boil_water), `reserve_water` (manual, after cook_pasta)
- **Pan:** `garlic_oil` (timed 240 s, finishWith cook_pasta), `toss` (manual, after reserve_water and garlic_oil)

**Conductor.ts** is a pure, unit-testable scheduler:
- Topologically sort the tasks. For any task with `finishWith`, compute `start = end(target) − duration`.
- Emit events: `taskScheduled`, `taskStarted`, `taskSoon` (≤ 30 s left), `taskNow` (timer elapsed or manual task active), `taskDone`, `allDone`.
- **One-due rule:** only one task can be in `now` at a time. Others queue by `priority`, then by due time.
- Expose `snapshot()` for the UI: `{ current, next, stations: {state, remainingSec, totalSec} }`.

**CookClock.ts** is a single time source with `speed` (1 or 10), `pause()` and `resume()`. Everything reads recipe time from it, never from `getTime()` directly.

**StationRing.ts** subscribes to its station's state. It drives the shader params `progress`, `color` and `pulse`, the label text, the digits, steam VFX on/off, and the spatial chime.

**NowCard.ts** renders `snapshot.current` and `snapshot.next`. The Done pill calls `InputRouter.complete()`.

**InputRouter.ts** gathers SIK pinch on rings and buttons, ASR keywords, and debug keys into intents: `start | complete | repeat | pause | resume | howLong`.

**StationPlacer.ts** runs a World Query hit test from the camera forward or the hand ray. A ghost ring snaps to horizontal hits, and pinch confirms the spot. If nothing is found for 5 s, it shows `useDefaultLayout()`, which puts Board at (−35, −45, −80), Pot at (0, −40, −95) and Pan at (35, −40, −90) in cm. Those are a **GUESS**, so tune them in Preview.

**AudioCues.ts** maps each station to its chime clip, plus the confirm, tick and bloom chord clips.

**AttentionRouter.ts** computes the angle between camera forward and the due station. If it's over the threshold, it shows the edge chevron.

## 4. State machine (AppController)
`Welcome → Placing → Prep → Cooking → Plating → Done`, plus `Paused`, which can be entered from Prep, Cooking or Plating.
Guard: entering `Cooking` requires all 3 stations placed and the Board prep tasks done.

## 5. LEAF scenarios (write early, run often)
1. `flow_happy_path_x10`: Welcome → default layout → complete all manual tasks by simulated pinch → reaches Done in < 120 s.
2. `conductor_alignment`: |end(garlic_oil) − end(cook_pasta)| ≤ 1 s of recipe time.
3. `single_due_invariant`: sample every frame and assert that at most one station is in `now`.
4. `pause_resume_preserves_time`: remaining time before pause equals remaining time after resume, within ±0.1 s.
5. `placement_fallback`: no hit for 5 s shows the fallback button, and pinching it places 3 stations.
6. `target_sizes`: every Interactable collider's world size is at least 6 cm (at least 2.5 cm for the hand menu).
7. `ring_visual_states`: forcing each state sets the expected shader colour parameter.

## 6. Repo layout (the repo root is the Lens Studio project folder)
```
CookLens/                  ← git root = Lens Studio project
├─ CookLens.esproj (LS project file; exact name/ext per LS version)
├─ Assets/ …               ← CLAD-generated scene, scripts, materials, audio
├─ Packages/ …             ← SIK, UI Kit, LEAF (from Asset Library)
├─ devpost/
│   ├─ design-brief.md     ← generated by plan-lens (required)
│   └─ planning/           ← these 00–07 docs (inputs to plan-lens; disclosed)
├─ .mcp.json               ← created by LS; contains a local token, so add it to .gitignore (GUESS: check whether it holds a secret)
├─ .claude/ , .agents/ …   ← skill pack files (fine to commit, or ignore)
└─ README.md               ← what, who, how to run, disclosures, video link
```

## 7. Git hygiene
- Run `git init` right after creating the LS project, before CLAD touches it, so every build step can be reverted.
- Commit after every green `verify-preview` run, with messages like `clad: station rings v1 (LEAF 3/7 pass)`.
- `.gitignore`: LS cache folders (`Cache/`, `Workspaces/`, GUESS on exact names, so ask CLAD), `.mcp.json`, `*.pftrace`, and video files.
