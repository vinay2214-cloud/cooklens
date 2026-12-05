# 04 · Build plan (IST) and paste-ready agent prompts

**Deadline:** Dec 7, 5:00 pm EST = **Mon Dec 8, 03:30 IST**. The plan submits on **Sun Dec 7 at 22:00 IST**, which leaves 5.5 h of buffer.
**Golden rules:**
1. Only one agent (Claude Code + CLAD) ever edits the Lens Studio project.
2. Commit after every green build.
3. Features freeze **Sun Dec 7, 02:00 IST**. After that, only fixes and recording.

## Timeline
| When (IST) | Block | Output |
|---|---|---|
| **Fri Dec 5 01:00–03:00** | Setup (05-tooling) and git init. Run `plan-lens`, using the interview cheat sheet below | `devpost/design-brief.md` committed |
| Fri 09:00–10:00 | Review the brief against 00–03. Patch it with one short follow-up prompt | Final brief |
| Fri 10:00–13:00 | **Build 1:** skeleton flow, conductor, LEAF 1–4 | Happy path runs at ×10 with plain visuals |
| Fri 14:00–18:00 | **Build 2:** Station Rings (shader, states), Now card | Hero visuals |
| Fri 19:00–23:00 | **Build 3:** placement with World Query plus fallback, SIK pinch everywhere, hand menu | Complete interactive loop |
| Fri 23:00–01:00 | Full LEAF run, bug-fix prompts | 7/7 LEAF or known list |
| **Sat Dec 6 09:00–12:00** | **Build 4:** audio (chimes, spatial), steam VFX, finish bloom | Feels alive |
| Sat 12:00–15:00 | **Build 5:** true-scale ghosts, preview stand-in kitchen | Differentiator B, plus demo backdrop |
| Sat 16:00–19:00 | **Build 6:** ASR voice commands, attention chevron, failure states | P1 done |
| Sat 19:00–22:00 | **Build 7:** polish pass (typography, motion timings, sizes). Perf trace | "Product" feel |
| Sat 22:00–02:00 | Stretch only if everything is green: spoken cues or Ask CookLens. Otherwise test more | **Feature freeze 02:00** |
| **Sun Dec 7 09:00–13:00** | Record Preview takes (06-storyboard). Record voiceover | Raw footage |
| Sun 13:00–18:00 | Edit the video (under 2:50), captions, upload **public** to YouTube | Video link |
| Sun 18:00–21:00 | README, Devpost text, repo public, final checklist (07) | Draft submission |
| **Sun 21:00–22:00** | **Submit** | ✅ |
| Sun 22:00 → Mon 03:30 | Buffer | — |

## Prompt 0: `plan-lens` interview cheat sheet
Start with `Run the plan-lens skill.` When it interviews you, answer from these (paraphrase freely):
- **Who:** weeknight home cooks, 20–35, who get flustered when two or more things are on the heat.
- **Problem:** recipes are linear but cooking is parallel. People burn the garlic while the pasta overcooks, because nothing tells them which station needs them now. Phones can't put timers on the cookware.
- **Concept:** CookLens conducts your stove. Glowing world-anchored Station Rings above the board, pot and pan show radial countdowns. A back-scheduling conductor staggers starts so everything finishes together. The station that needs you pulses coral and chimes from its real position. A single Now card shows one action. True-scale ghosts show cut thickness and pasta portions.
- **Not:** a floating step-list panel, food recognition, or multiple recipes.
- **Interaction:** pinch the ring or the Done pill, voice commands via ASR as a bonus, grab to reposition, hand menu for pause/repeat.
- **Demo recipe:** garlic-chili spaghetti for two, 3 stations, with a ×10 demo speed.
- **Done criteria:** the 8 success criteria in `01-product-prd.md` §8.
- **Preview limits:** a stand-in kitchen mesh exists only in Preview, and there's a default-layout fallback if World Query finds nothing.

Then: `Also read devpost/planning/*.md and reconcile the brief with them; keep the brief as the source of truth and list any conflicts at the end.`

---
> **Before every build prompt:** clear the chat (`/clear`), make sure Lens Studio is open and `/mcp` shows `lens-studio` connected. Turn auto mode on (Shift+Tab) only if you committed first.

## Prompt 1: skeleton (Fri 10:00)
```
Make CookLens for SPECS. Read devpost/design-brief.md first (source of truth), then devpost/planning/01-product-prd.md and devpost/planning/03-technical-architecture.md.

This pass: get the BASIC FLOW working end to end with placeholder visuals only.
- AppController state machine: Welcome → Placing → Prep → Cooking → Plating → Done, plus Paused.
- Pure TypeScript RecipeStore (aglio_olio_for_two exactly as in 03 §3), Conductor (finishWith back-scheduling, one-due rule, events), CookClock (speed 1|10, pause/resume).
- Placement: use the default layout only for now (no World Query yet).
- Three placeholder rings (simple torus, colour by state) + a plain text Now card + a Done button using SIK Interactable.
- Install LEAF and write+run LEAF scenarios 1–4 from 03 §5. Iterate until they pass.
Do not add audio, VFX, ASR or polish yet. When done: run verify-preview, show me the Logger summary and LEAF results, and list every file you created.
```
→ Review: does pinching Done advance? Does it reach Done at ×10? Then `git commit`.

## Prompt 2: Station Rings and Now card visuals (Fri 14:00)
```
Upgrade visuals per devpost/planning/02-ux-spatial-visual-spec.md §3–§5. Keep all logic unchanged.
- Station Ring: unlit emissive torus via shader-graph with params progress(0–1), color, pulse; 20% alpha track, 12 faint ticks, clockwise progress arc, billboarded tabular digits and a label chip. Implement the 5 states table exactly (colours from the palette tokens, breathing/pulse timings).
- Now card: UI Kit Frame, dark ink background with subtle noise (no flat white, no opacity gradients), line1 "● STATION · action", line2 "Next · X in m:ss", 12×6 cm Done pill (collider ≥ 6 cm). Slide/fade transition 180/220 ms.
- Use font-selector for a rounded geometric sans (Manrope/DM Sans/Nunito or closest), icon-selector for skillet/soup_kitchen/content_cut/check.
Then capture Preview renders of each ring state and the Now card, run LEAF 1–4 + write scenario 7 (ring_visual_states), and report.
```

## Prompt 3: placement, pinch, hand menu (Fri 19:00)
```
Add real interaction per 02 §1, §8, §9 and 03 §3:
- StationPlacer with specs-world-query: ghost ring snaps to horizontal hits, pinch to place Board → Pot → Pan, ripple + label on lock; after 5 s with no hit show "Use default layout".
- Make each ring an SIK Interactable: pinch completes the due task on that station; grab+drag repositions on X/Z (InteractableManipulation).
- Now card grabbable (Container). Palm-up hand menu with Pause/Resume, Repeat, Demo ×10 toggle (visibly labelled "DEMO ×10"), Re-place stations.
- Idle hint after 8 s in `now`: "Pinch the ring or say done".
Use specs-preview-interaction to simulate pinches. Write LEAF 5 (placement_fallback) and 6 (target_sizes). Run all LEAF, fix failures, report.
```

## Prompt 4: sound and life (Sat 09:00)
```
Add audio + motion per 02 §4:
- build-sfx: marimba-like chimes Board=C5, Pot=E5, Pan=G5 (short, soft), a tick, a confirm pop, and a C-major bloom chord. Attach spatial AudioComponents on each ring; `now` repeats the station chime every 6 s until acknowledged.
- vfx-graph: light steam wisps rising from a ring only in `now` (keep particle count low).
- Finish moment: all three rings converge/bloom into a saffron ring + small particle burst + chord, then DoneCard ("Landed together ✓", total time, Cook again).
Then capture a perf trace in Preview (specs-capture-perf-trace) and tell me if anything is over budget.
```

## Prompt 5: true-scale ghosts and the Preview kitchen (Sat 12:00)
```
1) ScaleGhosts per 02 §6: garlic slice disc 2.5 cm Ø × 2 mm with "2 mm" label; 1 cm dice cube + 3×3 grid; two 2.4 cm Ø pasta-portion discs "100 g · per person". Real-world scale (1 unit = 1 cm in LS). Shown only while their task is active, laid on the board next to the ring.
2) PreviewStandInKitchen per 02 §10: low-poly dark counter, cutting board, pot, pan (build-mesh or primitives), positioned so the default layout sits on them. Enabled only in Preview via a PreviewOnly flag; disabled on device builds.
Run LEAF, capture a Preview render of the full scene from the user's viewpoint, report.
```

## Prompt 6: voice, attention, failure states (Sat 16:00)
```
- specs-asr: listen for start / done / next / ok / repeat / say again / pause / resume / how long; route through InputRouter. Show a small mic glyph on the Now card when listening. If ASR is unavailable in Preview, fail silently and tell me exactly what works in Preview vs device.
- AttentionRouter: coral edge chevron when the `now` station is > 25° off boresight; hide when in view.
- Failure states from 02 §9: no surface, tracking lost (fade + Re-place), paused overlay.
Write LEAF 7 if not yet, run all, report a table of scenario → pass/fail.
```

## Prompt 7: polish pass (Sat 19:00)
```
Act as a strict Spectacles design reviewer. Check the whole Lens against devpost/planning/02-ux-spatial-visual-spec.md and Snap's positioning/sizing + UI design guidance: distances, collider sizes, text legibility at distance, centered in FOV and placed low (boresight tilts down), no flat white areas, motion ≤ 300 ms except breathing, one-action-at-a-time. Capture Preview renders from the user viewpoint for each app state. Produce a numbered list of issues, then fix them one by one, re-running verify-preview after each. Finish with all LEAF passing.
```

## Fix-it prompt template
```
Bug: <what you saw> in state <state> after <action>. Expected: <expected>.
Use lens-debug → reproduce in Preview (specs-preview-interaction), read the Logger, fix the root cause, add a LEAF scenario that would have caught it, run all LEAF.
```

## Recording helper prompt (Sun 09:00)
```
Prepare the Lens for screen recording: Demo ×10 on, hide debug overlays except the "DEMO ×10" badge, set Preview to the user viewpoint facing the stand-in kitchen, and add a hidden reset shortcut so I can restart cleanly between takes. Don't change any other behaviour.
```
