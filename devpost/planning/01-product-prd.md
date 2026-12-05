# 01 · Product PRD: CookLens

**One-liner:** CookLens conducts your stove. Glowing rings sit on each pot and pan, count down in place, and call you, by light and by sound from the right direction, exactly when that station needs you. Everything finishes together.

**Platform:** SPECS Lens (Lens Studio, built by CLAD), demoed in Lens Studio Preview.
**Status:** Planning input for `plan-lens`. The official brief is `devpost/design-brief.md`, which the skill pack generates.

## 1. Problem
Home cooks following a recipe face two problems:
1. **Attention switching:** wet or floury hands, a phone or tablet off to the side, eyes off the food.
2. **Parallel timing (the bigger one):** recipes are written as a linear list, but cooking happens in parallel. Novices burn garlic while the pasta overcooks, because nothing tells them *which station needs them now*.

Phones and smart speakers can do linear steps and a single timer. They can't put several timers **on the cookware**, or route your attention in space.

## 2. Target user
- **Primary:** a "Weeknight learner", 20–35, who cooks 2–4 times a week, can follow recipes, and gets flustered when two or more things are on the heat.
- **Secondary:** a confident cook trying a new multi-component dish.
- **Not for:** professional kitchens, or anyone who needs dietary or medical guidance.

## 3. Jobs to be done
- "When I have more than one thing on the heat, tell me what needs me *now* without making me read."
- "When a recipe says 'thinly slice', show me how thin."
- "Help me land everything on the plate at the same moment."

## 4. Experience pillars
1. **Glance, don't read:** colour, motion and position carry the meaning. Text is under 6 words per surface.
2. **Information lives on the station:** each timer and cue sits on the thing it's about.
3. **Calm until needed:** idle rings are dim teal, and only the station that needs you lights up.
4. **Hands are busy:** every action works by voice, by a big pinch target, or both.

## 5. Core user flow (MVP)
| # | State | What the user sees and does | Exit |
|---|---|---|---|
| 0 | **Welcome** | A floating "CookLens" title card with the dish name, "Serves 2 · 12 min" and a big **Start** button. | Pinch Start or say "start" |
| 1 | **Place stations** | A ghost ring follows your gaze onto surfaces (World Query). Pinch to drop the **Board**, then **Pot**, then **Pan**. Each locks with a ripple and its label. Shows "Skip: use default layout" as a fallback. | 3 placed |
| 2 | **Prep (Board)** | The Board ring is active. A true-scale garlic-slice ghost and the pasta-portion bundle appear beside it. Now card: "Slice garlic · 2 mm". Say "done" or pinch the ring to tick off each prep task. | Prep tasks done |
| 3 | **Cook (conducted)** | Pot starts its 9:00 ring. The Pan ring shows "starts in 5:00" as a dim countdown. At T+5:00 the Pan lights amber, then coral, with a chime from the pan side: "Garlic in cold oil · low heat". Both rings converge. Now card always shows the single most urgent action, and the chip "Next · Pot in 0:40". | All tracks done |
| 4 | **Plate** | All rings bloom together into one golden ring with a short particle burst. "Toss & plate · 1 min". | Pinch "Plated" or say "done" |
| 5 | **Done** | A summary card: "Landed together ✓", total time, and "Cook again". Rings fade out. | Restart |

**Global controls:**
- **Pause**: voice, or the hand menu (palm up).
- **Repeat**: re-chimes and re-shows the current cue.
- **Demo ×10**: debug toggle that is visibly labelled.
- **Reposition**: grab any ring or the Now card to move it (SIK Interactable + Manipulate).

## 6. Features and priority
| ID | Feature | Priority |
|---|---|---|
| F1 | Recipe data model with parallel tracks and dependencies | P0 |
| F2 | Back-scheduling conductor (stagger starts so tracks finish together) and a clock with a ×10 demo speed | P0 |
| F3 | Station Rings: radial progress, 4 visual states, label, remaining time | P0 |
| F4 | Now card and Next chip (one action at a time) | P0 |
| F5 | Pinch input on rings and buttons (SIK) | P0 |
| F6 | Station placement with World Query, plus a default-layout fallback | P0 |
| F7 | Spatial audio chime per station (distinct pitch) | P0 |
| F8 | Welcome, Done, Pause and error states | P0 |
| F9 | True-scale ghosts (garlic slice 2 mm, 1 cm dice grid, 100 g pasta bundle) | P1 |
| F10 | Voice commands via ASR: start / done / next / repeat / pause / resume / "how long" | P1 |
| F11 | Attention arrow when the due station is outside the FOV | P1 |
| F12 | Steam VFX on the due ring, and a finish "bloom" | P1 |
| F13 | Spoken cue lines (pre-recorded audio clips) | P2 |
| F14 | "Ask CookLens" substitution question via `specs-ai-remote-service` | P2 / stretch |
| F15 | Preview stand-in kitchen (low-poly counter, pot, pan) for the demo, toggled off on device | P1 (important for the video) |

## 7. Non-goals
Multiple recipes, a recipe import from URL, food recognition, nutrition, accounts, and saving data in the cloud.

## 8. Success criteria (these become LEAF scenarios)
1. Starting from Welcome, a full run reaches Done in under 120 s at ×10 speed with no errors in the Logger.
2. The Pan track's start is auto-offset so that |Pot end − Pan end| ≤ 1 s of recipe time.
3. Exactly one station is in the `due` state at any time. When two collide, the higher-priority task wins and the other queues.
4. Pinching a due ring completes its task, advances the state within 300 ms, and plays the confirm sound.
5. If World Query finds no surface within 5 s, the "Use default layout" option appears and works.
6. Every interactive collider is at least 6 cm at its placed distance (around 110 cm).
7. Pause freezes all rings, and resume continues from the same remaining time.

## 9. Privacy and safety
- No recording or upload. The camera is used only by on-device World Query.
- ASR is used only for the command vocabulary, and no audio is stored. **GUESS:** ASR may use a Snap cloud service. Check the `specs-asr` docs and put the answer in the description.
- **Safety copy:** the Lens never overlays the flame or pot rim (rings float 12–15 cm above the station). A pause screen is always one word away.

## 10. Risks
| Risk | Mitigation |
|---|---|
| Looks like Echoes or a step panel | The hero shot is three rings on cookware, and there's never a step list. |
| World Query in Preview has no stove | F15 stand-in kitchen, plus the default-layout fallback. |
| ASR doesn't work in Preview (**GUESS**) | Pinch is always available, and LEAF tests simulate pinch. In the video, show voice only if it actually works. |
| CLAD drifts from the brief | Build in small prompts (see 04). Run `verify-preview` after each one, and commit to git after each green build. |
| Timer logic bugs | The scheduler is pure TypeScript with no scene dependencies, so LEAF tests cover it first. |
