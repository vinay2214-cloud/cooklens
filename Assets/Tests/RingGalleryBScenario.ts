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
export class RingGalleryBScenario extends Scenario {
  async run(): Promise<void> {
    await startToPrep(new DefaultLeafInteractor("CookLensLeafInteractor"))
    app().debugForceRingState("board", "now")
    app().debugForceRingState("pot", "done")
    app().debugForceRingState("pan", "running", true, 0.6)
    await sleep(2000) // let done finish its shrink + fade
    log("RESULT ring_gallery_b board=now pot=done pan=running+paused")
  }
}
