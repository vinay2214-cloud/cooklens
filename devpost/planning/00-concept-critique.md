# 00 · Concept critique: fact check and differentiators

Checked on 4 Dec 2026 against the live Devpost pages, Snap's CLAD and Spectacles docs, and the Round 1 gallery. Anything marked **GUESS** isn't verified; check it before you rely on it.

## 1. Fact check of the original plan

| Claim in plan | Verdict | What's actually true |
|---|---|---|
| Deadline Dec 7 | ✅ | **Dec 7, 2026, 5:00 pm EST = Dec 8, 3:30 am IST.** That gives you an extra night. |
| Video "unlisted or public" | ❌ | Rules say the video must be **public on YouTube**, under 3 minutes, and show the Lens running in **Lens Studio Preview**. |
| Repo layout | ⚠️ | Public, or private on GitHub/GitLab shared with the 2 organizer contacts. Must hold the Lens Studio project files plus `devpost/` **at the repo root**. Simplest setup: the repo root **is** the Lens Studio project folder. |
| Pre-existing code | ⚠️ | Lens Studio templates, assets and libraries are OK. **Any other pre-existing code must be disclosed.** Ideas can be old; code must be new. |
| Judging criteria | ✅ | Design, Technical Implementation (use of CLAD, Lens Studio, MCP), Innovation, Presentation. **No weights are published.** |
| Prizes | ✅ | $1,250 / $750 / $500. |
| Lens Studio "v5.24+" | ⚠️ conflict | Devpost quick start says 5.22+ and to use **5.23.2** if developer-platform sign-in fails. Snap's Claude Code CLAD page says **5.25 or later**. Install the newest version. If sign-in breaks, fall back to 5.23.2 and check that `/mcp` still connects. |
| "Snap itself demonstrated Cookmate" | ❌ | **Cookmate is not Snap's.** It's a Spectacles cooking app from the independent studio Headraft (Kanzul Fatima Arif), covered on the *Spatial Realities* podcast. XR designer Lauren Cason also posted a Spectacles AR kitchen assistant in 2021 with recipes pinned to the wall, timers over pots, and cookie spacing guides ([The Spoon](https://thespoon.tech/make-pie-in-the-metaverse-designer-creates-ar-kitchen-assistant-with-snap-spectacles/)). **AR cooking on Spectacles already has prior art**, so the idea alone isn't novel. |
| "Round 1 had nothing like a recipe assistant" | ⚠️ | True for cooking specifically. But Round 1 had **Echoes** (step-by-step guidance beside the work, with an "I placed it" button to advance), **On Task** (multi-step task resume) and **Rest-Set Coach** (pinch to log the next step). **A floating panel with "Step N: … [Next]" is the same pattern as those three, and none of them won.** |
| Round 1 winners | ✅ | **Footlight** (floor lines for people with Parkinson's), **SkyHangar** (pull aircraft from the sky into your hands), **AcousticMirror** (visualize sound reflections). The common thread: **each makes something invisible visible, in place, at real scale.** None of them is a text panel. |
| "Spectacles Remote Service speech sample" | ❌ | Speech goes through the **ASR module**, and CLAD has a skill for it: `specs-asr`. |
| LEAF = "Lens Experience Accessibility Framework" | ❌ | LEAF = **Lens Evaluation & Automation Framework**. It's for scenario tests, and it can simulate hand gestures in Preview. |
| Button "~2 cm" at 1 m | ❌ | Snap's target table at **110 cm: minimum 4 cm, best 6 cm, large 8 cm** collider. 2 cm is only correct at 35–55 cm. |
| Panel "15–20 cm at 1 m" | ⚠️ | Usable display area at 110 cm is **53 × 77 cm**. A 35–45 cm wide card is comfortable. |
| `plan-lens` → `devpost/design-brief.md` | ✅ | It takes 20–30 min. There is **no build skill**: after planning, you clear the chat and prompt the agent to read the brief and "build for SPECS". |
| "Hey CookLens" wake word | ❌ | There's no wake-word API. Use a mic button or an always-listening ASR session with a small command vocabulary. |
| Live review | ℹ️ | That happened Dec 3. You can still post in Discord `#devpost-learn-feedback` with the tags "Learn AR with SPECS" and "Will It Ship". |

## 2. The core problem with the current concept

"One recipe step at a time on a panel, say Next" is a **phone UI moved into the air**. The brief explicitly warns against that ("floating website"), and Round 1 already has three lookalikes. It will score well on Design hygiene and poorly on Innovation.

The real pain in home cooking isn't reading the step. It's **juggling parallel timing**: pasta is boiling, garlic is about to burn, the board still isn't prepped, and you can't tell what needs you *right now*. A phone can't put that information on the pot. Glasses can.

## 3. Recommended pivot (same name, sharper idea)

### CookLens: your stove, conducted
> *"Everything lands on the plate at the same time, and you never look at a screen."*

**Differentiator A: Station Rings (hero feature)**
- The cook pinches to drop a glowing **ring above each cooking station**: Pot, Pan, Board.
- Each ring is a **world-anchored radial timer** sitting on the real cookware. It's teal while on track, amber when an action is coming, and coral when it needs you now.
- When a station needs attention, its ring pulses and a **spatial chime plays from that station's location**. Each station has its own pitch, so you can tell by ear which one is calling. This uses Snap's directional-audio guidance for content outside the FOV.
- A **back-scheduling conductor** staggers task starts so every track finishes together. One small **Now card** shows only the single current action and which station it belongs to.
- This is the "make the invisible visible" pattern the winners share. Here, the invisible thing is *time*, shown at the place where it matters.

**Differentiator B: True-scale ghosts (secondary, cheap to build)**
- On the Board station, show a **life-size ghost** of the target cut: a 2 mm garlic slice, a 1 cm dice grid. Also show the pasta portion as a **real-diameter ghost bundle**, about 2.4 cm for 100 g of spaghetti.
- Only AR at real scale can answer "how thin is thin?". It's quick to build from primitive meshes.

**Both differentiators can be built in Preview in about 2.5 days.** They're meshes, timers, shaders, SIK pinch, UI Kit text, spatial audio, World Query placement, plus ASR as a bonus.

### Why this scores
- **Innovation:** This isn't a step panel. It's spatial multitask orchestration, and nothing in the Round 1 gallery or the prior Spectacles cooking work does it. Lauren Cason's 2021 demo had timers over pots, but no scheduling, attention routing or scale guides. Acknowledge her work in the description; judges like honesty.
- **Design:** A complete loop (place → prep → cook → plate) with onboarding, failure states and calm motion.
- **Technical:** Uses World Query, SIK, UI Kit, ASR, spatial audio, VFX, LEAF tests and the CLAD multi-agent build. That's strong evidence for the Technical Implementation criterion.
- **Presentation:** Three glowing rings racing to the same finish line is a strong shot for the video.

## 4. Demo recipe (locked for the build)
**Garlic-chili spaghetti for two** (aglio, olio e peperoncino) with 3 stations and about 12 min of real time:
- BOARD: slice 4 garlic cloves 2 mm (true-scale ghost), chop parsley, portion 200 g pasta (ghost bundle)
- POT: water to boil, then pasta 9:00, then reserve ½ cup water
- PAN: garlic in cold oil, low heat 4:00, **auto-scheduled to start at pasta T+5:00** so both finish together, then toss everything 1:00

**Demo speed ×10** (clearly labelled toggle) lets the whole meal run in about 90 seconds on video. Be upfront about this in the video.

**Alternative (GUESS, more memorable for an Indian audience, less for US judges):** dal-chawal with a *pressure-cooker whistle counter* that uses mic amplitude through `specs-audio`. It's fun, but mic behavior in Preview is untested, so keep it as a stretch idea only.

## 5. Things explicitly out of scope
- Computer-vision food recognition. The Preview camera feed is simulated (GUESS on how faithful it is), so it's risky.
- Multiple recipes and a recipe browser. One perfect recipe beats five rough ones.
- A real AI chat. `specs-ai-remote-service` (Gemini/OpenAI) is a Day 3 stretch only, for "I don't have parsley, what can I use?".

## Sources
- Devpost Round 2: https://learn-specs.devpost.com · Resources: https://learn-specs.devpost.com/resources
- Round 1 gallery: https://learn-specs-10-26.devpost.com/project-gallery · Echoes: https://devpost.com/software/echoes-guidance-beside-the-work
- CLAD in Claude Code: https://docs.lensstudio.com/build-with-ai/clad/set-up/developer-mode-with-claude-code
- CLAD agents & skills: https://docs.lensstudio.com/build-with-ai/clad/about/agents-and-skills?target=specs
- Positioning & sizing: https://developers.snap.com/spectacles/best-practices/design-for-spectacles/positioning-sizing-content
- UI design: https://developers.snap.com/spectacles/best-practices/design-for-spectacles/ui-design
- Skill pack: https://github.com/challengepost/learn-specs
