/**
 * LEAF scenario conductor_alignment: after a full pinch-driven run (DEMO x10),
 * |end(garlic_oil) - end(cook_pasta)| <= 1 s of recipe time, read from AppController.getSchedule().
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {app, driveToDone, ensureDemo, log, startToPrep} from "./CookLensLeafDriver"

const TOLERANCE_S = 1

@component
export class ConductorAlignmentScenario extends Scenario {
  async run(): Promise<void> {
    const interactor = new DefaultLeafInteractor("CookLensLeafInteractor")
    await startToPrep(interactor)
    await ensureDemo(interactor)
    await driveToDone(interactor, {deadlineMs: 150000})

    const sched = app().getSchedule()
    const pasta = sched["cook_pasta"]
    const garlic = sched["garlic_oil"]
    expect(!!pasta && !!garlic).toBe(true)
    expect(pasta.endSec === null).toBe(false)
    expect(garlic.endSec === null).toBe(false)
    const delta = Math.abs((garlic.endSec as number) - (pasta.endSec as number))
    log(
      `RESULT conductor_alignment cook_pasta start=${pasta.startSec} end=${pasta.endSec} ` +
        `garlic_oil start=${garlic.startSec} end=${garlic.endSec} delta_s=${delta.toFixed(4)} ` +
        `boil_water end=${sched["boil_water"].endSec}`,
    )
    expect(pasta.state).toBe("done")
    expect(garlic.state).toBe("done")
    // garlic_oil must start after cook_pasta (it is the shorter task aligned to the same end)
    expect((garlic.startSec as number) >= (pasta.startSec as number)).toBe(true)
    expect(delta).toBeLessThan(TOLERANCE_S + 1e-6)
  }
}
