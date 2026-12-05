"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MotionScope = void 0;
const MotionValueMath_1 = require("./MotionValueMath");
class MotionScope {
    constructor() {
        this.tweens = new Set();
        this.rests = new Map();
    }
    /**
     * The shared scope for an owner object (typically a SceneObject or an
     * Element). Owners with pooled lifecycles call `revert()` on recycle and
     * `release()` on destroy.
     */
    static for(owner) {
        let scope = MotionScope.scopes.get(owner);
        if (scope === undefined) {
            scope = new MotionScope();
            MotionScope.scopes.set(owner, scope);
        }
        return scope;
    }
    /** Drops the shared-scope registry entry for an owner (call on destroy). */
    static releaseFor(owner) {
        const scope = MotionScope.scopes.get(owner);
        if (scope !== undefined) {
            scope.release();
            MotionScope.scopes.delete(owner);
        }
    }
    noteTween(tween) {
        this.tweens.add(tween);
    }
    /** Kill is terminal — the tween can never run again, so stop tracking it. */
    forgetTween(tween) {
        this.tweens.delete(tween);
    }
    /** Current tween membership — bounded-growth verification in tests. */
    get tweenCount() {
        return this.tweens.size;
    }
    /**
     * Records the authored value for (target, channel) once — the first capture
     * wins, so mid-animation retargets never re-baseline onto animated values
     * (the mistake behind the legacy `_currentPosition` staleness).
     */
    noteRestValue(target, channelId, binding) {
        let channels = this.rests.get(target);
        if (channels === undefined) {
            channels = new Map();
            this.rests.set(target, channels);
        }
        if (!channels.has(channelId)) {
            channels.set(channelId, { binding, value: (0, MotionValueMath_1.copyValue)(binding.read()) });
        }
    }
    /** Kills every live tween in the scope without restoring anything. */
    killAll() {
        // Snapshot first: kill() re-enters via forgetTween and mutates the set.
        const all = [];
        this.tweens.forEach((tween) => all.push(tween));
        for (let i = 0; i < all.length; i++) {
            all[i].kill();
        }
        this.tweens.clear();
    }
    /**
     * Kills every tween and synchronously restores every touched channel to its
     * authored value, then forgets the snapshots (the next animation re-captures
     * from the live target — recorded baselines are a cache, and this is the
     * cache invalidation).
     */
    revert() {
        this.killAll();
        this.rests.forEach((channels) => {
            channels.forEach((entry) => {
                entry.binding.write(entry.value);
            });
        });
        this.rests.clear();
    }
    /** Kills tweens and forgets snapshots WITHOUT writing — for teardown paths. */
    release() {
        this.killAll();
        this.rests.clear();
    }
}
exports.MotionScope = MotionScope;
MotionScope.scopes = new Map();
//# sourceMappingURL=MotionScope.js.map