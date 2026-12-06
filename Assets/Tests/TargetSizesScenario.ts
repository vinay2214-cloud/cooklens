/**
 * LEAF scenario target_sizes (03 spec section 5, #6; 02 spec section 2):
 * in Welcome, Placing (fallback shown) and Prep, every enabled Interactable's collider must have a world-space
 * face of at least 6 cm (both of its two largest dimensions); controls-strip buttons (the hand-menu stand-in)
 * need at least 2.5 cm. Station rings additionally need a collider at least 8 cm deep everywhere (the spec's
 * ">= 8 cm sphere") and at least 2 cm of clear space between neighbouring ring colliders.
 *
 * "Face" = the two largest world dimensions of the collider (UI colliders are thin slabs; their depth is
 * not a target dimension).
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep, waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {getInteractables} from "Leaf.lspkg/Interactors/InteractableUtils"
import {Interactable} from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable"
import {app, FALLBACK_WAIT_MS, log, pinch, stateOf, waitForWelcome} from "./CookLensLeafDriver"

const MIN_FACE_CM = 6
const MIN_HAND_MENU_CM = 2.5
const HAND_MENU = ["PauseResumeButton", "RepeatButton", "DemoButton", "ReplaceButton"]
const RING_MIN_DEPTH_CM = 8
const MIN_GAP_CM = 2

type Measured = {name: string; dims: number[]; face: number; min: number; shape: string}

/** World-space extents (cm) of one collider, or null if its shape can't be measured. */
function colliderDims(c: ColliderComponent): {dims: number[]; shape: string} | null {
  const shape = c.shape as any
  const s = c.getSceneObject().getTransform().getWorldScale()
  if (shape && shape.size !== undefined) {
    const v = shape.size as vec3
    return {dims: [Math.abs(v.x * s.x), Math.abs(v.y * s.y), Math.abs(v.z * s.z)], shape: "box"}
  }
  if (shape && shape.radius !== undefined) {
    const d = 2 * shape.radius
    const len = shape.length !== undefined ? shape.length + d : d
    const k = Math.max(Math.abs(s.x), Math.abs(s.y), Math.abs(s.z))
    return {dims: [d * k, d * k, len * k], shape: shape.length !== undefined ? "capsule" : "sphere"}
  }
  return null
}

/** Measures every enabled Interactable (largest collider when it has several). */
function measureAll(): {measured: Measured[]; unmeasured: string[]} {
  const measured: Measured[] = []
  const unmeasured: string[] = []
  const its = getInteractables({enabled: true, enabledInHierarchy: true}) as Interactable[]
  for (const it of its) {
    const name = it.getSceneObject().name
    let best: Measured | null = null
    for (const c of it.colliders || []) {
      if (!c || isNull(c) || !c.getSceneObject().isEnabledInHierarchy) continue
      const d = colliderDims(c)
      if (!d) continue
      const sorted = d.dims.slice().sort((a, b) => b - a)
      const m: Measured = {name, dims: d.dims, face: sorted[1], min: sorted[2], shape: d.shape}
      if (!best || m.face > best.face) best = m
    }
    if (best) measured.push(best)
    else unmeasured.push(name)
  }
  return {measured, unmeasured}
}

function fmt(m: Measured): string {
  return `${m.name}[${m.shape} ${m.dims.map((v) => v.toFixed(1)).join("x")}]`
}

@component
export class TargetSizesScenario extends Scenario {
  private failures: string[] = []
  private checked = 0

  private checkPhase(phase: string, mustInclude: string[]): void {
    const {measured, unmeasured} = measureAll()
    log(`target_sizes ${phase}: ${measured.map(fmt).join(", ")}${unmeasured.length ? " | unmeasured: " + unmeasured.join(",") : ""}`)
    for (const need of mustInclude) {
      if (!measured.some((m) => m.name === need)) this.failures.push(`${phase}: ${need} not found/measurable`)
    }
    for (const m of measured) {
      this.checked++
      const min = HAND_MENU.indexOf(m.name) >= 0 ? MIN_HAND_MENU_CM : MIN_FACE_CM
      if (m.face < min) this.failures.push(`${phase}: ${fmt(m)} face ${m.face.toFixed(2)} < ${min}`)
      if (m.name.indexOf("Ring_") === 0 && m.min < RING_MIN_DEPTH_CM) {
        this.failures.push(`${phase}: ${fmt(m)} depth ${m.min.toFixed(2)} < ${RING_MIN_DEPTH_CM}`)
      }
    }
  }

  async run(): Promise<void> {
    const interactor = new DefaultLeafInteractor("CookLensLeafInteractor")
    await waitForWelcome()
    app().debugSuppressPlacementHits(true)
    this.checkPhase("Welcome", ["StartButton"])

    await pinch(interactor, "StartButton")
    await waitUntil(() => app().getAppState() === "Placing", 5000, () => "no Placing; state=" + stateOf())
    await waitUntil(() => app().isPlacementFallbackVisible(), FALLBACK_WAIT_MS, () => "fallback never shown")
    await sleep(300) // button layout settles after it is enabled
    this.checkPhase("Placing", ["UseDefaultLayoutButton"])

    await pinch(interactor, "UseDefaultLayoutButton")
    await waitUntil(() => app().getAppState() === "Prep", 5000, () => "no Prep; state=" + stateOf())
    await sleep(300)
    this.checkPhase("Prep", ["Ring_Board", "Ring_Pot", "Ring_Pan", "DoneButton", "NowCardFrame", ...HAND_MENU])

    // Clear space between neighbouring ring colliders (default layout, X/Z footprint).
    const ids = ["board", "pot", "pan"]
    for (let i = 0; i + 1 < ids.length; i++) {
      const a = app().getStationWorldPosition(ids[i] as any)
      const b = app().getStationWorldPosition(ids[i + 1] as any)
      const wa = app().getRingColliderWorldSize(ids[i] as any)
      const wb = app().getRingColliderWorldSize(ids[i + 1] as any)
      const centre = new vec3(a.x - b.x, 0, a.z - b.z).length
      const gap = centre - wa.x / 2 - wb.x / 2
      log(`target_sizes gap ${ids[i]}-${ids[i + 1]} = ${gap.toFixed(2)} cm (centres ${centre.toFixed(1)})`)
      if (gap < MIN_GAP_CM) this.failures.push(`ring gap ${ids[i]}-${ids[i + 1]} ${gap.toFixed(2)} < ${MIN_GAP_CM}`)
    }

    log(`RESULT target_sizes checked=${this.checked} failures=${this.failures.length}${this.failures.length ? ": " + this.failures.join(" ; ") : ""}`)
    expect(this.failures.length).toBe(0)
    expect(this.checked).toBeGreaterThan(9)
  }
}
