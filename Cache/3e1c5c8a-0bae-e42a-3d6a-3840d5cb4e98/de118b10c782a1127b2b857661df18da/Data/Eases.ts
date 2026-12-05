/**
 * Motion eases.
 *
 * Typed easing families generated from one base curve each (in / out / inOut),
 * a first-class CSS-semantics cubicBezier constructor (the System 3.0 motion
 * spec expresses its curves as cubic beziers), and the spec's four named
 * curves as tokens.
 *
 * There is no string parsing here: tokens and intents reference these
 * functions directly. The system default is an out-curve, not linear —
 * unspecified eases should decelerate into place.
 */

import {EaseFn} from "./MotionTypes"

export interface EaseFamily {
  in: EaseFn
  out: EaseFn
  inOut: EaseFn
}

/**
 * Generates a family from its ease-in base: out mirrors it, inOut splices the
 * two halves.
 */
function makeFamily(baseIn: EaseFn): EaseFamily {
  return {
    in: baseIn,
    out: (t: number) => 1 - baseIn(1 - t),
    inOut: (t: number) => (t < 0.5 ? baseIn(t * 2) * 0.5 : 1 - baseIn(2 - t * 2) * 0.5)
  }
}

const NEWTON_ITERATIONS = 8
const NEWTON_MIN_SLOPE = 1e-6
const BISECTION_EPSILON = 1e-7
const BISECTION_MAX_ITERATIONS = 32

/**
 * CSS-semantics cubic bezier: control points (x1,y1) and (x2,y2) between
 * (0,0) and (1,1), where x is time and y is progress. Solves x(u)=t with
 * Newton-Raphson (bisection fallback), then evaluates y(u).
 *
 * This is NOT the polynomial-in-t bezier that Fairfax's easing.ts evaluates —
 * that form does not reparameterize by time and disagrees with design-tool
 * curves. Spec curves must go through this constructor.
 */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): EaseFn {
  const cx = 3 * x1
  const bx = 3 * (x2 - x1) - cx
  const ax = 1 - cx - bx
  const cy = 3 * y1
  const by = 3 * (y2 - y1) - cy
  const ay = 1 - cy - by

  const sampleX = (u: number): number => ((ax * u + bx) * u + cx) * u
  const sampleY = (u: number): number => ((ay * u + by) * u + cy) * u
  const sampleDerivativeX = (u: number): number => (3 * ax * u + 2 * bx) * u + cx

  const solve = (x: number): number => {
    let u = x
    for (let i = 0; i < NEWTON_ITERATIONS; i++) {
      const error = sampleX(u) - x
      if (Math.abs(error) < BISECTION_EPSILON) {
        return u
      }
      const slope = sampleDerivativeX(u)
      if (Math.abs(slope) < NEWTON_MIN_SLOPE) {
        break
      }
      u -= error / slope
    }
    let lo = 0
    let hi = 1
    u = x
    for (let i = 0; i < BISECTION_MAX_ITERATIONS && hi - lo > BISECTION_EPSILON; i++) {
      u = (lo + hi) * 0.5
      if (sampleX(u) < x) {
        lo = u
      } else {
        hi = u
      }
    }
    return u
  }

  return (t: number) => {
    if (t <= 0) {
      return 0
    }
    if (t >= 1) {
      return 1
    }
    return sampleY(solve(t))
  }
}

/**
 * Inverts an ease: finds the t in [0,1] where `ease(t)` equals `easedValue`,
 * by bisection. Used to preserve VALUE continuity when a tween changes
 * direction across asymmetric directional eases — the playhead remaps through
 * the new curve so the rendered value never jumps.
 *
 * Assumes a monotonic ease. Overshooting curves (`back`) have multiple
 * crossings for values near the overshoot; bisection returns one of them,
 * which is still continuous enough for an interruption remap.
 */
export function easeInverse(ease: EaseFn, easedValue: number): number {
  if (easedValue <= 0) {
    return 0
  }
  if (easedValue >= 1) {
    return 1
  }
  let lo = 0
  let hi = 1
  for (let i = 0; i < BISECTION_MAX_ITERATIONS && hi - lo > BISECTION_EPSILON; i++) {
    const mid = (lo + hi) * 0.5
    if (ease(mid) < easedValue) {
      lo = mid
    } else {
      hi = mid
    }
  }
  return (lo + hi) * 0.5
}

export const linear: EaseFn = (t: number) => t

/** Quadratic. */
export const power1: EaseFamily = makeFamily((t: number) => t * t)
/** Cubic. */
export const power2: EaseFamily = makeFamily((t: number) => t * t * t)
/** Quartic. */
export const power3: EaseFamily = makeFamily((t: number) => t * t * t * t)
/** Quintic. */
export const power4: EaseFamily = makeFamily((t: number) => t * t * t * t * t)

/**
 * Sine — the correct curve. (Both Fairfax copies ship `-cos(t · π/2 · t) + 1`,
 * which is a different shape that coincidentally ends at 1. Do not port that.)
 */
export const sine: EaseFamily = makeFamily((t: number) => 1 - Math.cos((t * Math.PI) / 2))

export const expo: EaseFamily = makeFamily((t: number) => (t === 0 ? 0 : Math.pow(2, 10 * (t - 1))))

const DEFAULT_BACK_OVERSHOOT = 1.70158

/**
 * Parameterizable overshoot family. Note: `back` curves exceed 0..1 — bounded
 * channels (alpha) clamp at the write, per the VisibilityGroup pairing
 * contract.
 */
export function back(overshoot: number = DEFAULT_BACK_OVERSHOOT): EaseFamily {
  return makeFamily((t: number) => t * t * ((overshoot + 1) * t - overshoot))
}

/**
 * The System 3.0 motion properties (spec slide 3) — the founding ease tokens.
 * Durations for these live in the token library (MotionTokens), not here.
 */
export const spec = {
  /** Snappy, smooth introduction of UI surfaces. Default 667 ms. */
  enter: cubicBezier(0.6, 0, 0.15, 1),
  /** Balanced, smooth removal of surfaces. Default 500 ms. */
  exit: cubicBezier(0.6, 0, 0.25, 1),
  /** Controlled, steady transitions without acceleration (standard ease-out-in). */
  precise: cubicBezier(0.33, 0, 0.67, 1),
  /** Constant speed for simple, stable, non-dynamic transitions. Default 333 ms. */
  linear: linear
}

/**
 * The spec's "Start: Ease-Out / End: Ease-In" pattern as a directional pair:
 * ease-out when playing in reverse (toward Start), ease-in when playing
 * forward (toward End).
 */
export const outInDirectional: [EaseFn, EaseFn] = [sine.out, sine.in]

/**
 * System default: decelerate into place. Deliberately not linear — 24 of the
 * 53 legacy animate() call sites were linear purely by omission.
 */
export const defaultEase: EaseFn = power2.out
