/**
 * MotionScope: revert-to-authored, as a mechanism.
 *
 * Scopes are opt-in ownership: pass `scope` and the scope collects the tweens
 * created under it and snapshots the authored (rest) value of every
 * (target, channel) the first time one is captured. `revert()` kills the
 * tweens and restores the snapshots — motion never permanently mutates
 * authored state. Membership is bounded under sustained use: a killed tween
 * (overwritten, or killed directly) removes itself from its scope.
 *
 * This is the engine-owned answer to the pooled-visual staleness bug class:
 * recycle = one revert() call. Scopes attach to ANY object — Element and
 * Visual get built-in scopes, non-UIKit consumers create their own and call
 * revert from their own lifecycles (the generalizability principle).
 */

import {ChannelBinding} from "./Channels"
import {AnimatableValue} from "./MotionTypes"
import {copyValue} from "./MotionValueMath"
import {ScopeHooks, TweenLike} from "./Tween"

interface RestEntry {
  binding: ChannelBinding<AnimatableValue>
  value: AnimatableValue
}

export class MotionScope implements ScopeHooks {
  private static scopes: Map<unknown, MotionScope> = new Map()

  /**
   * The shared scope for an owner object (typically a SceneObject or an
   * Element). Owners with pooled lifecycles call `revert()` on recycle and
   * `release()` on destroy.
   */
  public static for(owner: unknown): MotionScope {
    let scope = MotionScope.scopes.get(owner)
    if (scope === undefined) {
      scope = new MotionScope()
      MotionScope.scopes.set(owner, scope)
    }
    return scope
  }

  /** Drops the shared-scope registry entry for an owner (call on destroy). */
  public static releaseFor(owner: unknown): void {
    const scope = MotionScope.scopes.get(owner)
    if (scope !== undefined) {
      scope.release()
      MotionScope.scopes.delete(owner)
    }
  }

  private tweens: Set<TweenLike> = new Set()
  private rests: Map<unknown, Map<string, RestEntry>> = new Map()

  public noteTween(tween: TweenLike): void {
    this.tweens.add(tween)
  }

  /** Kill is terminal — the tween can never run again, so stop tracking it. */
  public forgetTween(tween: TweenLike): void {
    this.tweens.delete(tween)
  }

  /** Current tween membership — bounded-growth verification in tests. */
  public get tweenCount(): number {
    return this.tweens.size
  }

  /**
   * Records the authored value for (target, channel) once — the first capture
   * wins, so mid-animation retargets never re-baseline onto animated values
   * (the mistake behind the legacy `_currentPosition` staleness).
   */
  public noteRestValue(target: unknown, channelId: string, binding: ChannelBinding<AnimatableValue>): void {
    let channels = this.rests.get(target)
    if (channels === undefined) {
      channels = new Map()
      this.rests.set(target, channels)
    }
    if (!channels.has(channelId)) {
      channels.set(channelId, {binding, value: copyValue(binding.read())})
    }
  }

  /** Kills every live tween in the scope without restoring anything. */
  public killAll(): void {
    // Snapshot first: kill() re-enters via forgetTween and mutates the set.
    const all: TweenLike[] = []
    this.tweens.forEach((tween) => all.push(tween))
    for (let i = 0; i < all.length; i++) {
      all[i].kill()
    }
    this.tweens.clear()
  }

  /**
   * Kills every tween and synchronously restores every touched channel to its
   * authored value, then forgets the snapshots (the next animation re-captures
   * from the live target — recorded baselines are a cache, and this is the
   * cache invalidation).
   */
  public revert(): void {
    this.killAll()
    this.rests.forEach((channels) => {
      channels.forEach((entry) => {
        entry.binding.write(entry.value)
      })
    })
    this.rests.clear()
  }

  /** Kills tweens and forgets snapshots WITHOUT writing — for teardown paths. */
  public release(): void {
    this.killAll()
    this.rests.clear()
  }
}
