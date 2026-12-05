/**
 * Value math for Motion drivers: copy, approximate equality, and pre-compiled
 * interpolators for every animatable value kind.
 *
 * The hot path is allocation-free by construction: `compileLerp` is called
 * once per tween activation and returns a closure that mutates a scratch
 * value (vectors) or returns a primitive (numbers). Quaternions slerp through
 * the engine helper and are the one allocating exception — acceptable, they
 * are rare and never appear in per-frame fan-outs.
 */

import {AnimatableValue} from "./MotionTypes"

export type LerpFn<T extends AnimatableValue> = (t: number) => T

const APPROX_EPSILON = 1e-4

export function isNumber(value: AnimatableValue): value is number {
  return typeof value === "number"
}

/**
 * Snapshots a value. Engine getters usually return fresh copies, but capture
 * must never alias a scratch or engine-owned instance — reverted and recycled
 * state depends on these snapshots staying pristine.
 */
export function copyValue<T extends AnimatableValue>(value: T): T {
  if (typeof value === "number") {
    return value
  }
  if (value instanceof vec2) {
    return new vec2(value.x, value.y) as T
  }
  if (value instanceof vec3) {
    return new vec3(value.x, value.y, value.z) as T
  }
  if (value instanceof vec4) {
    return new vec4(value.x, value.y, value.z, value.w) as T
  }
  if (value instanceof quat) {
    return new quat(value.w, value.x, value.y, value.z) as T
  }
  throw new Error("Motion: unsupported animatable value")
}

export function valuesApproxEqual(a: AnimatableValue, b: AnimatableValue): boolean {
  if (typeof a === "number" && typeof b === "number") {
    return Math.abs(a - b) < APPROX_EPSILON
  }
  if (a instanceof vec2 && b instanceof vec2) {
    return Math.abs(a.x - b.x) < APPROX_EPSILON && Math.abs(a.y - b.y) < APPROX_EPSILON
  }
  if (a instanceof vec3 && b instanceof vec3) {
    return (
      Math.abs(a.x - b.x) < APPROX_EPSILON &&
      Math.abs(a.y - b.y) < APPROX_EPSILON &&
      Math.abs(a.z - b.z) < APPROX_EPSILON
    )
  }
  if (a instanceof vec4 && b instanceof vec4) {
    return (
      Math.abs(a.x - b.x) < APPROX_EPSILON &&
      Math.abs(a.y - b.y) < APPROX_EPSILON &&
      Math.abs(a.z - b.z) < APPROX_EPSILON &&
      Math.abs(a.w - b.w) < APPROX_EPSILON
    )
  }
  if (a instanceof quat && b instanceof quat) {
    return Math.abs(quat.angleBetween(a as quat, b as quat)) < APPROX_EPSILON
  }
  return false
}

/**
 * Compiles an interpolator from `from` to `to`. Type dispatch happens here,
 * once — the returned closure does arithmetic only. Vector closures mutate a
 * private scratch instance; callers must treat the returned value as valid
 * only until the next call (channels write it into the scene immediately).
 */
export function compileLerp<T extends AnimatableValue>(from: T, to: T): LerpFn<T> {
  if (typeof from === "number" && typeof to === "number") {
    const delta = to - from
    return ((t: number) => from + delta * t) as LerpFn<T>
  }
  if (from instanceof vec2 && to instanceof vec2) {
    const scratch = new vec2(0, 0)
    return ((t: number) => {
      scratch.x = from.x + (to.x - from.x) * t
      scratch.y = from.y + (to.y - from.y) * t
      return scratch
    }) as LerpFn<T>
  }
  if (from instanceof vec3 && to instanceof vec3) {
    const scratch = new vec3(0, 0, 0)
    return ((t: number) => {
      scratch.x = from.x + (to.x - from.x) * t
      scratch.y = from.y + (to.y - from.y) * t
      scratch.z = from.z + (to.z - from.z) * t
      return scratch
    }) as LerpFn<T>
  }
  if (from instanceof vec4 && to instanceof vec4) {
    const scratch = new vec4(0, 0, 0, 0)
    return ((t: number) => {
      scratch.x = from.x + (to.x - from.x) * t
      scratch.y = from.y + (to.y - from.y) * t
      scratch.z = from.z + (to.z - from.z) * t
      scratch.w = from.w + (to.w - from.w) * t
      return scratch
    }) as LerpFn<T>
  }
  if (from instanceof quat && to instanceof quat) {
    return ((t: number) => quat.slerp(from as quat, to as quat, t)) as LerpFn<T>
  }
  throw new Error("Motion: cannot interpolate between mismatched value kinds")
}
