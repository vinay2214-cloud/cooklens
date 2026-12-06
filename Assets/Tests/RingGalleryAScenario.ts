/**
 * Visual-review helpers (not assertions): put the three rings into fixed visual states and leave
 * them forced, so the Preview can be captured. Visual only (debugForceRingState); a lens reset
 * clears them.
 *   ring_gallery_a: Board waiting, Pot running (60 % left), Pan soon (25 % left)
 *   ring_gallery_b: Board now, Pot done, Pan running + paused
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {app, log, startToPrep} from "./CookLensLeafDriver"

@component
export class RingGalleryAScenario extends Scenario {
  async run(): Promise<void> {
    await startToPrep(new DefaultLeafInteractor("CookLensLeafInteractor"))
    app().debugForceRingState("board", "waiting")
    app().debugForceRingState("pot", "running", false, 0.6)
    app().debugForceRingState("pan", "soon", false, 0.25)
    await sleep(500)
    log("RESULT ring_gallery_a board=waiting pot=running(0.6) pan=soon(0.25)")
  }
}
