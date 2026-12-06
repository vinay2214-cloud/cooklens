# CookLens: your stove, conducted

## Inspiration
Recipes are lists, but cooking is parallel. The pasta boils, the garlic is about to burn, and the phone timer knows about only one of them. Reading it means looking away with oily hands. We wanted the kitchen itself to show what needs you, and when.

## What it does
CookLens is a SPECS Lens for weeknight cooks juggling more than one pot. A glowing **Station Ring** floats above the board, the pot and the pan, each counting down in place.

- **Backwards scheduling.** The garlic starts on its own, timed to finish with the pasta.
- **One station at a time.** Only the station that needs you turns coral and chimes, and the chime comes from its direction.
- **One action, never a list.** A single Now card shows the next action. Pinch the ring or **Done** to move on.
- **True-scale ghosts.** The board shows a 2 mm garlic slice, a 1 cm dice and 100 g pasta portions at real size.
- **Finish moment.** The rings merge into one saffron ring with a chord: "Landed together ✓".

## How we built it
We planned first: PRD, spatial spec, architecture, storyboard. The Devpost `plan-lens` skill turned that into a design brief with eight testable done criteria.

**Claude Code** built everything through **CLAD** and the **Lens Studio MCP**, in five builds:
- CLAD's orchestrator and step agents wrote the flow, UI Kit cards and scene wiring;
- CLAD skills added World Query placement, Interaction Kit pinch and grab, spatial chimes from `build-sfx`, steam VFX graphs, and runtime meshes for the rings, ghosts and a Preview stand-in kitchen.

Every build ended with all **LEAF** scenarios green in Preview (12 by the end), a render and a commit.

## Challenges
- **Preview isn't a kitchen.** World Query can't see a stand-in counter, so we added a 5-second "Use default layout" fallback and a Preview-only stand-in kitchen with no colliders.
- **Two tasks due at once.** Pot and Pan finish together by design, so we needed a strict one-coral rule with a priority order.
- **A narrow, additive display.** Getting ghosts and labels into view took several Preview passes.

## What we learned
On glasses, *position and sound* carry information better than text. Testing each done criterion with LEAF kept the agent honest.

## What's next
Testing on a real SPECS device, voice commands, recipe import, and households cooking together.
