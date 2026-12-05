"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HandFieldReadback = void 0;
const InteractorRegistry_1 = require("./InteractorRegistry");
/**
 * Per-hand read-back over the SpecsInteractionModule interactor handle: the source of truth for
 * field state and engaged plane.
 *
 * SpecsInteractionModule `fieldState` is the displayed mode: the module resolves
 * zone membership, hysteresis, and exit debounce internally, keeps publishing the old mode
 * through a transition's fade-out, and flips exactly when its rendered visuals switch. Consumers
 * can therefore treat every observed mode change as taking effect immediately — no SIK-side
 * transition smoothing is needed or correct on top of it.
 *
 * Likewise `engagedPlane` already embeds the module's transition and debounce holds: during a
 * fade-out away from a plane it keeps reporting the held plane, so plane-relative reads stay
 * stable without caller-side caching.
 *
 * Reads while the hand is not in the roster return inert defaults: FarField and no plane.
 *
 * @internal
 */
class HandFieldReadback {
    constructor(hand, planeLookup, registry = (0, InteractorRegistry_1.interactorRegistry)()) {
        this.hand = hand;
        this.planeLookup = planeLookup;
        this.registry = registry;
        // Reused result object — snapshot() is a per-frame hot path and must not allocate.
        this._snapshot = { state: SpecsInteractionModule.FieldState.FarField, plane: null };
    }
    /**
     * One coherent read of this hand's field state. `fieldState` is global across concurrent
     * Lenses, while `engagedPlane` is visible only to the Lens that registered that plane. The two
     * values therefore remain independent: a foreign engagement preserves its non-FarField state
     * and resolves the local plane to null.
     *
     * Returns a reused object — read the fields, don't retain the reference.
     */
    snapshot() {
        const snap = this._snapshot;
        const handle = this.moduleInteractor();
        if (handle === null) {
            snap.state = SpecsInteractionModule.FieldState.FarField;
            snap.plane = null;
            return snap;
        }
        let plane = null;
        const host = handle.engagedPlane;
        if (host !== null && host !== undefined && !isNull(host)) {
            plane = this.planeLookup(host);
        }
        snap.state = handle.fieldState;
        snap.plane = plane;
        return snap;
    }
    moduleInteractor() {
        return this.registry.interactorFor(this.hand);
    }
}
exports.HandFieldReadback = HandFieldReadback;
//# sourceMappingURL=HandFieldReadback.js.map