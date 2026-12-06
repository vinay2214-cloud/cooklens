/**
 * LEAF scenario finish_moment (02 spec section 4, build 4): after Plated, the app passes through
 * Finishing (DoneCard still hidden) where the three rings converge on one point, two disappear and one
 * saffron ring remains, the particle burst fires and the C-major bloom chord plays, then the DoneCard
 * shows "Landed together", the total time and Cook again.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {findSceneObjectByName, sleep} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {findInteractableByName} from "Leaf.lspkg/Interactors/InteractableUtils"
import {app, doneCardShown, driveToDone, ensureDemo, FrameSampler, findTextContaining, log, startToPrep, waitForWelcome} from "./CookLensLeafDriver"
import {formatMmSs} from "../Scripts/RecipeStore"

type Sample = {t: number; state: string; doneCard: boolean}

const doneCardVisible = doneCardShown

@component
export class FinishMomentScenario extends Scenario {
  async run(): Promise<void> {
    const interactor = new DefaultLeafInteractor("CookLensLeafInteractor")
    await waitForWelcome()
    await startToPrep(interactor)
    await ensureDemo(interactor)

    const sampler = new FrameSampler<Sample>(() => ({t: getTime(), state: app().getAppState(), doneCard: doneCardVisible()}))
    try {
      await driveToDone(interactor, {deadlineMs: 150000})
    } finally {
      await sampler.stop()
    }
    await sleep(300)

    const fin = sampler.samples.filter((s) => s.state === "Finishing")
    const finishSec = fin.length ? fin[fin.length - 1].t - fin[0].t : 0
    const cardDuringFinish = fin.some((s) => s.doneCard)
    const info = app().getFinishInfo()
    const chord = app().getCueLog().some((e) => e.kind === "chord")
    const vis = {board: app().isRingVisible("board"), pot: app().isRingVisible("pot"), pan: app().isRingVisible("pan")}
    const potVis = app().getRingVisualDebug("pot")
    const total = formatMmSs(app().getTotalTimeSec())
    const card = findSceneObjectByName("DoneCard")
    const headline = !!card && findTextContaining(card, "Landed together")
    const totalShown = !!card && findTextContaining(card, total)
    const cookAgain = !!findInteractableByName("CookAgainButton", undefined, true)
    const dists = info ? info.ringDistances.map((d) => d.toFixed(2)).join("/") : "-"

    log(
      `RESULT finish_moment finishing_frames=${fin.length} finishing_s=${finishSec.toFixed(2)} card_during_finish=${cardDuringFinish} ` +
        `merged=${info?.merged} burst=${info?.burstFired} chord=${chord} ring_dist_cm=${dists} ` +
        `visible=b${vis.board}/p${vis.pot}/n${vis.pan} pot_state=${potVis?.state} pot_scale=${potVis?.scale.toFixed(2)} ` +
        `done_card=${doneCardVisible()} headline=${headline} total=${total} total_shown=${totalShown} cook_again=${cookAgain}`,
    )
    expect(fin.length).toBeGreaterThan(20)
    expect(finishSec).toBeGreaterThan(1.5)
    expect(cardDuringFinish).toBe(false)
    expect(!!info && info.merged && info.burstFired && info.chordFired).toBe(true)
    expect(chord).toBe(true)
    expect(info!.ringDistances.every((d) => d < 0.5)).toBe(true)
    expect(vis.pot).toBe(true)
    expect(vis.board).toBe(false)
    expect(vis.pan).toBe(false)
    expect(potVis!.state).toBe("plating") // saffron
    expect(app().getAppState()).toBe("Done")
    expect(doneCardVisible()).toBe(true)
    expect(headline).toBe(true)
    expect(totalShown).toBe(true)
    expect(cookAgain).toBe(true)
  }
}
