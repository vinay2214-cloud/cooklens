"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TargetProvider_1 = require("../../Providers/TargetProvider/TargetProvider");
const InteractionQuery_1 = require("../SpecsInteraction/InteractionQuery");
const InteractionRuntime_1 = require("../SpecsInteraction/InteractionRuntime");
const Interactor_1 = require("./Interactor");
/**
 * This class provides indirect targeting functionality using raycasting. It extends the TargetProvider class and uses a configuration object for initialization.
 */
class IndirectTargetProvider extends TargetProvider_1.default {
    constructor(interactor, config, query = (0, InteractionQuery_1.createInteractionQuery)((0, InteractionRuntime_1.interactionRuntime)().getRuntimeProfile())) {
        super();
        this.interactor = interactor;
        this.config = config;
        this.query = query;
        this.targetingMode = Interactor_1.TargetingMode.Indirect;
        this.raySnapshot = { locus: vec3.zero(), direction: vec3.zero() };
        this.currentRay = null;
        this.destroyed = false;
        // Both query backends resolve before the next Update. The shared callback can therefore reject
        // every result queued before reset without allocating a closure for each cast.
        this.castState = { generation: 0, pendingGeneration: -1 };
        this._drawDebug = this.interactor.drawDebug;
        this.onRayCast = (hits) => {
            if (this.destroyed || this.castState.pendingGeneration !== this.castState.generation) {
                return;
            }
            this.updateCurrentInteractableSet(hits);
            this.updateTargetedItem(this.getInteractableHitFromRayCast(hits));
        };
        this._drawDebug = this.interactor.drawDebug;
        this.query.setDebug(this._drawDebug);
    }
    get startPoint() {
        return this.currentRay?.locus ?? vec3.zero();
    }
    get endPoint() {
        return this.startPoint.add(this.direction.uniformScale(this.config.maxRayDistance));
    }
    get direction() {
        return this.currentRay?.direction ?? vec3.zero();
    }
    get maxRayDistance() {
        return this.config.maxRayDistance;
    }
    set maxRayDistance(value) {
        this.config.maxRayDistance = value;
    }
    set drawDebug(debug) {
        this._drawDebug = debug;
        this.query.setDebug(debug);
    }
    get drawDebug() {
        return this._drawDebug;
    }
    /**
     * Can be used to reset inner states
     * Should be called when the hand is not tracked or targeting is blocked
     */
    reset() {
        this.castState.generation++;
        this.currentRay = null;
        this.config.rayProvider.reset();
        this.clearCurrentInteractableHitInfo();
    }
    /** @inheritdoc */
    update() {
        if (this.destroyed) {
            return;
        }
        if (!this.config.rayProvider.isAvailable()) {
            this.reset();
            return;
        }
        const ray = this.config.rayProvider.getRaycastInfo();
        if (ray !== null) {
            this.raySnapshot.locus.copyFrom(ray.locus);
            this.raySnapshot.direction.copyFrom(ray.direction);
            this.currentRay = this.raySnapshot;
            this.indirectRayCast(this.raySnapshot);
        }
        else {
            this.currentRay = null;
        }
    }
    /** @inheritdoc */
    destroy() {
        if (this.destroyed) {
            return;
        }
        this.destroyed = true;
        this.currentRay = null;
        this.query.destroy();
    }
    /**
     * Uses a ray cast to detect items in the direct path
     */
    indirectRayCast(ray) {
        const end = ray.direction.uniformScale(this.config.maxRayDistance);
        end.addInPlace(ray.locus);
        // Query backends may use different result ordering, so the generic selector applies IK's
        // priority and distance rules. Both backends deliver in the same deferred window.
        this.castState.pendingGeneration = this.castState.generation;
        this.query.rayCastAll(ray.locus, end, this.onRayCast);
    }
    updateTargetedItem(hitInfo) {
        /*
         * We check if the new target is the same, we always update the hit data with the new
         * value
         */
        if (hitInfo !== null &&
            this.currentInteractableHitInfo !== null &&
            this.currentInteractableHitInfo.interactable === hitInfo.interactable) {
            this.currentInteractableHitInfo.hit = hitInfo.hit;
        }
        // If we shouldn't update the target, we return early
        if (this.config.shouldPreventTargetUpdate()) {
            return;
        }
        this._currentInteractableHitInfo = hitInfo;
    }
}
exports.default = IndirectTargetProvider;
//# sourceMappingURL=IndirectTargetProvider.js.map