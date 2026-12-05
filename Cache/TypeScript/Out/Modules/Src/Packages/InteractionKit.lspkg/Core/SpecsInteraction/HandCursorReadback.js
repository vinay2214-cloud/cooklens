"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HandCursorReadback = void 0;
const InteractorRegistry_1 = require("./InteractorRegistry");
/**
 * Copies one hand's SpecsInteractionModule cursor and targeting ray into owned, reused storage.
 * Module wrappers are refreshed in place on every read, so consumers must not retain their
 * vectors directly. Call {@link refresh} from the visual's LateUpdate path to consume the
 * freshest client snapshot available to that script phase.
 *
 * @internal
 */
class HandCursorReadback {
    constructor(hand, registry = (0, InteractorRegistry_1.interactorRegistry)()) {
        this.hand = hand;
        this.registry = registry;
        this.snapshot = {
            cursor: { position: vec3.zero(), opacity: 0, isTracked: false },
            ray: {
                origin: vec3.zero(),
                isTracked: false
            }
        };
    }
    /**
     * Refreshes and returns the same snapshot object. Cursor state is always refreshed because it
     * backs SIK's cursor APIs and visibility events. Targeting-ray state is fetched only when the
     * caller will render a ray; otherwise the reused ray snapshot is cleared.
     */
    refresh(includeRay) {
        const interactor = this.registry.interactorFor(this.hand);
        if (interactor === null) {
            this.clearCursor();
            this.clearRay();
            return this.snapshot;
        }
        const cursor = interactor.getCursor();
        if (cursor === null || cursor === undefined || !cursor.isTracked) {
            this.clearCursor();
            this.clearRay();
            return this.snapshot;
        }
        const cursorPosition = this.snapshot.cursor.position;
        const moduleCursorPosition = cursor.position;
        cursorPosition.copyFrom(moduleCursorPosition);
        this.snapshot.cursor.opacity = cursor.opacity;
        this.snapshot.cursor.isTracked = true;
        if (!includeRay) {
            this.clearRay();
            return this.snapshot;
        }
        const ray = interactor.getTargetingRay();
        if (ray === null || ray === undefined || !ray.isTracked) {
            this.clearRay();
            return this.snapshot;
        }
        const rayOrigin = this.snapshot.ray.origin;
        const moduleRayOrigin = ray.origin;
        rayOrigin.copyFrom(moduleRayOrigin);
        this.snapshot.ray.isTracked = true;
        return this.snapshot;
    }
    clearCursor() {
        const cursor = this.snapshot.cursor;
        if (cursor.isTracked) {
            cursor.position.fill(0);
        }
        cursor.opacity = 0;
        cursor.isTracked = false;
    }
    clearRay() {
        const ray = this.snapshot.ray;
        if (ray.isTracked) {
            ray.origin.fill(0);
        }
        ray.isTracked = false;
    }
}
exports.HandCursorReadback = HandCursorReadback;
//# sourceMappingURL=HandCursorReadback.js.map