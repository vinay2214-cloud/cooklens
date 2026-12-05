"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_SECONDARY_TRIGGER_HOLD_THRESHOLD_MS = void 0;
const Interactor_1 = require("./Interactor");
const WorldCameraFinderProvider_1 = require("../../Providers/CameraProvider/WorldCameraFinderProvider");
const Event_1 = require("../../Utils/Event");
const validate_1 = require("../../Utils/validate");
const InteractionManager_1 = require("../InteractionManager/InteractionManager");
const DragProvider_1 = require("./DragProvider");
/** Time (ms) the primary trigger must be held before secondary trigger activates. */
exports.DEFAULT_SECONDARY_TRIGGER_HOLD_THRESHOLD_MS = 800;
/** Plane-distance threshold (cm) at the reference distance. */
const DEFAULT_SECONDARY_TRIGGER_PLANE_DISTANCE_THRESHOLD_CM = 2.5;
/** Distance (cm) at which the plane-distance threshold is defined without scaling. */
const DEFAULT_SECONDARY_TRIGGER_REFERENCE_DISTANCE_CM = 110.0;
/** Floor multiplier -- prevents threshold from shrinking too much at close range. */
const DEFAULT_SECONDARY_TRIGGER_MIN_DISTANCE_SCALE = 0.5;
/** Ceiling multiplier -- prevents threshold from growing too large at far range. */
const DEFAULT_SECONDARY_TRIGGER_MAX_DISTANCE_SCALE = 3.0;
/** Minimum vector length to treat as non-degenerate (avoids divide-by-zero on normalize). */
const NEAR_ZERO_LENGTH_EPSILON = 1e-3;
const HOLD_DEBUG_ZONE_COLOR = new vec4(1, 0.1, 0.1, 0.8);
const HOLD_DEBUG_ZONE_ACTIVE_COLOR = new vec4(0.2, 1, 0.4, 0.8);
const HOLD_DEBUG_DRIFT_SAFE_COLOR = new vec4(0.3, 1, 0.3, 0.9);
const HOLD_DEBUG_DRIFT_WARN_COLOR = new vec4(1, 0.6, 0, 0.9);
const HOLD_DEBUG_DRIFT_DANGER_COLOR = new vec4(1, 0.15, 0.15, 0.9);
const HOLD_DEBUG_PROGRESS_BG_COLOR = new vec4(0.3, 0.3, 0.3, 0.5);
const HOLD_DEBUG_PROGRESS_FG_COLOR = new vec4(1, 0.9, 0, 1);
const HOLD_DEBUG_HIT_COLOR = new vec4(1, 1, 1, 0.8);
const HOLD_DEBUG_CIRCLE_SEGMENTS = 32;
/**
 * Defines API for {@link Interactor} type
 */
class BaseInteractor extends BaseScriptComponent {
    __initialize() {
        super.__initialize();
        /**
         * @internal
         * The maximum distance at which the interactor can target interactables.
         */
        this._maxRaycastDistance = 500;
        /**
         * @deprecated Spherecast fallback targeting has been removed. This multiplier has no effect.
         * @internal
         */
        this.indirectTargetingVolumeMultiplier = 1;
        /**
         * @deprecated Spherecast fallback targeting has been removed. Setting this has no effect; interactors never
         * spherecast when a raycast does not register a hit.
         * @internal
         */
        this.sphereCastEnabled = false;
        /**
         * @deprecated Spherecast fallback targeting has been removed. These radii have no effect.
         * @internal
         */
        this.spherecastRadii = [0.5, 2.0, 4.0];
        /**
         * @deprecated Spherecast fallback targeting has been removed. These distance thresholds have no effect.
         * @internal
         */
        this.spherecastDistanceThresholds = [0, 12, 30];
        this.indirectDragThreshold = this.indirectDragThreshold;
        this._drawDebug = this._drawDebug;
        // Dependencies injection
        this.interactionManager = InteractionManager_1.InteractionManager.getInstance();
        this._dragProvider = new DragProvider_1.DragProvider(this.indirectDragThreshold);
        // To allow the planecast drag vector to always be available for 1:1 usage, the threshold should be 0.
        this._planecastDragProvider = new DragProvider_1.DragProvider(0);
        // Interactor events: one lazy container instead of 18 separate fields. Each slot is created on first
        // subscribe via its `onX` getter; dispatch uses `this._events.X?.invoke(...)`, so an unsubscribed event
        // never allocates. `publicApi()` returns the backing Event, so `onX` identity is stable (getter-only).
        this._events = {
            onCurrentInteractableChanged: null,
            onTriggerStart: null,
            onTriggerUpdate: null,
            onTriggerEnd: null,
            onTriggerCanceled: null,
            onSecondaryTriggerStart: null,
            onSecondaryTriggerUpdate: null,
            onSecondaryTriggerEnd: null,
            onSecondaryTriggerCanceled: null
        };
        this._currentDragVector = null;
        this._previousStartPoint = null;
        this._inputType = Interactor_1.InteractorInputType.None;
        this._currentInteractable = null;
        this._previousInteractable = null;
        this._previousTrigger = Interactor_1.InteractorTriggerType.None;
        this._currentTrigger = Interactor_1.InteractorTriggerType.None;
        this._previousDragVector = null;
        this._previousSecondaryTrigger = Interactor_1.InteractorTriggerType.None;
        this._currentSecondaryTrigger = Interactor_1.InteractorTriggerType.None;
        this.cameraProvider = WorldCameraFinderProvider_1.default.getInstance();
        // Hold-timer state for secondary-trigger activation — one container (see InteractorHoldState).
        this._holdState = {
            startTime: null,
            planePoint: vec3.zero(),
            planeNormal: vec3.zero(),
            startPlaneHit: vec3.zero(),
            planeValid: false,
            targetInteractable: null,
            timerActive: false,
            triggerType: Interactor_1.InteractorTriggerType.None,
            timerProgress: 0
        };
        // Scratch vectors for hold timer math — reused per frame, never returned.
        this._scratchPlaneOp = vec3.zero();
        this._scratchRayResult = vec3.zero();
        this._scratchProject = vec3.zero();
        /**
         * Time in milliseconds that the primary trigger must be held within the
         * plane-distance threshold before secondary trigger activates.
         */
        this.secondaryTriggerHoldThreshold = exports.DEFAULT_SECONDARY_TRIGGER_HOLD_THRESHOLD_MS;
        /**
         * Distance threshold (in cm) on the Interactable's plane from the initial
         * hit point. If the current intersection moves beyond this distance,
         * the hold timer is aborted. Measured at the reference distance.
         */
        this.secondaryTriggerPlaneDistanceThreshold = DEFAULT_SECONDARY_TRIGGER_PLANE_DISTANCE_THRESHOLD_CM;
        /**
         * The reference distance (in cm) at which the plane-distance threshold
         * is defined. The effective threshold scales linearly with the ratio
         * of actual distance to this reference distance.
         */
        this.secondaryTriggerReferenceDistance = DEFAULT_SECONDARY_TRIGGER_REFERENCE_DISTANCE_CM;
        /**
         * Minimum scaling multiplier for the plane-distance threshold.
         * Prevents the threshold from becoming too small at close range.
         */
        this.secondaryTriggerMinDistanceScale = DEFAULT_SECONDARY_TRIGGER_MIN_DISTANCE_SCALE;
        /**
         * Maximum scaling multiplier for the plane-distance threshold.
         * Prevents the threshold from becoming too large at far range.
         */
        this.secondaryTriggerMaxDistanceScale = DEFAULT_SECONDARY_TRIGGER_MAX_DISTANCE_SCALE;
        this._endedInsideInteractable = null;
        this.interactionStartedInteractable = null;
        this._wasHoveringCurrentInteractable = null;
        this._isHoveringCurrentInteractable = null;
        /**
         * Notifies that the Interactor has changed target Interactable
         */
        this.currentInteractableChanged = () => {
            if (this.currentInteractable !== this.previousInteractable) {
                this._wasHoveringCurrentInteractable = false;
                this._events.onCurrentInteractableChanged?.invoke(this.currentInteractable);
            }
        };
        this.interactionManager.registerInteractor(this);
        this.createEvent("OnDestroyEvent").bind(() => this.release());
    }
    set inputType(inputType) {
        this._inputType = inputType;
    }
    /**
     * Defines the interactor's input type. This can be used for prioritization
     * or for discerning controller vs hands.
     */
    get inputType() {
        return this._inputType;
    }
    set currentInteractable(interactable) {
        this._currentInteractable = interactable;
    }
    /**
     * Returns the current targeted interactable or null.
     */
    get currentInteractable() {
        return this._currentInteractable;
    }
    set previousInteractable(interactable) {
        this._previousInteractable = interactable;
    }
    /**
     * Returns the previous targeted interactable or null.
     */
    get previousInteractable() {
        return this._previousInteractable;
    }
    /**
     * Called whenever the Interactor changes the target Interactable
     */
    get onCurrentInteractableChanged() {
        return (this._events.onCurrentInteractableChanged ??= new Event_1.default());
    }
    /**
     * Called whenever the Interactor enters the triggered state (regardless of if there is a target or not).
     */
    get onTriggerStart() {
        return (this._events.onTriggerStart ??= new Event_1.default());
    }
    /**
     * Called whenever the Interactor remains in the triggered state (regardless of if there is a target or not).
     */
    get onTriggerUpdate() {
        return (this._events.onTriggerUpdate ??= new Event_1.default());
    }
    /**
     * Called whenever the Interactor exits the triggered state (regardless of if there is a target or not).
     */
    get onTriggerEnd() {
        return (this._events.onTriggerEnd ??= new Event_1.default());
    }
    /**
     * Called whenever the Interactor is lost and was in a triggered state (regardless of if there is a target or not).
     */
    get onTriggerCanceled() {
        return (this._events.onTriggerCanceled ??= new Event_1.default());
    }
    /**
     * Called whenever the Interactor enters the secondary triggered state (regardless of if there is a target or not).
     */
    get onSecondaryTriggerStart() {
        return (this._events.onSecondaryTriggerStart ??= new Event_1.default());
    }
    /**
     * Called whenever the Interactor remains in the secondary triggered state (regardless of if there is a target or not).
     */
    get onSecondaryTriggerUpdate() {
        return (this._events.onSecondaryTriggerUpdate ??= new Event_1.default());
    }
    /**
     * Called whenever the Interactor exits the secondary triggered state (regardless of if there is a target or not).
     */
    get onSecondaryTriggerEnd() {
        return (this._events.onSecondaryTriggerEnd ??= new Event_1.default());
    }
    /**
     * Called whenever the Interactor is lost and was in a secondary triggered state (regardless of if there is a target or not).
     */
    get onSecondaryTriggerCanceled() {
        return (this._events.onSecondaryTriggerCanceled ??= new Event_1.default());
    }
    /**
     * Returns if the Interactor is in some generic triggering state in the current frame.
     */
    get isTriggering() {
        return this.currentTrigger !== Interactor_1.InteractorTriggerType.None;
    }
    /**
     * Returns if the Interactor was in some generic triggering state in the previous frame.
     */
    get wasTriggering() {
        return this.previousTrigger !== Interactor_1.InteractorTriggerType.None;
    }
    /**
     * Returns if the Interactor is in a secondary triggering state in the current frame.
     */
    get isSecondaryTriggering() {
        return this._currentSecondaryTrigger !== Interactor_1.InteractorTriggerType.None;
    }
    /**
     * Returns if the Interactor was in a secondary triggering state in the previous frame.
     */
    get wasSecondaryTriggering() {
        return this._previousSecondaryTrigger !== Interactor_1.InteractorTriggerType.None;
    }
    /**
     * Returns the normalized progress (0-1) of the secondary trigger hold timer.
     * 0 when inactive, increases to 1 as the hold threshold is reached.
     */
    get holdTimerProgress() {
        return this._holdState.timerProgress;
    }
    set previousTrigger(trigger) {
        this._previousTrigger = trigger;
    }
    /**
     * Returns the previous trigger value
     */
    get previousTrigger() {
        return this._previousTrigger;
    }
    set currentTrigger(trigger) {
        this._currentTrigger = trigger;
    }
    /**
     * Returns the current trigger value
     */
    get currentTrigger() {
        return this._currentTrigger;
    }
    set previousSecondaryTrigger(trigger) {
        this._previousSecondaryTrigger = trigger;
    }
    /**
     * Returns the previous secondary trigger value
     */
    get previousSecondaryTrigger() {
        return this._previousSecondaryTrigger;
    }
    set currentSecondaryTrigger(trigger) {
        this._currentSecondaryTrigger = trigger;
    }
    /**
     * Returns the current secondary trigger value
     */
    get currentSecondaryTrigger() {
        return this._currentSecondaryTrigger;
    }
    set previousDragVector(dragVector) {
        this._previousDragVector = dragVector;
    }
    /**
     * Returns the nullable drag vector, computed in the
     * previous frame
     */
    get previousDragVector() {
        return this._previousDragVector;
    }
    constructor() {
        super();
        /**
         * @internal
         * The maximum distance at which the interactor can target interactables.
         */
        this._maxRaycastDistance = 500;
        /**
         * @deprecated Spherecast fallback targeting has been removed. This multiplier has no effect.
         * @internal
         */
        this.indirectTargetingVolumeMultiplier = 1;
        /**
         * @deprecated Spherecast fallback targeting has been removed. Setting this has no effect; interactors never
         * spherecast when a raycast does not register a hit.
         * @internal
         */
        this.sphereCastEnabled = false;
        /**
         * @deprecated Spherecast fallback targeting has been removed. These radii have no effect.
         * @internal
         */
        this.spherecastRadii = [0.5, 2.0, 4.0];
        /**
         * @deprecated Spherecast fallback targeting has been removed. These distance thresholds have no effect.
         * @internal
         */
        this.spherecastDistanceThresholds = [0, 12, 30];
        this.indirectDragThreshold = this.indirectDragThreshold;
        this._drawDebug = this._drawDebug;
        // Dependencies injection
        this.interactionManager = InteractionManager_1.InteractionManager.getInstance();
        this._dragProvider = new DragProvider_1.DragProvider(this.indirectDragThreshold);
        // To allow the planecast drag vector to always be available for 1:1 usage, the threshold should be 0.
        this._planecastDragProvider = new DragProvider_1.DragProvider(0);
        // Interactor events: one lazy container instead of 18 separate fields. Each slot is created on first
        // subscribe via its `onX` getter; dispatch uses `this._events.X?.invoke(...)`, so an unsubscribed event
        // never allocates. `publicApi()` returns the backing Event, so `onX` identity is stable (getter-only).
        this._events = {
            onCurrentInteractableChanged: null,
            onTriggerStart: null,
            onTriggerUpdate: null,
            onTriggerEnd: null,
            onTriggerCanceled: null,
            onSecondaryTriggerStart: null,
            onSecondaryTriggerUpdate: null,
            onSecondaryTriggerEnd: null,
            onSecondaryTriggerCanceled: null
        };
        this._currentDragVector = null;
        this._previousStartPoint = null;
        this._inputType = Interactor_1.InteractorInputType.None;
        this._currentInteractable = null;
        this._previousInteractable = null;
        this._previousTrigger = Interactor_1.InteractorTriggerType.None;
        this._currentTrigger = Interactor_1.InteractorTriggerType.None;
        this._previousDragVector = null;
        this._previousSecondaryTrigger = Interactor_1.InteractorTriggerType.None;
        this._currentSecondaryTrigger = Interactor_1.InteractorTriggerType.None;
        this.cameraProvider = WorldCameraFinderProvider_1.default.getInstance();
        // Hold-timer state for secondary-trigger activation — one container (see InteractorHoldState).
        this._holdState = {
            startTime: null,
            planePoint: vec3.zero(),
            planeNormal: vec3.zero(),
            startPlaneHit: vec3.zero(),
            planeValid: false,
            targetInteractable: null,
            timerActive: false,
            triggerType: Interactor_1.InteractorTriggerType.None,
            timerProgress: 0
        };
        // Scratch vectors for hold timer math — reused per frame, never returned.
        this._scratchPlaneOp = vec3.zero();
        this._scratchRayResult = vec3.zero();
        this._scratchProject = vec3.zero();
        /**
         * Time in milliseconds that the primary trigger must be held within the
         * plane-distance threshold before secondary trigger activates.
         */
        this.secondaryTriggerHoldThreshold = exports.DEFAULT_SECONDARY_TRIGGER_HOLD_THRESHOLD_MS;
        /**
         * Distance threshold (in cm) on the Interactable's plane from the initial
         * hit point. If the current intersection moves beyond this distance,
         * the hold timer is aborted. Measured at the reference distance.
         */
        this.secondaryTriggerPlaneDistanceThreshold = DEFAULT_SECONDARY_TRIGGER_PLANE_DISTANCE_THRESHOLD_CM;
        /**
         * The reference distance (in cm) at which the plane-distance threshold
         * is defined. The effective threshold scales linearly with the ratio
         * of actual distance to this reference distance.
         */
        this.secondaryTriggerReferenceDistance = DEFAULT_SECONDARY_TRIGGER_REFERENCE_DISTANCE_CM;
        /**
         * Minimum scaling multiplier for the plane-distance threshold.
         * Prevents the threshold from becoming too small at close range.
         */
        this.secondaryTriggerMinDistanceScale = DEFAULT_SECONDARY_TRIGGER_MIN_DISTANCE_SCALE;
        /**
         * Maximum scaling multiplier for the plane-distance threshold.
         * Prevents the threshold from becoming too large at far range.
         */
        this.secondaryTriggerMaxDistanceScale = DEFAULT_SECONDARY_TRIGGER_MAX_DISTANCE_SCALE;
        this._endedInsideInteractable = null;
        this.interactionStartedInteractable = null;
        this._wasHoveringCurrentInteractable = null;
        this._isHoveringCurrentInteractable = null;
        /**
         * Notifies that the Interactor has changed target Interactable
         */
        this.currentInteractableChanged = () => {
            if (this.currentInteractable !== this.previousInteractable) {
                this._wasHoveringCurrentInteractable = false;
                this._events.onCurrentInteractableChanged?.invoke(this.currentInteractable);
            }
        };
        this.interactionManager.registerInteractor(this);
        this.createEvent("OnDestroyEvent").bind(() => this.release());
    }
    release() {
        this.interactionManager.deregisterInteractor(this);
    }
    /**
     * Updates the targeting and trigger state of the interactor
     */
    updateState() {
        this.previousInteractable = this.currentInteractable;
        this.previousTrigger = this.currentTrigger;
        this.previousSecondaryTrigger = this.currentSecondaryTrigger;
        this.previousDragVector = this.currentDragVector;
        this._previousStartPoint = this.startPoint;
        // These values need to be cached to differently because the target provider's set is only updated during
        // the lateUpdate of the frame, but updateState is called during the update of the frame.
        this._wasHoveringCurrentInteractable = this._isHoveringCurrentInteractable;
        this._isHoveringCurrentInteractable = this.isHoveringCurrentInteractable;
        this.currentInteractable = null;
    }
    /**
     * Disables or enables the input powering this interactor
     * @param enabled whether the input powering the interactor should be enabled
     */
    setInputEnabled(_enabled) { }
    /**
     * Clears the current Interactable, used when an Interactable is deleted at runtime
     */
    clearCurrentInteractable() {
        this.currentInteractable = null;
        this.clearCurrentHitInfo();
    }
    /**
     * Returns the delta start position from previous frame
     */
    get deltaStartPosition() {
        if (this.startPoint === null || this._previousStartPoint === null) {
            return null;
        }
        return this.startPoint.sub(this._previousStartPoint);
    }
    /**
     * Returns true if the interaction ended inside the Interactable it started in. Updated when an interaction ends.
     */
    get endedInsideInteractable() {
        return this._endedInsideInteractable;
    }
    /**
     * Returns true if the Interactor was hovering the current Interactable in the previous frame.
     */
    get wasHoveringCurrentInteractable() {
        return this._wasHoveringCurrentInteractable;
    }
    handleSelectionLifecycle(targetProvider) {
        // Special case for a Poke-only target provider: always considered inside. Strict `=== Poke` (not `& Poke`):
        // PhysicalInteractionProvider is `Poke | Direct`, which `& Poke` would wrongly match — keep `===` so this
        // (currently dead) branch stays dead.
        if (targetProvider.targetingMode === Interactor_1.TargetingMode.Poke) {
            this._endedInsideInteractable = true;
            this.interactionStartedInteractable = null;
            return;
        }
        const wasSelected = (this.previousTrigger & Interactor_1.InteractorTriggerType.Select) !== 0;
        const isSelected = (this.currentTrigger & Interactor_1.InteractorTriggerType.Select) !== 0;
        // Handle selection end
        if (wasSelected && !isSelected) {
            if (this.interactionStartedInteractable !== null) {
                this._endedInsideInteractable =
                    targetProvider?.isHoveringInteractable(this.interactionStartedInteractable) ?? false;
                this.interactionStartedInteractable = null;
            }
        }
        // Handle selection start
        else if (!wasSelected && isSelected) {
            this.interactionStartedInteractable = targetProvider?.currentInteractableHitInfo?.interactable ?? null;
        }
        else {
            this._endedInsideInteractable = null;
        }
    }
    get dragProvider() {
        return this._dragProvider;
    }
    set dragProvider(provider) {
        (0, validate_1.validate)(provider);
        this._dragProvider = provider;
    }
    get planecastDragProvider() {
        return this._planecastDragProvider;
    }
    set currentDragVector(dragVector) {
        this._currentDragVector = dragVector;
    }
    /**
     * Returns the current vector associated to a dragging
     * movement since the last frame, and null if not dragging
     */
    get currentDragVector() {
        return this._currentDragVector;
    }
    /**
     * @returns the drag vector projected onto the plane defined by the current Interactable's forward and origin
     */
    get planecastDragVector() {
        return this.planecastDragProvider.currentDragVector;
    }
    clearDragProviders() {
        this.dragProvider.clear();
        this.planecastDragProvider.clear();
    }
    updateDragVector() {
        if ((this.currentTrigger & Interactor_1.InteractorTriggerType.Select) !== 0) {
            this.currentDragVector = this.dragProvider.getDragVector(this.getDragPoint(), this.currentInteractable?.enableInstantDrag ?? null);
            this.planecastDragProvider.getDragVector(this.planecastPoint, this.currentInteractable?.enableInstantDrag ?? null);
        }
        else {
            this.currentDragVector = null;
            this.clearDragProviders();
        }
    }
    getDragPoint() {
        return this.endPoint;
    }
    get planecastPoint() {
        return this.raycastPlaneIntersection(this.currentInteractable);
    }
    /**
     * Used to define the type of drag vector that the interactor is invoking.
     * By default, interactor drag vectors will be as SixDof drags.
     */
    get dragType() {
        if (this.currentDragVector !== null) {
            return Interactor_1.DragType.SixDof;
        }
        return null;
    }
    /**
     * Calculates the intersection of the Interactor's indirect raycast and the plane defined by the Interactable's forward vector / origin
     * @param interactable - the Interactable used to define the plane of intersection
     * @returns the intersection point of the indirect raycast and plane
     */
    raycastPlaneIntersection(interactable) {
        const origin = this.startPoint;
        const direction = this.direction;
        if (origin === null || direction === null || interactable === null) {
            return null;
        }
        // t = ((p0-l0)·n)/(l·n),  intersection = l0 + l*t
        const transform = interactable.sceneObject.getTransform();
        const normal = transform.forward;
        const originToPlane = transform.getWorldPosition();
        originToPlane.subInPlace(origin);
        const parametricValue = originToPlane.dot(normal) / direction.dot(normal);
        const intersection = direction.uniformScale(parametricValue);
        intersection.addInPlace(origin);
        return intersection;
    }
    /**
     * Projects the direct collider's position onto the plane defined by the Interactable's forward vector / origin
     * @param interactable - the Interactable used to define the plane of intersection
     * @returns the direct collider's position projected onto the plane
     */
    colliderPlaneIntersection(interactable) {
        return this.positionPlaneIntersection(interactable, this.endPoint);
    }
    /**
     * Projects the given position onto the plane defined by the Interactable's forward vector / origin
     * @param interactable - the Interactable used to define the plane of intersection
     * @param position - the world position to project onto the plane
     * @returns the direct collider's position projected onto the plane
     */
    positionPlaneIntersection(interactable, position) {
        const origin = position;
        if (origin === null || interactable === null) {
            return null;
        }
        // t = ((p0-l0)·n)/(n·n),  intersection = l0 + n*t
        const transform = interactable.sceneObject.getTransform();
        const normal = transform.forward;
        const originToPlane = transform.getWorldPosition();
        originToPlane.subInPlace(origin);
        const parametricValue = originToPlane.dot(normal) / normal.dot(normal);
        const intersection = normal.uniformScale(parametricValue);
        intersection.addInPlace(origin);
        return intersection;
    }
    /**
     * Process the new currentTrigger and compare to previousTrigger to see what event to propagate.
     */
    processTriggerEvents() {
        if (!this.isActive()) {
            if ((Interactor_1.InteractorTriggerType.Select & this.previousTrigger) !== 0) {
                this._events.onTriggerCanceled?.invoke(this.currentInteractable);
            }
        }
        else {
            if (this.previousTrigger === Interactor_1.InteractorTriggerType.None &&
                (Interactor_1.InteractorTriggerType.Select & this.currentTrigger) !== 0) {
                this._events.onTriggerStart?.invoke(this.currentInteractable);
            }
            else if (this.previousTrigger === this.currentTrigger && this.currentTrigger !== Interactor_1.InteractorTriggerType.None) {
                this._events.onTriggerUpdate?.invoke(this.currentInteractable);
            }
            else if (this.previousTrigger !== Interactor_1.InteractorTriggerType.None) {
                this._events.onTriggerEnd?.invoke(this.currentInteractable);
            }
        }
    }
    /**
     * Resets all hold timer state back to inactive defaults.
     * Called when the hold timer is aborted (drift exceeded, hover lost) or
     * when the primary trigger ends while a secondary trigger is active.
     */
    resetHoldTimer() {
        this._holdState.startTime = null;
        this._holdState.targetInteractable = null;
        this._holdState.timerActive = false;
        this._holdState.planeValid = false;
        this._holdState.triggerType = Interactor_1.InteractorTriggerType.None;
        this._holdState.timerProgress = 0;
    }
    /**
     * Intersects the interactor's ray with an arbitrary plane defined by a point and normal.
     * Used for the hold timer's plane-distance check, where the plane is anchored at
     * the initial hit position rather than the Interactable's origin.
     *
     * @returns a scratch vector — do not store the reference. Consume immediately or clone.
     */
    rayPlaneIntersection(planePoint, planeNormal) {
        const origin = this.startPoint;
        const dir = this.direction;
        if (origin === null || dir === null) {
            return null;
        }
        const denom = dir.dot(planeNormal);
        if (Math.abs(denom) < 1e-6) {
            return null;
        }
        this._scratchPlaneOp.copyFrom(planePoint);
        this._scratchPlaneOp.subInPlace(origin);
        const t = this._scratchPlaneOp.dot(planeNormal) / denom;
        this._scratchRayResult.copyFrom(dir);
        this._scratchRayResult.uniformScaleInPlace(t);
        this._scratchRayResult.addInPlace(origin);
        return this._scratchRayResult;
    }
    /**
     * Projects a world-space point onto the current hold plane defined by
     * _holdState.planePoint and _holdState.planeNormal. Returns null if the hold plane
     * has not been established.
     *
     * @returns a scratch vector (_scratchProject) — do not store the reference.
     *          Use immediately or copyFrom into a persistent field.
     */
    projectPointOntoHoldPlane(point) {
        if (!this._holdState.planeValid) {
            return null;
        }
        // result = point - normal * dot(point - planePoint, normal)
        this._scratchProject.copyFrom(point);
        this._scratchProject.subInPlace(this._holdState.planePoint);
        const d = this._scratchProject.dot(this._holdState.planeNormal);
        // _scratchProject = -normal * d, then add point → point - normal*d
        this._scratchProject.copyFrom(this._holdState.planeNormal);
        this._scratchProject.uniformScaleInPlace(-d);
        this._scratchProject.addInPlace(point);
        return this._scratchProject;
    }
    /**
     * Returns the current position on the hold plane for drift measurement
     * and debug visualization.
     *
     * Default: intersects the interactor's ray (startPoint + direction) with
     * the hold plane via rayPlaneIntersection. This is correct for any
     * ray-based interaction (far-field, near-field, mouse).
     *
     * Subclasses should override when the ray geometry does not represent the
     * physical contact point — e.g. HandInteractor overrides this for
     * poke / direct pinch where startPoint is the upper finger joint and the
     * ray is nearly co-planar with the surface.
     *
     * WARNING: the default implementation returns a scratch vector that is
     * overwritten on the next call. Callers that need to persist the result
     * across frames must clone it.
     */
    getCurrentHoldPlanePosition() {
        if (!this._holdState.planeValid) {
            return null;
        }
        return this.rayPlaneIntersection(this._holdState.planePoint, this._holdState.planeNormal);
    }
    /**
     * Manages the hold timer that gates secondary trigger activation.
     * Called each frame after currentTrigger is set but before trigger events are processed.
     *
     * - Starts the timer when a primary trigger begins on an Interactable with secondary trigger listeners.
     * - Each frame, checks that the ray's intersection on the hold plane stays within the
     *   scaled plane-distance threshold.
     * - If the timer elapses within the threshold, activates secondary trigger and cancels primary trigger.
     * - Resets when the primary trigger ends or the interactor becomes inactive.
     */
    updateHoldTimer() {
        // Reset everything if we are no longer triggering or have become inactive
        if (this.currentTrigger === Interactor_1.InteractorTriggerType.None || !this.isActive()) {
            if (this._holdState.timerActive || this.isSecondaryTriggering) {
                if (this.isSecondaryTriggering) {
                    this.currentSecondaryTrigger = Interactor_1.InteractorTriggerType.None;
                }
                this.resetHoldTimer();
            }
            return;
        }
        // Start condition: primary trigger just began
        if (this.previousTrigger === Interactor_1.InteractorTriggerType.None &&
            (Interactor_1.InteractorTriggerType.Select & this.currentTrigger) !== 0 &&
            !this.isSecondaryTriggering) {
            const target = this.currentInteractable;
            if (target !== null && this.hasSecondaryTriggerListeners(target)) {
                const hitPos = this.targetHitInfo?.hit.position ?? null;
                const cameraPos = this.cameraProvider.getWorldPosition();
                if (hitPos !== null) {
                    this._scratchPlaneOp.copyFrom(cameraPos);
                    this._scratchPlaneOp.subInPlace(hitPos);
                    if (this._scratchPlaneOp.length < NEAR_ZERO_LENGTH_EPSILON) {
                        return;
                    }
                    this._holdState.planePoint.copyFrom(hitPos);
                    this._holdState.planeNormal.copyFrom(this._scratchPlaneOp);
                    this._holdState.planeNormal.normalizeInPlace();
                    this._holdState.planeValid = true;
                    // Use the virtual getCurrentHoldPlanePosition() as the drift origin so
                    // subclasses (e.g. HandInteractor for poke/direct pinch) anchor to the
                    // actual finger position rather than a potentially stale hitPos.
                    const initialPlanePos = this.getCurrentHoldPlanePosition();
                    if (initialPlanePos !== null) {
                        this._holdState.startPlaneHit.copyFrom(initialPlanePos);
                    }
                    else {
                        this._holdState.startPlaneHit.copyFrom(hitPos);
                    }
                    this._holdState.startTime = getTime();
                    this._holdState.targetInteractable = target;
                    this._holdState.timerActive = true;
                    this._holdState.triggerType = this.currentTrigger;
                }
            }
            return;
        }
        // While secondary trigger is active, suppress the primary trigger to prevent
        // stale trigger state from producing spurious TriggerEnd events on release.
        if (this.isSecondaryTriggering) {
            this.currentTrigger = Interactor_1.InteractorTriggerType.None;
            return;
        }
        // Tick the hold timer
        if (this._holdState.timerActive &&
            this._holdState.planeValid &&
            this._holdState.startTime !== null &&
            this._holdState.targetInteractable !== null) {
            // Abort if the ray no longer physically intersects the target's collider,
            // even though shouldPreventTargetUpdate keeps currentInteractable locked.
            if (!this.isHoveringInteractable(this._holdState.targetInteractable)) {
                this.resetHoldTimer();
                return;
            }
            const currentPlaneHit = this.getCurrentHoldPlanePosition();
            if (currentPlaneHit === null) {
                this.resetHoldTimer();
                return;
            }
            // Re-anchor drift origin when the trigger type changes mid-hold (e.g. Poke→Pinch).
            if (this.currentTrigger !== this._holdState.triggerType) {
                this._holdState.startPlaneHit.copyFrom(currentPlaneHit);
                this._holdState.triggerType = this.currentTrigger;
            }
            const distance = this._holdState.startPlaneHit.distance(currentPlaneHit);
            // Per-Interactable override takes priority; otherwise delegate to the
            // virtual method which subclasses can override for mode-specific thresholds.
            const interactableThreshold = this._holdState.targetInteractable.secondaryTriggerPlaneDistanceThreshold;
            const interactorDistance = this.startPoint !== null
                ? this.startPoint.distance(this._holdState.planePoint)
                : this.secondaryTriggerReferenceDistance;
            const effectiveThreshold = interactableThreshold !== null
                ? interactableThreshold
                : this.getEffectiveSecondaryTriggerThreshold(interactorDistance);
            if (distance > effectiveThreshold) {
                this.resetHoldTimer();
                return;
            }
            const elapsedMs = (getTime() - this._holdState.startTime) * 1000;
            this._holdState.timerProgress = Math.min(1, elapsedMs / this.secondaryTriggerHoldThreshold);
            if (elapsedMs >= this.secondaryTriggerHoldThreshold) {
                this.currentSecondaryTrigger = Interactor_1.InteractorTriggerType.Select;
                this._holdState.timerActive = false;
                this._holdState.timerProgress = 0;
            }
        }
    }
    /**
     * Process the new currentSecondaryTrigger and compare to previousSecondaryTrigger
     * to determine which interactor-level secondary trigger event to propagate.
     *
     * On secondary trigger start, the primary trigger is canceled first:
     * - Fires onTriggerCanceled
     * - Clears drag providers
     * - Sets currentTrigger to None
     */
    processSecondaryTriggerEvents() {
        if (!this.isActive()) {
            if (this._previousSecondaryTrigger !== Interactor_1.InteractorTriggerType.None) {
                this._events.onSecondaryTriggerCanceled?.invoke(this.currentInteractable);
            }
            return;
        }
        if (this._previousSecondaryTrigger === Interactor_1.InteractorTriggerType.None &&
            this._currentSecondaryTrigger !== Interactor_1.InteractorTriggerType.None) {
            this._events.onTriggerCanceled?.invoke(this.currentInteractable);
            this.clearDragProviders();
            this.currentTrigger = Interactor_1.InteractorTriggerType.None;
            this._events.onSecondaryTriggerStart?.invoke(this.currentInteractable);
        }
        else if (this._previousSecondaryTrigger !== Interactor_1.InteractorTriggerType.None &&
            this._currentSecondaryTrigger !== Interactor_1.InteractorTriggerType.None) {
            this._events.onSecondaryTriggerUpdate?.invoke(this.currentInteractable);
        }
        else if (this._previousSecondaryTrigger !== Interactor_1.InteractorTriggerType.None &&
            this._currentSecondaryTrigger === Interactor_1.InteractorTriggerType.None) {
            this._events.onSecondaryTriggerEnd?.invoke(this.currentInteractable);
        }
    }
    /**
     * Computes the effective plane-distance threshold for the hold timer
     * given the current interactor-to-target distance. The default implementation
     * applies distance-based scaling using the configured reference distance and
     * min/max scale factors.
     *
     * Subclasses can override this to provide mode-specific thresholds (e.g.
     * HandInteractor returns a flat value for near-field / physical interactions).
     *
     * Note: per-Interactable overrides are handled by the caller and take priority
     * over this method's return value.
     */
    getEffectiveSecondaryTriggerThreshold(interactorDistance) {
        const rawScale = interactorDistance / this.secondaryTriggerReferenceDistance;
        const clampedScale = Math.max(this.secondaryTriggerMinDistanceScale, Math.min(this.secondaryTriggerMaxDistanceScale, rawScale));
        return this.secondaryTriggerPlaneDistanceThreshold * clampedScale;
    }
    /**
     * Draws debug visualization for the hold timer when drawDebug is enabled:
     * - A circle on the hold plane showing the effective plane-distance threshold zone
     * - A progress bar showing elapsed time relative to the hold threshold
     * - A cross at the current ray-plane intersection
     * - A line from the initial hit to the current intersection, colored by distance ratio
     */
    drawHoldTimerDebug() {
        if (!this._drawDebug) {
            return;
        }
        if (!this._holdState.timerActive && !this.isSecondaryTriggering) {
            return;
        }
        if (!this._holdState.planeValid) {
            return;
        }
        const planePoint = this._holdState.planePoint;
        const planeNormal = this._holdState.planeNormal;
        const startHit = this._holdState.startPlaneHit;
        const interactableThreshold = this._holdState.targetInteractable?.secondaryTriggerPlaneDistanceThreshold;
        const interactorDistance = this.startPoint !== null ? this.startPoint.distance(planePoint) : this.secondaryTriggerReferenceDistance;
        const effectiveThreshold = interactableThreshold !== null && interactableThreshold !== undefined
            ? interactableThreshold
            : this.getEffectiveSecondaryTriggerThreshold(interactorDistance);
        // Build a local coordinate frame on the hold plane for drawing the circle
        let tangent = planeNormal.cross(new vec3(0, 1, 0));
        if (tangent.length < NEAR_ZERO_LENGTH_EPSILON) {
            tangent = planeNormal.cross(new vec3(1, 0, 0));
        }
        tangent = tangent.normalize();
        const bitangent = planeNormal.cross(tangent).normalize();
        // Draw threshold zone circle
        let circleColor;
        if (this.isSecondaryTriggering) {
            circleColor = HOLD_DEBUG_ZONE_ACTIVE_COLOR;
        }
        else {
            circleColor = HOLD_DEBUG_ZONE_COLOR;
        }
        const segments = HOLD_DEBUG_CIRCLE_SEGMENTS;
        for (let i = 0; i < segments; i++) {
            const a0 = (i / segments) * Math.PI * 2;
            const a1 = ((i + 1) / segments) * Math.PI * 2;
            const p0 = startHit
                .add(tangent.uniformScale(Math.cos(a0) * effectiveThreshold))
                .add(bitangent.uniformScale(Math.sin(a0) * effectiveThreshold));
            const p1 = startHit
                .add(tangent.uniformScale(Math.cos(a1) * effectiveThreshold))
                .add(bitangent.uniformScale(Math.sin(a1) * effectiveThreshold));
            global.debugRenderSystem.drawLine(p0, p1, circleColor);
        }
        // Draw current intersection and drift line
        const currentPlaneHit = this.getCurrentHoldPlanePosition();
        if (currentPlaneHit !== null) {
            const distance = startHit.distance(currentPlaneHit);
            const ratio = effectiveThreshold > 0 ? distance / effectiveThreshold : 0;
            let driftColor;
            if (ratio < 0.5) {
                driftColor = HOLD_DEBUG_DRIFT_SAFE_COLOR;
            }
            else if (ratio < 0.85) {
                driftColor = HOLD_DEBUG_DRIFT_WARN_COLOR;
            }
            else {
                driftColor = HOLD_DEBUG_DRIFT_DANGER_COLOR;
            }
            // Line from initial hit to current hit
            global.debugRenderSystem.drawLine(startHit, currentPlaneHit, driftColor);
            // Cross at current intersection
            const crossSize = 0.3;
            global.debugRenderSystem.drawLine(currentPlaneHit.sub(tangent.uniformScale(crossSize)), currentPlaneHit.add(tangent.uniformScale(crossSize)), HOLD_DEBUG_HIT_COLOR);
            global.debugRenderSystem.drawLine(currentPlaneHit.sub(bitangent.uniformScale(crossSize)), currentPlaneHit.add(bitangent.uniformScale(crossSize)), HOLD_DEBUG_HIT_COLOR);
        }
        // Draw timer progress bar above the initial hit point
        if (this._holdState.timerActive && this._holdState.startTime !== null) {
            const elapsedMs = (getTime() - this._holdState.startTime) * 1000;
            const progress = Math.min(1, elapsedMs / this.secondaryTriggerHoldThreshold);
            const barOffset = bitangent.uniformScale(effectiveThreshold + 1.0);
            const barLength = effectiveThreshold * 2;
            const barStart = startHit.add(barOffset).sub(tangent.uniformScale(barLength * 0.5));
            const barEnd = barStart.add(tangent.uniformScale(barLength));
            // Background
            global.debugRenderSystem.drawLine(barStart, barEnd, HOLD_DEBUG_PROGRESS_BG_COLOR);
            // Foreground (filled portion)
            const fillEnd = barStart.add(tangent.uniformScale(barLength * progress));
            global.debugRenderSystem.drawLine(barStart, fillEnd, HOLD_DEBUG_PROGRESS_FG_COLOR);
        }
        // Cross at initial hit point
        const originCrossSize = 0.5;
        global.debugRenderSystem.drawLine(startHit.sub(tangent.uniformScale(originCrossSize)), startHit.add(tangent.uniformScale(originCrossSize)), circleColor);
        global.debugRenderSystem.drawLine(startHit.sub(bitangent.uniformScale(originCrossSize)), startHit.add(bitangent.uniformScale(originCrossSize)), circleColor);
    }
    /**
     * Checks whether the given Interactable has secondary trigger listeners
     * registered. Used as a pre-flight check to avoid starting the hold timer
     * when the target would not respond to a secondary trigger.
     *
     * Only the directly targeted Interactable is checked — ancestor Interactables
     * are not considered. Only onSecondaryTriggerStart is checked since it is
     * the gate event; the other secondary trigger events cannot fire without it.
     */
    hasSecondaryTriggerListeners(interactable) {
        return interactable.onSecondaryTriggerStart.hasListeners;
    }
}
exports.default = BaseInteractor;
//# sourceMappingURL=BaseInteractor.js.map