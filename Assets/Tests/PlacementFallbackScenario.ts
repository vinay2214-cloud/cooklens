/**
 * LEAF scenario placement_fallback (03 spec section 5, #5; 02 spec section 9):
 * with no surface hit, Placing must NOT offer "Use default layout" before 5 s, must offer it (hint
 * "Can't find your counter." + UseDefaultLayoutButton) by ~5 s, and pinching it must place all 3
 * stations and enter Prep. Then Re-place (ControlsStrip) reopens Placing with the recipe clock frozen,
 * the same fallback appears, and pinching it returns to Prep with the clock running again.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {findSceneObjectByName, sleep, waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {findInteractableByName} from "Leaf.lspkg/Interactors/InteractableUtils"
import {app, FALLBACK_WAIT_MS, FrameSampler, log, pinch, stateOf, waitForWelcome} from "./CookLensLeafDriver"

const FALLBACK_SEC = 5
/** Earliest allowed appearance (frame-timing slack) and latest acceptable appearance. */
const MIN_APPEAR_S = FALLBACK_SEC - 0.1
const MAX_APPEAR_S = FALLBACK_SEC + 1.5
const STATIONS = ["Station_Board", "Station_Pot", "Station_Pan"]

type Sample = {t: number; fallback: boolean; button: boolean}

function stationsEnabled(): number {
  let n = 0
  for (const name of STATIONS) {
    const o = findSceneObjectByName(name)
    if (o && o.isEnabledInHierarchy) n++
  }
  return n
}

function hintVisible(): boolean {
  const hint = findSceneObjectByName("Hint")
  return !!hint && hint.isEnabledInHierarchy
}

/** Samples fallback state from Placing-open until the button is live; returns seconds to appearance. */
async function measureFallback(t0: number): Promise<{appearS: number; earlyLeak: boolean}> {
  const sampler = new FrameSampler<Sample>(() => ({
    t: getTime() - t0,
    fallback: app().isPlacementFallbackVisible(),
    button: !!findInteractableByName("UseDefaultLayoutButton", undefined, true),
  }))
  await waitUntil(
    () => !!findInteractableByName("UseDefaultLayoutButton", undefined, true),
    FALLBACK_WAIT_MS,
    () => "UseDefaultLayoutButton never appeared; fallback=" + app().isPlacementFallbackVisible() + " state=" + stateOf(),
  )
  const samples = await sampler.stop()
  const first = samples.find((s) => s.fallback || s.button)
  const appearS = first ? first.t : getTime() - t0
  const earlyLeak = samples.some((s) => (s.fallback || s.button) && s.t < MIN_APPEAR_S)
  return {appearS, earlyLeak}
}

@component
export class PlacementFallbackScenario extends Scenario {
  async run(): Promise<void> {
    const interactor = new DefaultLeafInteractor("CookLensLeafInteractor")
    await waitForWelcome()
    app().debugSuppressPlacementHits(true) // no counter visible

    // ---- first placement
    await pinch(interactor, "StartButton")
    await waitUntil(() => app().getAppState() === "Placing", 5000, () => "Start did not reach Placing; state=" + stateOf())
    const t0 = getTime()
    expect(app().getPlacedCount()).toBe(0)
    expect(stationsEnabled()).toBe(0)
    expect(app().getPlacingNextStation()).toBe("board")

    const first = await measureFallback(t0)
    const hint1 = hintVisible()
    log(`placement_fallback first: appear_s=${first.appearS.toFixed(2)} earlyLeak=${first.earlyLeak} hint=${hint1}`)
    expect(first.earlyLeak).toBe(false)
    expect(first.appearS).toBeGreaterThan(MIN_APPEAR_S)
    expect(first.appearS).toBeLessThan(MAX_APPEAR_S)
    expect(hint1).toBe(true)

    await pinch(interactor, "UseDefaultLayoutButton")
    await waitUntil(() => app().getAppState() === "Prep", 5000, () => "default layout did not reach Prep; state=" + stateOf())
    expect(app().getPlacedCount()).toBe(3)
    expect(stationsEnabled()).toBe(3)
    const b = app().getStationWorldPosition("board")
    const p = app().getStationWorldPosition("pot")
    const n = app().getStationWorldPosition("pan")
    log(`placement_fallback placed board=${b} pot=${p} pan=${n}`)
    expect(b.distance(p)).toBeGreaterThan(19)
    expect(p.distance(n)).toBeGreaterThan(19)
    await sleep(300)

    // ---- Re-place mid-session: clock frozen while placing, back to Prep afterwards
    await pinch(interactor, "ReplaceButton")
    await waitUntil(() => app().getAppState() === "Placing", 5000, () => "Re-place did not reopen Placing; state=" + stateOf())
    const t1 = getTime()
    const clockBefore = app().getClockNow()
    expect(app().isClockPaused()).toBe(true)
    expect(stationsEnabled()).toBe(0)

    const second = await measureFallback(t1)
    const clockDuring = app().getClockNow()
    log(`placement_fallback replace: appear_s=${second.appearS.toFixed(2)} clock_before=${clockBefore.toFixed(2)} clock_during=${clockDuring.toFixed(2)}`)
    expect(second.earlyLeak).toBe(false)
    expect(second.appearS).toBeGreaterThan(MIN_APPEAR_S)
    expect(Math.abs(clockDuring - clockBefore)).toBeLessThan(0.05)

    await pinch(interactor, "UseDefaultLayoutButton")
    await waitUntil(() => app().getAppState() === "Prep", 5000, () => "Re-place did not return to Prep; state=" + stateOf())
    expect(app().getPlacedCount()).toBe(3)
    expect(stationsEnabled()).toBe(3)
    expect(app().isClockPaused()).toBe(false)
    log("RESULT placement_fallback PASS")
  }
}
