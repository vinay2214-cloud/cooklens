"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CursorViewModel = void 0;
const InteractionManager_1 = require("../../../Core/InteractionManager/InteractionManager");
const Interactor_1 = require("../../../Core/Interactor/Interactor");
const WorldCameraFinderProvider_1 = require("../../../Providers/CameraProvider/WorldCameraFinderProvider");
const Event_1 = require("../../../Utils/Event");
const LensConfig_1 = require("../../../Utils/LensConfig");
const springAnimate_1 = require("../../../Utils/springAnimate");
const StateMachine_1 = require("../../../Utils/StateMachine");
const Interactable_1 = require("../Interactable/Interactable");
const InteractableManipulation_1 = require("../InteractableManipulation/InteractableManipulation");
const ConeOverlap_1 = require("./modules/ConeOverlap");
const CursorDebugDraw_1 = require("./modules/CursorDebugDraw");
const CursorInteractionContext_1 = require("./modules/CursorInteractionContext");
const DepthSmoother_1 = require("./modules/DepthSmoother");
const InteractableScoring_1 = require("./modules/InteractableScoring");
// Cursor quad is 1×1 units; worldScale maps to cm, ring edge at 90% for margin.
const RING_QUAD_RATIO = 0.9;
const REFERENCE_RING_CM = 2.25;
const REFERENCE_DISTANCE_CM = 100;
const REFERENCE_SCALE = REFERENCE_RING_CM / RING_QUAD_RATIO;
const SCALING_FACTOR = REFERENCE_SCALE / REFERENCE_DISTANCE_CM;
const MIN_SCALE = 1.5 / RING_QUAD_RATIO;
const MAX_SCALE = 18.75 / RING_QUAD_RATIO;
const SCALE_COMPENSATION_STRENGTH = 0.5;
const SCALE_DISTANCE_EPSILON = 4.0;
const CursorStates = {
    Hidden: "Hidden",
    Override: "Override",
    Hover: "Hover",
    Manipulating: "Manipulating"
};
/**
 * Which high-level execution branch onUpdate() is currently running.
 *
 * Hidden              — cursor suppressed; depth spring reset.
 * FarField            — normal cone/ray hover (state machine drives).
 * NearField           — hand in the near-field zone with a valid contact.
 * NearFieldSuppressed — near-field presentation remains active without a new contact update, so
 *                       fade and depth handoff are preserved instead of resetting as Hidden.
 *
 * The two near-field paths are only needed by active legacy hand presentation. Module-backed hands
 * use HandCursorCoordinator, and Preview hands are inert.
 *
 * Transitions fire onPathExit / onPathEnter, which own all snap-arming logic.
 * Nothing else arms or disarms the depth-spring snap state.
 */
const CursorPath = {
    Hidden: "Hidden",
    FarField: "FarField",
    NearField: "NearField",
    NearFieldSuppressed: "NearFieldSuppressed"
};
class CursorViewModel {
    get cursorPosition() {
        return this._cursorPosition;
    }
    /** Cursor-channel targeting/depth opacity before local presentation fading is applied. */
    get logicalCursorAlpha() {
        return this._logicalCursorAlpha;
    }
    constructor(interactor, nearFieldSource = null) {
        this.segmentLength = 500.0;
        this.updateDispatcher = LensConfig_1.LensConfig.getInstance().updateDispatcher;
        this.interactionManager = InteractionManager_1.InteractionManager.getInstance();
        this.camera = WorldCameraFinderProvider_1.default.getInstance();
        this.context = new CursorInteractionContext_1.CursorInteractionContext();
        this.cursorStateMachine = new StateMachine_1.default("CursorView");
        this.pendingManipulationHit = null;
        this.triggerData = null;
        this._scratchVec3 = new vec3(0, 0, 0);
        // Per-frame ray data — populated by updateRayData(), avoids object literal allocation
        this._rayStart = vec3.zero();
        this._rayEnd = vec3.zero();
        this._rayVector = vec3.zero();
        this._rayDir = vec3.zero();
        this._rayLength = 0;
        // Per-frame direct-hit cache — avoids recomputing getDirectHit 2-3× per frame
        this._directHitDirty = true;
        this._cachedDirectHit = null;
        // Per-frame interactor property snapshots — read once at the top of onUpdate, reused throughout
        this._frameCurrentInteractable = null;
        this._frameTargetHitPosition = null;
        this.isTracked = false;
        this.wasTracked = false;
        this.wasOverride = false;
        this._cursorPosition = vec3.zero();
        this.onCursorUpdateEvent = new Event_1.default();
        this.onCursorUpdate = this.onCursorUpdateEvent.publicApi();
        this.positionOverride = null;
        this.fadeMultiplierSpring = springAnimate_1.SpringAnimate1D.smooth(0.2);
        this.fadeMultiplier = 1.0;
        this.fadeMultiplierTarget = 1.0;
        this._logicalCursorAlpha = 0.0;
        this.lastScaleDistanceSq = null;
        this.cachedScale = MIN_SCALE;
        // Pre-allocated view state dispatched via onCursorUpdateEvent. The same object is
        // reused every frame — listeners must consume fields before the next update.
        this._cursorViewState = {
            cursorEnabled: false,
            position: vec3.zero(),
            scale: 0,
            cursorAlpha: 0,
            rayAlpha: 0,
            isTriggering: false,
            isNearField: false
        };
        this._isNearField = false;
        this.wasTriggeringForStateMachine = false;
        // Active cursor path — drives onPathEnter/Exit hooks and the main dispatch.
        this._activePath = CursorPath.Hidden;
        this.interactor = interactor;
        this.nearFieldSource = nearFieldSource;
        this.segmentLength = interactor.maxRaycastDistance ?? this.segmentLength;
        this.interactorLabel = `${interactor.inputType}`;
        this.cone = new ConeOverlap_1.ConeOverlap(this.interactionManager, this.updateDispatcher);
        this.scoring = new InteractableScoring_1.InteractableScoring(this.cone, this.interactionManager, this.camera);
        this.depthSmoother = new DepthSmoother_1.DepthSmoother(this.cone, this.interactionManager);
        this.debugDraw = new CursorDebugDraw_1.CursorDebugDraw(this.cone);
        const calculateDistanceForScale = (scale) => {
            const idealScale = REFERENCE_SCALE + (scale - REFERENCE_SCALE) / SCALE_COMPENSATION_STRENGTH;
            return idealScale / SCALING_FACTOR;
        };
        const minDistance = calculateDistanceForScale(MIN_SCALE);
        const maxDistance = calculateDistanceForScale(MAX_SCALE);
        this.minDistanceSquared = minDistance * minDistance;
        this.maxDistanceSquared = maxDistance * maxDistance;
        this.setupStateMachine();
        this.cursorStateMachine.enterState(CursorStates.Hidden);
        const label = `${this.interactorLabel}`;
        this.lateUpdateEvent = this.updateDispatcher.createLateUpdateEvent(`CursorViewModelUpdate_${label}`, () => this.onUpdate());
        this.lateUpdateEvent.enabled = false;
    }
    /**
     * Dispose the internal UpdateDispatcher event.
     */
    destroy() {
        if (this.lateUpdateEvent) {
            this.updateDispatcher.removeEvent(this.lateUpdateEvent);
        }
    }
    /**
     * Triggers a fade-in animation.
     */
    fadeIn(duration) {
        if (duration && duration > 0) {
            this.fadeMultiplierSpring.setDurationSmooth(duration, true);
        }
        this.fadeMultiplierTarget = 1.0;
    }
    /**
     * Triggers a fade-out animation.
     */
    fadeOut(duration) {
        if (duration && duration > 0) {
            this.fadeMultiplierSpring.setDurationSmooth(duration, true);
        }
        this.fadeMultiplierTarget = 0.0;
    }
    /**
     * Enable or disable the internal UpdateDispatcher event.
     */
    enableUpdateEvent(enabled) {
        if (this.lateUpdateEvent) {
            this.lateUpdateEvent.enabled = enabled;
        }
    }
    setDebugDraw(enabled) {
        this.debugDraw.setEnabled(enabled);
        this.scoring.debugDrawEnabled = enabled;
    }
    isInNearField() {
        return this.nearFieldSource?.isEffectivelyNearField() ?? false;
    }
    classifyCursorPath() {
        if (!this.interactor.isActive()) {
            return CursorPath.Hidden;
        }
        const nearField = this.nearFieldSource;
        if (nearField !== null) {
            const transition = nearField.fieldModeTransitionInfo;
            if (transition.isTransitioning &&
                transition.toMode === SpecsInteractionModule.FieldState.FarField &&
                !transition.shouldUseNewMode) {
                return CursorPath.NearFieldSuppressed;
            }
        }
        if (this._isNearField && !this.isTracked) {
            if (nearField === null) {
                return CursorPath.Hidden;
            }
            if (this.interactor.targetHitPosition === null ||
                nearField.indirectStartPoint === null ||
                nearField.indirectDirection === null) {
                return CursorPath.NearFieldSuppressed;
            }
            return CursorPath.NearField;
        }
        if (!this.isTracked || this.interactor.activeTargetingMode !== Interactor_1.TargetingMode.Indirect) {
            return CursorPath.Hidden;
        }
        return CursorPath.FarField;
    }
    onPathExit(path) {
        if (path === CursorPath.NearFieldSuppressed) {
            this.depthSmoother.requestSnap();
        }
    }
    onPathEnter(path) {
        switch (path) {
            case CursorPath.Hidden:
                this.depthSmoother.reset();
                break;
            case CursorPath.NearField:
            case CursorPath.NearFieldSuppressed:
                this.fadeMultiplier = 1;
                break;
        }
    }
    // ---------------------------------------------------------------------------
    // Main update loop
    // ---------------------------------------------------------------------------
    onUpdate() {
        this.cone.planeCacheValid = false;
        this._directHitDirty = true;
        const activeTargetingMode = this.interactor.activeTargetingMode;
        this.isTracked = this.shouldShowCursorWithMode(activeTargetingMode);
        const isTriggering = this.interactor.currentTrigger !== Interactor_1.InteractorTriggerType.None;
        this._isNearField = this.isInNearField();
        const newPath = this.classifyCursorPath();
        if (newPath !== this._activePath) {
            this.onPathExit(this._activePath);
            this._activePath = newPath;
            this.onPathEnter(newPath);
        }
        // A trigger can end while tracking is lost. Clear the latch here so it cannot leak into the
        // next trigger when the visible state-machine path is not running.
        if (!isTriggering && this._activePath !== CursorPath.FarField) {
            if (this.wasTriggeringForStateMachine) {
                this.cursorStateMachine.sendSignal("TriggerUp");
                this.wasTriggeringForStateMachine = false;
            }
            this.triggerData = null;
        }
        switch (this._activePath) {
            case CursorPath.Hidden:
                this.handleHiddenPath(isTriggering);
                break;
            case CursorPath.NearField:
                this.handleNearFieldPath(isTriggering);
                break;
            case CursorPath.NearFieldSuppressed:
                this.handleNearFieldSuppressedPath(isTriggering);
                break;
            case CursorPath.FarField:
                this.handleFarFieldPath(isTriggering);
                break;
        }
    }
    // ---------------------------------------------------------------------------
    // Path handlers
    // ---------------------------------------------------------------------------
    handleHiddenPath(isTriggering) {
        this.hideCursor(isTriggering);
    }
    handleNearFieldPath(isTriggering) {
        const nearField = this.nearFieldSource;
        const indirectStart = nearField.indirectStartPoint;
        const indirectDirection = nearField.indirectDirection;
        const targetHit = this.interactor.targetHitPosition;
        const isPhysicalTrigger = this.interactor.activeTargetingMode === Interactor_1.TargetingMode.Direct &&
            this.interactor.currentTrigger !== Interactor_1.InteractorTriggerType.None;
        if (isPhysicalTrigger) {
            const interactable = this.interactor.currentInteractable;
            if (this.triggerData === null &&
                interactable !== null &&
                !isNull(interactable) &&
                !isNull(interactable.sceneObject)) {
                this.latchTriggerData({ interactable, position: targetHit }, indirectDirection);
            }
            if (this.triggerData !== null && this.updateTriggerCursorPosition(indirectStart, indirectDirection)) {
                this.updateAndDrawCursor(nearField.getNearFieldVisualAlpha(), 0, isTriggering);
                return;
            }
        }
        if (!this.depthSmoother.isSnapping) {
            this.depthSmoother.keepDepthAt(this.depthSmoother.lastResultPosition, indirectStart, indirectDirection);
        }
        this._cursorPosition = this.depthSmoother.smoothNearField(indirectStart, indirectDirection, targetHit);
        this.updateAndDrawCursor(nearField.getNearFieldVisualAlpha(), 0, isTriggering);
    }
    handleNearFieldSuppressedPath(isTriggering) {
        const nearField = this.nearFieldSource;
        const transition = nearField.fieldModeTransitionInfo;
        const isNearToFarFade = transition.isTransitioning &&
            transition.toMode === SpecsInteractionModule.FieldState.FarField &&
            !transition.shouldUseNewMode;
        if (!isNearToFarFade &&
            this.interactor.targetHitPosition === null &&
            (this.interactor.activeTargetingMode & Interactor_1.TargetingMode.Poke) !== 0) {
            this.hideCursor(isTriggering);
            return;
        }
        const alpha = nearField.getNearFieldVisualAlpha();
        if (alpha > 0) {
            this.updateAndDrawCursor(alpha, 0, isTriggering);
        }
        else {
            this.hideCursor(isTriggering);
        }
    }
    handleFarFieldPath(isTriggering) {
        const nearField = this.nearFieldSource;
        if (nearField !== null) {
            const transition = nearField.fieldModeTransitionInfo;
            const crossesNearField = transition.isTransitioning &&
                (transition.toMode === SpecsInteractionModule.FieldState.NearField ||
                    transition.fromMode === SpecsInteractionModule.FieldState.NearField);
            this.fadeMultiplier = crossesNearField
                ? transition.blendFactor
                : this.fadeMultiplierSpring.evaluate(this.fadeMultiplier, this.fadeMultiplierTarget);
        }
        else {
            this.fadeMultiplier = this.fadeMultiplierSpring.evaluate(this.fadeMultiplier, this.fadeMultiplierTarget);
        }
        this._frameCurrentInteractable = this.interactor.currentInteractable;
        this._frameTargetHitPosition = this.interactor.targetHitPosition;
        this.updateRayData();
        // Re-project the previous cursor world position onto the current ray every frame.
        //
        // `_depth` is a scalar along the active ray. If the ray origin shifts between frames,
        // the old scalar maps to a different world
        // position on the new ray. Re-projecting lastResultPosition keeps the spring anchored
        // to the correct world position for this frame's ray before it advances.
        // With a stable ray this is an identity operation.
        if (!this.depthSmoother.isSnapping && this._rayLength > 0) {
            this.depthSmoother.keepDepthAt(this.depthSmoother.lastResultPosition, this._rayStart, this._rayDir);
        }
        const hasDirectHit = this._frameCurrentInteractable !== null && this._frameTargetHitPosition !== null;
        const shouldUpdateConeOverlap = this.isTracked && !hasDirectHit;
        if (shouldUpdateConeOverlap) {
            this.cone.updateConeOverlap(this._rayStart, this._rayDir, this._rayLength);
        }
        const nothingInRange = shouldUpdateConeOverlap &&
            this.cone.overlappingInteractableEntries.length === 0 &&
            this.interactionManager.interactionPlanes.size === 0 &&
            !isTriggering &&
            !this.triggerData &&
            !this.positionOverride;
        this.updateStateMachineSignals(isTriggering, this.isTracked);
        if (nothingInRange) {
            this.hideCursor(isTriggering);
            if (this.debugDraw.isEnabled()) {
                this.debugDraw.drawCone(this._rayStart, this._rayEnd);
                this.debugDraw.drawRay(this._rayStart, this._rayEnd);
            }
            return;
        }
        if (this.debugDraw.isEnabled()) {
            if (shouldUpdateConeOverlap) {
                this.debugDraw.drawCone(this._rayStart, this._rayEnd);
            }
            this.debugDraw.drawRay(this._rayStart, this._rayEnd);
        }
        const needsPlaneScan = this.doesCurrentStateNeedPlaneScan(isTriggering);
        if (needsPlaneScan) {
            this.cone.refreshPlaneCaches();
            this.cone.planeCacheValid = true;
            this.cone.updateOverlappingPlanes(this._rayStart, this._rayDir, this._rayLength);
            this.cone.updateEligibilityCache();
            if (!this.hasVisibleTargets(isTriggering)) {
                this.hideCursor(isTriggering);
                if (this.debugDraw.isEnabled()) {
                    this.debugDraw.drawCachedData();
                }
                return;
            }
        }
        this.executeCurrentStateLogic(isTriggering);
        if (this.debugDraw.isEnabled()) {
            this.debugDraw.drawCachedData();
        }
    }
    // ---------------------------------------------------------------------------
    // Ray and state-machine internals
    // ---------------------------------------------------------------------------
    updateRayData() {
        if (!this.interactor.startPoint || !this.interactor.direction) {
            this._rayLength = 0;
            return;
        }
        this._rayStart = this.nearFieldSource?.indirectStartPoint ?? this.interactor.startPoint;
        const length = this.interactor.maxRaycastDistance ?? this.segmentLength;
        this._rayEnd.copyFrom(this.interactor.direction);
        this._rayEnd.uniformScaleInPlace(length);
        this._rayEnd.addInPlace(this._rayStart);
        this._rayVector.copyFrom(this._rayEnd);
        this._rayVector.subInPlace(this._rayStart);
        this._rayLength = this._rayVector.length;
        if (this._rayLength > ConeOverlap_1.MIN_LENGTH_THRESHOLD) {
            this._rayDir.copyFrom(this._rayVector);
            this._rayDir.uniformScaleInPlace(1.0 / this._rayLength);
        }
        else {
            this._rayDir.copyFrom(vec3.down());
        }
    }
    hasVisibleTargets(isTriggering) {
        if (this.positionOverride) {
            return true;
        }
        if (this.triggerData) {
            return true;
        }
        if (isTriggering) {
            return true;
        }
        const planeEntries = this.cone.overlappingPlaneEntries;
        const interactableEntries = this.cone.overlappingInteractableEntries;
        if (interactableEntries.length + planeEntries.length === 0) {
            return false;
        }
        for (let i = 0; i < planeEntries.length; i++) {
            if (this.cone.isPlaneEligible(planeEntries[i].plane)) {
                return true;
            }
        }
        for (let i = 0; i < interactableEntries.length; i++) {
            if (interactableEntries[i].data.isEligible) {
                return true;
            }
        }
        return false;
    }
    updateStateMachineSignals(isTriggering, isTracked) {
        const isOverride = !!this.positionOverride;
        if (isOverride && !this.wasOverride) {
            this.cursorStateMachine.sendSignal("OverrideOn");
        }
        else if (!isOverride && this.wasOverride) {
            this.cursorStateMachine.sendSignal("OverrideOff");
        }
        this.wasOverride = isOverride;
        if (isTracked && !this.wasTracked) {
            this.cursorStateMachine.sendSignal("TrackGained");
        }
        else if (!isTracked && this.wasTracked) {
            this.cursorStateMachine.sendSignal("TrackLost");
        }
        this.wasTracked = isTracked;
        if (isTriggering) {
            const directHitRecord = this.getDirectHit();
            if (directHitRecord) {
                const interactableManipulationComponent = directHitRecord.interactable.sceneObject.getComponent(InteractableManipulation_1.InteractableManipulation.getTypeName());
                const hasManipulation = interactableManipulationComponent !== null &&
                    interactableManipulationComponent.enabled &&
                    (interactableManipulationComponent.canRotate() ||
                        interactableManipulationComponent.canTranslate() ||
                        interactableManipulationComponent.canScale());
                if (hasManipulation) {
                    this.pendingManipulationHit = directHitRecord;
                    this.cursorStateMachine.sendSignal("TriggerDownManipulate");
                }
                else if (!this.triggerData) {
                    this.latchTriggerData(directHitRecord, this._rayDir);
                }
            }
        }
        else if (this.wasTriggeringForStateMachine) {
            this.cursorStateMachine.sendSignal("TriggerUp");
            this.triggerData = null;
        }
        this.wasTriggeringForStateMachine = isTriggering;
    }
    doesCurrentStateNeedPlaneScan(isTriggering) {
        if (this.triggerData && isTriggering) {
            return false;
        }
        if (this.cursorStateMachine.currentState?.name === CursorStates.Manipulating) {
            return false;
        }
        if (this.getDirectHit()) {
            return false;
        }
        return true;
    }
    executeCurrentStateLogic(isTriggering) {
        const currentStateName = this.cursorStateMachine.currentState?.name;
        if (this.debugDraw.isEnabled()) {
            this.debugDraw.clearLines();
        }
        switch (currentStateName) {
            case CursorStates.Hidden:
                this.hideCursor(isTriggering);
                break;
            case CursorStates.Override:
                this.updateWithOverride(isTriggering, this.isTracked);
                break;
            case CursorStates.Manipulating:
                this.handleManipulationState(isTriggering);
                break;
            case CursorStates.Hover:
                if (this.handleTriggerState(isTriggering, this._rayStart, this._rayDir)) {
                    return;
                }
                this.handleHoverState(isTriggering);
                break;
        }
    }
    handleHoverState(isTriggering) {
        const directHitRecord = this.getDirectHit();
        if (directHitRecord) {
            this.runDirectHitInteraction(this._rayStart, this._rayDir, directHitRecord, isTriggering);
        }
        else {
            this.runFallbackInteraction(this._rayStart, this._rayVector, this._rayDir, this._rayLength, isTriggering);
        }
    }
    /**
     * Latches trigger-drag data for a grabbed interactable: the grab point in local space
     * and the drag plane — the parent InteractionPlane's normal through the grab point, or
     * a camera-facing plane for interactables without a plane. While triggering, the cursor
     * follows the intersection of the live ray and this latched plane.
     */
    latchTriggerData(directHitRecord, rayDir) {
        const so = directHitRecord.interactable.sceneObject;
        const t = so.getTransform();
        const worldHit = directHitRecord.position;
        const baseTriggerData = {
            interactable: directHitRecord.interactable,
            localHit: t.getWorldTransform().inverse().multiplyPoint(worldHit),
            lastIntersect: worldHit.clone()
        };
        const parentPlane = this.interactionManager.getParentPlane(directHitRecord.interactable);
        if (this.cone.isPlaneEnabled(parentPlane) && !directHitRecord.interactable.ignoreInteractionPlane) {
            const { normal } = this.cone.getPlaneWorldOriginAndAxes(parentPlane);
            this.triggerData = { ...baseTriggerData, planePoint: worldHit, planeNormal: normal };
        }
        else {
            this.triggerData = { ...baseTriggerData, planePoint: worldHit, planeNormal: this.camera.forward() };
        }
        // Latch the grab-time facing here, with the actual grab ray. A grab at a grazing
        // angle (|denom| within epsilon) leaves it undefined; the lazy fallback in
        // updateTriggerCursorPosition then latches on the first meaningfully-facing frame.
        const grabDenom = rayDir.dot(this.triggerData.planeNormal);
        if (Math.abs(grabDenom) > ConeOverlap_1.GEOMETRY_EPSILON) {
            this.triggerData.grabDenomSign = Math.sign(grabDenom);
        }
    }
    /**
     * Intersects the live ray with the latched trigger plane, updates _cursorPosition,
     * and keeps the depth spring in sync so the post-trigger handoff doesn't snap.
     * Requires triggerData to be latched.
     *
     * Off-nominal poses (by design):
     * - Aim approaching parallel to the plane (t → ∞): track the intersection as far as
     *   it goes — the device's render distance culls the cursor, so it disappears
     *   naturally. No explicit hide.
     * - Origin crossed the latched plane (`t < 0` with the grab-time denominator sign): the cursor
     *   sits at the CLOSEST point on the plane to the origin (perpendicular projection).
     *   This is aim-independent and converges to the origin at the crossing, so motion through
     *   the plane is continuous.
     * - Aim flipped past parallel with the origin still on its grab side (`t < 0`, flipped
     *   denominator): hold the last intersection — it had already run beyond render
     *   distance as the aim passed parallel, so the cursor stays gone until the aim
     *   returns.
     */
    updateTriggerCursorPosition(segmentStart, rayDir) {
        const trigger = this.triggerData;
        // Track the grabbed object: recompute the drag plane from the latched LOCAL grab
        // point each frame, so the plane follows the interactable during manipulation.
        // A translate drag moves the Frame (and its InteractionPlane) with the pointer — a
        // static grab-time plane would hold the cursor at the old depth, which reads as
        // the cursor sliding backwards relative to the object as the pointer moves forward.
        // For objects that don't move (buttons, corner-scale via innerSize) this is an
        // identity update. The normal follows the parent plane's live transform when one
        // exists; plane-less interactables keep the camera-forward normal latched at grab.
        const interactable = trigger.interactable;
        if (isNull(interactable) || isNull(interactable.sceneObject)) {
            this.triggerData = null;
            return false;
        }
        trigger.planePoint = interactable.sceneObject.getTransform().getWorldTransform().multiplyPoint(trigger.localHit);
        const parentPlane = this.interactionManager.getParentPlane(interactable);
        if (this.cone.isPlaneEnabled(parentPlane) && !interactable.ignoreInteractionPlane) {
            trigger.planeNormal = this.cone.getPlaneWorldOriginAndAxes(parentPlane).normal;
        }
        const { planePoint, planeNormal } = trigger;
        const denom = rayDir.dot(planeNormal);
        if (Math.abs(denom) > ConeOverlap_1.GEOMETRY_EPSILON) {
            // Latch the grab-time facing on the first valid frame after the trigger latch.
            if (trigger.grabDenomSign === undefined) {
                trigger.grabDenomSign = Math.sign(denom);
            }
            this._scratchVec3.copyFrom(planePoint);
            this._scratchVec3.subInPlace(segmentStart);
            const planeOffsetAlongNormal = this._scratchVec3.dot(planeNormal);
            const t = planeOffsetAlongNormal / denom;
            if (t >= 0) {
                this._scratchVec3.copyFrom(rayDir);
                this._scratchVec3.uniformScaleInPlace(t);
                this._scratchVec3.addInPlace(segmentStart);
                trigger.lastIntersect.copyFrom(this._scratchVec3);
            }
            else if (Math.sign(denom) === trigger.grabDenomSign) {
                // Origin crossed the plane: perpendicular projection of the origin onto it.
                this._scratchVec3.copyFrom(planeNormal);
                this._scratchVec3.uniformScaleInPlace(planeOffsetAlongNormal);
                this._scratchVec3.addInPlace(segmentStart);
                trigger.lastIntersect.copyFrom(this._scratchVec3);
            }
        }
        this._cursorPosition.copyFrom(trigger.lastIntersect);
        this.depthSmoother.keepDepthAt(this._cursorPosition, segmentStart, rayDir);
        return true;
    }
    handleTriggerState(isTriggering, segmentStart, rayDir) {
        const trigger = this.triggerData;
        if (!trigger || !isTriggering) {
            return false;
        }
        if (!this.updateTriggerCursorPosition(segmentStart, rayDir)) {
            return false;
        }
        const visualInteractable = trigger.interactable;
        const targetingVisual = !isNull(visualInteractable) && !isNull(visualInteractable.sceneObject)
            ? this.scoring.getEffectiveTargetingVisual(visualInteractable)
            : Interactable_1.TargetingVisual.None;
        const cursorAlpha = targetingVisual === Interactable_1.TargetingVisual.Cursor ? 1.0 : 0.0;
        const rayAlpha = targetingVisual === Interactable_1.TargetingVisual.Ray ? 1.0 : 0.0;
        this.updateAndDrawCursor(cursorAlpha, rayAlpha, isTriggering);
        return true;
    }
    handleManipulationState(isTriggering) {
        const manipulatedPos = this.context.updateManipulation();
        const manipulatedInteractable = this.context.manipulatedInteractable;
        if (manipulatedPos && manipulatedInteractable) {
            this._cursorPosition = manipulatedPos;
            this.depthSmoother.keepDepthAt(manipulatedPos, this._rayStart, this._rayDir);
            const targetingVisual = this.scoring.getEffectiveTargetingVisual(manipulatedInteractable);
            const cursorAlpha = targetingVisual === Interactable_1.TargetingVisual.Cursor ? 1.0 : 0.0;
            const rayAlpha = targetingVisual === Interactable_1.TargetingVisual.Ray ? 1.0 : 0.0;
            this.updateAndDrawCursor(cursorAlpha, rayAlpha, isTriggering);
        }
        else {
            // updateManipulation returns null when the manipulated sceneObject is destroyed mid-drag.
            this.hideCursor(isTriggering);
        }
    }
    setupStateMachine() {
        this.cursorStateMachine.addState({
            name: CursorStates.Hidden,
            transitions: [
                {
                    nextStateName: CursorStates.Override,
                    checkOnSignal: (signal) => signal === "OverrideOn"
                },
                {
                    nextStateName: CursorStates.Hover,
                    checkOnSignal: (signal) => signal === "TrackGained" && this.positionOverride === null
                }
            ]
        });
        // Override
        this.cursorStateMachine.addState({
            name: CursorStates.Override,
            transitions: [
                {
                    nextStateName: CursorStates.Hover,
                    checkOnSignal: (signal) => signal === "OverrideOff" && this.isTracked
                },
                {
                    nextStateName: CursorStates.Hidden,
                    checkOnSignal: (signal) => signal === "OverrideOff" && !this.isTracked
                }
            ]
        });
        // Hover
        this.cursorStateMachine.addState({
            name: CursorStates.Hover,
            transitions: [
                {
                    nextStateName: CursorStates.Hidden,
                    checkOnSignal: (signal) => signal === "TrackLost"
                },
                {
                    nextStateName: CursorStates.Override,
                    checkOnSignal: (signal) => signal === "OverrideOn"
                },
                {
                    nextStateName: CursorStates.Manipulating,
                    checkOnSignal: (signal) => signal === "TriggerDownManipulate",
                    onExecution: () => {
                        if (this.pendingManipulationHit) {
                            this.context.startManipulation(this.pendingManipulationHit);
                            const manipPos = this.context.updateManipulation();
                            if (manipPos !== null) {
                                this._cursorPosition = manipPos;
                                this.depthSmoother.keepDepthAt(manipPos, this._rayStart, this._rayDir);
                            }
                            this.pendingManipulationHit = null;
                        }
                    }
                }
            ]
        });
        // Manipulating
        this.cursorStateMachine.addState({
            name: CursorStates.Manipulating,
            transitions: [
                {
                    nextStateName: CursorStates.Hover,
                    checkOnSignal: (signal) => signal === "TriggerUp",
                    onExecution: () => {
                        this.context.endManipulation();
                    }
                },
                {
                    nextStateName: CursorStates.Hidden,
                    checkOnSignal: (signal) => signal === "TrackLost",
                    onExecution: () => {
                        this.context.endManipulation();
                    }
                },
                {
                    nextStateName: CursorStates.Override,
                    checkOnSignal: (signal) => signal === "OverrideOn",
                    onExecution: () => {
                        this.context.endManipulation();
                    }
                }
            ]
        });
    }
    runDirectHitInteraction(rayOrigin, rayDir, directHitRecord, isTriggering) {
        this.handleDirectHit(rayOrigin, rayDir, directHitRecord);
        const targetingVisual = this.scoring.getEffectiveTargetingVisual(directHitRecord.interactable);
        const cursorAlpha = targetingVisual === Interactable_1.TargetingVisual.Cursor ? 1.0 : 0.0;
        const rayAlpha = targetingVisual === Interactable_1.TargetingVisual.Ray ? 1.0 : 0.0;
        this.updateAndDrawCursor(cursorAlpha, rayAlpha, isTriggering);
    }
    runFallbackInteraction(rayOrigin, rayVector, rayDir, rayLength, isTriggering) {
        if (this.cone.overlappingInteractableEntries.length + this.cone.overlappingPlaneEntries.length === 0) {
            this.updateAndDrawCursor(0.0, 0.0, isTriggering);
            return;
        }
        this.scoring.updateInteractableCacheBatch(rayOrigin, rayDir, rayLength);
        const blendResult = this.scoring.blendCachedInteractables(rayLength);
        let cursorAlpha = 0.0;
        let rayAlpha = 0.0;
        if (blendResult) {
            const overallAlphaNow = Math.max(blendResult.cursorAlpha, blendResult.rayAlpha);
            const smoothed = this.depthSmoother.smoothFallback(rayOrigin, rayVector, rayDir, blendResult.targetT, overallAlphaNow);
            this._cursorPosition = smoothed;
            cursorAlpha = blendResult.cursorAlpha;
            rayAlpha = blendResult.rayAlpha;
        }
        else {
            // Nothing to target — park cursor at reference distance, keep depth in sync
            // so re-entry to a visible target springs from here rather than snapping.
            this._scratchVec3.copyFrom(rayDir);
            this._scratchVec3.uniformScaleInPlace(REFERENCE_DISTANCE_CM);
            this._scratchVec3.addInPlace(rayOrigin);
            this._cursorPosition.copyFrom(this._scratchVec3);
            this.depthSmoother.keepDepthAt(this._cursorPosition, rayOrigin, rayDir);
        }
        this.updateAndDrawCursor(cursorAlpha, rayAlpha, isTriggering);
    }
    shouldShowCursorWithMode(activeTargetingMode) {
        if (!this.interactor.enabled ||
            !this.interactor.startPoint ||
            !this.interactor.direction ||
            !this.interactor.isActive() ||
            !this.interactor.isTargeting()) {
            return false;
        }
        const isVisibleTargetingMode = (activeTargetingMode & (Interactor_1.TargetingMode.Poke | Interactor_1.TargetingMode.Direct | Interactor_1.TargetingMode.None)) === 0;
        if (!isVisibleTargetingMode) {
            return false;
        }
        return true;
    }
    getDirectHit() {
        if (!this._directHitDirty) {
            return this._cachedDirectHit;
        }
        this._directHitDirty = false;
        const interactable = this._frameCurrentInteractable;
        const hitPosition = this._frameTargetHitPosition;
        if (interactable && hitPosition) {
            this._cachedDirectHit = { interactable, position: hitPosition };
        }
        else {
            this._cachedDirectHit = null;
        }
        return this._cachedDirectHit;
    }
    handleDirectHit(rayOrigin, rayDir, directHitRecord) {
        const smoothed = this.depthSmoother.smoothDirectHit(rayOrigin, rayDir, directHitRecord.interactable, directHitRecord.position);
        this._cursorPosition = smoothed;
    }
    /**
     * Dispatches the cursor view state for this frame.
     * Does not touch depth-spring state; path changes and the DepthSmoother methods own it.
     */
    updateAndDrawCursor(cursorAlpha, rayAlpha, isTriggering) {
        const scale = this.calculateCursorScale(this._cursorPosition);
        this._logicalCursorAlpha = cursorAlpha;
        this._cursorViewState.cursorEnabled = true;
        this._cursorViewState.position = this._cursorPosition;
        this._cursorViewState.scale = scale;
        this._cursorViewState.cursorAlpha = cursorAlpha * this.fadeMultiplier;
        this._cursorViewState.rayAlpha = rayAlpha * this.fadeMultiplier;
        this._cursorViewState.isTriggering = isTriggering;
        this._cursorViewState.isNearField = this._isNearField;
        this.onCursorUpdateEvent.invoke(this._cursorViewState);
    }
    calculateCursorScale(cursorPosition) {
        const cameraPos = this.camera.getWorldPosition();
        const distanceSq = cursorPosition.distanceSquared(cameraPos);
        if (this.lastScaleDistanceSq !== null && Math.abs(distanceSq - this.lastScaleDistanceSq) < SCALE_DISTANCE_EPSILON) {
            return this.cachedScale;
        }
        this.lastScaleDistanceSq = distanceSq;
        if (distanceSq <= this.minDistanceSquared) {
            this.cachedScale = MIN_SCALE;
            return MIN_SCALE;
        }
        if (distanceSq >= this.maxDistanceSquared) {
            this.cachedScale = MAX_SCALE;
            return MAX_SCALE;
        }
        const distance = Math.sqrt(distanceSq);
        const idealScale = distance * SCALING_FACTOR;
        const tunedScale = REFERENCE_SCALE + (idealScale - REFERENCE_SCALE) * SCALE_COMPENSATION_STRENGTH;
        this.cachedScale = tunedScale;
        return tunedScale;
    }
    updateWithOverride(isTriggering, isTracked) {
        this._cursorPosition = this.positionOverride;
        const scale = this.calculateCursorScale(this._cursorPosition);
        this._logicalCursorAlpha = isTracked ? 1.0 : 0.0;
        this._cursorViewState.cursorEnabled = isTracked;
        this._cursorViewState.position = this.positionOverride;
        this._cursorViewState.scale = scale;
        this._cursorViewState.cursorAlpha = isTracked ? 1.0 * this.fadeMultiplier : 0;
        this._cursorViewState.rayAlpha = 0.0;
        this._cursorViewState.isTriggering = isTriggering;
        this._cursorViewState.isNearField = this._isNearField;
        this.onCursorUpdateEvent.invoke(this._cursorViewState);
    }
    hideCursor(isTriggering) {
        this._logicalCursorAlpha = 0.0;
        this._cursorViewState.cursorEnabled = false;
        this._cursorViewState.position = this._cursorPosition;
        this._cursorViewState.scale = MIN_SCALE;
        this._cursorViewState.cursorAlpha = 0.0;
        this._cursorViewState.rayAlpha = 0.0;
        this._cursorViewState.isTriggering = isTriggering;
        this._cursorViewState.isNearField = this._isNearField;
        this.onCursorUpdateEvent.invoke(this._cursorViewState);
    }
}
exports.CursorViewModel = CursorViewModel;
//# sourceMappingURL=CursorViewModel.js.map