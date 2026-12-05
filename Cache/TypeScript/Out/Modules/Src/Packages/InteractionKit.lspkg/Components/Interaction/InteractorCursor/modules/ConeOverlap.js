"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConeOverlap = exports.DebugCalculationState = exports.SMALL_SPHERE_RADIUS_THRESHOLD = exports.PROXIMITY_NEAR_ZONE_FACTOR = exports.PROXIMITY_HOT_ZONE_FACTOR = exports.PLANE_BLEND_ZONE_WIDTH = exports.PLANE_SLOW_ZONE_DISTANCE = exports.DOMINANCE_FADE_WIDTH = exports.DOMINANCE_RADIUS = exports.GEOMETRY_EPSILON = exports.SCORE_DIVISOR_EPSILON = exports.MIN_LENGTH_THRESHOLD = exports.HIDE_ALPHA_THRESHOLD = exports.ALPHA_FADE_DISTANCE = exports.PLANE_FADE_HOTSPOT_RADIUS = exports.INTERACTABLE_FADE_HOTSPOT_RADIUS = exports.INV_CONE_RADIUS = exports.CONE_RADIUS = void 0;
const Interactor_1 = require("../../../../Core/Interactor/Interactor");
const ColliderUtils_1 = require("../../../../Utils/ColliderUtils");
const Interactable_1 = require("../../Interactable/Interactable");
exports.CONE_RADIUS = 220.0;
exports.INV_CONE_RADIUS = 1.0 / exports.CONE_RADIUS;
exports.INTERACTABLE_FADE_HOTSPOT_RADIUS = 25.0;
exports.PLANE_FADE_HOTSPOT_RADIUS = 0.0;
exports.ALPHA_FADE_DISTANCE = 50.0;
exports.HIDE_ALPHA_THRESHOLD = 0.05;
exports.MIN_LENGTH_THRESHOLD = 1e-6;
exports.SCORE_DIVISOR_EPSILON = 1e-3;
exports.GEOMETRY_EPSILON = 1e-4;
exports.DOMINANCE_RADIUS = 1.0;
exports.DOMINANCE_FADE_WIDTH = 20.0;
exports.PLANE_SLOW_ZONE_DISTANCE = 10.0;
exports.PLANE_BLEND_ZONE_WIDTH = 5.0;
exports.PROXIMITY_HOT_ZONE_FACTOR = 2.0;
exports.PROXIMITY_NEAR_ZONE_FACTOR = 1.0;
exports.SMALL_SPHERE_RADIUS_THRESHOLD = 2.0;
const CONE_OVERLAP_CHUNK_FACTOR = 0.5;
var DebugCalculationState;
(function (DebugCalculationState) {
    DebugCalculationState[DebugCalculationState["None"] = 0] = "None";
    DebugCalculationState[DebugCalculationState["Cheap"] = 1] = "Cheap";
    DebugCalculationState[DebugCalculationState["Blended"] = 2] = "Blended";
    DebugCalculationState[DebugCalculationState["Expensive"] = 3] = "Expensive";
})(DebugCalculationState || (exports.DebugCalculationState = DebugCalculationState = {}));
/**
 * Owns the per-frame "what's in our cone" pass — cone overlap scan, plane caches,
 * and eligibility processing. Holds the canonical overlapping-target lists that
 * downstream scoring/blending consume.
 */
class ConeOverlap {
    constructor(interactionManager, updateDispatcher) {
        this.interactionManager = interactionManager;
        this.updateDispatcher = updateDispatcher;
        this.overlappingInteractableEntries = [];
        this.overlappingPlaneEntries = [];
        this.cachedPlanes = [];
        this.planeCacheValid = false;
        this.planeEnabledResults = [];
        this.planeEligibleResults = [];
        this.planeTransformResults = [];
        this.coneInteractables = [];
        this.coneInteractablesIndex = 0;
        this.eligibilityProcessingList = [];
        this.eligibilityProcessingIndex = 0;
        // Scratch vector used inside getPlaneWorldOriginAndAxes / isPlaneInCone
        this._scratchA = new vec3(0, 0, 0);
        this._scratchD = new vec3(0, 0, 0);
        this._scratchE = new vec3(0, 0, 0);
        this._planeOffsetScratch = new vec3(0, 0, 0);
        this._planeSizeScratch = new vec2(0, 0);
    }
    /**
     * Rebuilds cachedPlanes, planeEnabledResults, planeEligibleResults, and planeTransformResults
     * from the current scene state. Called only on frames that need a full plane scan (non-triggering).
     * On triggering frames this is skipped and isPlaneEnabled/isPlaneEligible fall back to direct
     * bridge crossings for the single queried plane, avoiding the cost of iterating all planes.
     */
    refreshPlaneCaches() {
        this.cachedPlanes.length = 0;
        for (const p of this.interactionManager.interactionPlanes) {
            if (isNull(p) || isNull(p.sceneObject)) {
                continue;
            }
            this.cachedPlanes.push(p);
        }
        const planeCount = this.cachedPlanes.length;
        this.planeEnabledResults.length = planeCount;
        this.planeEligibleResults.length = planeCount;
        this.planeTransformResults.length = planeCount;
        for (let i = 0; i < planeCount; i++) {
            const p = this.cachedPlanes[i];
            const enabled = p.enabled && p.sceneObject.isEnabledInHierarchy;
            this.planeEnabledResults[i] = enabled;
            this.planeEligibleResults[i] = enabled && p.targetingVisual !== Interactable_1.TargetingVisual.None;
            this.planeTransformResults[i] = null;
        }
    }
    updateOverlappingPlanes(segmentStart, rayDir, rayLength) {
        const tanConeAngle = rayLength > exports.GEOMETRY_EPSILON ? exports.CONE_RADIUS / rayLength : 0.0;
        const currentFrame = this.updateDispatcher.frameCount;
        for (let i = 0; i < this.cachedPlanes.length; i++) {
            const plane = this.cachedPlanes[i];
            if (!this.isPlaneEligible(plane)) {
                continue;
            }
            if (this.isPlaneInCone(plane, segmentStart, rayDir, rayLength, tanConeAngle)) {
                const existingIdx = this.findOverlappingPlane(plane);
                if (existingIdx >= 0) {
                    this.overlappingPlaneEntries[existingIdx].data.lastSeenFrame = currentFrame;
                }
                else {
                    this.overlappingPlaneEntries.push({
                        plane,
                        data: {
                            score: 0,
                            targetT: 0,
                            radialDistance: Infinity,
                            positionalDistance: Infinity,
                            coneRadiusAtT: 0,
                            hotspotRadius: 0,
                            targetingVisual: Interactable_1.TargetingVisual.Cursor,
                            dominanceFactor: 0,
                            lastUpdated: 0,
                            lastSeenFrame: currentFrame,
                            isEligible: true
                        }
                    });
                }
            }
        }
        for (let i = this.overlappingPlaneEntries.length - 1; i >= 0; i--) {
            if (this.overlappingPlaneEntries[i].data.lastSeenFrame !== currentFrame) {
                this.removeOverlappingPlaneAt(i);
            }
        }
    }
    isPlaneInCone(plane, rayOrigin, rayDir, rayLength, tanConeAngle) {
        const { origin: planeCenter, halfWidth, halfHeight } = this.getPlaneWorldOriginAndAxes(plane);
        const planeRadiusSq = halfWidth * halfWidth + halfHeight * halfHeight;
        const vecToCenter = this._scratchE;
        vecToCenter.copyFrom(planeCenter);
        vecToCenter.subInPlace(rayOrigin);
        const toCenterDistSq = vecToCenter.dot(vecToCenter);
        const maxDim = Math.max(halfWidth, halfHeight);
        const planeRadiusUpperBound = maxDim * Math.SQRT2;
        const maxDistance = rayLength + planeRadiusUpperBound;
        if (toCenterDistSq > maxDistance * maxDistance) {
            return false;
        }
        const distanceAlongAxis = vecToCenter.dot(rayDir);
        if (distanceAlongAxis < -planeRadiusUpperBound || distanceAlongAxis > rayLength + planeRadiusUpperBound)
            return false;
        const coneRadiusAtPoint = distanceAlongAxis * tanConeAngle;
        const distanceToAxisSq = toCenterDistSq - distanceAlongAxis * distanceAlongAxis;
        if (distanceToAxisSq < coneRadiusAtPoint * coneRadiusAtPoint) {
            return true;
        }
        const planeRadius = Math.sqrt(planeRadiusSq);
        const minSeparationSq = coneRadiusAtPoint * coneRadiusAtPoint + 2 * coneRadiusAtPoint * planeRadius + planeRadiusSq;
        return distanceToAxisSq < minSeparationSq;
    }
    findOverlappingInteractable(interactable) {
        for (let i = 0; i < this.overlappingInteractableEntries.length; i++) {
            if (this.overlappingInteractableEntries[i].interactable === interactable)
                return i;
        }
        return -1;
    }
    removeOverlappingInteractableAt(index) {
        const entries = this.overlappingInteractableEntries;
        const last = entries.length - 1;
        if (index !== last) {
            entries[index] = entries[last];
        }
        entries.pop();
    }
    findOverlappingPlane(plane) {
        for (let i = 0; i < this.overlappingPlaneEntries.length; i++) {
            if (this.overlappingPlaneEntries[i].plane === plane)
                return i;
        }
        return -1;
    }
    removeOverlappingPlaneAt(index) {
        const entries = this.overlappingPlaneEntries;
        const last = entries.length - 1;
        if (index !== last) {
            entries[index] = entries[last];
        }
        entries.pop();
    }
    /**
     * Returns cached plane transform data (origin, axes, half-extents).
     * Offset is applied via in-place vec3 ops using scratch vectors to avoid allocations.
     */
    getPlaneWorldOriginAndAxes(plane) {
        if (this.planeCacheValid) {
            for (let i = 0; i < this.cachedPlanes.length; i++) {
                if (this.cachedPlanes[i] === plane) {
                    const cached = this.planeTransformResults[i];
                    if (cached)
                        return cached;
                    const result = this.computePlaneWorldOriginAndAxes(plane);
                    this.planeTransformResults[i] = result;
                    return result;
                }
            }
        }
        return this.computePlaneWorldOriginAndAxes(plane);
    }
    /**
     * Computes plane transform data (origin, axes, half-extents).
     * Offset is applied via in-place vec3 ops using scratch vectors to avoid allocations.
     */
    computePlaneWorldOriginAndAxes(plane) {
        const planeXform = plane.cachedTransform;
        const normal = planeXform.forward;
        const right = planeXform.right;
        const up = planeXform.up;
        const scale = planeXform.getWorldScale();
        const origin = planeXform.getWorldPosition();
        const offset = this._planeOffsetScratch;
        const planeSize = this._planeSizeScratch;
        plane.copyOffset(offset);
        plane.copyPlaneSize(planeSize);
        const s = this._scratchA;
        s.copyFrom(right);
        s.uniformScaleInPlace(offset.x * scale.x);
        origin.addInPlace(s);
        s.copyFrom(up);
        s.uniformScaleInPlace(offset.y * scale.y);
        origin.addInPlace(s);
        s.copyFrom(normal);
        s.uniformScaleInPlace(offset.z * scale.z);
        origin.addInPlace(s);
        const halfWidth = Math.max(0, planeSize.x * 0.5 * scale.x);
        const halfHeight = Math.max(0, planeSize.y * 0.5 * scale.y);
        return { origin: origin, normal, right, up, halfWidth, halfHeight };
    }
    isPlaneEnabled(plane) {
        if (plane === null || isNull(plane) || isNull(plane.sceneObject))
            return false;
        if (!this.planeCacheValid) {
            return plane.enabled && plane.sceneObject.isEnabledInHierarchy;
        }
        for (let i = 0; i < this.cachedPlanes.length; i++) {
            if (this.cachedPlanes[i] === plane)
                return this.planeEnabledResults[i];
        }
        return plane.enabled && plane.sceneObject.isEnabledInHierarchy;
    }
    isPlaneEligible(plane) {
        if (plane === null || isNull(plane) || isNull(plane.sceneObject))
            return false;
        if (!this.planeCacheValid) {
            return plane.enabled && plane.sceneObject.isEnabledInHierarchy && plane.targetingVisual !== Interactable_1.TargetingVisual.None;
        }
        for (let i = 0; i < this.cachedPlanes.length; i++) {
            if (this.cachedPlanes[i] === plane)
                return this.planeEligibleResults[i];
        }
        return plane.enabled && plane.sceneObject.isEnabledInHierarchy && plane.targetingVisual !== Interactable_1.TargetingVisual.None;
    }
    isInteractableEligible(interactable) {
        if (isNull(interactable) ||
            !interactable ||
            isNull(interactable.sceneObject) ||
            !interactable.enabled ||
            interactable.targetingVisual === Interactable_1.TargetingVisual.None ||
            (interactable.targetingMode & Interactor_1.TargetingMode.Indirect) === 0 ||
            !interactable.sceneObject.isEnabledInHierarchy) {
            return false;
        }
        const parentPlane = this.interactionManager.getParentPlane(interactable);
        if (parentPlane) {
            if (!interactable.ignoreInteractionPlane && this.isPlaneEnabled(parentPlane)) {
                return false;
            }
        }
        return true;
    }
    updateEligibilityCache() {
        if (this.eligibilityProcessingList.length === 0 && this.overlappingInteractableEntries.length > 0) {
            this.eligibilityProcessingList.length = 0;
            for (let i = 0; i < this.overlappingInteractableEntries.length; i++) {
                this.eligibilityProcessingList.push(this.overlappingInteractableEntries[i].interactable);
            }
            this.eligibilityProcessingIndex = 0;
        }
        const eligibleCount = this.eligibilityProcessingList.length;
        if (eligibleCount === 0) {
            this.eligibilityProcessingIndex = 0;
            return;
        }
        if (this.eligibilityProcessingIndex >= eligibleCount) {
            this.eligibilityProcessingIndex = 0;
        }
        const chunkSize = Math.max(1, Math.floor(Math.sqrt(eligibleCount)));
        for (let i = 0; i < chunkSize; i++) {
            if (this.eligibilityProcessingIndex >= this.eligibilityProcessingList.length) {
                break;
            }
            const interactable = this.eligibilityProcessingList[this.eligibilityProcessingIndex];
            const idx = this.findOverlappingInteractable(interactable);
            if (idx >= 0) {
                this.overlappingInteractableEntries[idx].data.isEligible = this.isInteractableEligible(interactable);
                this.eligibilityProcessingIndex++;
            }
            else {
                const lastIndex = this.eligibilityProcessingList.length - 1;
                this.eligibilityProcessingList[this.eligibilityProcessingIndex] = this.eligibilityProcessingList[lastIndex];
                this.eligibilityProcessingList.pop();
            }
        }
    }
    updateConeOverlap(rayStart, rayDir, rayLength) {
        if (this.coneInteractablesIndex === 0) {
            const interactablesSet = this.interactionManager.interactables;
            const setSize = interactablesSet.size;
            if (this.coneInteractables.length !== setSize) {
                this.coneInteractables.length = setSize;
            }
            let idx = 0;
            for (const interactable of interactablesSet) {
                this.coneInteractables[idx++] = interactable;
            }
        }
        const totalCount = this.coneInteractables.length;
        const frameCount = this.updateDispatcher.frameCount;
        const coneScale = rayLength > exports.GEOMETRY_EPSILON ? exports.CONE_RADIUS / rayLength : 0.0;
        const chunkSize = Math.max(1, Math.floor(Math.sqrt(totalCount) * CONE_OVERLAP_CHUNK_FACTOR));
        let processedCount = 0;
        while (processedCount < chunkSize && this.coneInteractablesIndex < totalCount) {
            const interactable = this.coneInteractables[this.coneInteractablesIndex];
            this.coneInteractablesIndex++;
            processedCount++;
            const existingIdx = this.findOverlappingInteractable(interactable);
            if (isNull(interactable) || isNull(interactable.sceneObject) || !interactable.enabled) {
                if (existingIdx >= 0)
                    this.removeOverlappingInteractableAt(existingIdx);
                continue;
            }
            const collider = interactable.colliders && interactable.colliders.length > 0 ? interactable.colliders[0] : null;
            if (isNull(collider)) {
                if (existingIdx >= 0)
                    this.removeOverlappingInteractableAt(existingIdx);
                continue;
            }
            const sphere = ColliderUtils_1.ColliderUtils.getColliderWorldBoundingSphere(collider);
            if (!sphere) {
                if (existingIdx >= 0)
                    this.removeOverlappingInteractableAt(existingIdx);
                continue;
            }
            const center = sphere.center;
            const radius = sphere.radius;
            const toCenter = this._scratchD;
            toCenter.copyFrom(center);
            toCenter.subInPlace(rayStart);
            const distSq = toCenter.dot(toCenter);
            const actualBroadPhaseThres = rayLength + radius;
            const actualBroadPhaseThresSq = actualBroadPhaseThres * actualBroadPhaseThres;
            if (distSq > actualBroadPhaseThresSq) {
                if (existingIdx >= 0)
                    this.removeOverlappingInteractableAt(existingIdx);
                continue;
            }
            const distOnAxis = toCenter.dot(rayDir);
            if (distOnAxis < -radius || distOnAxis > rayLength + radius) {
                if (existingIdx >= 0)
                    this.removeOverlappingInteractableAt(existingIdx);
                continue;
            }
            const coneRadiusAtDepth = distOnAxis * coneScale;
            const perpDistSq = distSq - distOnAxis * distOnAxis;
            const maxDist = coneRadiusAtDepth + radius;
            if (perpDistSq < maxDist * maxDist) {
                if (!interactable.sceneObject.isEnabledInHierarchy) {
                    if (existingIdx >= 0)
                        this.removeOverlappingInteractableAt(existingIdx);
                    continue;
                }
                if (existingIdx >= 0) {
                    this.overlappingInteractableEntries[existingIdx].data.lastSeenFrame = frameCount;
                }
                else {
                    this.overlappingInteractableEntries.push({
                        interactable,
                        data: {
                            score: 0,
                            targetT: 0,
                            radialDistance: Infinity,
                            positionalDistance: Infinity,
                            coneRadiusAtT: 0,
                            hotspotRadius: 0,
                            targetingVisual: Interactable_1.TargetingVisual.Cursor,
                            dominanceFactor: 0,
                            lastUpdated: 0,
                            lastSeenFrame: frameCount,
                            isEligible: false
                        }
                    });
                    this.eligibilityProcessingList.push(interactable);
                }
            }
            else {
                if (existingIdx >= 0)
                    this.removeOverlappingInteractableAt(existingIdx);
            }
        }
        if (this.coneInteractablesIndex >= totalCount) {
            this.coneInteractablesIndex = 0;
        }
    }
}
exports.ConeOverlap = ConeOverlap;
//# sourceMappingURL=ConeOverlap.js.map