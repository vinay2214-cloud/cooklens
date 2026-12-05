/**
 * Timeline: a container of tweens with one playhead.
 *
 * Author the enter once; exit is the same timeline played in reverse. The
 * spec is directional throughout — collapse is not merely expand played
 * backward, it has its own durations and stagger schedule — so a timeline
 * re-resolves its children's windows per direction: every child's directional
 * duration and directional position offset are resolved for the active
 * direction, and the playhead always advances forward through the resolved
 * schedule while children animate toward the direction's endpoint.
 *
 * REVERSAL, and what an interruption costs:
 *
 * When nothing in the timeline is authored per-direction, reverse is a literal
 * RETRACE — the forward schedule mirrored (a window at forward time [a, b]
 * runs at reverse time [total−b, total−a]) with every tween reading its
 * forward curve. Each child is then sampled at the same point in its own
 * motion as the frame before the flip, so a mid-flight direction change is
 * exactly continuous on EVERY child, for free, with no per-child bookkeeping.
 * Undoing also undoes in order: whatever ran last runs first coming back.
 *
 * A timeline that does author per-direction values cannot have that. Its two
 * directions are different schedules over different curves, so flipping swaps
 * the curve under the playhead. There it falls back to anchoring on the first
 * child — the primary surface in every stock intent — whose rendered value is
 * preserved exactly by solving the incoming direction's curve for the matching
 * playhead; when the playhead sits outside that child's window the remap is
 * proportional. The other children re-phase, and the size of that jump is the
 * price of the asymmetry. Five of the stock intents pay it deliberately
 * (collapse is not expand played backwards); the rest are exact.
 *
 * The playhead is scrub-able (`progress` setter) — Direct Manipulation drives
 * it from a drag vector.
 */

import {ChannelSelector} from "./Channels"
import {MotionTicker, TickerNode} from "./MotionTicker"
import {AnimatableValue, Directional, DirectionalCallback, EaseFn, resolveDirectional} from "./MotionTypes"
import {ScopeHooks, Tween, TweenKeyframe, TweenVars} from "./Tween"

export interface TimelinePosition {
  /** Scheduling anchor relative to the previously added child. Default afterPrevious. */
  at?: "afterPrevious" | "withPrevious"
  /** Seconds relative to the anchor; may differ per direction (spec stagger reversal). */
  offset?: Directional<number>
  /** Absolute start seconds in the schedule (overrides at/offset). */
  time?: Directional<number>
}

/** The subset of tween vars a timeline may default for its children. */
export interface TimelineDefaults {
  duration?: Directional<number>
  ease?: Directional<EaseFn>
}

export interface TimelineVars {
  defaults?: TimelineDefaults
  scope?: ScopeHooks
  /** Fires when the playhead completes a direction; forward=true means the end state was reached. */
  onComplete?: DirectionalCallback
}

export interface TimelineChildVars<T extends AnimatableValue> {
  channel: ChannelSelector<T>
  to?: T
  /**
   * Multi-step motion as data (see TweenKeyframe). Use this — not several
   * children on the same property — for a multi-stop move: one child owns the
   * property, so the move is killable as a unit and reverse retraces it.
   */
  keyframes?: TweenKeyframe<T>[]
  from?: T
  duration?: Directional<number>
  ease?: Directional<EaseFn>
  onStart?: DirectionalCallback
  onFinish?: DirectionalCallback
}

interface TimelineChild {
  tween: Tween<AnimatableValue>
  target: unknown
  keys: readonly string[]
  position: TimelinePosition
  start: number
  duration: number
  lastFraction: number
}

const MIN_DURATION_SECONDS = 1e-4

export class Timeline implements TickerNode {
  private vars: TimelineVars
  private children: TimelineChild[] = []
  private playhead = 0
  private total = 0
  private forward = true
  private windowsDirty = true
  private playing = false
  private everResolved = false

  public constructor(vars: TimelineVars = {}) {
    this.vars = vars
  }

  public get isForward(): boolean {
    return this.forward
  }

  public get isPlaying(): boolean {
    return this.playing
  }

  /** Total seconds of the schedule for the active direction. */
  public get duration(): number {
    this.ensureWindows()
    return this.total
  }

  /** Normalized 0..1 through the active direction's schedule. Settable = scrubbing. */
  public get progress(): number {
    this.ensureWindows()
    return this.total > 0 ? this.playhead / this.total : 1
  }

  public set progress(value: number) {
    this.ensureWindows()
    // Scrubbing owns the properties too — a drag that crosses a chain
    // boundary and comes back must not leave the claim on the sibling that
    // happens to have activated (kills would then miss the writing member).
    this.claimAllChildren()
    const clamped = value < 0 ? 0 : value > 1 ? 1 : value
    this.playhead = clamped * this.total
    this.applyAt(this.playhead)
  }

  /**
   * Chainable form of the `progress` setter — moves the playhead without
   * playing. `scrub(f).play()` resumes from the scrubbed position (the
   * schedule is already resolved, and `play` only remaps the playhead when
   * the direction changes). Drag-driven motion lives here.
   */
  public scrub(fraction: number): this {
    this.progress = fraction
    return this
  }

  /**
   * Re-writes every channel at the current playhead, even where nothing moved
   * since the last tick.
   *
   * For consumers whose write TARGETS can appear late: UIKit content is often
   * built asynchronously (ElementContent creates its Text on OnStartEvent, a
   * frame after its parent), and fade writers resolve their target lists
   * eagerly — VisibilityGroup skips renderables whose fade surface is not yet
   * realized, and hand-rolled walks find nothing to write. A target that
   * materializes mid-animation therefore sits at its authored value and pops.
   * Call this after re-resolving targets (a group refresh, a fade-target
   * re-walk) and the newcomers land on the correct in-flight value instead.
   */
  public reapply(): this {
    this.ensureWindows()
    for (let i = 0; i < this.children.length; i++) {
      this.children[i].lastFraction = -1
    }
    this.applyAt(this.playhead)
    return this
  }

  /**
   * Adds a tween on `target`. Children default `at: "afterPrevious"` with no
   * offset; timeline defaults fill unspecified duration/ease so intent
   * resolvers set them once from tokens.
   */
  public add<T extends AnimatableValue>(
    target: unknown,
    childVars: TimelineChildVars<T>,
    position: TimelinePosition = {}
  ): this {
    const defaults = this.vars.defaults ?? {}
    const merged: TweenVars<T> = {
      channel: childVars.channel,
      to: childVars.to,
      keyframes: childVars.keyframes,
      from: childVars.from,
      duration: childVars.duration ?? defaults.duration,
      ease: childVars.ease ?? defaults.ease,
      scope: this.vars.scope,
      onStart: childVars.onStart,
      onFinish: childVars.onFinish
    }
    const keys = childVars.channel.claims ?? [childVars.channel.id]
    for (let i = 0; i < this.children.length; i++) {
      const existing = this.children[i]
      if (existing.target !== target) {
        continue
      }
      for (let k = 0; k < keys.length; k++) {
        if (existing.keys.indexOf(keys[k]) >= 0) {
          // Two children writing one property cannot own it as a unit, cannot
          // be killed as a unit, and cannot reverse coherently. Multi-step
          // moves are keyframe DATA on one child instead.
          throw new Error(
            `Motion: two timeline children both animate "${keys[k]}" on the same target — ` +
              "use keyframes on a single child for a multi-step move."
          )
        }
      }
    }
    const tween = new Tween<T>(target, merged) as Tween<AnimatableValue>
    // Siblings coexist on shared claim keys (sequenced windows on one
    // property); their claims still overwrite tweens from anywhere else.
    tween.claimGroup = this
    this.children.push({
      tween,
      target,
      keys: childVars.channel.claims ?? [childVars.channel.id],
      position,
      start: 0,
      duration: MIN_DURATION_SECONDS,
      lastFraction: -1
    })
    this.windowsDirty = true
    return this
  }

  /**
   * Starts (or redirects) playback. `forward=true` plays toward the end
   * state, false toward the start state. Applies the current playhead
   * immediately — every child gets its frame-zero write on the calling frame,
   * so there is never a flash of un-entered state.
   */
  public play(forward: boolean = true): this {
    const directionChanged = this.forward !== forward
    if (directionChanged || this.windowsDirty) {
      const fraction = this.everResolved && this.total > 0 ? this.playhead / this.total : forward ? 0 : 1
      const towardEnd = this.forward ? fraction : 1 - fraction
      // Value-continuity anchor, for the per-direction case only. On a
      // retracing schedule the tween reports rawT unchanged and the mirrored
      // windows carry every child across exactly, so this collapses into the
      // proportional mapping and costs nothing.
      //
      // Where the schedule IS per-direction: when the playhead is inside the
      // FIRST child's window (the primary surface in every stock intent),
      // capture its rendered eased value under the outgoing direction so the
      // new playhead can be solved from the incoming curve's inverse rather
      // than remapped proportionally — swapping curves under the playhead
      // would otherwise teleport the value. The remaining children re-phase.
      let anchorRaw: number | null = null
      if (directionChanged && this.everResolved && this.children.length > 0) {
        const anchor = this.children[0]
        const anchorFraction = (this.playhead - anchor.start) / anchor.duration
        if (anchorFraction > 0 && anchorFraction < 1) {
          const rawT = this.forward ? anchorFraction : 1 - anchorFraction
          // The TWEEN solves this, because only it knows whether the child is
          // a two-point curve or a keyframe path — and for a path, which leg
          // is active and what that leg's own ease is in each direction.
          anchorRaw = anchor.tween.remapRawProgress(rawT, this.forward, forward)
        }
      }
      this.forward = forward
      this.resolveWindows()
      let newFraction = forward ? towardEnd : 1 - towardEnd
      if (anchorRaw !== null) {
        const anchor = this.children[0]
        const anchorFraction = forward ? anchorRaw : 1 - anchorRaw
        newFraction = this.total > 0 ? (anchor.start + anchorFraction * anchor.duration) / this.total : newFraction
      }
      this.playhead = (newFraction < 0 ? 0 : newFraction > 1 ? 1 : newFraction) * this.total
      if (directionChanged) {
        for (let i = 0; i < this.children.length; i++) {
          this.children[i].lastFraction = -1
        }
      }
    }
    this.playing = true
    this.claimAllChildren()
    this.applyAt(this.playhead)
    MotionTicker.getInstance().add(this)
    return this
  }

  /**
   * Every child claims its property for the whole run, not just for its own
   * window. Same-property chains (keyframes) otherwise leave the later member
   * unclaimed and unkillable until its window opens, at which point it would
   * evict whatever newer motion took the property in the meantime. Claiming
   * does not activate: no binding, no frame-zero capture, no write — those
   * still happen when the window opens.
   */
  private allChildrenKilled(): boolean {
    for (let i = 0; i < this.children.length; i++) {
      if (!this.children[i].tween.isKilled) {
        return false
      }
    }
    return true
  }

  private claimAllChildren(): void {
    for (let i = 0; i < this.children.length; i++) {
      this.children[i].tween.claimWithoutActivating()
    }
  }

  public reverse(): this {
    return this.play(!this.forward)
  }

  public pause(): this {
    this.playing = false
    return this
  }

  public kill(): this {
    this.playing = false
    for (let i = 0; i < this.children.length; i++) {
      this.children[i].tween.kill()
    }
    return this
  }

  public tick(dt: number): boolean {
    if (!this.playing) {
      return false
    }
    // Every child killed (an external claim took all our properties): stop
    // without completing. Completing would fire onComplete and its end-state
    // side effects for motion that never actually ran.
    if (this.children.length > 0 && this.allChildrenKilled()) {
      this.playing = false
      return false
    }
    this.ensureWindows()
    this.playhead += dt
    if (this.playhead < this.total) {
      this.applyAt(this.playhead)
      return true
    }
    this.complete()
    return false
  }

  /**
   * Jumps to the active direction's end state and completes: end-state
   * writes, child ownership release, onComplete. Settled = unregistered and
   * replayable — children stop owning their channels (isTweening goes false,
   * the registry stops retaining the targets) and reacquire the claims on
   * the next play/scrub. Also the reduced-motion snap path.
   */
  public complete(): this {
    this.ensureWindows()
    this.playing = false
    this.playhead = this.total
    this.applyAt(this.playhead)
    for (let i = 0; i < this.children.length; i++) {
      this.children[i].tween.releaseOwnership()
    }
    this.vars.onComplete?.(this.forward)
    return this
  }

  private ensureWindows(): void {
    if (this.windowsDirty) {
      this.resolveWindows()
    }
  }

  /**
   * Resolves every child's [start, start+duration] window for the active
   * direction: directional durations and directional offsets are resolved
   * here, and afterPrevious/withPrevious chains re-derive from the resolved
   * values. This is what makes "collapse has its own schedule" declarative.
   */
  /**
   * True when the whole schedule is direction-agnostic — no child authored a
   * per-direction duration, ease, or position. Reverse can then be the forward
   * schedule MIRRORED, which is what makes an interruption exactly continuous
   * on every child rather than only on the anchor: a window at forward time
   * [a, b] sits at reverse time [total−b, total−a], so each child is sampled
   * at the same point in its own curve as the frame before the flip.
   */
  private retracesWholeSchedule(): boolean {
    for (let i = 0; i < this.children.length; i++) {
      const child = this.children[i]
      if (!child.tween.retraces) {
        return false
      }
      if (Array.isArray(child.position.time) || Array.isArray(child.position.offset)) {
        return false
      }
    }
    return true
  }

  private resolveWindows(): void {
    // Lay the schedule out forward whenever it is going to be mirrored, so
    // the two directions cannot disagree about where a window sits.
    const mirror = !this.forward && this.retracesWholeSchedule()
    this.layOutSchedule(mirror ? true : this.forward)
    if (mirror) {
      for (let i = 0; i < this.children.length; i++) {
        const child = this.children[i]
        child.start = this.total - (child.start + child.duration)
      }
    }
    this.windowsDirty = false
    this.everResolved = true
  }

  private layOutSchedule(forward: boolean): void {
    let previousStart = 0
    let previousEnd = 0
    this.total = 0
    for (let i = 0; i < this.children.length; i++) {
      const child = this.children[i]
      const duration = Math.max(child.tween.durationFor(forward), MIN_DURATION_SECONDS)
      let start: number
      if (child.position.time !== undefined) {
        start = resolveDirectional(child.position.time, forward)
      } else {
        const offset = resolveDirectional(child.position.offset ?? 0, forward)
        const anchor = child.position.at === "withPrevious" ? previousStart : previousEnd
        start = anchor + offset
      }
      if (start < 0) {
        start = 0
      }
      child.start = start
      child.duration = duration
      previousStart = start
      previousEnd = start + duration
      if (previousEnd > this.total) {
        this.total = previousEnd
      }
    }
  }

  /**
   * Applies the playhead to every child. A child's window fraction runs 0..1
   * as the playhead crosses it; in reverse direction the child's rawT is the
   * mirror, so it animates toward its start value on the reverse schedule.
   */
  private applyAt(playhead: number): void {
    for (let i = 0; i < this.children.length; i++) {
      const child = this.children[i]
      let fraction = (playhead - child.start) / child.duration
      fraction = fraction < 0 ? 0 : fraction > 1 ? 1 : fraction
      // Every child writes its frame-zero value before its window opens (the
      // no-flash-of-un-entered-state guarantee). Nothing can stomp anything:
      // one property has exactly one child (see add()).
      if (fraction === child.lastFraction) {
        continue
      }
      const entering = child.lastFraction <= 0 && fraction > 0
      const finishing = child.lastFraction < 1 && fraction >= 1
      child.lastFraction = fraction
      const rawT = this.forward ? fraction : 1 - fraction
      if (entering) {
        child.tween.notifyStart(this.forward)
      }
      child.tween.applyProgress(rawT, this.forward)
      if (finishing) {
        child.tween.notifyFinish(this.forward)
      }
    }
  }
}
