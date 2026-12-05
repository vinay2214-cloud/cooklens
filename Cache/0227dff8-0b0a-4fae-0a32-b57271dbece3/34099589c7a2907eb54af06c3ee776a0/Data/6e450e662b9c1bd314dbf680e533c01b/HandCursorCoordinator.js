"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HandCursorCoordinator = void 0;
const Interactable_1 = require("../../Components/Interaction/Interactable/Interactable");
const InteractableManipulation_1 = require("../../Components/Interaction/InteractableManipulation/InteractableManipulation");
const CursorMode_1 = require("../../Components/Interaction/InteractorCursor/CursorMode");
const WorldCameraFinderProvider_1 = require("../../Providers/CameraProvider/WorldCameraFinderProvider");
const NativeLogger_1 = require("../../Utils/NativeLogger");
const InteractionManager_1 = require("../InteractionManager/InteractionManager");
const Interactor_1 = require("../Interactor/Interactor");
const CursorLockArbiter_1 = require("./CursorLockArbiter");
const CursorVisualStatePublisher_1 = require("./CursorVisualStatePublisher");
const HandCursorReadback_1 = require("./HandCursorReadback");
const InteractorRegistry_1 = require("./InteractorRegistry");
const TAG = "HandCursorCoordinator";
const CURSOR_VISIBILITY_THRESHOLD = 0.01;
const defaultManipulationPredicate = (interactable) => {
    if (isDestroyedInteractable(interactable)) {
        return false;
    }
    const component = interactable.sceneObject.getComponent(InteractableManipulation_1.InteractableManipulation.getTypeName());
    return (component !== null &&
        component.enabled &&
        (component.canRotate() || component.canTranslate() || component.canScale()));
};
/** Native-backed ScriptComponents must be checked before any of their properties are read. */
const isDestroyedInteractable = (interactable) => isNull(interactable) || isNull(interactable.sceneObject);
/**
 * CursorMode is SIK's public cursor policy: it also represents Disabled visibility and Custom
 * TypeScript rendering. CursorVisualMode only selects visuals supported by SpecsInteractionModule,
 * so the two enums remain separate and are translated explicitly at this publication boundary.
 */
const moduleModeFor = (mode) => {
    switch (mode) {
        case CursorMode_1.CursorMode.Auto:
        case CursorMode_1.CursorMode.Disabled:
        case CursorMode_1.CursorMode.Custom:
            return SpecsInteractionModule.CursorVisualMode.Auto;
        case CursorMode_1.CursorMode.Translate:
            return SpecsInteractionModule.CursorVisualMode.Translate;
        case CursorMode_1.CursorMode.ScaleTopLeft:
            return SpecsInteractionModule.CursorVisualMode.ScaleTopLeft;
        case CursorMode_1.CursorMode.ScaleTopRight:
            return SpecsInteractionModule.CursorVisualMode.ScaleTopRight;
        default:
            return SpecsInteractionModule.CursorVisualMode.Auto;
    }
};
/**
 * Owns the hand-only cursor policy that remains in TypeScript: visual treatment, explicit
 * visibility, Ray selection, and higher-priority cursor locks. SpecsInteractionModule read-back
 * supplies the rendered cursor position and opacity; this class never solves or writes a hand
 * cursor transform.
 *
 * @internal
 */
class HandCursorCoordinator {
    constructor(hand, interactor, dependencies = {}) {
        this.interactor = interactor;
        this.triggerSource = {};
        this.overrideSource = {};
        this.triggerIntent = {
            kind: "plane",
            origin: vec3.zero(),
            normal: vec3.zero(),
            fallback: vec3.zero()
        };
        this.overrideIntent = { kind: "position", position: vec3.zero() };
        this.manipulationIntent = {
            kind: "collider",
            collider: null,
            worldPosition: vec3.zero()
        };
        this.publishState = {
            mode: SpecsInteractionModule.CursorVisualMode.Auto,
            holdProgress: 0,
            holdThresholdMs: 0,
            secondaryTriggering: false,
            poking: false,
            nearField: false
        };
        this.triggerLatch = null;
        this.manipulationTarget = null;
        this.manipulationCollider = null;
        this.lockedTrigger = Interactor_1.InteractorTriggerType.None;
        this.triggerCursorSuppressed = false;
        this.requestedVisible = true;
        this._cursorMode = CursorMode_1.CursorMode.Auto;
        this.warnedCustom = false;
        this.suspended = false;
        this.destroyed = false;
        this.actionTimerHoldProgressOverride = null;
        this.actionTimerHoldThresholdOverrideMs = 0;
        this.positionOverride = null;
        const registry = dependencies.registry ?? (0, InteractorRegistry_1.interactorRegistry)();
        this.arbiter = dependencies.arbiter ?? (0, CursorLockArbiter_1.cursorLockArbiterFor)(hand);
        this.readback = dependencies.readback ?? new HandCursorReadback_1.HandCursorReadback(hand, registry);
        this.ownsVisualPublisher =
            dependencies.visualPublisher === undefined && dependencies.visualStateFactory !== undefined;
        this.visualPublisher =
            dependencies.visualPublisher ??
                (dependencies.visualStateFactory === undefined
                    ? registry.cursorVisualStatePublisherFor(hand)
                    : new CursorVisualStatePublisher_1.CursorVisualStatePublisher(hand, registry, dependencies.visualStateFactory));
        this.interactionManager = dependencies.interactionManager ?? InteractionManager_1.InteractionManager.getInstance();
        this.log = dependencies.log ?? new NativeLogger_1.default(TAG);
        this.manipulationPredicate = dependencies.manipulationPredicate ?? defaultManipulationPredicate;
        this.cameraForward = dependencies.cameraForward ?? (() => WorldCameraFinderProvider_1.default.getInstance().forward());
        const snapshot = this.readback.refresh(false);
        this.frame = {
            cursor: snapshot.cursor,
            ray: snapshot.ray,
            cursorAlpha: 0,
            cursorVisible: false,
            rayAlpha: 0,
            rayVisible: false,
            requestedVisible: true
        };
        this.trackingLockState = interactor.isTracking() ? "available" : "lost";
        this.unsubscribeHandFound = interactor.hand.onHandFound.add(() => this.handleHandFound());
        this.unsubscribeHandLost = interactor.hand.onHandLost.add(() => this.handleHandLost());
    }
    get cursorMode() {
        return this._cursorMode;
    }
    set cursorMode(mode) {
        if (!(0, CursorMode_1.isCursorMode)(mode)) {
            this.log.w("Ignoring an unsupported cursor mode.");
            return;
        }
        this._cursorMode = mode;
        if (mode === CursorMode_1.CursorMode.Custom && !this.warnedCustom) {
            this.warnedCustom = true;
            this.log.w("Custom hand cursors are not rendered by SpecsInteractionModule; using the module's Auto visual.");
        }
    }
    setVisible(visible) {
        this.requestedVisible = visible;
    }
    /** @internal Supplies a cursor-only action-timer state owned by InteractorCursor. */
    setActionTimerOverride(holdProgress, holdThresholdMs) {
        this.actionTimerHoldProgressOverride = holdProgress;
        this.actionTimerHoldThresholdOverrideMs = holdProgress === null ? 0 : holdThresholdMs;
    }
    /**
     * Retires persistent cursor ownership while the component that owns this coordinator is disabled.
     * The owner's visibility request is preserved so resume can restore the same policy.
     */
    suspend() {
        if (this.destroyed || this.suspended) {
            return;
        }
        this.suspended = true;
        this.clearTriggerClaims();
        this.arbiter.release(this.overrideSource);
        this.visualPublisher.setVisible(false);
        this.frame.cursorAlpha = 0;
        this.frame.cursorVisible = false;
        this.frame.rayAlpha = 0;
        this.frame.rayVisible = false;
    }
    /** Allows the next update to rebuild cursor ownership from the interactor's current state. */
    resume() {
        if (!this.destroyed) {
            this.suspended = false;
        }
    }
    /** Refreshes module read-back, publishes policy edges, and returns one reused frame view. */
    update() {
        if (this.destroyed) {
            return this.frame;
        }
        if (this.suspended) {
            // Disabled cursors retain this lightweight revision check so a hidden claim cannot disappear
            // if the module replaces its interactor handle while the owning component is suspended.
            this.visualPublisher.reconcile();
            return this.frame;
        }
        this.updateLocks();
        this.publishVisualState();
        const policyVisible = this.requestedVisible && this._cursorMode !== CursorMode_1.CursorMode.Disabled && !this.triggerCursorSuppressed;
        const targetVisual = this.currentTargetingVisual();
        // Resolve Ray-versus-cursor selection independently from built-in presentation visibility.
        // Lens-owned cursor visuals still need an accurate cursorAlpha while SIK's visual is hidden.
        const rayRequested = this.positionOverride === null &&
            (this.interactor.activeTargetingMode & Interactor_1.TargetingMode.Indirect) !== 0 &&
            targetVisual === Interactable_1.TargetingVisual.Ray;
        const snapshot = this.readback.refresh(rayRequested);
        const canDrawRay = snapshot.cursor.isTracked && snapshot.ray.isTracked;
        const logicalRayVisible = rayRequested && canDrawRay;
        const cursorVisible = policyVisible && !logicalRayVisible;
        const rayVisible = policyVisible && logicalRayVisible;
        this.visualPublisher.setVisible(cursorVisible);
        this.frame.cursorAlpha = !logicalRayVisible && snapshot.cursor.isTracked ? snapshot.cursor.opacity : 0;
        this.frame.cursorVisible = cursorVisible && this.frame.cursorAlpha > CURSOR_VISIBILITY_THRESHOLD;
        this.frame.rayAlpha = rayVisible ? snapshot.cursor.opacity : 0;
        this.frame.rayVisible = rayVisible;
        this.frame.requestedVisible = this.requestedVisible;
        return this.frame;
    }
    destroy() {
        if (this.destroyed) {
            return;
        }
        this.triggerLatch = null;
        this.manipulationTarget = null;
        this.manipulationCollider = null;
        this.lockedTrigger = Interactor_1.InteractorTriggerType.None;
        this.triggerCursorSuppressed = false;
        this.unsubscribeHandFound();
        this.unsubscribeHandLost();
        this.arbiter.removeSource(this.triggerSource);
        this.arbiter.removeSource(this.overrideSource);
        this.positionOverride = null;
        if (this.ownsVisualPublisher) {
            this.visualPublisher.destroy();
        }
        else {
            this.visualPublisher.resetToHidden();
        }
        this.frame.cursorAlpha = 0;
        this.frame.cursorVisible = false;
        this.frame.rayAlpha = 0;
        this.frame.rayVisible = false;
        this.destroyed = true;
    }
    updateLocks() {
        const currentTrigger = this.interactor.currentTrigger;
        if (!this.interactor.isActive() || this.trackingLockState !== "available") {
            this.clearTriggerClaims();
            this.arbiter.release(this.overrideSource);
            if (this.trackingLockState === "awaiting-neutral" &&
                !this.isCursorLockTrigger(currentTrigger) &&
                !this.interactor.isSecondaryTriggering) {
                // Hand tracking events may arrive between regular Update and this LateUpdate. Consume one
                // neutral frame before rearming so a trigger value from the previous tracking epoch cannot
                // recreate a persistent module lock later in the same frame.
                this.trackingLockState = "available";
            }
            return;
        }
        // Reconcile an earlier publication failure. A fresh native handle waits for the current
        // frame's renewal below rather than restoring a claim from the previous frame.
        this.arbiter.reconcile();
        if ((this.triggerLatch !== null && isDestroyedInteractable(this.triggerLatch.interactable)) ||
            (this.manipulationTarget !== null && isDestroyedInteractable(this.manipulationTarget))) {
            this.triggerLatch = null;
            this.manipulationTarget = null;
            this.manipulationCollider = null;
            this.triggerCursorSuppressed = true;
            this.arbiter.release(this.triggerSource);
        }
        // Interactables may replace their collider roster while a pinch is held. Re-resolve the claim
        // instead of leaving the module locked to a collider it no longer owns.
        let manipulationClaimInvalidated = false;
        if (this.manipulationTarget !== null &&
            (this.manipulationCollider === null ||
                isNull(this.manipulationCollider) ||
                !this.interactionManager.isColliderRegisteredToInteractable(this.manipulationTarget, this.manipulationCollider))) {
            this.manipulationTarget = null;
            this.manipulationCollider = null;
            this.lockedTrigger = Interactor_1.InteractorTriggerType.None;
            manipulationClaimInvalidated = true;
        }
        const hasPrimaryLockTrigger = this.isCursorLockTrigger(currentTrigger);
        if (this.triggerCursorSuppressed && hasPrimaryLockTrigger && currentTrigger !== this.lockedTrigger) {
            this.triggerCursorSuppressed = false;
            this.lockedTrigger = Interactor_1.InteractorTriggerType.None;
        }
        // Secondary activation suppresses the primary trigger after its cursor claim has latched. Keep
        // that claim until the secondary interaction ends so the module cursor follows SIK's held target.
        if (!hasPrimaryLockTrigger && !this.interactor.isSecondaryTriggering) {
            this.clearTriggerClaims();
        }
        else if (hasPrimaryLockTrigger &&
            !this.triggerCursorSuppressed &&
            (this.lockedTrigger !== currentTrigger || (this.triggerLatch === null && this.manipulationTarget === null))) {
            this.latchCurrentTrigger(currentTrigger);
        }
        if (manipulationClaimInvalidated && this.triggerLatch === null && this.manipulationTarget === null) {
            this.arbiter.release(this.triggerSource);
        }
        if (this.triggerLatch !== null) {
            this.refreshTriggerPlane();
            const intent = this.triggerIntent;
            intent.origin.copyFrom(this.triggerLatch.planePoint);
            intent.normal.copyFrom(this.triggerLatch.planeNormal);
            intent.fallback.copyFrom(this.triggerLatch.initialWorld);
            this.arbiter.claim(this.triggerSource, CursorLockArbiter_1.CursorLockPriority.Trigger, intent);
        }
        else if (this.manipulationTarget !== null && this.manipulationCollider !== null) {
            const intent = this.manipulationIntent;
            intent.collider = this.manipulationCollider;
            this.arbiter.claim(this.triggerSource, CursorLockArbiter_1.CursorLockPriority.Trigger, intent);
        }
        if (this.positionOverride === null) {
            this.arbiter.release(this.overrideSource);
        }
        else {
            this.overrideIntent.position.copyFrom(this.positionOverride);
            this.arbiter.claim(this.overrideSource, CursorLockArbiter_1.CursorLockPriority.Override, this.overrideIntent);
        }
    }
    handleHandFound() {
        if (this.trackingLockState === "lost") {
            this.trackingLockState = "awaiting-neutral";
        }
    }
    handleHandLost() {
        this.trackingLockState = "lost";
        this.clearTriggerClaims();
        this.arbiter.release(this.overrideSource);
    }
    latchCurrentTrigger(trigger) {
        const interactable = this.interactor.currentInteractable;
        const hit = this.interactor.targetHitPosition;
        if (interactable === null || hit === null || isDestroyedInteractable(interactable)) {
            return;
        }
        if (trigger === Interactor_1.InteractorTriggerType.Pinch && this.manipulationPredicate(interactable)) {
            const collider = this.registeredManipulationCollider(interactable);
            if (collider === null) {
                return;
            }
            this.triggerLatch = null;
            this.manipulationTarget = interactable;
            this.manipulationCollider = collider;
            this.manipulationIntent.collider = collider;
            this.manipulationIntent.worldPosition.copyFrom(hit);
            this.lockedTrigger = trigger;
            return;
        }
        const transform = interactable.sceneObject.getTransform().getWorldTransform();
        const parentPlane = interactable.ignoreInteractionPlane ? null : this.enabledParentPlane(interactable);
        this.manipulationTarget = null;
        this.manipulationCollider = null;
        this.triggerLatch = {
            interactable,
            localHit: transform.inverse().multiplyPoint(hit),
            initialWorld: hit.clone(),
            planePoint: hit.clone(),
            planeNormal: (parentPlane === null ? this.cameraForward() : parentPlane.normal).clone()
        };
        this.lockedTrigger = trigger;
    }
    refreshTriggerPlane() {
        const latch = this.triggerLatch;
        if (isDestroyedInteractable(latch.interactable)) {
            return;
        }
        const transform = latch.interactable.sceneObject.getTransform().getWorldTransform();
        const worldPoint = transform.multiplyPoint(latch.localHit);
        latch.planePoint.copyFrom(worldPoint);
        const parentPlane = this.enabledParentPlane(latch.interactable);
        if (parentPlane !== null && !latch.interactable.ignoreInteractionPlane) {
            const normal = parentPlane.normal;
            latch.planeNormal.copyFrom(normal);
        }
    }
    clearTriggerClaims() {
        this.triggerLatch = null;
        this.manipulationTarget = null;
        this.manipulationCollider = null;
        this.lockedTrigger = Interactor_1.InteractorTriggerType.None;
        this.triggerCursorSuppressed = false;
        this.arbiter.release(this.triggerSource);
    }
    isCursorLockTrigger(trigger) {
        return trigger === Interactor_1.InteractorTriggerType.Pinch || trigger === Interactor_1.InteractorTriggerType.Poke;
    }
    registeredManipulationCollider(interactable) {
        const hitCollider = this.interactor.targetHitInfo?.hit.collider;
        if (hitCollider !== null &&
            hitCollider !== undefined &&
            !isNull(hitCollider) &&
            this.interactionManager.isColliderRegisteredToInteractable(interactable, hitCollider)) {
            return hitCollider;
        }
        const colliders = interactable.colliders;
        for (let i = 0; i < colliders.length; i++) {
            const collider = colliders[i];
            if (!isNull(collider) && this.interactionManager.isColliderRegisteredToInteractable(interactable, collider)) {
                return collider;
            }
        }
        return null;
    }
    publishVisualState() {
        const hasOverride = this.actionTimerHoldProgressOverride !== null;
        const holdProgress = this.actionTimerHoldProgressOverride ?? this.interactor.holdTimerProgress;
        const state = this.publishState;
        state.mode = moduleModeFor(this._cursorMode);
        state.holdProgress = holdProgress;
        state.holdThresholdMs = hasOverride
            ? this.actionTimerHoldThresholdOverrideMs
            : holdProgress > 0 || this.interactor.isSecondaryTriggering
                ? this.interactor.secondaryTriggerHoldThreshold
                : 0;
        state.secondaryTriggering = this.interactor.isSecondaryTriggering;
        state.poking = this.interactor.currentTrigger === Interactor_1.InteractorTriggerType.Poke;
        state.nearField = this.interactor.fieldState !== SpecsInteractionModule.FieldState.FarField;
        this.visualPublisher.publish(state);
    }
    currentTargetingVisual() {
        const interactable = this.triggerLatch?.interactable ?? this.manipulationTarget ?? this.interactor.currentInteractable;
        if (interactable === null || isDestroyedInteractable(interactable)) {
            return Interactable_1.TargetingVisual.None;
        }
        const plane = this.enabledParentPlane(interactable);
        if (plane !== null && !interactable.ignoreInteractionPlane) {
            return plane.targetingVisual;
        }
        return interactable.targetingVisual;
    }
    enabledParentPlane(interactable) {
        const plane = this.interactionManager.getParentPlane(interactable);
        return plane !== null && plane.enabled && plane.sceneObject.isEnabledInHierarchy ? plane : null;
    }
}
exports.HandCursorCoordinator = HandCursorCoordinator;
//# sourceMappingURL=HandCursorCoordinator.js.map