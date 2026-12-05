"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const InteractionManager_1 = require("../../Core/InteractionManager/InteractionManager");
const WorldCameraFinderProvider_1 = require("../CameraProvider/WorldCameraFinderProvider");
function hasLiveCollider(hit) {
    return hit.collider !== null && !isNull(hit.collider);
}
/**
 * Base class for all target providers
 */
class TargetProvider {
    constructor() {
        this.camera = WorldCameraFinderProvider_1.default.getInstance();
        this.interactionManager = InteractionManager_1.InteractionManager.getInstance();
        this._currentInteractableHitInfo = null;
        this._currentInteractableSet = new Set();
        // Cached bound function to avoid per-call .bind() allocation in getInteractableHitFromRayCast
        this.boundGetInteractableByCollider = this.interactionManager.getInteractableByCollider.bind(this.interactionManager);
    }
    /**
     * @returns the hit information {@link InteractableHitInfo} for the current interactable or null if there was no hit
     */
    get currentInteractableHitInfo() {
        return this._currentInteractableHitInfo;
    }
    /**
     * Set the _currentInteractableHitInfo to null, used when an Interactable is deleted from Lens Studio, to keep state in sync
     */
    clearCurrentInteractableHitInfo() {
        this._currentInteractableHitInfo = null;
        this._currentInteractableSet.clear();
    }
    /**
     * @returns whether the provider has found a target or not
     */
    hasTarget() {
        return this._currentInteractableHitInfo !== null;
    }
    /**
     * @returns whether the TargetProvider is intersecting with the Interactable
     */
    isHoveringInteractable(interactable) {
        return this._currentInteractableSet.has(interactable);
    }
    get currentInteractableSet() {
        return this._currentInteractableSet;
    }
    updateCurrentInteractableSet(hits) {
        this._currentInteractableSet.clear();
        for (const hit of hits) {
            if (!hasLiveCollider(hit)) {
                continue;
            }
            const interactable = this.interactionManager.getInteractableByCollider(hit.collider);
            if (interactable !== null && (interactable.targetingMode & this.targetingMode) !== 0) {
                this._currentInteractableSet.add(interactable);
            }
        }
    }
    deleteFromCurrentInteractableSet(interactable) {
        if (interactable !== null) {
            this._currentInteractableSet.delete(interactable);
        }
    }
    /**
     * @param hits - deferred interaction-query hits
     * @param targetingMode  - targeting mode used to filter hits
     * @param getInteractableByCollider - function that is used to get the interactable associated to the collider
     * (to enable the method to be static)
     * @param offset - offset value that defines if the raycast was offset from the start point
     * @param camera - camera used to verify FoV
     * @param allowOutOfFovInteraction - whether interactions that are out of the camera's field of view are allowed
     * @returns the hit corresponding to the target from the list of hits
     */
    static getInteractableHitFromRayCast(hits, targetingMode, getInteractableByCollider, offset = 0, camera = null, allowOutOfFovInteraction = false) {
        // Pass 1: collect qualifying (interactable, hit) candidates only. The full InteractableHitInfo — incl. the
        // costly getInvertedWorldTransform + multiplyPoint — is built for the winner in pass 2, not for every hit.
        const candidates = [];
        for (const hit of hits) {
            if (!hasLiveCollider(hit)) {
                continue;
            }
            if (!allowOutOfFovInteraction && camera !== null && !camera.inFoV(hit.position)) {
                continue;
            }
            const interactable = getInteractableByCollider(hit.collider);
            if (interactable !== null && (interactable.targetingMode & targetingMode) !== 0) {
                candidates.push({ interactable, hit });
            }
        }
        // Pass 2: pick the nearest, most-deeply-nested candidate, then build the hit-info for it alone.
        const winner = TargetProvider.getNearestDeeplyNestedCandidate(candidates);
        if (winner === null) {
            return null;
        }
        return {
            interactable: winner.interactable,
            localHitPosition: winner.interactable.sceneObject
                .getTransform()
                .getInvertedWorldTransform()
                .multiplyPoint(winner.hit.position),
            hit: {
                collider: winner.hit.collider,
                distance: winner.hit.distance + offset,
                normal: winner.hit.normal,
                position: winner.hit.position,
                t: winner.hit.t,
                triangle: winner.hit.triangle
            },
            targetMode: targetingMode
        };
    }
    /**
     * Selects the winning candidate (nearest by targetingPriority, then distance, then most deeply nested) from
     * raw (interactable, hit) pairs, so no per-hit InteractableHitInfo is allocated.
     */
    static getNearestDeeplyNestedCandidate(candidates) {
        candidates.sort((a, b) => {
            const priorityDiff = (b.interactable.targetingPriority ?? 0) - (a.interactable.targetingPriority ?? 0);
            if (priorityDiff !== 0) {
                return priorityDiff;
            }
            return a.hit.distance - b.hit.distance;
        });
        let winner = null;
        for (const candidate of candidates) {
            // Strict descendant only: a mesh's back face is a second hit on the same SceneObject, and it sorts last.
            if (winner === null || candidate.interactable.sceneObject.isDescendantOf(winner.interactable.sceneObject)) {
                winner = candidate;
            }
        }
        return winner;
    }
    /**
     * The nearest deeply nested interactable, is the latest descendant of a list of
     * interactables, when they are ordered by distance.
     * @param hitInfos - list of hits
     * @returns - the most deeply nested interactable of the nearest interactable
     */
    static getNearestDeeplyNestedInteractable(hitInfos) {
        hitInfos.sort((hitA, hitB) => {
            const priorityDiff = (hitB.interactable.targetingPriority ?? 0) - (hitA.interactable.targetingPriority ?? 0);
            if (priorityDiff !== 0) {
                return priorityDiff;
            }
            return hitA.hit.distance - hitB.hit.distance;
        });
        let targetHitInfo = null;
        for (const currentHitInfo of hitInfos) {
            // Strict descendant only: a mesh's back face is a second hit on the same SceneObject, and it sorts last.
            if (targetHitInfo === null ||
                currentHitInfo.interactable.sceneObject.isDescendantOf(targetHitInfo.interactable.sceneObject)) {
                targetHitInfo = currentHitInfo;
            }
        }
        return targetHitInfo;
    }
    getInteractableHitFromRayCast(hits, offset = 0, allowOutOfFovInteraction = false) {
        return TargetProvider.getInteractableHitFromRayCast(hits, this.targetingMode, this.boundGetInteractableByCollider, offset, this.camera, allowOutOfFovInteraction);
    }
}
exports.default = TargetProvider;
//# sourceMappingURL=TargetProvider.js.map