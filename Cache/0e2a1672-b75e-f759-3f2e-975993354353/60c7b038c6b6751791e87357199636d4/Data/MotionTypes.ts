/**
 * Shared types for Motion — UIKit's animation system.
 *
 * Motion is a retained tween engine: every animated property is a driver that
 * remembers where it is and where it's going, advanced by a single ticker,
 * writing scene properties through channels. Durations, eases, and choreography
 * come from the Motion token library; components reference intents, never
 * literal numbers.
 */

/**
 * A pure easing function mapping normalized time (0..1) to normalized
 * progress. Values outside 0..1 are legal for overshooting curves (back);
 * channels that must stay bounded (alpha) clamp at the write.
 */
export type EaseFn = (t: number) => number

/**
 * A value that may differ by play direction. A single value applies to both
 * directions; a pair is [reverse, forward].
 *
 * The System 3.0 motion spec is directional throughout: Enter runs 667 ms on
 * its own curve, Exit 500 ms on another, and opacity crossfades ease out at
 * the start and in at the end.
 */
export type Directional<T> = T | [reverse: T, forward: T]

export function resolveDirectional<T>(value: Directional<T>, forward: boolean): T {
  if (Array.isArray(value)) {
    return forward ? (value as [T, T])[1] : (value as [T, T])[0]
  }
  return value as T
}

/**
 * The value kinds a channel can animate. Quaternions interpolate by slerp;
 * everything else lerps component-wise.
 */
export type AnimatableValue = number | vec2 | vec3 | vec4 | quat

/**
 * Directional lifecycle callbacks. `forward` is true when playing toward the
 * end value (enter), false when playing back toward the start (exit).
 * Callbacks fire synchronously from the ticker — never from the microtask
 * queue — so frame-ordered work stays frame-ordered.
 */
export type DirectionalCallback = (forward: boolean) => void
