"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DepthSmoother = void 0;
const mathUtils_1 = require("../../../../Utils/mathUtils");
const springAnimate_1 = require("../../../../Utils/springAnimate");
const ConeOverlap_1 = require("./ConeOverlap");
/**
 * Owns the depth-spring math for all three cursor paths (direct hit, fallback
 * blend, near-field poke).
 *
 * Spring state is a scalar `_depth` (distance along the active ray). Storing the
 * scalar rather than a world-space anchor avoids the coordinate-frame shift bug
 * that appeared when `indirectStart` animated during poke entry: the old design
 * re-projected the world-space anchor onto the new frame each frame, so a moving
 * origin caused `currentDepth` to jump even when the anchor hadn't moved in world
 * space.
 *
 * Null `_depth` means "snap on next evaluate" (replaces the old boolean
 * `snapNextFrame`). Use `requestSnap()` to arm a snap; `reset()` for a full
 * spring reset with snap armed.
 *
 * `lastResultPosition` is the world-space position of the most recent result,
 * copied from the internal `_result` vec3 each call. Callers that bypass the
 * smooth methods (trigger drag, manipulation, scrolldrag) should call
 * `keepDepthAt()` to keep `_depth` in sync so spring transitions are smooth on exit.
 */
class DepthSmoother {
    constructor(cone, interactionManager) {
        this.cone = cone;
        this.interactionManager = interactionManager;
        this.snappySpring = springAnimate_1.SpringAnimate1D.snappy(0.35);
        this.slowSpring = springAnimate_1.SpringAnimate1D.snappy(0.6);
        // null = snap on next evaluate; number = current spring depth along active ray.
        this._depth = null;
        // World-space position of the last smooth result. Stable copy — safe to hold across calls.
        this.lastResultPosition = vec3.zero();
        this._result = new vec3(0, 0, 0);
        this._scratch = new vec3(0, 0, 0);
    }
    // ----- Snap control --------------------------------------------------------
    /** Arms a one-shot snap: the next smooth call jumps directly to target depth. */
    requestSnap() {
        this._depth = null;
    }
    /** Full reset — zeros velocity, arms snap. Use on cursor hide. */
    reset() {
        this._depth = null;
        this.snappySpring.reset();
        this.slowSpring.reset();
    }
    /** True when a snap is armed (next evaluate will jump to target). */
    get isSnapping() {
        return this._depth === null;
    }
    /**
     * Keeps `_depth` in sync for paths that set `_cursorPosition` directly without
     * calling a smooth method (trigger drag, manipulation, scrolldrag). Call this
     * instead of the old `stableAnchorPoint = worldPos` pattern so that when the
     * path exits and a smooth method runs again, it starts from the correct depth
     * rather than snapping.
     */
    keepDepthAt(worldPos, rayOrigin, rayDir) {
        this._scratch.copyFrom(worldPos);
        this._scratch.subInPlace(rayOrigin);
        this._depth = this._scratch.dot(rayDir);
        this.lastResultPosition.copyFrom(worldPos);
    }
    // ----- Smooth methods ------------------------------------------------------
    /**
     * Direct-hit smoothing along the interactor ray. Plane-aware: blends the snappy
     * and slow springs based on world-space distance to the parent plane's surface.
     */
    smoothDirectHit(rayOrigin, rayDir, interactable, rawTargetPosition) {
        this._scratch.copyFrom(rawTargetPosition);
        this._scratch.subInPlace(rayOrigin);
        const targetDepth = this._scratch.dot(rayDir);
        let smoothedDepth;
        if (this._depth === null) {
            this.snappySpring.reset();
            this.slowSpring.reset();
            smoothedDepth = targetDepth;
        }
        else {
            const parentPlane = this.interactionManager.getParentPlane(interactable);
            if (this.cone.isPlaneEnabled(parentPlane) && !interactable.ignoreInteractionPlane) {
                const currentDepth = this._depth;
                const snappyDepth = this.snappySpring.evaluate(currentDepth, targetDepth);
                const slowDepth = this.slowSpring.evaluate(currentDepth, targetDepth);
                const { origin: planeOrigin, normal: planeNormal } = this.cone.getPlaneWorldOriginAndAxes(parentPlane);
                // lastResultPosition is the world-space anchor from the previous frame —
                // read it before _result is overwritten below.
                this._scratch.copyFrom(this.lastResultPosition);
                this._scratch.subInPlace(planeOrigin);
                const worldDistance = Math.abs(this._scratch.dot(planeNormal));
                const blendFactor = (0, mathUtils_1.smoothstep)(ConeOverlap_1.PLANE_SLOW_ZONE_DISTANCE + ConeOverlap_1.PLANE_BLEND_ZONE_WIDTH, ConeOverlap_1.PLANE_SLOW_ZONE_DISTANCE, worldDistance);
                smoothedDepth = snappyDepth * (1.0 - blendFactor) + slowDepth * blendFactor;
            }
            else {
                smoothedDepth = this.snappySpring.evaluate(this._depth, targetDepth);
            }
        }
        this._depth = smoothedDepth;
        this._result.copyFrom(rayDir);
        this._result.uniformScaleInPlace(smoothedDepth);
        this._result.addInPlace(rayOrigin);
        this.lastResultPosition.copyFrom(this._result);
        return this._result;
    }
    /**
     * Fallback (multi-target blend) smoothing. Arms a snap automatically when the
     * cursor becomes effectively invisible (overallAlpha ≤ HIDE_ALPHA_THRESHOLD) so
     * re-appearance snaps cleanly to the new hover depth.
     */
    smoothFallback(rayOrigin, rayVector, rayDir, targetT, overallAlpha) {
        // targetT is a blend parameter along rayVector; project to depth along rayDir.
        this._scratch.copyFrom(rayVector);
        this._scratch.uniformScaleInPlace(targetT);
        const targetDepth = this._scratch.dot(rayDir);
        if (overallAlpha <= ConeOverlap_1.HIDE_ALPHA_THRESHOLD) {
            this.snappySpring.reset();
            this._depth = null;
        }
        let smoothedDepth;
        if (this._depth === null) {
            this.snappySpring.reset();
            smoothedDepth = targetDepth;
        }
        else {
            smoothedDepth = this.snappySpring.evaluate(this._depth, targetDepth);
        }
        this._depth = smoothedDepth;
        this._result.copyFrom(rayDir);
        this._result.uniformScaleInPlace(smoothedDepth);
        this._result.addInPlace(rayOrigin);
        this.lastResultPosition.copyFrom(this._result);
        return this._result;
    }
    /**
     * Near-field smoothing — spring-smooths depth along the indirect ray toward the
     * latched poke contact point.
     *
     * `_depth` is a stored scalar advanced by the spring each frame. The smoother does not
     * re-project a world-space anchor when `indirectStart` moves, so lateral ray-origin motion
     * moves the cursor in world space without changing depth outside the spring's damping.
     */
    smoothNearField(indirectStart, indirectDir, targetHit) {
        this._scratch.copyFrom(targetHit);
        this._scratch.subInPlace(indirectStart);
        const targetDepth = this._scratch.dot(indirectDir);
        let smoothedDepth;
        if (this._depth === null) {
            this.snappySpring.reset();
            this.slowSpring.reset();
            smoothedDepth = targetDepth;
        }
        else {
            smoothedDepth = this.snappySpring.evaluate(this._depth, targetDepth);
        }
        this._depth = smoothedDepth;
        this._result.copyFrom(indirectDir);
        this._result.uniformScaleInPlace(smoothedDepth);
        this._result.addInPlace(indirectStart);
        this.lastResultPosition.copyFrom(this._result);
        return this._result;
    }
}
exports.DepthSmoother = DepthSmoother;
//# sourceMappingURL=DepthSmoother.js.map