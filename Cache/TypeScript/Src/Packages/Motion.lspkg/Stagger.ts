/**
 * Stagger: choreography as one pure function.
 *
 * A stagger never allocates N timers — it computes each item's start delay
 * and the timeline schedules N tweens at those offsets.
 *
 * Two sizing modes:
 *  - `each`: fixed seconds between consecutive items (the spec's formulas:
 *    dropdown expand = base 0.2 + 0.1/item bottom-to-top; collapse 0.083/item
 *    top-to-bottom).
 *  - `amount`: a total budget divided across N items — the cascade takes the
 *    same total time whether the list has 5 rows or 40. This is our addition
 *    on top of the spec's unbounded formulas; virtualized lists use it.
 *
 * `from` picks the origin; `ease` shapes the DISTRIBUTION of start times —
 * the timing pattern of a cascade is designable, separately from each item's
 * tween ease.
 */

import {EaseFn} from "./MotionTypes"

export interface StaggerVars {
  /** Seconds between consecutive items (mutually exclusive with amount). */
  each?: number
  /** Total seconds divided across all items (wins over each if both set). */
  amount?: number
  /** Base delay added to every item, before the per-item distribution. */
  base?: number
  /** Where the cascade starts: an edge, the center, or an explicit index. */
  from?: "start" | "end" | "center" | number
  /** Eases the distribution of start times (not the item tweens). */
  ease?: EaseFn
}

/**
 * Compiles a stagger into `(index) => delaySeconds`. Pure math — call once,
 * use N times.
 */
export function distribute(count: number, vars: StaggerVars): (index: number) => number {
  const base = vars.base ?? 0
  if (count <= 1) {
    return () => base
  }
  const from = vars.from ?? "start"
  const origin = typeof from === "number" ? from : from === "start" ? 0 : from === "end" ? count - 1 : (count - 1) / 2

  let maxDistance = 0
  for (let i = 0; i < count; i++) {
    const distance = Math.abs(i - origin)
    if (distance > maxDistance) {
      maxDistance = distance
    }
  }
  if (maxDistance === 0) {
    return () => base
  }

  const totalSpread = vars.amount !== undefined ? vars.amount : (vars.each ?? 0.05) * maxDistance
  const ease = vars.ease

  return (index: number) => {
    const normalized = Math.abs(index - origin) / maxDistance
    const shaped = ease !== undefined ? ease(normalized) : normalized
    return base + shaped * totalSpread
  }
}
