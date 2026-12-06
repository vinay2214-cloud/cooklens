---
status: approved
---

# Design brief: CookLens

<!-- Filled in by plan-lens. Interview answers come from devpost/planning/04-build-plan-and-agent-prompts.md "Prompt 0", reconciled with planning docs 00–03. Values the learner didn't choose are marked (default). This brief is the source of truth; conflicts with the planning docs are listed at the end. -->

**One-liner:** CookLens conducts your stove. Glowing rings sit on the board, pot and pan, count down in place, and call you by light and by sound from the right direction exactly when that station needs you, so everything finishes together.

**Who it's for:** weeknight home cooks, 20–35, who get flustered when two or more things are on the heat.

**Demo recipe (the only recipe):** garlic-chili spaghetti for two (aglio, olio e peperoncino), 3 stations, with a visibly labelled **DEMO ×10** speed.

## The one spatial moment
The cook stands at the counter with pasta in the pot and the garlic pan waiting. The Pot ring sweeps down in teal, and the Pan ring shows a dim "in 5:00". At the right moment the Pan ring turns amber, then coral, with a chime coming from the pan's side. The cook pinches the coral ring, and the single Now card under the stove switches to the next action. Pot and Pan finish at the same time.

## Why it belongs on glasses
- Uses: **draws in the world** (a timer ring sits on each piece of cookware, and life-size cut and portion guides sit on the board) and **leaves your body free** (hands are oily or floury, and eyes stay on the food).
- Why it's better than the phone or laptop version: recipes are linear but cooking is parallel. A phone gives you one timer and a list, and you have to look away to read it. CookLens puts each timer on the thing it times, lights up only the station that needs you, and plays the chime from where that station is.

## Product or overlay
- Type: **overlay**. It responds to the user's real cookware, but it doesn't recognize anything. The user places each station themselves.
- What the real version would sense: horizontal surfaces (World Query hit test) to drop each ring on. There's no food or cookware recognition.
- Stand-in for the preview:
  - **Preview stand-in kitchen**: a low-poly counter, cutting board, pot and pan at real size, enabled only in Preview (an `isPreviewStandIn` flag) and labelled as a stand-in in the video.
  - **Use default layout** button: puts Board, Pot and Pan rings on the stand-in kitchen in one pinch. This is the reliable demo path.
  - Cooking progress isn't sensed. Timers run from the recipe, and the user confirms each manual step with a pinch.

## Where things live
Origin is the user's head (camera) at (0, 0, 0), standing at the counter, facing −Z. 1 unit = 1 cm.
- Where the user is looking during the main task: **down at the stovetop and board**, about 70–100 cm away and 20–25° below eye level.
- **Stand-in kitchen** (Preview only): counter top about 40 cm below eye level and about 75–100 cm away. It's sized so the default layout sits on it.
- **Station rings** (Board, Pot, Pan): world-anchored, floating **12 cm above** each piece of cookware so they never cover the flame or rim. Each is an 18 cm torus with a 1.2 cm tube. Above each ring are a label chip ("BOARD"/"POT"/"PAN") and big remaining-time digits (cap height about 2.4 cm) that turn to face the user.
  - Default layout (cm): Board (−35, −45, −80), Pot (0, −40, −95), Pan (35, −40, −90). This comes from 03 §3, which marks it as a GUESS to tune in Preview.
- **Now card**: world-locked, about 110 cm away, centred, about 18° below eye level and tilted 15° toward the user. Size 40 × 14 cm. It shows one action only. The **Done ✓** pill (12 × 6 cm) is on its right.
- **Controls strip** (default): a row of 4 pill buttons just under the Now card: **Pause/Resume**, **Repeat**, **DEMO ×10**, **Re-place**. Each is at least 6 × 6 cm with about 2 cm gaps. It replaces the palm-up hand menu for the preview (see Risks).
- **Welcome / Done cards**: same spot as the Now card, about 110 cm away and slightly below eye level. Each has one big pill (Start / Cook again) of 12 × 6 cm.
- **True-scale ghosts** (Board only): laid flat on the board next to the Board ring, at real size:
  - garlic slice: a disc 2.5 cm across and 2 mm thick, labelled "2 mm"
  - two pasta-portion discs, each 2.4 cm across, labelled "100 g · per person"
  - (1 cm dice cube and 3×3 grid: optional, only if a task uses it; the demo recipe doesn't)
- **Edge chevron**: a small coral arrow at the edge of the view, pointing toward the coral station when it's out of view.
- Visual style ("Ember & Steam"): light drawn on air. Rings use glowing unlit materials: teal `#3FE0C5` (on track), amber `#FFB547` (soon), coral `#FF6B5B` (now), sage `#9BE08A` (done), saffron `#FFD46B` (finish). Text is bone `#F4EFE6`, with steam `#AFC3CC` for secondary text. No solid white panels, no opacity gradients. One rounded sans font (Manrope / DM Sans / Nunito or the closest available), 2 weights, tabular digits. Text on each surface is 6 words or fewer.

## Hands and input
- **Start**: pinch the Start pill on the Welcome card.
- **Place stations**: a ghost ring follows head direction onto horizontal surfaces (World Query). Pinch to drop Board, then Pot, then Pan, each locking with a ripple and its label. **Use default layout** is always offered and appears prominently if no surface is found within 5 s.
- **Complete the current task**: pinch the **coral ring** or the **Done ✓** pill on the Now card. Both do the same thing.
- **Pause / Resume, Repeat cue, DEMO ×10, Re-place stations**: pinch the buttons on the Controls strip (default).
- **Reposition**: grab and drag a ring (it moves only sideways and forward/back, not up/down) or the Now card.
- Targets are big and highlight when aimed at. Ring colliders are at least 8 cm, the big pills and Controls strip buttons at least 6 cm, and targets are at least 2 cm apart.
- Voice (P1 bonus, via ASR): "start", "done" / "next" / "ok", "repeat" / "say again", "pause", "resume". Every voice command has a button that does the same job: Start pill, Done pill or coral ring, Repeat, Pause/Resume. If ASR isn't available, the mic hint is quietly hidden and pinch still does everything.
- Idle hint: after 8 s with a coral ring and no action, show "Pinch the ring" ("…or say *done*" only while ASR is listening).

## When things show
App flow: **Welcome → Place stations → Prep → Cooking → Plating → Done**, plus **Paused** (reachable from Prep, Cooking and Plating).
- **Welcome card**: shows at launch ("CookLens", "Garlic-chili spaghetti · Serves 2", Start). Hides on Start.
- **Placement ghost ring and Use default layout**: show only while placing. They hide once all 3 stations are placed.
- **Station rings**: show from placement until Done, then fade out. Ring states:
  - `waiting`: teal at 25%, dashed, with "in m:ss", no motion.
  - `running`: teal at 80%, slow breathing every 4 s.
  - `soon` (30 s of recipe time or less left): amber, breathing every 2 s, one soft tick from the station.
  - `now` (action needed): coral, pulses every 1 s, with light steam wisps. The station's chime repeats every 6 s until acknowledged.
  - `done`: sage, shrinks to 60%, then fades to 40%, with a confirm pop.
- **Only one ring can be coral at a time.** If two tasks become due together, the higher-priority one goes first and the other waits in amber. Default priority: Pot before Pan (pasta overcooks; garlic on low heat can hold), then whichever is due first.
- **Now card**: shows from Prep until Plating. Line 1: "● STATION · action". Line 2 in steam colour: "Next · Pot in 0:40". When nothing is due, it collapses to the dot and action (calm state). Text changes slide and fade: out 180 ms, in 220 ms. All motion stays under 300 ms except breathing.
- **True-scale ghosts**: each shows only while its own prep task is active, and hides when that task is ticked off.
- **Controls strip**: always visible under the Now card from Prep onward, dimmed until hovered (default).
- **Paused**: all rings turn grey-teal and freeze, and the Now card reads "Paused · pinch Resume".
- **Plating**: all rings bloom together into one saffron ring with a short particle burst and the chord. The card reads "Toss & plate · 1 min" with a **Plated** pill.
- **Done card**: "Landed together ✓", total time, **Cook again**.
- **If something needs attention out of view**: the station chime is spatial (Board = C5, Pot = E5, Pan = G5 marimba-like tones, which together make the finishing chord), so you hear where to look. When the coral station is more than about 25° from where you're looking, a coral **edge chevron** points toward it and disappears once the station is in view.
- **No surface found (5 s)**: "Can't find your counter. Look down at it, or **Use default layout**."

### Recipe and timing (recipe time; ×10 in demo mode)
- **Board (Prep, manual):** Slice garlic · 2 mm (garlic ghost) → Chop parsley → Portion pasta · 200 g (pasta ghosts).
- **Pot:** Boil water (timed 4:00) → Cook pasta (timed 9:00) → Reserve ½ cup water (manual).
- **Pan:** Garlic in cold oil · low heat (timed 4:00), **auto-scheduled to finish with Cook pasta**, so it starts at pasta T+5:00 → Toss everything (manual, after Reserve water and the garlic) → Plating.
- A single clock drives all timers, with a speed of 1 or 10 and pause/resume. The scheduler is pure TypeScript with no scene references, so it can be tested on its own.

## Done criteria
Each one can be checked in Lens Studio's preview, by clicking (= pinch) and looking around. Each also has a LEAF test.
1. Pinching **Start**, then **Use default layout**, puts three labelled rings (BOARD, POT, PAN) on the stand-in board, pot and pan, and the Now card shows "● BOARD · Slice garlic" with the 2 mm garlic ghost on the board.
2. With **DEMO ×10** on, pinching only the coral ring or the Done pill takes the run from Welcome to "Landed together ✓" in under 120 s, with no errors in the Logger.
3. During cooking, the Pan ring shows a dim "in 5:00" countdown and lights up on its own when the pasta has 4:00 left. The Pot and Pan rings both reach done within 1 s (recipe time) of each other.
4. At no point is more than one ring coral, and the Now card always names the coral station.
5. Pinching a coral ring turns it sage, plays the confirm pop and updates the Now card to the next action, all within 0.3 s.
6. Pinching **Pause** freezes every ring's countdown and turns the rings grey-teal. Pinching **Resume** continues from the same remaining time (within 0.1 s).
7. If no surface is found within 5 s while placing, "Use default layout" appears and pinching it places all three stations.
8. Every pinch target is big enough: ring colliders at least 8 cm, Start, Done, Plated and Controls strip buttons at least 6 cm (checked with a LEAF test that reads collider sizes).

## Out of scope
- Food or cookware recognition, and any camera vision.
- More than one recipe, a recipe browser, or importing recipes.
- A floating step-list panel. The Now card only ever shows one action.
- AI chat ("Ask CookLens"), spoken cue lines, and "how long" spoken answers (P2 stretch, only after everything above passes).
- Saving anything between sessions, accounts, or cloud data.
- Recording, identifying or following people. CookLens uses the camera only for on-device World Query.
- Keyboard debug shortcuts (S/N/R/P). S is the preview's walk-backward key, and LEAF drives everything by pinch.

## Build order (from the learner's planning)
1. Core flow with plain visuals: app states, recipe, scheduler, clock, default layout, plain rings, Now card with Done pill. Tests for criteria 2–4.
2. Ring visuals and states, plus the styled Now card.
3. World Query placement with the fallback, ring pinch and grab, Controls strip. Tests for criteria 5–8.
4. Spatial chimes, steam, the finish bloom.
5. True-scale ghosts, preview stand-in kitchen. Test for criterion 1.
6. Bonus: ASR voice commands, edge chevron, failure states.
7. Polish pass against this brief.

## Risks and open questions
- **Too many features for one spatial moment.** The hero moment is the conducted cook (rings, chime, one action). Placement, ghosts, voice, the chevron and VFX are all extra. The learner kept the full scope from their plan. If time runs short, cut from the bottom of the build order, not from the hero moment.
- **The palm-up hand menu (from Prompt 0) can't be done with the mouse in the preview.** The Controls strip under the Now card stands in (default). Learner to confirm whether to also build the palm-up menu for device use.
- **Voice (ASR) may not work in the preview.** It's a bonus. No done criterion depends on it, and the video shows it only if it actually works.
- **World Query in the preview won't see the stand-in kitchen.** Its hits come from the preview's simulated room, not from Lens meshes, so the ghost ring may snap to the wrong surface. The reliable demo path is **Use default layout**. Real placement is "feel unproven".
- **The three stations don't all fit in view at once.** The default layout spans about 70 cm across at 80–95 cm, wider than the roughly 32° view, and the rings sit lower than the bottom of the view when looking straight ahead. Users will look down and turn their heads; the spatial chime and chevron cover the station they're not looking at. Tune the default layout in Preview.
- **Pot and Pan finish together by design, so they always become due at the same moment.** The one-coral-ring rule handles it with the default priority Pot first, then Pan. Learner to confirm.
- **Water only starts boiling after all board prep is done**, as in the PRD flow. Starting the water during prep would show parallel cooking better and shorten the run. Open question for the learner.
- **Real cooking feel is unproven**: comfort over a 15-minute cook, hand tracking with oily hands, and readability over steam and flame can only be checked on real glasses.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.
- CookLens specifics: the planning docs in the project's planning folder (00–03) give the target scene graph, module names and visual spec. Follow this brief where they disagree. Make the preview stand-in kitchen a mid-tone, low-brightness colour (for example a desaturated slate grey), not near-black, so it stays visible in the additive preview (default).

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources

## Conflicts with the planning docs
This brief is the source of truth. Where it differs from `devpost/planning/` (00–07), the brief wins:

1. **The planning folder isn't at `devpost/planning/`.** On disk it's one top-level folder literally named `devpost:planning` (Finder shows a `:` in a name as `/`). Prompts 1–7 and the 07 checklist point at `devpost/planning/…`, so CLAD won't find the docs. Move it to `devpost/planning/` before Build 1.
2. **Done criteria count (04 Prompt 0 vs 01 §8):** Prompt 0 says "the 8 success criteria", but 01 §8 lists 7, and 03 §5 has 7 LEAF scenarios. This brief has 8: the PRD's 7, rewritten so each can be checked in the preview, plus criterion 1 (start and default layout show the stations and the first task).
3. **Hand menu (01 §5, 02 §1/§8, 03 §2, 04 Prompt 3):** the palm-up hand menu can't be done with the mouse in the preview. This brief replaces it with a Controls strip under the Now card (Pause/Resume, Repeat, DEMO ×10, Re-place). Its buttons are at least 6 cm, because it sits about 110 cm away, not the 3 cm near-field buttons in 02 §2.
4. **Stand-in kitchen colour (02 §10):** 02 asks for dark materials. The kitchen only exists in the preview, where the additive look is simulated, so near-black would almost vanish in the video. The brief uses a mid-tone colour.
5. **Card background (02 §3):** `ink #0B0E12` at 55–70% alpha won't show as "a dark tint" on an additive display. It renders as nearly transparent. Harmless, but don't count on it for contrast; text contrast has to come from bright text.
6. **Debug keys (02 §8: S/N/R/P):** S is the preview's walk-backward key. Dropped from the brief; LEAF and the mouse cover testing.
7. **Recipe length (00 §4, 01 §5):** "about 12 min" / "12 min" doesn't match the task timings in 03 §3. Boiling (4:00), pasta (9:00) and tossing (1:00) add up to about 14 min of cooking, plus prep. The Welcome card shows no time until that's settled (default). At ×10 the run still fits under 120 s.
8. **Spoken time for "how long" (01 F10, 02 §8):** this depends on P2 spoken clips (F13), so it's out of scope here. The voice list drops "how long".
9. **Ring height (01 §9 vs 02 §1):** 12–15 cm vs 12 cm. The brief uses 12 cm.
10. **Two tasks due at once:** 03 §3 sets `finishWith` so pasta and garlic end together, but gives no priority values. The brief sets Pot before Pan (default).
11. **Project name (03 §6, 05 step 4):** the docs expect `CookLens.esproj`. The project file here is `Base Template.esproj`. That's fine for the build. Rename it with Lens Studio's Save As only if you want it to match.

## As built (final, after build 5)

Checked against the code at the "submission prep" commit. The app flow, recipe, scheduler (Pot before Pan; garlic auto-scheduled to finish with the pasta), ring states and colours, one-coral rule, Now card, Pause/Resume, spatial chimes, steam, finish bloom, Done card, true-scale ghosts and Preview stand-in kitchen are built as described above. Done criteria 1–8 pass in Preview; see the README's LEAF table for which test covers which criterion. Deviations:

1. **Hand menu → 4-button Controls strip.** No palm-up hand menu was built, for Preview or device. A world-locked strip under the Now card holds **Pause/Resume · Repeat · DEMO ×10 · Re-place**. The buttons are 6 cm tall and 10–14 cm wide, with **1.2 cm** gaps (the brief says about 2 cm). It's always visible from Prep onward, not dimmed until hovered.
2. **Gaze-driven placement ghost ring.** The ghost ring is driven by the **camera gaze** (a World Query hit test along camera forward, snapping to horizontal hits), not by the hand ray. A free-space pinch anywhere locks Board, then Pot, then Pan, with a ripple. In Preview, World Query sees the simulated room, not the stand-in, so **Use default layout** (offered after 5 s with no surface) is the demo path.
3. **Board layout y and default layout.** The brief's layout guess put the stations outside the Preview view. As built, in cm from the camera, in its yaw frame: **Board (−23, −65.5, −110)**, Pot (0, −49, −110), Pan (23, −49, −110). The Board ring sits **3 cm above the cutting board**; the Pot and Pan rings sit 12 cm above their rims (the brief says 12 cm for every ring). That keeps the board low and the ghosts readable, and one counter carries all three stations.
4. **Ghost placement and the dice ghost.** The ghosts lie on the board **in front of the Board ring, slightly right** (12 cm from its centre), not beside it on the left. On the left they fell outside the SPECS field of view. They sit 0.5 mm above the board to avoid z-fighting. The 1 cm dice cube on a 3×3 grid *is* built and is used by "Chop the parsley".
5. **Stand-in kitchen colour.** It uses a matte, lit PBR material in dark tones (charcoal counter, dark-wood board, steel-grey pot, near-black pan), not the mid-tone slate the brief asked for. It still reads clearly in Preview renders (`devpost/renders/build5/`). Preview-only via the `previewOnly` flag (the brief calls it `isPreviewStandIn`), with no colliders.
6. **Not built:** ASR voice commands and the edge chevron (both bonus or Build 6 items). Because there's no voice, the idle hint reads "Pinch the ring or Done".
7. **Copy and sizes.** The first Board task reads "Slice 4 garlic cloves", and portioning reads "Portion 200 g spaghetti". The Now card is about 47 × 13 cm outer (the brief says 40 × 14). A short **Finishing** state (about 1.9 s: rings converge, burst and chord) runs between Plated and the Done card.
8. **Tests.** 12 LEAF scenarios: 10 with assertions and 2 visual-review helpers. The 0.3 s latency budget in criterion 5 has no test.
