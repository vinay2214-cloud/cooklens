/**
 * LEAF scenario ring_visual_states (build 2): forces the Pot ring through each visual state via
 * AppController.debugForceRingState (visual only, no Conductor change) and checks what the ring
 * actually pushed to its material + transform (getRingVisualDebug) against the spec 02 §4 table:
 *   waiting  teal 25 %, dashed, no motion
 *   running  teal 80 %, progress arc, breathing 1.00->1.03 over 4 s
 *   soon     amber, breathing over 2 s
 *   now      coral, pulse over 1 s (full glow)
 *   done     sage, shrinks to 60 % then fades to 40 % alpha
 *   paused   grey-teal, motion frozen
 * Also checks the ring renders through the StationRing shader graph (shaderParams = true).
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {nextFrame, sleep} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {app, log, startToPrep} from "./CookLensLeafDriver"
import {RingVisualDebug} from "../Scripts/StationRing"
import {
  COLOR_TEAL,
  COLOR_AMBER,
  COLOR_CORAL,
  COLOR_SAGE,
  COLOR_GREY_TEAL,
  ALPHA_WAITING,
  ALPHA_RUNNING,
  ALPHA_FULL,
  ALPHA_DONE,
  DONE_RING_SCALE,
} from "../Scripts/CookLensSceneContracts"

const STATION = "pot"
const RGB_TOL = 0.01
const ALPHA_TOL = 0.01
/** Breath peak should land at half the period after the state starts (cosine from 0). */
const PEAK_TOL_S = 0.25

type Sample = {t: number; d: RingVisualDebug}

function dbg(): RingVisualDebug {
  const d = app().getRingVisualDebug(STATION)
  if (!d) throw new Error("getRingVisualDebug returned null for " + STATION)
  return d
}

function rgbDist(a: vec4, b: vec4): number {
  return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y), Math.abs(a.z - b.z))
}

/** Forces the state, then samples every frame for `ms` real milliseconds. */
async function forceAndSample(state: string, ms: number, paused = false, progress = 1): Promise<Sample[]> {
  app().debugForceRingState(STATION, state as any, paused, progress)
  const t0 = getTime()
  const out: Sample[] = []
  while ((getTime() - t0) * 1000 < ms) {
    await nextFrame()
    out.push({t: getTime() - t0, d: dbg()})
  }
  return out
}

function scaleRange(s: Sample[]): {min: number; max: number; peakT: number; maxPulse: number} {
  let min = Infinity
  let max = -Infinity
  let peakT = 0
  let maxPulse = 0
  for (const x of s) {
    if (x.d.scale < min) min = x.d.scale
    if (x.d.scale > max) {
      max = x.d.scale
      peakT = x.t
    }
    maxPulse = Math.max(maxPulse, x.d.pulse)
  }
  return {min, max, peakT, maxPulse}
}

function checkColor(name: string, s: Sample, rgb: vec4, alpha: number): void {
  const dist = rgbDist(s.d.color, rgb)
  log(`${name}: rgb_dist=${dist.toFixed(4)} alpha=${s.d.alpha.toFixed(3)} (want ${alpha})`)
  expect(dist).toBeLessThan(RGB_TOL)
  expect(Math.abs(s.d.alpha - alpha)).toBeLessThan(ALPHA_TOL)
}

@component
export class RingVisualStatesScenario extends Scenario {
  async run(): Promise<void> {
    const interactor = new DefaultLeafInteractor("CookLensLeafInteractor")
    await startToPrep(interactor)
    expect(dbg().shaderParams).toBe(true)

    try {
      // waiting: teal 25 %, dashed, no motion.
      const w = await forceAndSample("waiting", 1000)
      const wr = scaleRange(w)
      checkColor("waiting", w[w.length - 1], COLOR_TEAL, ALPHA_WAITING)
      expect(w[w.length - 1].d.dashed).toBe(true)
      expect(wr.max - wr.min).toBeLessThan(0.0001)
      expect(wr.maxPulse).toBe(0)
      log(`RESULT waiting dashed=${w[w.length - 1].d.dashed} scale_span=${(wr.max - wr.min).toFixed(5)}`)

      // running: teal 80 %, progress arc as given, 4 s breath peaking at 2 s to 1.03.
      const r = await forceAndSample("running", 4200, false, 0.6)
      const rr = scaleRange(r)
      checkColor("running", r[r.length - 1], COLOR_TEAL, ALPHA_RUNNING)
      expect(Math.abs(r[0].d.progress - 0.6)).toBeLessThan(0.001)
      expect(r[0].d.dashed).toBe(false)
      expect(Math.abs(rr.max - 1.03)).toBeLessThan(0.003)
      expect(Math.abs(rr.peakT - 2.0)).toBeLessThan(PEAK_TOL_S)
      log(`RESULT running progress=${r[0].d.progress} scale=[${rr.min.toFixed(4)},${rr.max.toFixed(4)}] peak_t=${rr.peakT.toFixed(2)}s`)

      // soon: amber, 2 s breath (peak at 1 s).
      const so = await forceAndSample("soon", 2100, false, 0.2)
      const sr = scaleRange(so)
      checkColor("soon", so[so.length - 1], COLOR_AMBER, ALPHA_FULL)
      expect(Math.abs(sr.max - 1.03)).toBeLessThan(0.003)
      expect(Math.abs(sr.peakT - 1.0)).toBeLessThan(PEAK_TOL_S)
      log(`RESULT soon scale_max=${sr.max.toFixed(4)} peak_t=${sr.peakT.toFixed(2)}s`)

      // now: coral, 1 s pulse (peak at 0.5 s) with full glow boost.
      const n = await forceAndSample("now", 1100)
      const nr = scaleRange(n)
      checkColor("now", n[n.length - 1], COLOR_CORAL, ALPHA_FULL)
      expect(Math.abs(nr.peakT - 0.5)).toBeLessThan(PEAK_TOL_S)
      expect(nr.maxPulse).toBeGreaterThan(0.9)
      log(`RESULT now scale_max=${nr.max.toFixed(4)} peak_t=${nr.peakT.toFixed(2)}s pulse_max=${nr.maxPulse.toFixed(3)}`)

      // done: sage, shrinks to 60 % then fades to 40 % alpha.
      const d = await forceAndSample("done", 1600)
      const last = d[d.length - 1]
      checkColor("done", last, COLOR_SAGE, ALPHA_DONE)
      expect(Math.abs(last.d.scale - DONE_RING_SCALE)).toBeLessThan(0.01)
      expect(d[0].d.alpha).toBeGreaterThan(0.9) // fade happens after the shrink
      log(`RESULT done scale_end=${last.d.scale.toFixed(3)} alpha_start=${d[0].d.alpha.toFixed(2)} alpha_end=${last.d.alpha.toFixed(2)}`)

      // paused (running): grey-teal, motion frozen.
      const p = await forceAndSample("running", 1000, true, 0.6)
      const pr = scaleRange(p)
      checkColor("paused", p[p.length - 1], COLOR_GREY_TEAL, ALPHA_RUNNING)
      expect(pr.max - pr.min).toBeLessThan(0.0001)
      log(`RESULT paused scale_span=${(pr.max - pr.min).toFixed(5)}`)
    } finally {
      app().debugForceRingState(STATION, null)
      await sleep(100)
    }
    expect(dbg().forced).toBe(false)
    expect(app().getAppState()).toBe("Prep")
    log("RESULT ring_visual_states all states match spec 02 §4")
  }
}
