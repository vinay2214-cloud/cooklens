"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OverlapTracker = void 0;
/** @internal Membership bookkeeping shared by IK's proximity consumers. */
class OverlapTracker {
    constructor(source) {
        this.source = source;
        // Parallel arrays: ids[i] is the membership id, colliders[i] its collider, and overlaps[i] its
        // corresponding overlap.
        // Order is not preserved (exit uses swap-remove) — irrelevant for a membership set.
        this.ids = [];
        this.colliders = [];
        this.overlaps = [];
        // Arrow fields preserve `this` when registered directly as event callbacks.
        this.onEnter = (entered) => {
            for (let i = 0; i < entered.length; i++) {
                const overlap = entered[i];
                const collider = overlap.collider;
                if (collider === null || isNull(collider)) {
                    continue;
                }
                if (this.indexOfId(overlap.id) !== -1) {
                    continue; // duplicate-id enter: protocol violation; ignoring avoids a ghost member
                }
                this.ids.push(overlap.id);
                this.colliders.push(collider);
                this.overlaps.push(overlap);
            }
        };
        this.onExit = (exited) => {
            for (let i = 0; i < exited.length; i++) {
                this.removeAt(this.indexOfId(exited[i].id));
            }
        };
        this.unsubscribeEnter = source.onEnter.add(this.onEnter);
        this.unsubscribeExit = source.onExit.add(this.onExit);
    }
    indexOfId(id) {
        const ids = this.ids;
        for (let i = 0; i < ids.length; i++) {
            if (ids[i] === id) {
                return i;
            }
        }
        return -1;
    }
    removeAt(index) {
        if (index === -1) {
            return;
        }
        const last = this.ids.length - 1;
        this.ids[index] = this.ids[last];
        this.colliders[index] = this.colliders[last];
        this.overlaps[index] = this.overlaps[last];
        this.ids.length = last;
        this.colliders.length = last;
        this.overlaps.length = last;
    }
    /**
     * The colliders currently inside the probe's volume. Shared, tracker-owned buffer: do NOT
     * mutate or retain it; the call is allocation-free and returns the same array instance every
     * frame. Copy it if you need a stable, owned snapshot.
     */
    getColliders() {
        return this.colliders;
    }
    /**
     * The overlaps currently inside the source's volume, aligned with
     * {@link getColliders}. Same shared-buffer contract. On a `trackDistances` probe each overlap's
     * `distance` refreshes in place once per frame, so polling here reads this frame's value with no
     * allocation.
     */
    getOverlaps() {
        return this.overlaps;
    }
    /** Number of colliders currently inside the probe's volume. */
    get count() {
        return this.colliders.length;
    }
    /** Stops the underlying source and clears tracked membership. */
    destroy() {
        this.unsubscribeEnter();
        this.unsubscribeExit();
        this.source.destroy();
        this.ids.length = 0;
        this.colliders.length = 0;
        this.overlaps.length = 0;
    }
}
exports.OverlapTracker = OverlapTracker;
//# sourceMappingURL=OverlapTracker.js.map