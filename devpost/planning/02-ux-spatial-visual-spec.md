# 02 · UX, spatial and visual design spec

The numbers below come from Snap's *Positioning & Sizing* and *UI Design* pages unless they're marked **TASTE** (a design call you can change) or **GUESS**.

## 1. Spatial layout (stationary user at the counter)

```
                 (user, Spectacles camera at origin)
                              ▲
                              │  ~110 cm
         ┌───────────── NOW CARD ─────────────┐   world-locked, 18° below eye line,
         │  ● PAN · Garlic in cold oil         │   tilted toward the user 15°
         │  Next · Pot in 0:40                 │
         └─────────────────────────────────────┘
   [BOARD ring]         [POT ring]          [PAN ring]
   on cutting board     12 cm above pot     12 cm above pan
   ~60–80 cm, low       ~70–100 cm          ~70–100 cm
```

- **Origin:** the Spectacles camera is at (0,0,0). The display boresight tilts down, so place content **lower** than feels natural on a desktop.
- **Now card:** about 110 cm away (the recommended far-field default). It sits in the binocular overlap zone and stays narrower than **53 cm**. Target size **40 × 14 cm** (TASTE).
- **Rings:** world-anchored to each station at its real position. They float **12–15 cm above** cookware (TASTE), so they never cover the flame or rim.
- **Near-field (35–60 cm):** used only for the hand menu (Pause / Repeat / Demo×10 / Re-place). Use small glanceable controls there.
- **Repositioning:** the Now card is a UI Kit Frame/Container you can grab. Rings can be grabbed with SIK Interactable + InteractableManipulation, moving on X/Z only.

## 2. Sizes
| Element | Distance | Size | Collider |
|---|---|---|---|
| Station ring (outer Ø) | 70–100 cm | 18 cm Ø, 1.2 cm tube | sphere **≥ 8 cm** around the ring centre plus the ring itself |
| Big buttons (Start, Done, Plated) | 110 cm | 12 × 6 cm pill | ≥ 6 × 6 cm (Snap "best" at 110 cm) |
| Hand-menu buttons | 35–55 cm | 3 cm | ≥ 2–3 cm |
| Spacing between targets | any | at least 1° visual angle, more in practice | about 2 cm at 110 cm |
| Body text on the Now card | 110 cm | **cap height about 1.6–2.0 cm** (GUESS, aim for about 1° of visual angle, then check in Preview) | — |
| Ring countdown digits | 80 cm | cap height about 2.4 cm, billboarded | — |

## 3. Visual direction: "Ember & Steam"
Additive displays render **black as transparent** and white as the brightest colour. So the design is light drawn on air: no solid white panels and no large flat colour areas.

**Palette (TASTE)**
| Token | Hex | Use |
|---|---|---|
| `ink` | `#0B0E12` at 55–70% alpha | card backgrounds (shows as a dark tint) |
| `bone` | `#F4EFE6` | primary text |
| `steam` | `#AFC3CC` | secondary text and labels |
| `teal / on-track` | `#3FE0C5` | idle or running ring |
| `amber / soon` | `#FFB547` | action within 30 s (recipe time) |
| `coral / now` | `#FF6B5B` | needs you now |
| `sage / done` | `#9BE08A` | completed station |
| `saffron / bloom` | `#FFD46B` | finish moment |

Avoid gradients with opacity, per Snap's performance advice. Get glow from an **unlit emissive** material and a simple fresnel term in `shader-graph`. For large card areas, use a **subtle noise or texture** instead of a flat fill, which hides display non-uniformity.

**Typography:** one rounded geometric sans, applied with `font-selector`. Try *Manrope* / *DM Sans* / *Nunito*, whichever the asset library has (GUESS on availability). Use 2 weights only. Titles are in sentence case, and numbers are tabular.

**Iconography:** Material icons via `icon-selector`: `skillet`, `soup_kitchen`, `cut`/`content_cut`, `pause`, `replay`, `check`. They're 2D planes, white on transparent.

**3D form language:** interactive things are 3D: rings are toruses, buttons are thick pills with a 0.6 cm depth. Text and icons are 2D planes, as Snap recommends.

## 4. Station Ring anatomy
```
     ┌ label chip "POT"  (2D, billboarded, above ring)
   ◜‾‾‾‾‾‾◝
  ◜  4:12  ◝     ← remaining time (2D billboard, tabular digits)
 (   ◔      )    ← progress arc = remaining / total, sweeps clockwise to empty
  ◟        ◞     ← 12 tick marks, faint
   ◟______◞      ← base torus, 20% alpha track
     ≈ steam wisps (VFX, only in state `now`)
```
**States**
| State | Colour | Motion | Audio |
|---|---|---|---|
| `waiting` (not started, scheduled) | teal at 25% alpha, dashed | none; shows "in 3:20" | none |
| `running` | teal at 80% | gentle 4 s breathing (scale 1.00→1.03) | none |
| `soon` (≤ 30 s recipe time) | amber | breathing at 2 s | single soft tick from the station position |
| `now` (action required) | coral | pulse at 1 s, steam wisps | **station chime** repeated every 6 s until acknowledged |
| `done` | sage, shrinks to 60% | settles, then fades to 40% | confirm "pop" |

**Station chimes (TASTE):** a marimba-like tone set where Board = C5, Pot = E5, Pan = G5. Together they form a major triad, so the final bloom plays the full chord. Generate them with `build-sfx`. Attach an AudioComponent with **spatial audio** on each ring.

## 5. Now card
- **Line 1:** a coloured dot for the station, the STATION name, a dot separator, and the action in ≤ 6 words: "● PAN · Garlic in cold oil"
- **Line 2 (steam colour):** "Next · Pot in 0:40"
- **Right side:** a large **Done ✓** pill. Collapse it to the dot and action only when nothing is due (the "calm" state).
- **Transition:** the old line slides up and fades over 180 ms, and the new line rises in over 220 ms with ease-out. **TASTE:** keep all motion under 300 ms, except breathing.

## 6. True-scale ghosts (Board)
- **Garlic slice:** a 2 mm thick, 2.5 cm Ø disc with a sage outline, laid flat on the board next to the ring, labelled "2 mm".
- **Dice grid:** a 1 cm cube wireframe and a 3×3 grid, for "small dice" recipes.
- **Pasta portion:** an outlined disc 2.4 cm Ø, labelled "100 g · per person". Show two of them for serving two.
- **Rule:** ghosts appear only while the task they belong to is active.

## 7. Attention routing (outside the FOV)
When a station turns `now` and is more than about 25° off boresight (GUESS, tune this), show a small coral **chevron at the FOV edge** pointing toward it. The chime is spatial, so the sound also tells you where to look. Remove the chevron once the station is in view.

## 8. Input mapping
| Intent | Pinch | Voice (ASR, P1) | Debug in Preview |
|---|---|---|---|
| Start | Start pill | "start", "let's cook" | key `S` (GUESS, if keyboard input exists) |
| Complete current | pinch the due ring **or** Done pill | "done", "next", "ok" | `N` |
| Repeat cue | hand menu | "repeat", "say again" | `R` |
| Pause / resume | hand menu | "pause", "resume" | `P` |
| Time left | — | "how long" → highlights the due ring and speaks the time if F13 exists | — |
| Move UI | grab and drag | — | mouse drag |

Show a hint after 8 s idle in `now`: "Pinch the ring or say *done*".

## 9. Failure and empty states
- **No surface found (5 s):** "Can't find your counter. Look down at it, or **Use default layout**."
- **ASR unavailable:** quietly hide the mic hint. Pinch-only always works.
- **Tracking lost:** fade rings to 20% with the message "Re-centring…". If it doesn't recover within 3 s, offer **Re-place stations**.
- **Paused:** all rings turn grey-teal and the Now card says "Paused · say *resume*".

## 10. Preview stand-in kitchen (F15)
Low-poly counter, cutting board, pot and pan built with `build-mesh` or primitives. Use dark materials, since black reads as nearly invisible on device. It's **only enabled in Preview** (a `isPreviewStandIn` flag) so the video has real anchors. Say so in the video and README.
