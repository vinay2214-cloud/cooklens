/**
 * LEAF scenario flow_happy_path_x10: Welcome -> Start -> Use default layout -> DEMO x10 ->
 * complete every due task by pinching DoneButton -> Plated -> Done ("Landed together", DoneCard)
 * in < 120 s real time.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {findSceneObjectByName, sleep} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {app, driveToDone, ensureDemo, findTextContaining, log, startToPrep, waitForWelcome} from "./CookLensLeafDriver"

const REAL_TIME_BUDGET_S = 120

@component
export class FlowHappyPathX10Scenario extends Scenario {
  async run(): Promise<void> {
    const interactor = new DefaultLeafInteractor("CookLensLeafInteractor")
    await waitForWelcome()
    const t0 = getTime()

    await startToPrep(interactor)
    await ensureDemo(interactor)
    expect(app().getClockSpeed()).toBe(10)

    const res = await driveToDone(interactor, {deadlineMs: REAL_TIME_BUDGET_S * 1000})
    const elapsed = getTime() - t0
    await sleep(300)

    const doneCard = findSceneObjectByName("DoneCard")
    const doneVisible = !!doneCard && doneCard.isEnabledInHierarchy
    const headline = !!doneCard && findTextContaining(doneCard, "Landed together")
    log(
      `RESULT flow_happy_path_x10 elapsed_real_s=${elapsed.toFixed(2)} pinches=${res.pinches} ` +
        `completed=[${res.completed.join(",")}] total_recipe_s=${app().getTotalTimeSec().toFixed(1)} ` +
        `state=${app().getAppState()} doneCardVisible=${doneVisible} headline=${headline}`,
    )

    expect(app().getAppState()).toBe("Done")
    expect(elapsed).toBeLessThan(REAL_TIME_BUDGET_S)
    expect(doneVisible).toBe(true)
    expect(headline).toBe(true)
    // 3 board prep + boil_water + cook_pasta + garlic_oil + reserve_water + toss + Plated
    expect(res.completed.length).toBe(9)
  }
}
