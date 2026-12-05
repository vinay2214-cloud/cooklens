"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HandInteractor = exports.MINIMUM_PINCH_STRENGTH = exports.FieldTargetingMode = void 0;
var __selfType = requireType("./HandInteractor");
function component(target) {
    target.getTypeName = function () { return __selfType; };
    if (target.prototype.hasOwnProperty("getTypeName"))
        return;
    Object.defineProperty(target.prototype, "getTypeName", {
        value: function () { return __selfType; },
        configurable: true,
        writable: true
    });
}
const Interactable_1 = require("../../Components/Interaction/Interactable/Interactable");
const HandInputData_1 = require("../../Providers/HandInputData/HandInputData");
const Event_1 = require("../../Utils/Event");
const FrameCache_1 = require("../../Utils/FrameCache");
const validate_1 = require("../../Utils/validate");
const InteractionManager_1 = require("../InteractionManager/InteractionManager");
const BaseInteractor_1 = require("../Interactor/BaseInteractor");
const DragProvider_1 = require("../Interactor/DragProvider");
const HandRayProvider_1 = require("../Interactor/HandRayProvider");
const IndirectTargetProvider_1 = require("../Interactor/IndirectTargetProvider");
const Interactor_1 = require("../Interactor/Interactor");
const PhysicalInteractionProvider_1 = require("../Interactor/PhysicalInteractionProvider");
const FieldLockPublisher_1 = require("../SpecsInteraction/FieldLockPublisher");
const HandFieldController_1 = require("../SpecsInteraction/HandFieldController");
const InteractionQuery_1 = require("../SpecsInteraction/InteractionQuery");
const InteractionRuntime_1 = require("../SpecsInteraction/InteractionRuntime");
const ProximitySource_1 = require("../SpecsInteraction/ProximitySource");
/** Flat plane-distance threshold (cm) used for all non-far-field targeting modes. */
const SECONDARY_TRIGGER_NON_FAR_FIELD_THRESHOLD_CM = 1.5;
// Shared fallback avoids allocating an empty result when no physical interaction provider exists.
const EMPTY_INTERACTION_PLANES = [];
/**
 * @deprecated Use `SpecsInteractionModule.FieldState`. The legacy `Direct` name maps to
 * `SpecsInteractionModule.FieldState.Physical`.
 */
exports.FieldTargetingMode = {
    [SpecsInteractionModule.FieldState.FarField]: "FarField",
    [SpecsInteractionModule.FieldState.NearField]: "NearField",
    [SpecsInteractionModule.FieldState.Physical]: "Direct",
    [SpecsInteractionModule.FieldState.BehindNearField]: "BehindNearField",
    FarField: SpecsInteractionModule.FieldState.FarField,
    NearField: SpecsInteractionModule.FieldState.NearField,
    Direct: SpecsInteractionModule.FieldState.Physical,
    BehindNearField: SpecsInteractionModule.FieldState.BehindNearField
};
const HANDUI_INTERACTION_DISTANCE_THRESHOLD_CM = 15;
// The minimum pinch strength required to trigger a pinch instead of a poke during direct targeting.
exports.MINIMUM_PINCH_STRENGTH = 0.2;
/**
 * This class handles hand interactions within the InteractionKit. It provides various configurations for hand types and raycast types.
 *
 */
let HandInteractor = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseInteractor_1.default;
    var HandInteractor = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.handType = this.handType;
            this.directColliderEnterRadius = this.directColliderEnterRadius;
            /**
             * The radius in cm around the midpoint of the index/thumb to de-target Interactables (for bistable thresholding).
             */
            this.directColliderExitRadius = this.directColliderExitRadius;
            /**
             * Controls the minimum distance the hand must move during direct interaction to be considered a drag. When the
             * distance between the interaction origin position and current position exceeds this threshold, dragging behavior is
             * detected and tracked. Lower values make dragging more sensitive and easier to trigger, while higher values require
             * more deliberate movement before dragging begins.
             */
            this.directDragThreshold = this.directDragThreshold;
            this.forcePokeOnNonDominantPalmProximity = this.forcePokeOnNonDominantPalmProximity;
            this.handProvider = HandInputData_1.HandInputData.getInstance();
            // Lazy event (see BaseInteractor's _events): created on first subscribe, dispatched via `?.invoke`.
            this._onFieldStateChangedEvent = null;
            this.physicalInteractionProvider = null;
            this.targetProvidersActive = false;
            this.fieldLockPublisher = null;
            this.lastNotifiedFieldState = SpecsInteractionModule.FieldState.FarField;
            // Frame cache for expensive computations
            this.frameCache = FrameCache_1.FrameCache.getInstance();
            this.frameCacheKeys = [];
        }
        __initialize() {
            super.__initialize();
            this.handType = this.handType;
            this.directColliderEnterRadius = this.directColliderEnterRadius;
            /**
             * The radius in cm around the midpoint of the index/thumb to de-target Interactables (for bistable thresholding).
             */
            this.directColliderExitRadius = this.directColliderExitRadius;
            /**
             * Controls the minimum distance the hand must move during direct interaction to be considered a drag. When the
             * distance between the interaction origin position and current position exceeds this threshold, dragging behavior is
             * detected and tracked. Lower values make dragging more sensitive and easier to trigger, while higher values require
             * more deliberate movement before dragging begins.
             */
            this.directDragThreshold = this.directDragThreshold;
            this.forcePokeOnNonDominantPalmProximity = this.forcePokeOnNonDominantPalmProximity;
            this.handProvider = HandInputData_1.HandInputData.getInstance();
            // Lazy event (see BaseInteractor's _events): created on first subscribe, dispatched via `?.invoke`.
            this._onFieldStateChangedEvent = null;
            this.physicalInteractionProvider = null;
            this.targetProvidersActive = false;
            this.fieldLockPublisher = null;
            this.lastNotifiedFieldState = SpecsInteractionModule.FieldState.FarField;
            // Frame cache for expensive computations
            this.frameCache = FrameCache_1.FrameCache.getInstance();
            this.frameCacheKeys = [];
        }
        get onFieldStateChanged() {
            return (this._onFieldStateChangedEvent ??= new Event_1.default());
        }
        /** @deprecated Use {@link onFieldStateChanged}. */
        get onFieldTargetingModeChanged() {
            return this.onFieldStateChanged;
        }
        onAwake() {
            this.inputType = this.handType === "left" ? Interactor_1.InteractorInputType.LeftHand : Interactor_1.InteractorInputType.RightHand;
            this._hand = this.handProvider.getHand(this.handType);
            const registryHand = this.handType === "left" ? "left" : "right";
            const runtimeProfile = (0, InteractionRuntime_1.interactionRuntime)().getRuntimeProfile();
            if (runtimeProfile.kind === "specs") {
                this.fieldLockPublisher = (0, FieldLockPublisher_1.fieldLockPublisherFor)(registryHand);
            }
            const cachePrefix = this.frameCache.createUniqueKey(`HandInteractor_${this.handType}`);
            const cacheKey = (name) => {
                const key = `${cachePrefix}_${name}`;
                this.frameCacheKeys.push(key);
                return key;
            };
            // All FrameCache-wrapped per-frame functions in one container (see _cachedFns), built together here.
            this._cachedFns = {
                preventTargetUpdate: this.frameCache.wrapMethod(cacheKey("preventTargetUpdate"), this, this.computePreventTargetUpdate),
                isActive: this.frameCache.wrapMethod(cacheKey("isActive"), this, this.computeIsActive),
                isTargeting: this.frameCache.wrap(cacheKey("isTargeting"), () => this._hand?.isInTargetingPose() ?? false),
                direction: this.frameCache.wrap(cacheKey("direction"), () => this.computeDirection()),
                startPoint: this.frameCache.wrap(cacheKey("startPoint"), () => this.activeTargetProvider?.startPoint ?? null),
                // All consumers share one state-and-plane lookup per hand per frame.
                fieldSnapshot: this.frameCache.wrap(cacheKey("fieldSnapshot"), () => this.fieldController.read()),
                // Transition-aware ray and plane reads must agree on the same instant within a frame.
                fieldTransitionInfo: this.frameCache.wrap(cacheKey("fieldTransitionInfo"), () => this.fieldController.transitionInfo()),
                hoveredInteractables: this.frameCache.wrap(cacheKey("hoveredInteractables"), () => Array.from(this.activeTargetProvider.currentInteractableSet))
            };
            this.handRayProvider = (0, HandRayProvider_1.createHandRayProvider)(runtimeProfile, {
                handType: registryHand,
                handInteractor: this
            });
            this.indirectTargetProvider = new IndirectTargetProvider_1.default(this, {
                maxRayDistance: this.maxRaycastDistance,
                rayProvider: this.handRayProvider,
                shouldPreventTargetUpdate: () => {
                    return this.preventTargetUpdate();
                }
            }, (0, InteractionQuery_1.createInteractionQuery)(runtimeProfile));
            this.indirectDragProvider = new DragProvider_1.DragProvider(this.indirectDragThreshold);
            if (this.directColliderEnterRadius >= this.directColliderExitRadius) {
                throw Error(`The direct collider enter radius should be less than the exit radius for bistable threshold behavior.`);
            }
            // Skipped for the module-backed mouse profile, which has no tracked hand to probe or cast
            // against. Lens Studio Preview does not use that profile; it runs the legacy path.
            if (runtimeProfile.kind !== "preview") {
                // One physical provider coordinates fingertip contact, poke, and direct pinch state.
                this.physicalInteractionProvider = new PhysicalInteractionProvider_1.PhysicalInteractionProvider(this, {
                    handType: registryHand,
                    shouldPreventTargetUpdate: () => {
                        return this.preventTargetUpdate();
                    },
                    drawDebug: this.drawDebug,
                    colliderEnterRadius: this.directColliderEnterRadius,
                    colliderExitRadius: this.directColliderExitRadius
                }, (0, InteractionQuery_1.createInteractionQuery)(runtimeProfile), (0, ProximitySource_1.createProximitySourceFactory)(runtimeProfile));
            }
            this.fieldController = (0, HandFieldController_1.createHandFieldController)(runtimeProfile, {
                hand: registryHand,
                planeLookup: (sceneObject) => InteractionManager_1.InteractionManager.getInstance().getInteractionPlaneBySceneObject(sceneObject),
                indexTip: () => this._hand.indexTip?.position ?? null,
                farFieldRay: () => this.handRayProvider.getFarFieldRaycastInfo(),
                nearbyPlanes: () => this.physicalInteractionProvider?.currentInteractionPlanes ?? EMPTY_INTERACTION_PLANES,
                inFoV: (point) => this.cameraProvider.inFoV(point)
            });
            this.physicalDragProvider = new DragProvider_1.DragProvider(this.directDragThreshold);
            this.activeTargetProvider = this.indirectTargetProvider;
            this.dragProvider = this.indirectDragProvider;
            this.defineSceneEvents();
        }
        /**
         * @returns the TrackedHand that this HandInteractor is using for tracking information.
         */
        get hand() {
            return this._hand;
        }
        get startPoint() {
            return this._cachedFns.startPoint()?.clone() ?? null;
        }
        get endPoint() {
            return this.activeTargetProvider?.endPoint ?? null;
        }
        get direction() {
            return this._cachedFns.direction()?.clone() ?? null;
        }
        computeDirection() {
            // Gate on activeTargetProvider identity, not activeTargetingMode. When the physical
            // provider is active, (startPoint, direction) must come from the same provider, so
            // direction must be the physical provider's ray, not the shoulder→cursor indirect
            // ray. Otherwise direct pinch falls through to
            // the indirect direction and consumers that build a ray from (startPoint, direction)
            // see a one-frame discontinuity on poke→pinch transition.
            if (this.activeTargetProvider === this.physicalInteractionProvider) {
                return this.physicalInteractionProvider?.direction ?? null;
            }
            return this.indirectTargetProvider?.direction ?? null;
        }
        get orientation() {
            return this._hand?.getPinchDirection() ?? null;
        }
        get distanceToTarget() {
            return this.activeTargetProvider?.currentInteractableHitInfo?.hit.distance ?? null;
        }
        get targetHitPosition() {
            return this.activeTargetProvider?.currentInteractableHitInfo?.hit.position ?? null;
        }
        get targetHitInfo() {
            return this.activeTargetProvider?.currentInteractableHitInfo ?? null;
        }
        get activeTargetingMode() {
            // For PhysicalInteractionProvider, derive the actual targeting mode from the current trigger
            // since it supports both Poke and Direct modes
            if (this.activeTargetProvider === this.physicalInteractionProvider) {
                if (this.currentTrigger === Interactor_1.InteractorTriggerType.Poke) {
                    return Interactor_1.TargetingMode.Poke;
                }
                else if (this.currentTrigger === Interactor_1.InteractorTriggerType.Pinch) {
                    return Interactor_1.TargetingMode.Direct;
                }
                // If hovering (no trigger yet), use the targetHitInfo's targetMode if available
                return this.targetHitInfo?.targetMode ?? Interactor_1.TargetingMode.Direct;
            }
            // For IndirectTargetProvider or other providers, use their static targetingMode
            return this.activeTargetProvider?.targetingMode ?? Interactor_1.TargetingMode.None;
        }
        get maxRaycastDistance() {
            return this._maxRaycastDistance;
        }
        set maxRaycastDistance(value) {
            if (value <= 0) {
                throw new Error(`maxRaycastDistance must be > 0, got ${value}`);
            }
            this._maxRaycastDistance = value;
            if (this.indirectTargetProvider !== undefined) {
                this.indirectTargetProvider.maxRayDistance = value;
            }
        }
        get interactionStrength() {
            // PhysicalInteractionProvider returns appropriate strength for both poke and pinch
            if (this.activeTargetProvider === this.physicalInteractionProvider) {
                return this.physicalInteractionProvider?.interactionStrength ?? null;
            }
            // Indirect uses pinch strength
            return this._hand?.getPinchStrength() ?? null;
        }
        /**
         * Set if the Interactor is should draw a debug gizmo of collider/raycasts in the scene.
         */
        set drawDebug(debug) {
            this._drawDebug = debug;
            // If the target providers have not been created yet, no need to manually set the drawDebug.
            if (!this.indirectTargetProvider || !this.physicalInteractionProvider) {
                return;
            }
            this.indirectTargetProvider.drawDebug = debug;
            this.physicalInteractionProvider.drawDebug = debug;
        }
        /**
         * @returns if the Interactor is currently drawing a debug gizmo of collider/raycasts in the scene.
         */
        get drawDebug() {
            return this._drawDebug;
        }
        get isHoveringCurrentInteractable() {
            if (!this.currentInteractable) {
                return null;
            }
            // PhysicalInteractionProvider handles poke edge cases internally via currentInteractableSet
            return this.activeTargetProvider.isHoveringInteractable(this.currentInteractable);
        }
        get hoveredInteractables() {
            // The cached array is internal frame storage. Return an owned copy so callers cannot mutate
            // another consumer's view or corrupt subsequent reads in the same frame.
            return this._cachedFns.hoveredInteractables().slice();
        }
        isHoveringInteractable(interactable) {
            return this.activeTargetProvider.isHoveringInteractable(interactable);
        }
        /**
         * Returns whether the index-finger spherecast is currently intersecting the given
         * Interactable's collider, independent of IK's gesture lifecycle. Returns false
         * when the physical interaction provider is not the active target provider (e.g.
         * during far-field indirect targeting).
         *
         * For hierarchy-aware "is the user engaged with this surface?" checks, prefer
         * the cross-interactor `Interactor.isHoveringInteractableHierarchy(interactable)`
         * — it handles the common case where a child collider is touched but the parent
         * isn't, and works for non-Hand interactors too.
         *
         * @see PhysicalInteractionProvider.isIndexFingerTouching
         */
        isIndexFingerTouching(interactable) {
            return this.physicalInteractionProvider?.isIndexFingerTouching(interactable) ?? false;
        }
        isHoveringInteractableHierarchy(interactable) {
            if (this.activeTargetProvider.isHoveringInteractable(interactable)) {
                return true;
            }
            for (const hoveredInteractable of this.activeTargetProvider.currentInteractableSet) {
                if (hoveredInteractable.isDescendantOf(interactable)) {
                    return true;
                }
            }
            return false;
        }
        /**
         * Plane intersection computed against the PIP (physical) ray — fingertip-forward,
         * anchored at the swept-volume start point — regardless of which target provider
         * is currently active.
         *
         * Use this in consumers that need a stable source-of-truth across PIP↔Indirect
         * transitions. The standard `raycastPlaneIntersection` reads `startPoint` and
         * `direction` from `activeTargetProvider`; when the hand briefly retracts past
         * PIP's swept volume mid-gesture (e.g. a lateral poke-scroll that exits a child
         * collider), IK swaps to the indirect provider and the plane intersection
         * snaps from the fingertip-forward ray to the shoulder→cursor ray. Pinning to
         * PIP keeps the intersection geometrically continuous through that swap.
         *
         * Returns null when the physical provider is unavailable, the cast ray is
         * degenerate, or the ray is parallel to the plane.
         */
        physicalRaycastPlaneIntersection(interactable) {
            const pip = this.physicalInteractionProvider;
            if (pip === undefined || pip === null || interactable === null) {
                return null;
            }
            const origin = pip.startPoint;
            const direction = pip.direction;
            if (direction === null) {
                return null;
            }
            // Same plane-intersection math as BaseInteractor.raycastPlaneIntersection:
            //   t = ((planeOrigin − rayOrigin) · normal) / (direction · normal)
            //   intersection = rayOrigin + direction * t
            const transform = interactable.sceneObject.getTransform();
            const normal = transform.forward;
            const originToPlane = transform.getWorldPosition();
            originToPlane.subInPlace(origin);
            const denom = direction.dot(normal);
            // Reject near-parallel rays — exactly-zero check misses small floats that
            // produce huge parametric values when divided. Matches the epsilon-guard
            // pattern in BaseInteractor.rayPlaneIntersection. Both `direction` and
            // `normal` are unit-length here, so denom is dimensionless cos(angle);
            // 1e-6 only rejects rays at ≈89.99994° from the plane normal.
            if (Math.abs(denom) < 1e-6) {
                return null;
            }
            const parametricValue = originToPlane.dot(normal) / denom;
            const intersection = direction.uniformScale(parametricValue);
            intersection.addInPlace(origin);
            return intersection;
        }
        /**
         * Hierarchy-aware "is PIP currently touching this surface?" check. Mirrors
         * `isHoveringInteractableHierarchy` but reads from PIP's `currentInteractableSet`
         * instead of `activeTargetProvider.currentInteractableSet` — so the answer is
         * not influenced by a transient swap to indirect targeting mid-gesture.
         *
         * Returns true if PIP is touching this Interactable directly, or any of its
         * descendants (e.g. a child Toggle nested inside a ScrollWindow). Returns false
         * if PIP is unavailable.
         */
        isPhysicallyTouchingHierarchy(interactable) {
            const pip = this.physicalInteractionProvider;
            if (pip === undefined || pip === null) {
                return false;
            }
            if (pip.isHoveringInteractable(interactable)) {
                return true;
            }
            for (const candidate of pip.currentInteractableSet) {
                if (candidate.isDescendantOf(interactable)) {
                    return true;
                }
            }
            return false;
        }
        /**
         * Perpendicular projection of the index fingertip onto the Interactable's plane.
         *
         * Unlike `physicalRaycastPlaneIntersection` (which projects along the fingertip's
         * forward ray and is therefore sensitive to finger ROTATION as well as
         * translation), this projection is rotation-invariant — it returns the closest
         * point on the plane to the physical fingertip, regardless of which direction
         * the finger is pointing. Useful for consumers that want scroll-position to
         * track the fingertip's actual physical location (e.g. lateral motion during a
         * poke-scroll) without being amplified by wrist-rotation during impact.
         *
         * Returns null if PIP is unavailable, the fingertip landmark is missing, or
         * `interactable` is null.
         */
        physicalPositionPlaneIntersection(interactable) {
            const pip = this.physicalInteractionProvider;
            if (pip === undefined || pip === null || interactable === null) {
                return null;
            }
            const fingertip = pip.indexTipPosition;
            if (fingertip === null) {
                return null;
            }
            const transform = interactable.sceneObject.getTransform();
            const normal = transform.forward;
            const planeOrigin = transform.getWorldPosition();
            // signedDistance > 0 means fingertip is on the +normal side of the plane.
            const toPoint = fingertip.sub(planeOrigin);
            const signedDistance = toPoint.dot(normal);
            return fingertip.sub(normal.uniformScale(signedDistance));
        }
        /**
         * Signed distance from the index fingertip to the Interactable's plane, in
         * world cm. Positive when the fingertip is on the +normal side (the side the
         * plane "faces"), negative when behind the plane. Useful for measuring
         * forward velocity (per-frame change in this value divided by frame dt) for
         * intent classification during poke-scroll gestures.
         *
         * Returns null if PIP is unavailable, the fingertip landmark is missing, or
         * `interactable` is null.
         */
        physicalSignedDistanceToPlane(interactable) {
            const pip = this.physicalInteractionProvider;
            if (pip === undefined || pip === null || interactable === null) {
                return null;
            }
            const fingertip = pip.indexTipPosition;
            if (fingertip === null) {
                return null;
            }
            const transform = interactable.sceneObject.getTransform();
            const normal = transform.forward;
            const planeOrigin = transform.getWorldPosition();
            return fingertip.sub(planeOrigin).dot(normal);
        }
        /**
         * Pass-through to `PhysicalInteractionProvider.indexKnucklePosition` — the
         * world-space position of the index MCP joint (base of the finger). Distinct
         * from `indexTipPosition` (the tip). Useful when a consumer needs a stable
         * finger-base anchor that doesn't move with finger curl, e.g. to construct a
         * knuckle→tip line and test whether a finger is still poking through a plane.
         *
         * Returns null if PIP is unavailable.
         */
        get indexKnucklePosition() {
            return this.physicalInteractionProvider?.indexKnucklePosition ?? null;
        }
        /**
         * Pass-through to `PhysicalInteractionProvider.indexTipPosition` — exposed at
         * the HandInteractor level so consumers don't have to reach through to PIP.
         *
         * Returns null if PIP is unavailable.
         */
        get indexTipPosition() {
            return this.physicalInteractionProvider?.indexTipPosition ?? null;
        }
        updateState() {
            super.updateState();
            this.fieldController.update(!this.preventTargetUpdate(), this.isActive());
            this._cachedFns.fieldSnapshot.clearCache();
            this._cachedFns.fieldTransitionInfo.clearCache();
            this.notifyFieldStateChanges();
            this.updateTarget();
            this.updatePinchFilter();
            this.updateHoldTimer();
            if (!this.isSecondaryTriggering) {
                this.updateDragVector();
                this.processTriggerEvents();
            }
            this.processSecondaryTriggerEvents();
            this.drawHoldTimerDebug();
            if (this.fieldLockPublisher !== null) {
                this.fieldLockPublisher.update(this, this.computeDesiredFieldLock());
            }
        }
        /** Fires onFieldStateChanged when the displayed field state changes. */
        notifyFieldStateChanges() {
            const state = this.fieldState;
            if (state !== this.lastNotifiedFieldState) {
                this.lastNotifiedFieldState = state;
                this._onFieldStateChangedEvent?.invoke(state);
            }
        }
        /**
         * Field locks follow the existing gesture-driven target-update freeze. Hovering in a physical
         * zone must remain unlocked so SpecsInteractionModule can continue resolving field state.
         */
        computeDesiredFieldLock() {
            if (!this.isActive()) {
                return false;
            }
            // Target selection has assigned currentTrigger for this frame, while the public
            // preventTargetUpdate() value may already have been cached earlier in the frame.
            return this._hand.isPinching() || this.currentTrigger === Interactor_1.InteractorTriggerType.Poke || this.isSecondaryTriggering;
        }
        clearDragProviders() {
            this.physicalDragProvider?.clear();
            this.indirectDragProvider?.clear();
            this.planecastDragProvider.clear();
        }
        get planecastDragVector() {
            // If the hand has been recently found, return vec3.zero() to allow time to determine if pinch is sustained.
            if (this._hand === undefined)
                return vec3.zero();
            return this._hand.isRecentlyFound() ? vec3.zero() : this.planecastDragProvider.currentDragVector;
        }
        set currentDragVector(dragVector) {
            this._currentDragVector = dragVector;
        }
        get currentDragVector() {
            // If the hand has been recently found, return vec3.zero() to allow time to determine if pinch is sustained.
            if (this._hand === undefined)
                return vec3.zero();
            return this._hand.isRecentlyFound() ? vec3.zero() : this._currentDragVector;
        }
        get planecastPoint() {
            if (this.activeTargetProvider === this.indirectTargetProvider) {
                return this.raycastPlaneIntersection(this.currentInteractable);
            }
            else if (this.activeTargetProvider === this.physicalInteractionProvider) {
                return this.positionPlaneIntersection(this.currentInteractable, this._hand.indexTip.position);
            }
            return null;
        }
        clearInteractionPlane(plane) {
            this.physicalInteractionProvider?.clearInteractionPlane(plane);
            this.fieldController.clearPlane(plane);
            this._cachedFns.fieldSnapshot.clearCache();
            this._cachedFns.fieldTransitionInfo.clearCache();
        }
        /** @internal Restores retained local proximity membership after a plane is re-enabled. */
        restoreInteractionPlane(plane) {
            this.physicalInteractionProvider?.restoreInteractionPlane(plane);
        }
        /** @internal Releases retained local proximity membership when a plane is destroyed. */
        forgetInteractionPlane(plane) {
            this.physicalInteractionProvider?.forgetInteractionPlane(plane);
        }
        /**
         * The hand's displayed field state. In the SpecsInteractionModule runtime this is the global
         * hand state and can reflect another Lens's plane; use {@link engagedInteractionPlane} when the
         * behavior also requires a plane registered by this Lens.
         */
        get fieldState() {
            return this._cachedFns.fieldSnapshot().state;
        }
        /** @deprecated Use {@link fieldState}. */
        get fieldTargetingMode() {
            return this.fieldState;
        }
        /**
         * The InteractionPlane registered by this Lens that the hand is engaged with, or null. A
         * non-Far {@link fieldState} can coexist with null when another Lens owns the engaged plane.
         */
        get engagedInteractionPlane() {
            return this._cachedFns.fieldSnapshot().plane;
        }
        /** @deprecated Use {@link engagedInteractionPlane}. */
        get currentInteractionPlane() {
            return this.engagedInteractionPlane;
        }
        /**
         * @returns the cached index tip projection from the most recent update, or null while no plane
         * is engaged. The selected field controller computes it once per frame.
         */
        get cachedIndexProjection() {
            return this._cachedFns.fieldSnapshot().projection;
        }
        /**
         * Indirect-provider ray origin, exposed for cursor positioning during poke.
         * The indirect provider continues updating each frame regardless of which provider
         * is active, so its ray data stays valid throughout poke interactions.
         */
        get indirectStartPoint() {
            return this.indirectTargetProvider?.startPoint ?? null;
        }
        /**
         * Indirect-provider ray direction, exposed for cursor positioning during poke.
         */
        get indirectDirection() {
            return this.indirectTargetProvider?.direction ?? null;
        }
        /** Transition state used to synchronize field-dependent ray and cursor presentation. */
        get fieldModeTransitionInfo() {
            return this._cachedFns.fieldTransitionInfo();
        }
        /**
         * The interaction plane to use for plane-relative reads while a field transition is active.
         * @deprecated Use {@link engagedInteractionPlane} unless transition-aware behavior is required.
         */
        getEffectiveInteractionPlane() {
            return this.fieldController.effectivePlane(this.fieldModeTransitionInfo);
        }
        /**
         * The index-tip projection to use while a field transition is active.
         * @deprecated Use {@link cachedIndexProjection} unless transition-aware behavior is required.
         */
        getEffectiveCachedIndexProjection() {
            return this.fieldController.effectiveProjection(this.fieldModeTransitionInfo);
        }
        /**
         * Returns plane data retained while the local field implementation debounces a near-field exit.
         *
         * @deprecated This exposes transition bookkeeping rather than stable interaction state. Use
         * {@link engagedInteractionPlane} and {@link cachedIndexProjection}. Profiles without a local
         * exit debounce return null values.
         */
        getPendingExitPlaneData() {
            return this.fieldController.pendingExitData();
        }
        /**
         * @returns a normalized value between 0 and 1 representing proximity to an InteractionPlane when in near field mode,
         *          null if in FarField mode.
         */
        get nearFieldProximity() {
            // Both getters share the hand's frame-cached field snapshot.
            const mode = this.fieldState;
            const plane = this.engagedInteractionPlane;
            if (mode === SpecsInteractionModule.FieldState.FarField || plane === null) {
                return null;
            }
            // Use the selected field controller's cached projection.
            const planeProjection = this.cachedIndexProjection;
            if (planeProjection === null) {
                return null;
            }
            if (mode === SpecsInteractionModule.FieldState.NearField || mode === SpecsInteractionModule.FieldState.Physical) {
                return 1 - planeProjection.distance / plane.nearFieldDepth;
            }
            else {
                return 1 + planeProjection.distance / plane.behindZoneDepth;
            }
        }
        isTargeting() {
            return this._cachedFns.isTargeting();
        }
        /**
         * Returns true when the interactor and its hand are both enabled, the hand is not holding
         * a phone, and the SceneObject is enabled in the hierarchy. Cached per frame via FrameCache.
         */
        isActive() {
            return this._cachedFns.isActive();
        }
        computeIsActive() {
            return (this.enabled &&
                (this._hand?.enabled ?? false) &&
                !this._hand.isPhoneInHand &&
                this.sceneObject.isEnabledInHierarchy);
        }
        /**
         * Returns true if the hand this interactor is associated with is both enabled and tracked.
         */
        isTracking() {
            (0, validate_1.validate)(this._hand);
            return this._hand.enabled && this._hand.isTracked();
        }
        /**
         * Returns true if the hand is targeting via far field raycasting.
         */
        isFarField() {
            // If the hand is not yet triggering, check if the raycast actually intersects within the plane's bounds.
            // Only meaningful for indirect (ray) hits: the physical provider's hover hits are synthetic
            // (index/thumb midpoint) or spherecast contacts, and the startPoint→hit segment for a hand at
            // the plane surface is near-parallel to the plane — the intersection test then reports
            // "far field" for a hand that is physically touching the UI, hiding the cursor and glow.
            const plane = this.engagedInteractionPlane;
            if (!this.isTriggering &&
                this.activeTargetProvider === this.indirectTargetProvider &&
                this.currentInteractable !== null &&
                plane !== null &&
                this.startPoint !== null &&
                this.targetHitInfo !== null) {
                return !plane.checkRayIntersection(this.startPoint, this.targetHitInfo.hit.position);
            }
            else {
                return this.fieldState === SpecsInteractionModule.FieldState.FarField;
            }
        }
        /** Returns whether near-field visuals should be active during the current transition. */
        isEffectivelyNearField() {
            const transition = this.fieldModeTransitionInfo;
            if (transition.isTransitioning && transition.toMode === SpecsInteractionModule.FieldState.FarField) {
                return false;
            }
            if (transition.isTransitioning && transition.fromMode === SpecsInteractionModule.FieldState.FarField) {
                return true;
            }
            return !this.isFarField();
        }
        /** Returns the alpha (0-1) that near-field visual elements should use. */
        getNearFieldVisualAlpha() {
            const transition = this.fieldModeTransitionInfo;
            if (transition.isTransitioning) {
                return transition.blendFactor;
            }
            return this.isFarField() ? 0.0 : 1.0;
        }
        isWithinDirectZone() {
            return this.fieldState === SpecsInteractionModule.FieldState.Physical;
        }
        clearCurrentHitInfo() {
            this.indirectTargetProvider?.clearCurrentInteractableHitInfo();
            this.physicalInteractionProvider?.clearCurrentInteractableHitInfo();
        }
        /** {@inheritDoc} */
        setInputEnabled(enabled) {
            super.setInputEnabled(enabled);
            this.handProvider.getHand(this.handType).setEnabled(enabled);
        }
        defineSceneEvents() {
            this.createEvent("OnDisableEvent").bind(() => {
                this.fieldLockPublisher?.removeOwner(this);
                this.resetTargetProviders();
            });
            this.createEvent("OnDestroyEvent").bind(() => {
                this.onDestroy();
            });
        }
        /**
         * Updates the active target provider and current interactable based on hand state.
         * Called every frame to determine which targeting system should be active.
         *
         * This method orchestrates the selection of the appropriate target provider (Indirect, Direct, or Poke)
         * based on hand position, gesture state, and interaction context.
         */
        updateTarget() {
            // If the hand is not active or tracking, set the current trigger to none and handle the selection lifecycle.
            if (!this.isActive()) {
                this.currentTrigger = Interactor_1.InteractorTriggerType.None;
                this.handleSelectionLifecycle(this.activeTargetProvider);
                if (this.targetProvidersActive) {
                    this.resetTargetProviders();
                }
                return;
            }
            this.targetProvidersActive = true;
            // If the user is mid-interaction, do not hijack raycast logic to avoid jerky interactions.
            // Update all target providers with current hand state.
            this.physicalInteractionProvider?.update();
            this.indirectTargetProvider?.update();
            // Select which target provider should be active based on hand state and priorities.
            this.selectActiveTargetProvider();
            // Get trigger type and interactable from the active provider
            // PhysicalInteractionProvider handles trigger determination internally!
            if (this.physicalInteractionProvider !== null && this.activeTargetProvider === this.physicalInteractionProvider) {
                this.currentTrigger = this.physicalInteractionProvider.currentTrigger;
            }
            else if (this.activeTargetProvider === this.indirectTargetProvider && this._hand?.isPinching()) {
                this.currentTrigger = Interactor_1.InteractorTriggerType.Pinch;
            }
            else {
                this.currentTrigger = Interactor_1.InteractorTriggerType.None;
            }
            this.currentInteractable = this.activeTargetProvider?.currentInteractableHitInfo?.interactable ?? null;
            // Handle hover/trigger lifecycle events
            this.handleSelectionLifecycle(this.activeTargetProvider);
        }
        updatePinchFilter() {
            if (!this.isActive()) {
                return;
            }
            if (this.currentInteractable === null) {
                this._hand.useFilteredPinch = false;
                return;
            }
            let useFilteredPinch = this.currentInteractable.useFilteredPinch;
            const ancestorInteractables = this.currentInteractable.sceneObject.getComponentsInAncestors(Interactable_1.Interactable.getTypeName(), false, false);
            for (let i = 0; i < ancestorInteractables.length; i++) {
                useFilteredPinch = useFilteredPinch || ancestorInteractables[i].useFilteredPinch;
            }
            this._hand.useFilteredPinch = useFilteredPinch;
        }
        isPoking() {
            return (this.activeTargetProvider === this.physicalInteractionProvider &&
                this.physicalInteractionProvider?.currentTrigger === Interactor_1.InteractorTriggerType.Poke);
        }
        get pokeIsValid() {
            return this.physicalInteractionProvider?.pokeIsValid ?? false;
        }
        get pokeDepth() {
            return this.physicalInteractionProvider?.pokeDepth ?? 0;
        }
        get normalizedPokeDepth() {
            return this.physicalInteractionProvider?.normalizedPokeDepth ?? 0;
        }
        // ============================================================================
        // Helper methods for provider selection logic
        // ============================================================================
        /**
         * Helper to set both the active target provider and drag provider atomically.
         */
        setActiveProvider(targetProvider, dragProvider) {
            if (this.activeTargetProvider === targetProvider && this.dragProvider === dragProvider) {
                return;
            }
            this.activeTargetProvider = targetProvider;
            this.dragProvider = dragProvider;
            // BaseInteractor snapshots startPoint before provider selection. Clear both ray caches after
            // a switch so later reads cannot combine the old provider's origin with the new provider's
            // direction.
            this.clearTargetProviderCaches();
        }
        /** Clears provider-owned hits and spatial state when targeting stops. */
        resetTargetProviders() {
            this.targetProvidersActive = false;
            this.indirectTargetProvider?.reset();
            this.physicalInteractionProvider?.reset();
            this.clearTargetProviderCaches();
        }
        /** Invalidates public values derived from the selected provider. */
        clearTargetProviderCaches() {
            this._cachedFns.startPoint.clearCache();
            this._cachedFns.direction.clearCache();
            this._cachedFns.hoveredInteractables.clearCache();
        }
        /**
         * Selects which target provider should be active based on hand state and priorities.
         *
         * Priority order:
         * 1. If we were triggering last frame → maintain current provider (prevents switching mid-interaction)
         * 2. Otherwise → select based on targets and hand state (poke is prioritized in selectProviderBasedOnPriority)
         */
        selectActiveTargetProvider() {
            // Priority 1: If we were triggering last frame, maintain current provider to prevent switching mid-interaction
            if ((this.previousTrigger & Interactor_1.InteractorTriggerType.Select) !== 0) {
                return; // Keep current provider
            }
            // Priority 2: Select provider based on what has targets and hand state
            this.selectProviderBasedOnPriority();
        }
        /**
         * Selects provider based on priority:
         * 1. Existing poke target
         * 2. Existing direct (pinch) target
         * 3. Hand targeting is available → choose based on field state
         * 4. Hand targeting is unavailable → default to physical targeting
         */
        selectProviderBasedOnPriority() {
            if (this.physicalInteractionProvider === null) {
                this.setActiveProvider(this.indirectTargetProvider, this.indirectDragProvider);
                return;
            }
            // Check for existing physical interaction (poke or pinch)
            if (this.physicalInteractionProvider.hasTarget()) {
                this.setActiveProvider(this.physicalInteractionProvider, this.physicalDragProvider);
                return;
            }
            // Provider selection follows the profile's authoritative targeting-intent signal. Legacy
            // hand-pose ray availability is deliberately separate from targetingData intent.
            if (this.handRayProvider.isTargetingIntentActive()) {
                this.selectProviderForTargetingIntent();
            }
            else {
                this.setActiveProvider(this.physicalInteractionProvider, this.physicalDragProvider);
            }
        }
        /**
         * Selects provider when hand is actively targeting (pointing/ray gesture).
         * Considers interaction planes and zones to determine the appropriate provider.
         */
        selectProviderForTargetingIntent() {
            if (!this.engagedInteractionPlane) {
                // Without a local engaged plane there is no plane-relative targeting policy to apply.
                this.setActiveProvider(this.indirectTargetProvider, this.indirectDragProvider);
                return;
            }
            // We have an interaction plane - check our position relative to it
            const planeProjection = this.cachedIndexProjection;
            if (planeProjection === null) {
                // Can't project to plane - fall back to indirect with far field drag
                this.setActiveProvider(this.indirectTargetProvider, this.indirectDragProvider);
                return;
            }
            // In normal near field zone - use ray targeting but with physical drag
            this.setActiveProvider(this.indirectTargetProvider, this.physicalDragProvider);
        }
        // ============================================================================
        // End of helper methods
        // ============================================================================
        /**
         * Returns the distance information for near-field transitions.
         * @returns NearFieldTransitionInfo containing distance information, or null if not in near field mode
         */
        get nearFieldTransitionInfo() {
            const plane = this.engagedInteractionPlane;
            if (plane === null) {
                return null;
            }
            const nearFieldDepth = plane.nearFieldDepth;
            // Use the selected field controller's cached projection.
            const distanceToPlane = this.fieldState !== SpecsInteractionModule.FieldState.FarField && this.cachedIndexProjection !== null
                ? this.cachedIndexProjection.distance
                : null;
            return {
                // Deprecated fields kept for backward compatibility
                totalTransitionDistance: nearFieldDepth,
                lerpOffset: 0,
                interactionZoneDistance: nearFieldDepth,
                distanceToPlane: distanceToPlane
            };
        }
        /**
         * Returns a flat threshold for non-far-field modes (poke, direct pinch,
         * near-field) where distance-based scaling is inappropriate because the
         * interactor is physically close to the target. Far-field interactions
         * delegate to the base implementation which scales with distance.
         */
        getEffectiveSecondaryTriggerThreshold(interactorDistance) {
            if (this.fieldState !== SpecsInteractionModule.FieldState.FarField) {
                return SECONDARY_TRIGGER_NON_FAR_FIELD_THRESHOLD_CM;
            }
            return super.getEffectiveSecondaryTriggerThreshold(interactorDistance);
        }
        /**
         * For physical interactions (poke / direct pinch), projects the fingertip
         * position (endPoint) onto the hold plane rather than using ray-plane
         * intersection. The PhysicalInteractionProvider's ray (upper joint →
         * fingertip) is nearly co-planar with the surface, making
         * rayPlaneIntersection unreliable or offset.
         *
         * For all other modes (far-field, near-field pinch) the active target
         * provider is the IndirectTargetProvider whose ray is a proper pointing
         * ray, so we delegate to the base rayPlaneIntersection.
         */
        getCurrentHoldPlanePosition() {
            if (this.activeTargetProvider !== this.physicalInteractionProvider) {
                return super.getCurrentHoldPlanePosition();
            }
            const fingerPos = this.endPoint;
            if (fingerPos === null) {
                return null;
            }
            return this.projectPointOntoHoldPlane(fingerPos);
        }
        /**
         * @returns if we should prevent any updates to the currently targeted item.
         * In the case of pinching (indirect or direct) or poking, we prevent updates to the targeting system.
         * Otherwise, allow updates to the targeted item.
         * This method is automatically cached by FrameCache utility.
         */
        preventTargetUpdate() {
            return this._cachedFns.preventTargetUpdate();
        }
        /**
         * Expensive computation for prevent target update logic.
         * This is wrapped by FrameCache and called only once per frame.
         */
        computePreventTargetUpdate() {
            return (this._hand !== undefined && (this._hand.isPinching() || this.isPoking())) || this.isSecondaryTriggering;
        }
        isPokingNonDominantHand() {
            return this.forcePokeOnNonDominantPalmProximity && this.isNearNonDominantHand();
        }
        isNearNonDominantHand() {
            const nonDominantHand = this.handProvider.getNonDominantHand();
            const dominantHand = this.handProvider.getDominantHand();
            /** If either the dominant or non-dominant hand is not tracked,
             * or if both hands are in an active targeting pose,
             * then the user is not intending to interact with the nondominant hand UI.
             */
            if (!nonDominantHand.isTracked() ||
                !dominantHand.isTracked() ||
                (dominantHand.isInTargetingPose() && nonDominantHand.isInTargetingPose())) {
                return false;
            }
            // Detect if dominant index is within interaction proximity to non-dominant palm
            const palmCenter = nonDominantHand.getPalmCenter();
            const dominantIndexTip = dominantHand.indexTip?.position;
            return (palmCenter !== null &&
                dominantIndexTip !== undefined &&
                palmCenter.distanceSquared(dominantIndexTip) <
                    HANDUI_INTERACTION_DISTANCE_THRESHOLD_CM * HANDUI_INTERACTION_DISTANCE_THRESHOLD_CM);
        }
        onDestroy() {
            this.fieldLockPublisher?.removeOwner(this);
            this.physicalInteractionProvider?.destroy();
            this.indirectTargetProvider?.destroy();
            this.handRayProvider?.destroy();
            for (let i = 0; i < this.frameCacheKeys.length; i++) {
                this.frameCache.remove(this.frameCacheKeys[i]);
            }
            this.frameCacheKeys.length = 0;
        }
    };
    __setFunctionName(_classThis, "HandInteractor");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        HandInteractor = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return HandInteractor = _classThis;
})();
exports.HandInteractor = HandInteractor;
//# sourceMappingURL=HandInteractor.js.map