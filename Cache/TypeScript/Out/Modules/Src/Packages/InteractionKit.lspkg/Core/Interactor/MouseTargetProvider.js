"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TargetProvider_1 = require("../../Providers/TargetProvider/TargetProvider");
const InteractionQuery_1 = require("../SpecsInteraction/InteractionQuery");
const InteractionRuntime_1 = require("../SpecsInteraction/InteractionRuntime");
const Interactor_1 = require("./Interactor");
/**
 * Target provider for MouseInteractor. Can target all Interactables regardless of their targetingMode.
 */
class MouseTargetProvider extends TargetProvider_1.default {
    constructor(interactor, config, query = (0, InteractionQuery_1.createInteractionQuery)((0, InteractionRuntime_1.interactionRuntime)().getRuntimeProfile())) {
        super();
        this.interactor = interactor;
        this.config = config;
        this.query = query;
        this.targetingMode = Interactor_1.TargetingMode.Indirect | Interactor_1.TargetingMode.Direct | Interactor_1.TargetingMode.Poke;
        this.raySnapshot = { locus: vec3.zero(), direction: vec3.zero() };
        this.currentRay = null;
        this.destroyed = false;
        this._drawDebug = this.interactor.drawDebug;
        this.onRayCast = (hits) => {
            if (this.destroyed) {
                return;
            }
            this.updateCurrentInteractableSet(hits);
            const hitInfo = this.getInteractableHitFromRayCast(hits);
            this.updateTargetedItem(hitInfo);
        };
        this._drawDebug = this.interactor.drawDebug;
        this.query.setDebug(this._drawDebug);
    }
    /**
     * @inheritdoc
     */
    get startPoint() {
        return this.currentRay?.locus ?? vec3.zero();
    }
    /**
     * @inheritdoc
     */
    get endPoint() {
        return this.startPoint.add(this.direction.uniformScale(this.config.maxRayDistance));
    }
    /**
     * Returns the direction the mouse ray is pointing toward.
     */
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
        this.currentRay = null;
        this.config.rayProvider.reset();
    }
    /** @inheritdoc */
    update() {
        if (this.destroyed) {
            return;
        }
        if (!this.config.rayProvider.isAvailable()) {
            this.reset();
            this.updateTargetedItem(null);
            return;
        }
        const ray = this.config.rayProvider.getRaycastInfo();
        if (ray !== null) {
            this.raySnapshot.locus.copyFrom(ray.locus);
            this.raySnapshot.direction.copyFrom(ray.direction);
            this.currentRay = this.raySnapshot;
            this.mouseRayCast(this.raySnapshot);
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
    mouseRayCast(ray) {
        // The generic selector applies IK's priority and distance rules regardless of backend order.
        this.query.rayCastAll(ray.locus, this.endPoint, this.onRayCast);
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
exports.default = MouseTargetProvider;
//# sourceMappingURL=MouseTargetProvider.js.map