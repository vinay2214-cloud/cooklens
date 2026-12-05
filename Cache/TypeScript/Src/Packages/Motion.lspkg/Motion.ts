/**
 * Motion — the engine's public verbs.
 *
 * Two layers, both public:
 *  - Verbs (this file): to / from / fromTo / set, timelines, retained handles.
 *    For apps, bespoke work, and everything under the hood.
 *  - The typed intent catalog (`Intents.expand(refs)` in SpecIntents.ts): the
 *    only layer UIKit components use — the hard "motion is data" rule.
 *    Numbers live in the token library and in registered MotionProfiles,
 *    never in component code.
 *
 * The engine layer is deliberately self-contained: no profile or intent
 * imports — the catalog builds ON the verbs, never the other way around.
 *
 * `from()` is the enter idiom: layout settles the real end state, the
 * animation reads it off the live target and animates back to it from an
 * offset. Destinations are never stored, so they can never go stale.
 */

import {ChannelSelector} from "./Channels"
import {MotionTicker} from "./MotionTicker"
import {AnimatableValue, Directional, DirectionalCallback, EaseFn} from "./MotionTypes"
import {Timeline, TimelineVars} from "./Timeline"
import {getTweensOf, isTweening, killTweensOf, ScopeHooks, Tween, TweenKeyframe, TweenVars} from "./Tween"

export interface MotionVars<T extends AnimatableValue> {
  channel: ChannelSelector<T>
  value: T
  duration?: Directional<number>
  ease?: Directional<EaseFn>
  delay?: number
  repeat?: number
  yoyo?: boolean
  scope?: ScopeHooks
  onStart?: DirectionalCallback
  onFinish?: DirectionalCallback
}

export interface MotionFromToVars<T extends AnimatableValue> extends MotionVars<T> {
  /** In fromTo, `value` is the destination and `from` the explicit start. */
  from: T
}

function startTween<T extends AnimatableValue>(target: unknown, vars: TweenVars<T>): Tween<T> {
  const tween = new Tween<T>(target, vars)
  // Frame-zero semantics: bind, capture, claim the registry key, and write
  // the initial value on the calling frame — never a one-frame flash.
  tween.activate(true)
  MotionTicker.getInstance().add(tween)
  return tween
}

/** Animate current → value. */
function to<T extends AnimatableValue>(target: unknown, vars: MotionVars<T>): Tween<T> {
  return startTween<T>(target, {
    channel: vars.channel,
    to: vars.value,
    duration: vars.duration,
    ease: vars.ease,
    delay: vars.delay,
    repeat: vars.repeat,
    yoyo: vars.yoyo,
    scope: vars.scope,
    onStart: vars.onStart,
    onFinish: vars.onFinish
  })
}

/**
 * Animate value → current (the enter idiom). The destination is captured from
 * the live target at activation — after layout has settled it. For content
 * created THIS frame, force a layout pass first (`forceLayout()` at any
 * container level) so the capture doesn't read pre-layout values.
 */
function from<T extends AnimatableValue>(target: unknown, vars: MotionVars<T>): Tween<T> {
  return startTween<T>(target, {
    channel: vars.channel,
    from: vars.value,
    duration: vars.duration,
    ease: vars.ease,
    delay: vars.delay,
    repeat: vars.repeat,
    yoyo: vars.yoyo,
    scope: vars.scope,
    onStart: vars.onStart,
    onFinish: vars.onFinish
  })
}

/** Animate from → value, both explicit. */
function fromTo<T extends AnimatableValue>(target: unknown, vars: MotionFromToVars<T>): Tween<T> {
  return startTween<T>(target, {
    channel: vars.channel,
    from: vars.from,
    to: vars.value,
    duration: vars.duration,
    ease: vars.ease,
    delay: vars.delay,
    repeat: vars.repeat,
    yoyo: vars.yoyo,
    scope: vars.scope,
    onStart: vars.onStart,
    onFinish: vars.onFinish
  })
}

export interface MotionKeyframeVars<T extends AnimatableValue> {
  channel: ChannelSelector<T>
  /** The stops after the start value, in order (see `TweenVars.keyframes`). */
  keyframes: TweenKeyframe<T>[]
  /** Explicit start value; omit to capture the live value at activation. */
  from?: T
  /** Per-LEG fallback, not the total — the total is the sum of the legs. */
  duration?: Directional<number>
  ease?: Directional<EaseFn>
  delay?: number
  repeat?: number
  yoyo?: boolean
  scope?: ScopeHooks
  onStart?: DirectionalCallback
  onFinish?: DirectionalCallback
}

/**
 * Multi-step motion as data on a STANDALONE tween — the stops walk in order,
 * and one tween owns the property for the whole move.
 *
 * Its own verb rather than a field on `to`/`from`/`fromTo`, because a tween
 * takes either a destination or keyframes and never both. Needed for any loop
 * with internal structure: a repeating cycle that travels, holds, then rests
 * is not one from→to pair, and `delay` applies once rather than per cycle.
 * (Inside a timeline, pass keyframes to `Timeline.add` instead.)
 */
function keyframes<T extends AnimatableValue>(target: unknown, vars: MotionKeyframeVars<T>): Tween<T> {
  return startTween<T>(target, {
    channel: vars.channel,
    keyframes: vars.keyframes,
    from: vars.from,
    duration: vars.duration,
    ease: vars.ease,
    delay: vars.delay,
    repeat: vars.repeat,
    yoyo: vars.yoyo,
    scope: vars.scope,
    onStart: vars.onStart,
    onFinish: vars.onFinish
  })
}

/**
 * Zero-duration write: kills the live tweens on the channel's claim keys,
 * writes once. The reduced-motion and recycle path.
 */
function set<T extends AnimatableValue>(target: unknown, vars: {channel: ChannelSelector<T>; value: T}): void {
  const keys = vars.channel.claims ?? [vars.channel.id]
  for (let i = 0; i < keys.length; i++) {
    killTweensOf(target, keys[i])
  }
  vars.channel.bind(target).write(vars.value)
}

/**
 * Retained, retargetable per-channel handle (quickTo semantics): call it with
 * a new destination and the property re-tweens from wherever it currently is.
 *
 * Genuinely retained: the handle owns ONE persistent driver and retargets it
 * in place — no per-call tween, binding, registry, or scope-entry churn, so
 * it is safe at pointer/slider frequency. If the driver is killed externally
 * (killTweensOf, an overwriting tween, scope revert), the next call rebuilds
 * it.
 */
function handle<T extends AnimatableValue>(
  target: unknown,
  channel: ChannelSelector<T>,
  base: {duration?: Directional<number>; ease?: Directional<EaseFn>; scope?: ScopeHooks} = {}
): (value: T) => Tween<T> {
  let driver: Tween<T> | null = null
  return (value: T) => {
    if (driver === null || driver.isKilled) {
      driver = new Tween<T>(target, {
        channel,
        to: value,
        duration: base.duration,
        ease: base.ease,
        scope: base.scope
      })
      driver.activate(true)
    } else {
      driver.retarget(value)
    }
    // Idempotent: re-adds the driver if it settled and left the ticker.
    MotionTicker.getInstance().add(driver)
    return driver
  }
}

function timeline(vars: TimelineVars = {}): Timeline {
  return new Timeline(vars)
}

export const Motion = {
  to,
  from,
  fromTo,
  keyframes,
  set,
  handle,
  timeline,
  killTweensOf,
  getTweensOf,
  isTweening,
  /** Global clock multiplier — slow-motion debugging, reduced-motion lever. */
  get timeScale(): number {
    return MotionTicker.getInstance().timeScale
  },
  set timeScale(value: number) {
    MotionTicker.getInstance().timeScale = value
  }
}
