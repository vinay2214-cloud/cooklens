/**
 * LEAF scenario single_due_invariant: samples every frame of a full run (DEMO x10, coral tasks
 * completed by pinching the coral station ring) and asserts at most one station is ever 'now'.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {app, driveToDone, DriveResult, ensureDemo, FrameSampler, log, startToPrep, waitForWelcome} from "./CookLensLeafDriver"

type Sample = {coral: number; nowStations: number; state: string}

@component
export class SingleDueInvariantScenario extends Scenario {
  async run(): Promise<void> {
    const interactor = new DefaultLeafInteractor("CookLensLeafInteractor")
    await waitForWelcome()
    const sampler = new FrameSampler<Sample>(() => {
      const a = app()
      const st = a.getSnapshot().stations
      let nowStations = 0
      for (const k in st) if (st[k as "board"].state === "now") nowStations++
      return {coral: a.getCoralCount(), nowStations, state: a.getAppState()}
    })

    let drive: DriveResult = {pinches: 0, completed: []}
    try {
      await startToPrep(interactor)
      await ensureDemo(interactor)
      drive = await driveToDone(interactor, {useRings: true, deadlineMs: 150000})
    } finally {
      await sampler.stop()
    }

    const samples = sampler.samples
    let maxCoral = 0
    let maxNowStations = 0
    let framesWithCoral = 0
    for (const s of samples) {
      maxCoral = Math.max(maxCoral, s.coral)
      maxNowStations = Math.max(maxNowStations, s.nowStations)
      if (s.coral > 0) framesWithCoral++
    }
    log(
      `RESULT single_due_invariant frames=${samples.length} max_coral=${maxCoral} max_now_stations=${maxNowStations} ` +
        `frames_with_coral=${framesWithCoral} completed=[${drive.completed.join(",")}]`,
    )
    expect(app().getAppState()).toBe("Done")
    expect(samples.length).toBeGreaterThan(100)
    expect(framesWithCoral).toBeGreaterThan(0)
    expect(maxCoral).toBeLessThan(2)
    expect(maxNowStations).toBeLessThan(2)
  }
}
