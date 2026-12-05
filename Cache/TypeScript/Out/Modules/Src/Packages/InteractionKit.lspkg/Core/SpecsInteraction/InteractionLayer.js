"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InteractionLayer = void 0;
/**
 * Layer number used when registering Interactable colliders with SpecsInteractionModule and when
 * issuing casts or overlap probes. A query matches a collider when their LayerSets share a layer.
 *
 * SIK reserves numbers 0-15 for its own layers. Numbers 16-63 remain available for Lens code.
 *
 * SIK-registered {@link Interactable} components use layer 0.
 *
 * @internal
 */
const INTERACTABLE_OWNED_LAYER = 0;
let interactableOwned;
/**
 * Cached LayerSet for SIK-owned Interactable colliders. Construction is lazy because LayerSet
 * becomes available when the Lens runtime initializes, after TypeScript modules may already have
 * been evaluated.
 *
 * @internal
 */
exports.InteractionLayer = {
    get InteractableOwned() {
        if (interactableOwned === undefined) {
            interactableOwned = LayerSet.fromNumber(INTERACTABLE_OWNED_LAYER);
        }
        return interactableOwned;
    }
};
//# sourceMappingURL=InteractionLayer.js.map