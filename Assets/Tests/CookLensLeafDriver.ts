/**
 * CookLensLeafDriver.ts — shared LEAF helpers for the CookLens scenarios.
 * Drives the lens only through simulated pinches on the runtime-created interactables
 * (StartButton, UseDefaultLayoutButton, DemoButton, DoneButton, PauseResumeButton, Ring_*),
 * and reads state only through the AppController LEAF test surface.
 * Test-only: never imported by lens code.
 */
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {findInteractableByName} from "Leaf.lspkg/Interactors/InteractableUtils"
import {findSceneObjectByName, nextFrame, sleep, waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {AppController} from "../Scripts/AppController"

export const TAG = "[CookLensLEAF]"

export const RING_NAMES: {[station: string]: string} = {
  board: "Ring_Board",
  pot: "Ring_Pot",
  pan: "Ring_Pan",
}

/** Spacing between two pinches so InputRouter's 0.15 s same-intent debounce never eats one. */
const PINCH_GAP_MS = 250
/** Placing offers "Use default layout" after 5 s with no surface; allow slack for frame timing. */
export const FALLBACK_WAIT_MS = 8000

export function log(msg: string): void {
  print(TAG + " " + msg)
}

export function app(): AppController {
  const a = AppController.instance
  if (!a || isNull(a)) {
    throw new Error("AppController.instance is not set")
  }
  return a
}

export function stateOf(): string {
  const a = AppController.instance
  return a && !isNull(a) ? a.getAppState() : "<no AppController>"
}

/** Waits until the lens has painted Welcome and the Start button is live. */
export async function waitForWelcome(timeoutMs: number = 15000): Promise<void> {
  await waitUntil(
    () =>
      !!AppController.instance &&
      AppController.instance.getAppState() === "Welcome" &&
      !!findInteractableByName("StartButton", undefined, true),
    timeoutMs,
    () => "lens never reached Welcome with an enabled StartButton; state=" + stateOf(),
  )
}

/** Simulated pinch on the enabled interactable with this exact SceneObject name. */
export async function pinch(
  interactor: DefaultLeafInteractor,
  name: string,
  timeoutMs: number = 8000,
): Promise<void> {
  await waitUntil(
    () => !!findInteractableByName(name, undefined, true),
    timeoutMs,
    () => `interactable "${name}" not found/enabled; state=${stateOf()}`,
  )
  const target = findInteractableByName(name, undefined, true)
  await interactor.trigger(target!)
}

/**
 * Welcome -> Start -> (no surface for 5 s) -> Use default layout -> Prep.
 * Build 3: Placing runs a World Query session. Hits are suppressed for the run so the flow takes the
 * no-surface path deterministically (the reliable demo path) whether or not Preview finds a surface.
 */
export async function startToPrep(interactor: DefaultLeafInteractor): Promise<void> {
  await waitForWelcome()
  app().debugSuppressPlacementHits(true)
  await pinch(interactor, "StartButton")
  await waitUntil(() => app().getAppState() === "Placing", 5000, () => "Start pinch did not reach Placing; state=" + stateOf())
  await pinch(interactor, "UseDefaultLayoutButton", FALLBACK_WAIT_MS)
  await waitUntil(() => app().getAppState() === "Prep", 5000, () => "UseDefaultLayout pinch did not reach Prep; state=" + stateOf())
  if (app().getPlacedCount() !== 3) {
    throw new Error("expected 3 placed stations after default layout, got " + app().getPlacedCount())
  }
  await sleep(PINCH_GAP_MS)
}

/** Turns DEMO (x10) on via the DemoButton if it is not on already. */
export async function ensureDemo(interactor: DefaultLeafInteractor): Promise<void> {
  if (app().getClockSpeed() >= 10) {
    log("DEMO already on (speed " + app().getClockSpeed() + ")")
    return
  }
  await pinch(interactor, "DemoButton")
  await waitUntil(() => app().getClockSpeed() >= 10, 5000, () => "DemoButton pinch did not set x10; speed=" + app().getClockSpeed())
  log("DEMO on via DemoButton (speed " + app().getClockSpeed() + ")")
  await sleep(PINCH_GAP_MS)
}

export type DriveOptions = {
  /** Pinch the coral station ring instead of DoneButton for Prep/Cooking tasks. */
  useRings?: boolean
  /** Fail if Done is not reached within this many real ms from the call. */
  deadlineMs: number
}

export type DriveResult = {
  pinches: number
  completed: string[]
}

/**
 * From Prep/Cooking/Plating, completes every task the moment it is due ('now' / coral)
 * by a simulated pinch, then pinches the Plated pill, until the app reaches Done.
 */
export async function driveToDone(interactor: DefaultLeafInteractor, opts: DriveOptions): Promise<DriveResult> {
  const t0 = getTime()
  const result: DriveResult = {pinches: 0, completed: []}
  while (app().getAppState() !== "Done") {
    if ((getTime() - t0) * 1000 > opts.deadlineMs) {
      throw new Error(
        `Done not reached within ${opts.deadlineMs} ms; state=${stateOf()} clock=${app().getClockNow().toFixed(1)} completed=[${result.completed.join(",")}]`,
      )
    }
    const s = app().getAppState()
    if (s === "Plating") {
      await pinch(interactor, "DoneButton")
      result.pinches++
      await waitUntil(() => app().getAppState() !== "Plating", 5000, () => "Plated pinch did not leave Plating; state=" + stateOf())
      result.completed.push("Plated")
      log("pinched Plated -> " + stateOf())
      continue
    }
    if ((s === "Prep" || s === "Cooking") && app().getCoralCount() >= 1) {
      const cur = app().getSnapshot().current
      if (!cur) {
        await nextFrame()
        continue
      }
      const target = opts.useRings ? RING_NAMES[cur.station] : "DoneButton"
      await pinch(interactor, target)
      result.pinches++
      await waitUntil(
        () => {
          const c = app().getSnapshot().current
          return c === null || c.taskId !== cur.taskId
        },
        5000,
        () => `pinch on ${target} did not complete ${cur.taskId}; state=${stateOf()}`,
      )
      result.completed.push(cur.taskId)
      log(`completed ${cur.taskId} via ${target} @recipe ${app().getClockNow().toFixed(1)}s`)
      await sleep(PINCH_GAP_MS)
      continue
    }
    await nextFrame()
  }
  return result
}

/** DoneCard is a persistent root; ScreenCards shows/hides its "Panel" child. True only while the card is shown. */
export function doneCardShown(): boolean {
  const root = findSceneObjectByName("DoneCard")
  if (!root || !root.isEnabledInHierarchy) return false
  for (let i = 0; i < root.getChildrenCount(); i++) {
    const c = root.getChild(i)
    if (c.name === "Panel") return c.isEnabledInHierarchy
  }
  return false
}

/** Recursively finds a Text component under `root` whose text includes `needle`. */
export function findTextContaining(root: SceneObject, needle: string): boolean {
  const texts = root.getComponents("Component.Text") as Text[]
  for (const t of texts) {
    if (t.text && t.text.indexOf(needle) >= 0) return true
  }
  for (let i = 0; i < root.getChildrenCount(); i++) {
    if (findTextContaining(root.getChild(i), needle)) return true
  }
  return false
}

/** Per-frame sampler running alongside the scenario until stop() is called. */
export class FrameSampler<T> {
  readonly samples: T[] = []
  private running = true
  private loop: Promise<void>

  constructor(sample: () => T) {
    this.loop = (async () => {
      while (this.running) {
        this.samples.push(sample())
        await nextFrame()
      }
    })()
  }

  async stop(): Promise<T[]> {
    this.running = false
    await this.loop
    return this.samples
  }
}
