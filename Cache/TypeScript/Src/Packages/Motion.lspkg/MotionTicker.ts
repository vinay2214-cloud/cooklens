/**
 * The Motion ticker: one clock for all motion.
 *
 * A single package-local singleton with its own SceneObject and one
 * UpdateEvent (the AnimationManager pattern — we are moving the center of
 * motion, not creating one; deliberately NOT IK's @Singleton, so the
 * package stays dependency-free). Ticking in the Update phase is deliberate:
 * the engine guarantees Update runs before every LateUpdate event, and all
 * UIKit layout runs in LateUpdate — motion values land before layout reads
 * them, every frame, with zero new dependencies.
 *
 * The ticker owns the clock policy:
 *  - dt clamp: a frame hitch becomes momentary slow motion, never a teleport.
 *  - global timeScale: slow-motion debugging and the reduced-motion snap
 *    lever are each one line.
 *
 * Cost is O(active nodes); settled nodes leave the list. A settled screen
 * pays NOTHING: the UpdateEvent disables itself when the last node leaves
 * and re-enables when one arrives, so there is no per-frame dispatch at rest.
 */

export interface TickerNode {
  /** Advance by scaled seconds; return false to leave the active list. */
  tick(dt: number): boolean
}

const MAX_DT_SECONDS = 1 / 30

export class MotionTicker {
  private static instance: MotionTicker | null = null

  /** The one shared ticker; created (with its SceneObject) on first use. */
  public static getInstance(): MotionTicker {
    if (MotionTicker.instance === null) {
      MotionTicker.instance = new MotionTicker()
    }
    return MotionTicker.instance
  }

  private nodes: TickerNode[] = []
  private _timeScale = 1
  private updateEvent: UpdateEvent

  private constructor() {
    const sceneObject = global.scene.createSceneObject("Motion-Ticker")
    const scriptComponent = sceneObject.createComponent("Component.ScriptComponent") as ScriptComponent
    this.updateEvent = scriptComponent.createEvent("UpdateEvent")
    this.updateEvent.bind(() => this.tickAll())
    this.updateEvent.enabled = false
  }

  /**
   * Global time multiplier. 0.1 = slow-motion review on device; values are
   * clamped positive. Reduced-motion snapping uses Motion.set / snapTo, not
   * timeScale = 0.
   */
  public get timeScale(): number {
    return this._timeScale
  }

  public set timeScale(value: number) {
    this._timeScale = value > 0 ? value : 0
  }

  public get activeCount(): number {
    return this.nodes.length
  }

  /** True while the per-frame UpdateEvent is live (false at rest). */
  public get isRunning(): boolean {
    return this.updateEvent.enabled
  }

  /**
   * The seconds motion will actually advance by this frame: `getDeltaTime()`
   * clamped and scaled exactly as `tickAll` does.
   *
   * Anything keeping its own clock ALONGSIDE animations must use this rather
   * than raw `getDeltaTime()`. The clamp deliberately turns a frame hitch into
   * momentary slow motion, so on a long frame wall time runs ahead of animation
   * time — a scheduler or assertion built on raw dt drifts ahead of the motion
   * it is timing (which is exactly how a startup hitch produced false
   * failures in a numeric test scene).
   */
  public get deltaTime(): number {
    const raw = getDeltaTime()
    if (raw <= 0) {
      return 0
    }
    return (raw > MAX_DT_SECONDS ? MAX_DT_SECONDS : raw) * this._timeScale
  }

  /** Idempotent: a node already in the active list is not added twice. */
  public add(node: TickerNode): void {
    if (this.nodes.indexOf(node) < 0) {
      this.nodes.push(node)
      this.updateEvent.enabled = true
    }
  }

  public remove(node: TickerNode): void {
    const index = this.nodes.indexOf(node)
    if (index >= 0) {
      this.nodes.splice(index, 1)
      if (this.nodes.length === 0) {
        this.updateEvent.enabled = false
      }
    }
  }

  private tickAll(): void {
    // dt is 0 on the first frame (LensCore resets it there) and _timeScale can
    // zero it — skip so nodes never tick with zero elapsed time.
    const dt = this.deltaTime
    if (dt <= 0) {
      return
    }
    // Iterate backward so swap-removal during the walk is safe. Nodes added
    // during a tick run first on the next frame.
    for (let i = this.nodes.length - 1; i >= 0; i--) {
      const alive = this.nodes[i].tick(dt)
      if (!alive) {
        this.nodes.splice(i, 1)
      }
    }
    if (this.nodes.length === 0) {
      this.updateEvent.enabled = false
    }
  }
}

/** Schedules a node onto the shared ticker (idempotent). */
export function schedule(node: TickerNode): void {
  MotionTicker.getInstance().add(node)
}

/**
 * The seconds motion advances by this frame — see `MotionTicker.deltaTime`.
 * Use this instead of `getDeltaTime()` for any clock that has to stay in step
 * with animation (test scenes, per-frame schedulers running beside motion).
 */
export function motionDeltaTime(): number {
  return MotionTicker.getInstance().deltaTime
}
