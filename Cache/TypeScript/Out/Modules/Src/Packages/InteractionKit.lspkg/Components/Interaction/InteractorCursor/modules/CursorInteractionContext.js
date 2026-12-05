"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CursorInteractionContext = void 0;
/**
 * Holds short-lived state shared across CursorViewModel state-machine handlers:
 * the currently manipulated interactable and its locked-in local-space hit point.
 */
class CursorInteractionContext {
    constructor() {
        this.manipulationInteractable = null;
        this.manipulationHitLocal = null;
    }
    get manipulatedInteractable() {
        return this.manipulationInteractable;
    }
    startManipulation(directHit) {
        const interactable = directHit.interactable;
        if (isNull(interactable) || isNull(interactable.sceneObject)) {
            this.endManipulation();
            return;
        }
        const t = interactable.sceneObject.getTransform();
        this.manipulationInteractable = interactable;
        this.manipulationHitLocal = t.getWorldTransform().inverse().multiplyPoint(directHit.position);
    }
    endManipulation() {
        this.manipulationInteractable = null;
        this.manipulationHitLocal = null;
    }
    updateManipulation() {
        const interactable = this.manipulationInteractable;
        if (interactable === null || this.manipulationHitLocal === null) {
            return null;
        }
        if (isNull(interactable) || isNull(interactable.sceneObject)) {
            this.endManipulation();
            return null;
        }
        const t = interactable.sceneObject.getTransform();
        return t.getWorldTransform().multiplyPoint(this.manipulationHitLocal);
    }
}
exports.CursorInteractionContext = CursorInteractionContext;
//# sourceMappingURL=CursorInteractionContext.js.map