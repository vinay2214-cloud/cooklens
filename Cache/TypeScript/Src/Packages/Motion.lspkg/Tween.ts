/**
 * The Motion driver core: retained tweens.
 *
 * A Tween is a retained record per (target, channel): normalized playhead,
 * directional durations and eases, lazily captured start/end values, and a
 * pre-compiled write path. Reversal flips direction from wherever the
 * playhead is — interruption is a direction change, never a restart, and no
 * caller ever writes compensation math.
 *
 * Tweens live in a target+property registry keyed by the channel's CLAIM
 * KEYS (`channel.claims`, defaulting to the channel id): activating a tween
 * whose keys collide with a live tween's kills the old one — two animations
 * never fight over one property. Claim keys are how overlapping built-ins
 * stay honest (`position` claims all three axes; every rotation channel
 * claims one shared family). One property has exactly ONE owner: a multi-step
 * move is keyframe data on a single tween (see `keyframes`), and a timeline
 * rejects a second child on the same property.
 * `killTweensOf` / `getTweensOf` / `isTweening` are the query surface.
 *
 * Tween-first, deliberately: interruption is C0 (continue from current value).
 * The shape reserves velocity for a spring future without API breakage.
 */

import {ChannelBinding, ChannelSelector} from "./Channels"
import {defaultEase, easeInverse} from "./Eases"
import {AnimatableValue, Directional, DirectionalCallback, EaseFn, resolveDirectional} from "./MotionTypes"
import {compileLerp, copyValue, LerpFn} from "./MotionValueMath"

/**
 * Implemented by MotionScope. Declared here (not imported) to keep the
 * dependency pointing scope → tween.
 */
export interface ScopeHooks {
  noteTween(tween: TweenLike): void
  noteRestValue(target: unknown, channelId: string, binding: ChannelBinding<AnimatableValue>): void
  /** A killed tween can never run again — the scope drops it, so membership stays bounded. */
  forgetTween(tween: TweenLike): void
}

export interface TweenLike {
  kill(): void
}

/**
 * One stop of a multi-step move. `duration`/`ease` describe the SEGMENT that
 * ENDS at this stop, so a three-stop arc reads as the spec's table does: two
 * segments, each with its own timing and curve.
 */
export interface TweenKeyframe<T extends AnimatableValue> {
  value: T
  /** Seconds for the segment ending here; falls back to the tween's duration. */
  duration?: Directional<number>
  /** Curve for the segment ending here; falls back to the tween's ease. */
  ease?: Directional<EaseFn>
}

export interface TweenVars<T extends AnimatableValue> {
  channel: ChannelSelector<T>
  /** Destination value. Omit in from-mode (destination = live value at capture). */
  to?: T
  /**
   * Multi-step motion as DATA — the stops after the start value, in order.
   * ONE tween owns the property for the whole move, which is what makes the
   * move killable and queryable as a unit and lets reverse simply retrace the
   * stops. (Several tweens sharing one property inside a timeline cannot do
   * either, and is rejected.) `to` is ignored when keyframes are present.
   */
  keyframes?: TweenKeyframe<T>[]
  /** Explicit start value. Omit in to-mode (start = live value at capture). */
  from?: T
  /**
   * Seconds. Single value or [reverse, forward]. With `keyframes` this is the
   * per-LEG fallback, not the total — the total is the sum of the legs.
   */
  duration?: Directional<number>
  ease?: Directional<EaseFn>
  /** Seconds before time starts accruing (standalone tweens). */
  delay?: number
  /** Extra full cycles after the first; -1 = infinite (idle loops). */
  repeat?: number
  /** With repeat: alternate direction each cycle (breathe). */
  yoyo?: boolean
  scope?: ScopeHooks
  onStart?: DirectionalCallback
  onFinish?: DirectionalCallback
}

const DEFAULT_DURATION_SECONDS = 0.333
const MIN_SEGMENT_SECONDS = 1e-4

/**
 * True when a directional value is the same whichever way the playhead runs —
 * either it was authored as one value, or as a pair that happens to match.
 */
function sameBothWays<V>(value: Directional<V> | undefined): boolean {
  if (value === undefined) {
    return true
  }
  if (Array.isArray(value)) {
    const pair = value as [V, V]
    return pair[0] === pair[1]
  }
  return true
}

/**
 * One compiled leg of a keyframe path, oriented along the direction of travel.
 * `index` is the CANONICAL (forward) segment number, so the forward and
 * reverse tables can be matched up — that pairing is what makes a mid-flight
 * direction change value-continuous.
 */
interface PathSegment<T extends AnimatableValue> {
  index: number
  lerp: LerpFn<T>
  duration: number
  ease: EaseFn
  /** Cumulative seconds at the END of this leg, in this direction. */
  endsAt: number
}

interface PathTable<T extends AnimatableValue> {
  segments: PathSegment<T>[]
  total: number
}

/**
 * One claim ENTRY per (target, claim key), owned by one claim group and
 * holding every tween in that group which claims the key. Targets are object
 * references — the same target instance must be used consistently, which
 * UIKit code does by construction (components hold their SceneObjects).
 * Beyond the built-in claim families, the channel id and target ARE the
 * conflict contract: two custom channels that write the same underlying state
 * under different ids (or via different targets) are the author's to manage —
 * the registry cannot see through a closure.
 *
 * The entry holds a LIST, not a single tween, because one timeline can
 * schedule several tweens on the same key (a keyframe chain: position rows at
 * t=0 and t=333ms). All of them are owners for the whole time the group holds
 * the key, so `killTweensOf` / `getTweensOf` / `isTweening` see the dormant
 * members too — otherwise a chain member scheduled later would survive an
 * external kill and then stomp the newer motion when its window opened.
 */
interface ClaimEntry {
  /** The claim group that owns this key (null = a standalone tween). */
  group: unknown
  tweens: Tween<AnimatableValue>[]
}

class MotionRegistry {
  private byTarget: Map<unknown, Map<string, ClaimEntry>> = new Map()

  private coexists(entry: ClaimEntry, group: unknown): boolean {
    return group !== null && entry.group === group
  }

  public claim(target: unknown, keys: readonly string[], tween: Tween<AnimatableValue>, group: unknown): void {
    let channels = this.byTarget.get(target)
    if (channels === undefined) {
      channels = new Map()
    }
    // Kill first, attach second: a kill cascades into release() and can
    // detach entries, so deciding and mutating in one pass would race itself.
    for (let i = 0; i < keys.length; i++) {
      const existing = channels.get(keys[i])
      if (existing === undefined || this.coexists(existing, group)) {
        continue
      }
      const doomed = existing.tweens.slice()
      for (let d = 0; d < doomed.length; d++) {
        if (doomed[d] !== tween) {
          doomed[d].kill()
        }
      }
    }
    for (let i = 0; i < keys.length; i++) {
      const existing = channels.get(keys[i])
      if (existing !== undefined && this.coexists(existing, group)) {
        if (existing.tweens.indexOf(tween) < 0) {
          existing.tweens.push(tween)
        }
        continue
      }
      channels.set(keys[i], {group, tweens: [tween]})
    }
    this.byTarget.set(target, channels)
  }

  public release(target: unknown, keys: readonly string[], tween: Tween<AnimatableValue>): void {
    const channels = this.byTarget.get(target)
    if (channels === undefined) {
      return
    }
    for (let i = 0; i < keys.length; i++) {
      const entry = channels.get(keys[i])
      if (entry === undefined) {
        continue
      }
      const index = entry.tweens.indexOf(tween)
      if (index >= 0) {
        entry.tweens.splice(index, 1)
      }
      if (entry.tweens.length === 0) {
        channels.delete(keys[i])
      }
    }
    if (channels.size === 0) {
      this.byTarget.delete(target)
    }
  }

  public getTweensOf(target: unknown): Tween<AnimatableValue>[] {
    const channels = this.byTarget.get(target)
    if (channels === undefined) {
      return []
    }
    const seen = new Set<Tween<AnimatableValue>>()
    channels.forEach((entry) => {
      for (let i = 0; i < entry.tweens.length; i++) {
        seen.add(entry.tweens[i])
      }
    })
    const result: Tween<AnimatableValue>[] = []
    seen.forEach((tween) => result.push(tween))
    return result
  }

  /** `key` matches claim keys (a channel id for single-claim channels). */
  public killTweensOf(target: unknown, key?: string): void {
    const channels = this.byTarget.get(target)
    if (channels === undefined) {
      return
    }
    if (key !== undefined) {
      const entry = channels.get(key)
      if (entry !== undefined) {
        // Copy: killing mutates the entry through release().
        const doomed = entry.tweens.slice()
        for (let i = 0; i < doomed.length; i++) {
          doomed[i].kill()
        }
      }
      return
    }
    const all = this.getTweensOf(target)
    for (let i = 0; i < all.length; i++) {
      all[i].kill()
    }
  }

  public isTweening(target: unknown): boolean {
    const channels = this.byTarget.get(target)
    return channels !== undefined && channels.size > 0
  }
}

export const registry = new MotionRegistry()

export class Tween<T extends AnimatableValue> implements TweenLike {
  /**
   * Reserved for the spring future: velocity-preserving interruption (C1)
   * slots in here without changing the tween API. Unused in the tween pass.
   */
  public velocity: T | null = null

  /**
   * Children of one timeline share a group, so their claims coexist instead of
   * killing each other at the frame-zero pre-write — they animate DIFFERENT
   * properties of the same target (two children on one property are rejected).
   * null = standalone; overwrites and is overwritten normally.
   */
  public claimGroup: unknown = null

  private target: unknown
  private vars: TweenVars<T>
  private binding: ChannelBinding<T> | null = null
  private lerp: LerpFn<T> | null = null
  private startValue: T | null = null
  private endValue: T | null = null
  /** Keyframe path: the ordered stops, start value first. */
  private stops: T[] | null = null
  /**
   * Both directions compiled once at activation — legs, per-leg durations and
   * eases, and cumulative ends. Precompiled rather than rebuilt on every flip
   * so a direction change allocates nothing and so the continuity remap has
   * the other direction's schedule to solve against.
   */
  private pathForward: PathTable<T> | null = null
  private pathReverse: PathTable<T> | null = null

  /** Lazily computed: see `retraces`. */
  private symmetric: boolean | null = null

  /** Normalized playhead 0..1. */
  private t = 0
  private forward = true
  private activated = false
  private started = false
  private killed = false
  private settled = false
  private claimed = false
  private delayRemaining = 0
  private cyclesRemaining = 0

  public constructor(target: unknown, vars: TweenVars<T>) {
    this.target = target
    this.vars = vars
    this.delayRemaining = vars.delay ?? 0
    this.cyclesRemaining = vars.repeat ?? 0
    if (vars.scope !== undefined) {
      vars.scope.noteTween(this)
    }
  }

  public get isKilled(): boolean {
    return this.killed
  }

  public get isSettled(): boolean {
    return this.settled
  }

  public get isForward(): boolean {
    return this.forward
  }

  /** Raw time fraction (not eased). */
  public get progress(): number {
    return this.t
  }

  public durationFor(forward: boolean): number {
    const compiled = this.pathFor(forward)
    if (compiled !== null) {
      // The compiled total, not a re-sum of authored values: legs are floored
      // at MIN_SEGMENT_SECONDS, and scheduling must agree with interpolation.
      return compiled.total
    }
    const keyframes = this.vars.keyframes
    if (keyframes !== undefined && keyframes.length > 0) {
      // Pre-activation (windows resolve before the first write).
      let total = 0
      for (let i = 0; i < keyframes.length; i++) {
        const authored = resolveDirectional(
          keyframes[i].duration ?? this.vars.duration ?? DEFAULT_DURATION_SECONDS,
          forward
        )
        total += authored > MIN_SEGMENT_SECONDS ? authored : MIN_SEGMENT_SECONDS
      }
      return total
    }
    return resolveDirectional(this.vars.duration ?? DEFAULT_DURATION_SECONDS, forward)
  }

  /**
   * Segments for the active direction. Reverse RETRACES: the stops are walked
   * back to front, each segment interpolating from the later stop toward the
   * earlier one, with that segment's reverse duration and curve. This is why a
   * keyframe path reverses correctly where sequenced sibling tweens could not.
   */
  private buildPathTable(forward: boolean): PathTable<T> | null {
    const stops = this.stops
    const keyframes = this.vars.keyframes
    if (stops === null || keyframes === undefined) {
      return null
    }
    const segments: PathSegment<T>[] = []
    const count = keyframes.length
    let cumulative = 0
    for (let step = 0; step < count; step++) {
      // Forward: leg `step` runs stops[step] → stops[step+1]. Reverse: the
      // same legs back to front, each one flipped, so reverse RETRACES.
      const index = forward ? step : count - 1 - step
      const frame = keyframes[index]
      const a = forward ? stops[index] : stops[index + 1]
      const b = forward ? stops[index + 1] : stops[index]
      const authored = resolveDirectional(frame.duration ?? this.vars.duration ?? DEFAULT_DURATION_SECONDS, forward)
      if (!(isFinite(authored) && authored >= 0)) {
        // Reject here rather than clamping silently: scheduling sums the
        // authored values while interpolation clamps them, so an invalid one
        // makes the two disagree about where a leg ends.
        throw new Error(`Motion: keyframe ${index} has an invalid duration: ${authored}`)
      }
      const duration = authored > MIN_SEGMENT_SECONDS ? authored : MIN_SEGMENT_SECONDS
      cumulative += duration
      segments.push({
        index,
        lerp: compileLerp(a, b),
        duration,
        ease: resolveDirectional(frame.ease ?? this.vars.ease ?? defaultEase, forward),
        endsAt: cumulative
      })
    }
    return {segments, total: cumulative}
  }

  private pathFor(forward: boolean): PathTable<T> | null {
    return forward ? this.pathForward : this.pathReverse
  }

  /** The leg containing `travelled` seconds, plus progress along that leg. */
  private locate(table: PathTable<T>, travelled: number): {segment: PathSegment<T>; local: number} {
    const segments = table.segments
    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i]
      if (travelled <= segment.endsAt || i === segments.length - 1) {
        const startsAt = segment.endsAt - segment.duration
        const local = (travelled - startsAt) / segment.duration
        return {segment, local: local < 0 ? 0 : local > 1 ? 1 : local}
      }
    }
    const last = segments[segments.length - 1]
    return {segment: last, local: 1}
  }

  private segmentByIndex(table: PathTable<T>, index: number): PathSegment<T> {
    const segments = table.segments
    for (let i = 0; i < segments.length; i++) {
      if (segments[i].index === index) {
        return segments[i]
      }
    }
    return segments[0]
  }

  /**
   * The raw progress under `toForward` that renders the SAME value currently
   * rendered at `rawT` under `fromForward` — the interruption contract.
   *
   * A two-point tween only needs its effective curve inverted. A keyframe path
   * needs the leg as well: each leg has its own endpoints, duration and ease
   * per direction, so inverting a single tween-level curve lands on a
   * different value (it did: reversing mid-leg used to jump). Solve inside the
   * leg instead — same canonical leg, endpoints swapped, so the interpolation
   * parameter becomes 1−p — then convert back through the other direction's
   * cumulative schedule.
   */
  public remapRawProgress(rawT: number, fromForward: boolean, toForward: boolean): number {
    if (this.retraces) {
      // Nothing to solve: the rendered value at `rawT` is the same number in
      // either direction, so the playhead stays exactly where it is.
      return rawT
    }
    if (fromForward === toForward) {
      return rawT
    }
    const clampedIn = rawT < 0 ? 0 : rawT > 1 ? 1 : rawT
    const fromTable = this.pathFor(fromForward)
    const toTable = this.pathFor(toForward)
    if (fromTable === null || toTable === null) {
      const easedValue = this.easedValueAt(clampedIn, fromForward)
      return toForward
        ? easeInverse(this.easeFor(true), easedValue)
        : 1 - easeInverse(this.easeFor(false), 1 - easedValue)
    }
    const travelled = (fromForward ? clampedIn : 1 - clampedIn) * fromTable.total
    const located = this.locate(fromTable, travelled)
    // Rendered interpolation parameter between this leg's oriented endpoints.
    const rendered = located.segment.ease(located.local)
    const target = this.segmentByIndex(toTable, located.segment.index)
    // Endpoints are swapped in the other direction, so the same value sits at
    // 1 − rendered along the flipped leg.
    const local = easeInverse(target.ease, 1 - rendered)
    const travelledTo = target.endsAt - target.duration + local * target.duration
    const u = toTable.total > 0 ? travelledTo / toTable.total : 0
    const clampedOut = u < 0 ? 0 : u > 1 ? 1 : u
    return toForward ? clampedOut : 1 - clampedOut
  }

  public easeFor(forward: boolean): EaseFn {
    return resolveDirectional(this.vars.ease ?? defaultEase, forward)
  }

  /**
   * True when nothing about this tween is authored per-direction, so reverse
   * can be a literal RETRACE: the forward curve, walked backwards.
   *
   * That is the difference between the two reversal models. A retrace is
   * exactly continuous at any interruption for free — the value at a given
   * playhead is the same number whichever way the playhead is travelling — and
   * it is what "undo this move" means. A per-direction schedule cannot be:
   * flipping swaps the curve under the playhead, so the value moves. The spec
   * genuinely needs per-direction timing in places (collapse is not expand
   * backwards), so this is a property of each tween, not a global mode.
   */
  public get retraces(): boolean {
    if (this.symmetric === null) {
      this.symmetric = this.computeSymmetry()
    }
    return this.symmetric
  }

  private computeSymmetry(): boolean {
    if (!sameBothWays(this.vars.duration) || !sameBothWays(this.vars.ease)) {
      return false
    }
    const keyframes = this.vars.keyframes
    if (keyframes !== undefined) {
      for (let i = 0; i < keyframes.length; i++) {
        if (!sameBothWays(keyframes[i].duration) || !sameBothWays(keyframes[i].ease)) {
          return false
        }
      }
    }
    return true
  }

  /**
   * The effective eased progress at a raw playhead fraction. A reverse ease
   * describes the reverse MOTION's feel, so it applies to reverse progress
   * (1−t), mirrored back: `1 − ease(1 − t)`. Evaluating `ease(t)` backwards
   * would invert the curve's acceleration — an ease-in exit would decelerate.
   * Endpoints map to endpoints under both forms, so settle values are exact.
   */
  public easedValueAt(rawT: number, forward: boolean): number {
    const ease = this.easeFor(forward)
    return forward ? ease(rawT) : 1 - ease(1 - rawT)
  }

  /**
   * Binds the channel, captures whichever endpoint the vars left implicit,
   * claims the registry key (overwriting any live tween on it), and performs
   * the frame-zero write so there is never a flash of the wrong state.
   *
   * Capture reads the live target — the "layout is the reference" rule. On a
   * spawn frame this can observe pre-layout values (known risk #1); callers
   * animating freshly-created content force a layout pass first or defer one
   * frame. The test scene exercises exactly this.
   */
  public activate(forward: boolean): void {
    if (this.killed) {
      return
    }
    this.forward = forward
    if (this.activated) {
      return
    }
    this.activated = true
    this.binding = this.vars.channel.bind(this.target)
    if (this.vars.scope !== undefined) {
      this.vars.scope.noteRestValue(this.target, this.vars.channel.id, this.binding as ChannelBinding<AnimatableValue>)
    }
    const from = this.vars.from !== undefined ? this.vars.from : copyValue(this.binding.read())
    const keyframes = this.vars.keyframes
    if (keyframes !== undefined && keyframes.length === 0) {
      throw new Error("Motion: `keyframes` was empty — give it at least one stop, or use `to`")
    }
    if (keyframes !== undefined && keyframes.length > 0) {
      if (this.vars.to !== undefined) {
        // Ambiguous authoring: a path already ends at its last stop, so `to`
        // would be silently ignored. Say so instead of guessing.
        throw new Error("Motion: a tween takes either `to` or `keyframes`, not both")
      }
      const stops: T[] = [from]
      for (let i = 0; i < keyframes.length; i++) {
        stops.push(copyValue(keyframes[i].value))
      }
      this.stops = stops
      this.startValue = stops[0]
      this.endValue = stops[stops.length - 1]
      this.pathForward = this.buildPathTable(true)
      this.pathReverse = this.buildPathTable(false)
      this.lerp = compileLerp(stops[0], stops[stops.length - 1])
    } else {
      const to = this.vars.to !== undefined ? this.vars.to : copyValue(this.binding.read())
      this.startValue = from
      this.endValue = to
      this.lerp = compileLerp(from, to)
    }
    this.ensureClaimed()
    this.t = forward ? 0 : 1
    this.writeAt(this.t)
  }

  /**
   * Registry ownership is claim/release, separate from activation: a claimed
   * tween owns its (target, channel) key and shows up in isTweening; a settled
   * one releases the key but stays replayable — the claim is reacquired on the
   * next apply.
   */
  private claimKeys(): readonly string[] {
    return this.vars.channel.claims ?? [this.vars.channel.id]
  }

  private ensureClaimed(): void {
    if (!this.claimed && !this.killed) {
      registry.claim(this.target, this.claimKeys(), this as Tween<AnimatableValue>, this.claimGroup)
      this.claimed = true
    }
  }

  /**
   * Claims the registry key WITHOUT activating — no binding, no frame-zero
   * capture, no write. A timeline calls this on every child when it starts
   * playing so a chain member scheduled later still OWNS its property for the
   * whole run (see MotionRegistry): an external kill must reach it before its
   * window opens, or it would stomp the newer motion on activation.
   */
  public claimWithoutActivating(): void {
    this.ensureClaimed()
  }

  /**
   * Releases the registry claim WITHOUT killing. A completed timeline calls
   * this on its children: they stop owning their channels (and stop reporting
   * through isTweening) but remain replayable.
   */
  public releaseOwnership(): void {
    if (this.claimed) {
      registry.release(this.target, this.claimKeys(), this as Tween<AnimatableValue>)
      this.claimed = false
    }
  }

  /**
   * Flushes captured endpoints so the next activation re-reads the live
   * target. Recorded values are a cache; recycling invalidates the cache.
   */
  public invalidate(): this {
    this.activated = false
    this.startValue = null
    this.endValue = null
    this.lerp = null
    this.stops = null
    this.pathForward = null
    this.pathReverse = null
    this.binding = null
    return this
  }

  public setDirection(forward: boolean): this {
    if (this.forward === forward) {
      return this
    }
    const remapped = this.activated ? this.remapRawProgress(this.t, this.forward, forward) : this.t
    this.forward = forward
    this.settled = false
    if (this.activated) {
      // Preserve the rendered VALUE, not the raw fraction: the two directions
      // have different effective curves (even one symmetric ease mirrors on
      // reverse), and a keyframe path also changes leg, so keeping t would
      // teleport the value.
      this.t = remapped
    }
    return this
  }

  public reverse(): this {
    return this.setDirection(!this.forward)
  }

  /**
   * Standalone advance, called by the ticker. Returns false when this tween
   * is finished (killed or settled) and should leave the active list.
   */
  public tick(dt: number): boolean {
    if (this.killed) {
      return false
    }
    if (!this.activated) {
      this.activate(this.forward)
    }
    if (this.delayRemaining > 0) {
      this.delayRemaining -= dt
      if (this.delayRemaining > 0) {
        return true
      }
      dt = -this.delayRemaining
      this.delayRemaining = 0
      if (dt <= 0) {
        return true
      }
    }
    if (!this.started) {
      this.started = true
      this.vars.onStart?.(this.forward)
    }
    const duration = Math.max(this.durationFor(this.forward), 1e-4)
    this.t += ((this.forward ? 1 : -1) * dt) / duration
    const hitEnd = this.forward ? this.t >= 1 : this.t <= 0
    if (!hitEnd) {
      this.writeAt(this.t)
      return true
    }
    this.t = this.forward ? 1 : 0
    this.writeAt(this.t)
    if (this.cyclesRemaining !== 0) {
      if (this.cyclesRemaining > 0) {
        this.cyclesRemaining--
      }
      if (this.vars.yoyo === true) {
        this.forward = !this.forward
      } else {
        this.t = this.forward ? 0 : 1
      }
      return true
    }
    this.settled = true
    this.vars.onFinish?.(this.forward)
    this.releaseOwnership()
    return false
  }

  /**
   * Timeline-driven apply: raw time fraction in, eased write out. Repeat and
   * yoyo are standalone-only; timelines own their children's scheduling.
   */
  public applyProgress(rawT: number, forward: boolean): void {
    if (this.killed) {
      return
    }
    if (!this.activated) {
      this.activate(forward)
    }
    this.ensureClaimed()
    this.forward = forward
    this.t = rawT < 0 ? 0 : rawT > 1 ? 1 : rawT
    this.writeAt(this.t)
  }

  public notifyStart(forward: boolean): void {
    if (!this.started) {
      this.started = true
      this.vars.onStart?.(forward)
    }
  }

  public notifyFinish(forward: boolean): void {
    this.vars.onFinish?.(forward)
  }

  /**
   * Snap straight to an endpoint (reduced motion, recycle, timeline scrub
   * past the whole window).
   */
  public snapTo(end: boolean): this {
    if (this.killed) {
      return this
    }
    if (!this.activated) {
      this.activate(end)
    }
    this.t = end ? 1 : 0
    this.writeAt(this.t)
    // The endpoint is written and nothing is running — don't hold the channel.
    this.releaseOwnership()
    return this
  }

  /**
   * Retargets the destination in place — the retained-handle path. The live
   * value becomes the new start, the playhead resets, and ownership is
   * reacquired if this tween had settled. No new driver, binding, or scope
   * entry per call.
   */
  public retarget(to: T): this {
    if (this.killed) {
      return this
    }
    if (!this.activated || this.binding === null) {
      this.vars.to = to
      this.activate(true)
      return this
    }
    // Retargeting a keyframe path COLLAPSES it: a redirect has no meaningful
    // set of intermediate stops, so it becomes a straight move from the live
    // value to the new destination.
    this.stops = null
    this.pathForward = null
    this.pathReverse = null
    this.vars.keyframes = undefined
    this.startValue = copyValue(this.binding.read())
    this.endValue = copyValue(to)
    this.lerp = compileLerp(this.startValue, this.endValue)
    this.forward = true
    this.settled = false
    this.t = 0
    this.ensureClaimed()
    return this
  }

  /** Stops and releases the registry key. Leaves the last-written value in place. */
  public kill(): this {
    if (this.killed) {
      return this
    }
    this.releaseOwnership()
    this.killed = true
    this.vars.scope?.forgetTween(this)
    return this
  }

  private writeAt(t: number): void {
    if (this.binding === null) {
      return
    }
    // A retracing tween reads the FORWARD curve in both directions: same
    // playhead, same value, so a flip cannot move it. Only a tween with
    // per-direction authoring renders from its own direction's table, where
    // the curve does swap and the continuity remap has to earn it back.
    const retrace = this.retraces
    const renderForward = retrace || this.forward
    const table = this.pathFor(renderForward)
    if (table !== null) {
      // `t` is always FORWARD-normalized (1 = the last stop) and travels
      // toward 0 when reversing, so distance along the rendered path is t
      // when that path is the forward one and 1−t when it is the reverse one.
      const clamped = t < 0 ? 0 : t > 1 ? 1 : t
      const travelled = (renderForward ? clamped : 1 - clamped) * table.total
      const located = this.locate(table, travelled)
      // The leg's endpoints are already oriented along the direction of
      // travel and `local` is progress along that journey, so the leg's curve
      // applies directly.
      this.binding.write(located.segment.lerp(located.segment.ease(located.local)))
      return
    }
    if (this.lerp === null) {
      return
    }
    this.binding.write(this.lerp(this.easedValueAt(t, renderForward)))
  }
}

export function getTweensOf(target: unknown): Tween<AnimatableValue>[] {
  return registry.getTweensOf(target)
}

/**
 * Kills motion on a target — all of it, or just one property.
 *
 * Pass a CHANNEL to kill a property whose claim keys differ from its id:
 * `ch.position` is registered under three axis keys, `ch.rotationX` under the
 * shared rotation family, so the string form (which matches claim keys
 * directly) silently matches nothing for those. Custom channels claim their
 * own id, so a string is fine for them.
 */
export function killTweensOf(target: unknown, channel?: string | {id: string; claims?: readonly string[]}): void {
  if (channel === undefined) {
    registry.killTweensOf(target)
    return
  }
  if (typeof channel === "string") {
    registry.killTweensOf(target, channel)
    return
  }
  const keys = channel.claims ?? [channel.id]
  for (let i = 0; i < keys.length; i++) {
    registry.killTweensOf(target, keys[i])
  }
}

export function isTweening(target: unknown): boolean {
  return registry.isTweening(target)
}
