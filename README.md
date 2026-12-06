# CookLens: your stove, conducted

**CookLens is a SPECS Lens for weeknight home cooks who juggle more than one pot.** It puts a glowing timer ring on each station (board, pot and pan). It schedules the recipe backwards so everything finishes together, and it lights up and chimes from only the station that needs you, so you glance instead of reading.

- **Who it's for:** home cooks, 20–35, who get flustered when two or more things are on the heat.
- **Demo recipe:** garlic-chili spaghetti for two (aglio, olio e peperoncino), with a visible **DEMO ×10** speed.
- **Platform:** Snap SPECS, built and demonstrated in Lens Studio 5.25.1 Preview. No device was available, so on-glasses "feel" is unproven (see [Limits](#limits)).
- **Video:** _YouTube link: add before submitting_

## The idea: Station Rings

Recipes are written as a list, but cooking happens in parallel. A phone gives you one timer and makes you look away to read it. CookLens puts **each timer on the thing it times**:

- **One ring per station** floats above the board, pot and pan. Each counts down in place. Ring colours: teal = on track, amber = soon, coral = *now*, sage = done.
- **Only one ring is ever coral.** When two tasks fall due together, Pot goes before Pan.
- **Spatial chimes.** Board = C5, Pot = E5, Pan = G5, each played from that ring's position, so you hear where to look. The three notes form the finishing chord.
- **The Now card shows one action, never a list:** "● POT · Add pasta, cook" plus "Next · Pan in 0:40".
- **Backwards scheduling.** The garlic starts on its own so it finishes with the pasta, and Pot and Pan land within 1 s of each other.
- **True-scale ghosts on the board.** These show what "thinly sliced" means at real size: a 2.5 cm × 2 mm garlic slice, a 1 cm dice cube on a 3×3 grid, and two 2.4 cm pasta portions ("100 g · per person"). Each shows only while its task is due.
- **Finish moment.** The three rings converge into one saffron ring, with a particle burst and the chord, then the card reads **"Landed together ✓"** with the total time.

## Run it in Lens Studio Preview

1. Clone this repo. The repo root *is* the Lens Studio project.
2. Open `Base Template.esproj` in **Lens Studio 5.25** or newer. The target is Spectacles. Lens Studio regenerates `Cache/`, `Support/` and `Workspaces/` on first open.
3. In the Preview panel, choose a Spectacles device with **Interactive** preview. Clicking = pinch, WASD = walk, right-drag = look around.
4. Play through:
   1. Pinch **Start** on the Welcome card.
   2. Wait about 5 s. The Preview has no real counter, so "Can't find your counter" appears with **Use default layout**. Pinch it, and the three rings drop onto the Preview stand-in kitchen.
   3. Look down about 20° to see the board, pot and pan.
   4. Pinch **DEMO ×10** on the controls strip under the Now card. The run then takes about 90 s.
   5. Complete each due task by pinching the **coral ring** or the **Done** pill. Pinch **Plated** at the end.
   6. **Cook again** on the Done card restarts the run.
5. Other controls on the strip: **Pause/Resume** (freezes every timer), **Repeat** (replays the current cue) and **Re-place** (move the stations again). You can also grab a ring and drag it to move its station.

> **Preview stand-in kitchen.** The counter, cutting board, hob, pot and pan you see in Preview are a low-poly **stand-in**, built at runtime by `PreviewStandInKitchen.ts` (`previewOnly` flag on). They are built only when `deviceInfoSystem.isEditor()` is true, and the object disables itself on a device build. On SPECS the rings sit on your real cookware (World Query surface placement). The stand-in has no colliders, so it never intercepts a pinch.

## How it was built (Claude Code + CLAD)

Every line of Lens code and every scene edit was made by **Claude Code** driving Lens Studio through the **Lens Studio MCP**, with Snap's **CLAD** plugin (`ls-clad`) for skills and agents.

1. **Planning.** Concept, PRD, UX/visual spec, architecture, build plan and storyboard are in [`devpost/planning/`](devpost/planning/), written before the build. The Devpost **`plan-lens`** skill (challengepost/learn-specs) turned them into the approved [`devpost/design-brief.md`](devpost/design-brief.md), with 8 testable done criteria. The brief is the source of truth, and its "As built" section lists deviations.
2. **Builds 1–2 (flow, then visuals)** ran through CLAD's `specs-build-experience` orchestrator. It spawns step agents: `step-plan` / `step-plan-assets`, `step-init`, `step-ui` (UI Kit modules), `step-scripts`, `step-bootstrap-ui` / `step-bootstrap-scripts` (wiring the scene via VirtualScene) and `step-audit-static` / `step-audit-runtime`. The `live-lens-tester` agent wrote the first LEAF scenarios.
3. **Builds 3–5 (placement and interaction, sound and life, scale ghosts and stand-in kitchen)** used CLAD skills directly:
   - `specs-world-query`, `specs-interaction-recipes` and `specs-preview-interaction` for placement and interaction;
   - `build-sfx` and `specs-audio` for the chimes, tick, pop and chord;
   - `vfx-graph` for the steam wisps and finish burst;
   - `specs-leaf-write-scenarios` for new tests;
   - `specs-capture-perf-trace` and `perfetto-trace-analysis` for a frame-time check.
4. **Every build ended with all LEAF scenarios green in Preview**, a Preview render (in [`devpost/renders/`](devpost/renders/)) and one commit, `build 1` … `build 5`.

### LEAF scenarios (Assets/Tests)

Run them from the LEAF panel in Lens Studio. Installing the **Leaf** package from the Asset Library adds the editor plugin; the plugin itself is not committed. All 12 pass in Preview at the final commit.

| Scenario | Checks | Brief criterion |
|---|---|---|
| `flow_happy_path_x10` | Start → default layout → DEMO ×10 → Done pill on every task → "Landed together" in < 120 s (about 90 s real) | 2 |
| `scale_ghosts` | Garlic ghost on the first Board task; each ghost at true size, on the board, only while its task is due; line 1 always names the due task; stand-in built with 0 colliders | 1, 4 |
| `conductor_alignment` | Garlic oil and pasta end within 1 s of recipe time | 3 |
| `single_due_invariant` | At most one coral ring in every frame of a full run | 4 |
| `audio_cues_due_only` | Chimes come only from the due station, repeat while due, go silent on pause, and stop after the confirm pop | 5 (partly) |
| `ring_visual_states` | Each ring state's colour, opacity, dash and breathing period against the spec table | 5 (sage state), 6 (paused look) |
| `pause_resume_preserves_time` | Pause freezes the clock; resume continues within ±0.1 s | 6 |
| `placement_fallback` | "Use default layout" appears at 5 s with no surface and places all 3 stations; Re-place works | 7 |
| `target_sizes` | Ring colliders ≥ 8 cm with ≥ 2 cm gaps; Start/Done/Plated pills ≥ 6 cm; strip buttons ≥ 2.5 cm (they are 6 cm tall) | 8 |
| `finish_moment` | Rings converge into one saffron ring, burst and chord fire, then the DoneCard shows total time and Cook again | (finish spec) |
| `ring_gallery_a` / `_b` | Visual-review helpers: they pose ring states for screenshots and assert nothing | — |

**Not covered by a test:** the 0.3 s response budget in criterion 5 (the pop and card update are tested, the latency isn't), and anything about on-device feel.

### Performance (Preview, Mac)

ProcessFrame p50 5.8 ms, p99 11.9 ms, and 0 of 374 frames over 16.7 ms. These numbers are from a Perfetto trace taken in build 4.

## Repo layout

```
Base Template.esproj   Lens Studio project (repo root = project root)
Assets/Scripts/        Lens TypeScript: AppController, Conductor (pure scheduler), CookClock, StationRing,
                       StationPlacer, AudioCues, NowCard, ControlsStrip, ScreenCards, ScaleGhosts,
                       PreviewStandInKitchen, PrimitiveMesh, RingMesh, ...
Assets/Tests/          LEAF scenarios + LeafIndex
Assets/GeneratedSFX/   chimes, tick, pop, bloom chord (generated with CLAD build-sfx)
Assets/VFX/            SteamWisps / FinishBurst VFX graphs (CLAD vfx-graph)
Packages/              Snap packages (see Disclosures)
devpost/               design brief, planning docs 00-07, renders, submission text
```

## Disclosures

- **Built by an AI agent.** Claude Code with CLAD, via the Lens Studio MCP, wrote all of the code and made all of the scene edits; the human planned, reviewed and directed. Planning docs were written before the build and are in `devpost/planning/`.
- **Pre-existing code and assets** (not written for this project):
  - **SPECS Base Template** from Lens Studio 5.25.1: the starting scene, camera, lighting, `Assets/Render/` (Echopark HDR, render target, device camera texture). It's the `init: SPECS base template` commit.
  - **Snap packages:**
    - Spectacles **Interaction Kit** (SIK / InteractionKit 4.0.0) and **UI Kit**: interaction and UI components;
    - **Motion**, **Icons** and **Bitmoji 3D**: template / UI Kit dependencies;
    - **LEAF**: the test framework;
    - **AiPreviewAgentInspect** / **AiPreviewAgentInteract**: Preview-automation helpers that CLAD's preview tools add to the scene.
  - World Query and spatial audio are built-in Lens Studio APIs.
  - **Manrope** font (SIL Open Font License, via Google Fonts). Icons are Google **Material Icons** (Apache 2.0), imported with CLAD's icon selector.
- **Generated for this project:** all sound effects (CLAD `build-sfx`, algorithmic and sample-free), the VFX graphs (CLAD `vfx-graph`), all meshes (rings, ghosts and stand-in kitchen built at runtime with MeshBuilder; no imported 3D models), materials, shaders and textures.
- **Not used**, though the planning docs mention them: ASR voice commands, the edge chevron, `build-music` and `build-mesh`.
- **Prior art, credited:** Lauren Cason's 2021 Spectacles kitchen demo, and Headraft's **Cookmate**.

## Limits

- **Logic proven, feel unproven.** LEAF and Preview show the scheduling, states, sound and flow working. Comfort over a 15-minute cook, hand tracking with oily hands, and readability over steam need real glasses.
- **Placement is unproven.** In Preview, World Query hits come from the simulated room, not the stand-in kitchen, so the reliable demo path is **Use default layout**.
- **No food or cookware recognition.** The user places stations and confirms manual steps with a pinch. Timers run from the recipe.
