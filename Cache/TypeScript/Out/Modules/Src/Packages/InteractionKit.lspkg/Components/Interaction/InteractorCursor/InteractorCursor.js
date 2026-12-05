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
exports.InteractorCursor = exports.CursorMode = void 0;
var __selfType = requireType("./InteractorCursor");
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
const HandInteractor_1 = require("../../../Core/HandInteractor/HandInteractor");
const BaseInteractor_1 = require("../../../Core/Interactor/BaseInteractor");
const Interactor_1 = require("../../../Core/Interactor/Interactor");
const HandCursorCoordinator_1 = require("../../../Core/SpecsInteraction/HandCursorCoordinator");
const InteractionRuntime_1 = require("../../../Core/SpecsInteraction/InteractionRuntime");
const CursorControllerProvider_1 = require("../../../Providers/CursorControllerProvider/CursorControllerProvider");
const Event_1 = require("../../../Utils/Event");
const LensConfig_1 = require("../../../Utils/LensConfig");
const NativeLogger_1 = require("../../../Utils/NativeLogger");
const validate_1 = require("../../../Utils/validate");
const InteractorRayVisual_1 = require("../InteractorRayVisual/InteractorRayVisual");
const CursorAnimator_1 = require("./CursorAnimator");
const CursorMode_1 = require("./CursorMode");
Object.defineProperty(exports, "CursorMode", { enumerable: true, get: function () { return CursorMode_1.CursorMode; } });
const CursorPresentationStrategy_1 = require("./CursorPresentationStrategy");
const CursorVisual_1 = require("./CursorVisual");
const LocalCursorCoordinator_1 = require("./LocalCursorCoordinator");
// External callers provide already-visible progress, so encode it into IK's
// standard context-menu envelope before publishing through the same cursor path.
// Refresh SpecsInteractionModule cursor state before default-priority LateUpdate visual sinks
// consume it.
const HAND_CURSOR_READBACK_PRIORITY = 1;
const DEFAULT_CURSOR_TEXTURE = requireAsset("./disabled.png");
function handInteractorForCursor(interactor) {
    return interactor instanceof HandInteractor_1.HandInteractor ? interactor : null;
}
function handTypeToMaterial(handType) {
    if (handType === "left")
        return CursorVisual_1.CursorMaterialHandType.Left;
    if (handType === "right")
        return CursorVisual_1.CursorMaterialHandType.Right;
    return CursorVisual_1.CursorMaterialHandType.NonHand;
}
const TAG = "InteractorCursor";
const RELEASED_VISIBILITY_SUPPRESSION = { release: () => { } };
const RELEASED_VISIBILITY_REVEAL = { release: () => { } };
const RELEASED_ACTION_TIMER_PROGRESS_OVERRIDE = {
    update: () => { },
    release: () => { }
};
const RELEASED_CURSOR_POSITION_OVERRIDE = {
    update: () => { },
    release: () => { }
};
/**
 * Presents one interactor cursor. SpecsInteractionModule-backed hands publish module policy and read-back;
 * legacy hands, Preview, and non-hand interactors use a local IK-rendered cursor.
 *
 * The presentation lifetimes are mutually exclusive. This component owns the serialized API and
 * lifecycle while each coordinator owns its path-specific state.
 */
let InteractorCursor = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var InteractorCursor = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._interactor = this._interactor;
            this.drawDebug = this.drawDebug;
            this.log = new NativeLogger_1.default(TAG);
            this.presentation = null;
            this._cursorAlpha = 0.0;
            this._rayAlpha = 0.0;
            this._wasRayVisible = false;
            this.cursorController = CursorControllerProvider_1.CursorControllerProvider.getInstance();
            this._isShown = false;
            this.requestedVisible = true;
            this.visibilitySuppressionCount = 0;
            this.visibilityRevealCount = 0;
            this.lifecycleEnabled = true;
            this.lastPublishedVisible = null;
            this.lastPublishedDuration = null;
            this.isDestroyed = false;
            this.requestedPositionOverride = null;
            this.pendingCustomTexture = null;
            this.pendingRenderOrder = null;
            this.actionTimerProgressRequests = [];
            this.cursorPositionRequests = [];
            // Events
            this.onEnableChangedEvent = new Event_1.default();
            this.onRayVisibilityChangedEvent = new Event_1.default();
            /**
             * Called whenever the cursor changes enabled state (showing / hiding the cursor visual).
             */
            this.onEnableChanged = this.onEnableChangedEvent.publicApi();
            /**
             * Called whenever the ray visibility changes (becomes visible or invisible based on rayAlpha threshold).
             */
            this.onRayVisibilityChanged = this.onRayVisibilityChangedEvent.publicApi();
            // Cursor mode
            this._cursorMode = CursorMode_1.CursorMode.Auto;
            /**
             * Local cursor mesh for legacy hands, Preview, and non-hand interactors.
             *
             * @deprecated Portable cursor consumers should use {@link show}, {@link hide},
             * {@link cursorPosition}, {@link cursorMode}, and cursor read-back. Module-backed device hand
             * cursors are rendered by SpecsInteractionModule and return `null` here.
             */
            this.visual = null;
            this.onHandLateUpdate = () => {
                const presentation = this.presentation;
                if (presentation?.kind !== "module-hand" || !presentation.lateUpdateEvent.enabled) {
                    return;
                }
                const frame = presentation.coordinator.update();
                presentation.frame = frame;
                this._cursorAlpha = this.lifecycleEnabled ? frame.cursorAlpha : 0;
                this.rayAlpha = this.lifecycleEnabled ? frame.rayAlpha : 0;
                this.setShown(this.lifecycleEnabled && frame.cursorVisible);
            };
            this.onLocalFrameState = (cursorAlpha, rayAlpha) => {
                this._cursorAlpha = this.lifecycleEnabled ? cursorAlpha : 0;
                this.rayAlpha = this.lifecycleEnabled ? rayAlpha : 0;
            };
            this.setShown = (isShown) => {
                if (isShown === this._isShown) {
                    return;
                }
                this._isShown = isShown;
                this.onEnableChangedEvent.invoke(isShown);
            };
        }
        __initialize() {
            super.__initialize();
            this._interactor = this._interactor;
            this.drawDebug = this.drawDebug;
            this.log = new NativeLogger_1.default(TAG);
            this.presentation = null;
            this._cursorAlpha = 0.0;
            this._rayAlpha = 0.0;
            this._wasRayVisible = false;
            this.cursorController = CursorControllerProvider_1.CursorControllerProvider.getInstance();
            this._isShown = false;
            this.requestedVisible = true;
            this.visibilitySuppressionCount = 0;
            this.visibilityRevealCount = 0;
            this.lifecycleEnabled = true;
            this.lastPublishedVisible = null;
            this.lastPublishedDuration = null;
            this.isDestroyed = false;
            this.requestedPositionOverride = null;
            this.pendingCustomTexture = null;
            this.pendingRenderOrder = null;
            this.actionTimerProgressRequests = [];
            this.cursorPositionRequests = [];
            // Events
            this.onEnableChangedEvent = new Event_1.default();
            this.onRayVisibilityChangedEvent = new Event_1.default();
            /**
             * Called whenever the cursor changes enabled state (showing / hiding the cursor visual).
             */
            this.onEnableChanged = this.onEnableChangedEvent.publicApi();
            /**
             * Called whenever the ray visibility changes (becomes visible or invisible based on rayAlpha threshold).
             */
            this.onRayVisibilityChanged = this.onRayVisibilityChangedEvent.publicApi();
            // Cursor mode
            this._cursorMode = CursorMode_1.CursorMode.Auto;
            /**
             * Local cursor mesh for legacy hands, Preview, and non-hand interactors.
             *
             * @deprecated Portable cursor consumers should use {@link show}, {@link hide},
             * {@link cursorPosition}, {@link cursorMode}, and cursor read-back. Module-backed device hand
             * cursors are rendered by SpecsInteractionModule and return `null` here.
             */
            this.visual = null;
            this.onHandLateUpdate = () => {
                const presentation = this.presentation;
                if (presentation?.kind !== "module-hand" || !presentation.lateUpdateEvent.enabled) {
                    return;
                }
                const frame = presentation.coordinator.update();
                presentation.frame = frame;
                this._cursorAlpha = this.lifecycleEnabled ? frame.cursorAlpha : 0;
                this.rayAlpha = this.lifecycleEnabled ? frame.rayAlpha : 0;
                this.setShown(this.lifecycleEnabled && frame.cursorVisible);
            };
            this.onLocalFrameState = (cursorAlpha, rayAlpha) => {
                this._cursorAlpha = this.lifecycleEnabled ? cursorAlpha : 0;
                this.rayAlpha = this.lifecycleEnabled ? rayAlpha : 0;
            };
            this.setShown = (isShown) => {
                if (isShown === this._isShown) {
                    return;
                }
                this._isShown = isShown;
                this.onEnableChangedEvent.invoke(isShown);
            };
        }
        /**
         * Cursor-channel opacity resolved from targeting and depth.
         *
         * This value remains available while IK's built-in cursor presentation is hidden or
         * visibility-suppressed so a Lens-owned cursor can reuse IK positioning and opacity. Use
         * {@link cursorParameters}.isShown or {@link cursorParameters}.masterAlpha when the built-in
         * presentation state is required instead. The value is zero while this component is disabled
         * or destroyed, and while the Ray channel is selected.
         */
        get cursorAlpha() {
            return this._cursorAlpha;
        }
        /** @internal Coherent module hand cursor/ray snapshot from this cursor's most recent LateUpdate. */
        get moduleHandCursorState() {
            return this.presentation?.kind === "module-hand" ? this.presentation.frame : null;
        }
        /**
         * @internal Whether this cursor and its ray use SpecsInteractionModule read-back.
         *
         * The selection is available before either component's Start event so serialized component
         * order cannot make a module-backed ray choose the local update path.
         */
        get usesModuleHandPresentation() {
            if (this.presentation !== null) {
                return this.presentation.kind === "module-hand";
            }
            const interactor = this.interactor;
            if (interactor === null) {
                return false;
            }
            const handInteractor = handInteractorForCursor(interactor);
            const hand = handInteractor === null ? null : (0, CursorPresentationStrategy_1.cursorHandForInput)(handInteractor.inputType);
            return (0, CursorPresentationStrategy_1.selectCursorPresentation)((0, InteractionRuntime_1.interactionRuntime)().getRuntimeProfile(), hand) === "module-hand";
        }
        // Ray alpha
        get rayAlpha() {
            return this._rayAlpha;
        }
        set rayAlpha(value) {
            this._rayAlpha = value;
            const isNowVisible = value > InteractorRayVisual_1.RAY_VISIBILITY_THRESHOLD;
            if (isNowVisible !== this._wasRayVisible) {
                this._wasRayVisible = isNowVisible;
                this.onRayVisibilityChangedEvent.invoke(isNowVisible);
            }
        }
        // Show / Hide
        /**
         * Shows the built-in cursor visual. This does not change {@link cursorAlpha}.
         * @param duration - The fade in duration for locally rendered cursors. Device hand fades are
         * controlled by SpecsInteractionModule.
         */
        show(duration = 0.2) {
            this.requestedVisible = true;
            this.publishEffectiveVisibility(duration);
        }
        /**
         * Hides the built-in cursor visual. This does not change {@link cursorAlpha}.
         * @param duration - The fade out duration for locally rendered cursors. Device hand fades are
         * controlled by SpecsInteractionModule.
         */
        hide(duration = 0.2) {
            this.requestedVisible = false;
            this.publishEffectiveVisibility(duration);
        }
        /**
         * Temporarily suppresses this cursor without overwriting its owner's show/hide request.
         * Suppressions compose: the cursor becomes visible again only after every active lease is
         * released and its owner still requests visibility.
         */
        acquireVisibilitySuppression() {
            if (this.isDestroyed) {
                return RELEASED_VISIBILITY_SUPPRESSION;
            }
            this.visibilitySuppressionCount++;
            this.publishEffectiveVisibility(0);
            let released = false;
            return {
                release: () => {
                    if (released) {
                        return;
                    }
                    released = true;
                    this.visibilitySuppressionCount--;
                    this.publishEffectiveVisibility(0);
                }
            };
        }
        /**
         * Temporarily reveals this cursor without overwriting its owner's show/hide request. Reveals
         * compose, and an active suppression still wins. Releasing the final reveal restores the
         * owner's current request.
         */
        acquireVisibilityReveal() {
            if (this.isDestroyed) {
                return RELEASED_VISIBILITY_REVEAL;
            }
            this.visibilityRevealCount++;
            this.publishEffectiveVisibility(0);
            let released = false;
            return {
                release: () => {
                    if (released) {
                        return;
                    }
                    released = true;
                    this.visibilityRevealCount--;
                    this.publishEffectiveVisibility(0);
                }
            };
        }
        /**
         * Temporarily drives the standard IK long-hold arc without synthesizing an Interactable or a
         * secondary trigger. The supplied progress is the visible arc fill, so callers can own their
         * gesture latency while retaining IK's native/local cursor treatment.
         *
         * Requests compose using newest-active-wins semantics. Releasing the newest request restores the
         * previous request, if any; releasing the final request returns the cursor to its Interactor's
         * ordinary secondary-trigger timer.
         */
        acquireActionTimerProgressOverride() {
            if (this.isDestroyed) {
                return RELEASED_ACTION_TIMER_PROGRESS_OVERRIDE;
            }
            const request = { progress: 0 };
            this.actionTimerProgressRequests.push(request);
            this.publishActionTimerProgressOverride();
            let released = false;
            return {
                update: (progress) => {
                    if (released || this.isDestroyed) {
                        return;
                    }
                    request.progress = Math.max(0, Math.min(Number.isFinite(progress) ? progress : 0, 1));
                    if (this.actionTimerProgressRequests[this.actionTimerProgressRequests.length - 1] === request) {
                        this.publishActionTimerProgressOverride();
                    }
                },
                release: () => {
                    if (released) {
                        return;
                    }
                    released = true;
                    const index = this.actionTimerProgressRequests.indexOf(request);
                    if (index !== -1) {
                        this.actionTimerProgressRequests.splice(index, 1);
                        this.publishActionTimerProgressOverride();
                    }
                }
            };
        }
        publishActionTimerProgressOverride() {
            const presentation = this.presentation;
            if (presentation === null) {
                return;
            }
            const request = this.actionTimerProgressRequests[this.actionTimerProgressRequests.length - 1];
            if (request === undefined) {
                presentation.coordinator.setActionTimerOverride(null, 0);
                return;
            }
            const waitFraction = CursorAnimator_1.ACTION_TIMER_WAIT_MS / BaseInteractor_1.DEFAULT_SECONDARY_TRIGGER_HOLD_THRESHOLD_MS;
            const encodedHoldProgress = waitFraction + (1 - waitFraction) * request.progress;
            presentation.coordinator.setActionTimerOverride(encodedHoldProgress, BaseInteractor_1.DEFAULT_SECONDARY_TRIGGER_HOLD_THRESHOLD_MS);
        }
        get effectiveVisible() {
            return (this.requestedVisible || this.visibilityRevealCount > 0) && this.visibilitySuppressionCount === 0;
        }
        publishEffectiveVisibility(duration) {
            const presentation = this.presentation;
            const visible = this.effectiveVisible;
            if (presentation === null) {
                return;
            }
            if (presentation.kind === "module-hand") {
                if (visible === this.lastPublishedVisible) {
                    return;
                }
                presentation.coordinator.setVisible(visible);
            }
            else {
                if (visible === this.lastPublishedVisible && duration === this.lastPublishedDuration) {
                    return;
                }
                presentation.coordinator.setVisible(visible, duration);
                this.lastPublishedDuration = duration;
            }
            this.lastPublishedVisible = visible;
        }
        // Init
        /** Initializes the cursor. Called by {@link CursorController} after creation. */
        init(_caller) { }
        // Interactor
        set interactor(interactor) {
            (0, validate_1.validate)(interactor, "InteractorCursor cannot have an undefined Interactor reference.");
            if (this.interactor !== null) {
                this.log.f(`InteractorCursor's Interactor has already been set to: ${this.interactor?.sceneObject?.name}`);
            }
            this._interactor = interactor;
        }
        get interactor() {
            return this._interactor ?? null;
        }
        // Cursor position
        /**
         * Get the world position of this interactor's cursor visual.
         */
        get cursorPosition() {
            const position = this.getCursorPositionForFrame();
            if (position === null) {
                return null;
            }
            return this.presentation?.kind === "module-hand" ? position.clone() : position;
        }
        /**
         * @internal
         * Returns a borrowed position from this cursor's current frame. The value may be reused or
         * replaced during the next frame update; callers must consume it synchronously without mutation.
         */
        getCursorPositionForFrame() {
            const presentation = this.presentation;
            if (presentation?.kind === "module-hand") {
                const frame = presentation.frame;
                return frame !== null && frame.cursor.isTracked ? frame.cursor.position : null;
            }
            return presentation?.kind === "local" ? presentation.coordinator.cursorPosition : null;
        }
        /**
         * Set the world position of this interactor's cursor visual.
         * SpecsInteractionModule rejects non-finite cursor locks, so non-null overrides must contain
         * finite components to keep IK's requested position consistent with the rendered cursor.
         * @param position - vec3 of the worldPosition, null to revert to default raycast behavior.
         */
        set cursorPosition(position) {
            this.validateCursorPosition(position);
            this.requestedPositionOverride = position;
            this.publishEffectiveCursorPositionOverride();
        }
        /**
         * Temporarily locks the cursor to a world position without overwriting its owner's
         * {@link cursorPosition} request. Requests compose using newest-active-wins semantics and the
         * owner's position is restored after the final lease is released.
         */
        acquireCursorPositionOverride(position) {
            this.validateCursorPosition(position);
            if (this.isDestroyed) {
                return RELEASED_CURSOR_POSITION_OVERRIDE;
            }
            const request = { position: position.clone() };
            this.cursorPositionRequests.push(request);
            this.publishEffectiveCursorPositionOverride();
            let released = false;
            return {
                update: (nextPosition) => {
                    if (released || this.isDestroyed) {
                        return;
                    }
                    this.validateCursorPosition(nextPosition);
                    request.position.copyFrom(nextPosition);
                    if (this.cursorPositionRequests[this.cursorPositionRequests.length - 1] === request) {
                        this.publishEffectiveCursorPositionOverride();
                    }
                },
                release: () => {
                    if (released) {
                        return;
                    }
                    released = true;
                    const index = this.cursorPositionRequests.indexOf(request);
                    if (index !== -1) {
                        this.cursorPositionRequests.splice(index, 1);
                        this.publishEffectiveCursorPositionOverride();
                    }
                }
            };
        }
        validateCursorPosition(position) {
            if (position !== null &&
                (!Number.isFinite(position.x) || !Number.isFinite(position.y) || !Number.isFinite(position.z))) {
                throw new Error("InteractorCursor cursorPosition must contain finite values or be null.");
            }
        }
        get effectiveCursorPositionOverride() {
            const request = this.cursorPositionRequests[this.cursorPositionRequests.length - 1];
            return request?.position ?? this.requestedPositionOverride;
        }
        publishEffectiveCursorPositionOverride() {
            const presentation = this.presentation;
            if (presentation !== null) {
                presentation.coordinator.positionOverride = this.effectiveCursorPositionOverride;
            }
        }
        /**
         * Set the {@link CursorMode}. Auto/Disabled/Custom render the pointer family;
         * Translate/ScaleTopLeft/ScaleTopRight render the manipulation family. The
         * cursor visual eases the family blend between the two — no material swap.
         */
        set cursorMode(mode) {
            if (!(0, CursorMode_1.isCursorMode)(mode)) {
                this.log.w("Ignoring an unsupported cursor mode.");
                return;
            }
            if (mode === this._cursorMode) {
                return;
            }
            const presentation = this.presentation;
            if (mode === CursorMode_1.CursorMode.Custom && this.pendingCustomTexture === null) {
                const willRenderLocally = presentation?.kind === "local" || (presentation === null && this.willUseLocalPresentation());
                if (willRenderLocally) {
                    throw new Error("InteractorCursor requires customTexture before CursorMode.Custom.");
                }
            }
            if (presentation?.kind === "module-hand") {
                presentation.coordinator.cursorMode = mode;
                this._cursorMode = mode;
                return;
            }
            if (presentation === null) {
                this._cursorMode = mode;
                return;
            }
            presentation.coordinator.cursorMode = mode;
            this._cursorMode = mode;
        }
        get cursorMode() {
            return this._cursorMode;
        }
        /**
         * Set the {@link Texture} of the cursor when using {@link CursorMode}.Custom.
         * Must explicitly set the {@link CursorMode} to Custom before the texture appears.
         */
        set customTexture(texture) {
            this.pendingCustomTexture = texture;
            if (this.presentation?.kind === "local") {
                this.presentation.coordinator.customTexture = texture;
            }
        }
        /**
         * Set the render order of the cursor visual.
         */
        set renderOrder(renderOrder) {
            this.pendingRenderOrder = renderOrder;
            if (this.presentation?.kind === "local") {
                this.presentation.coordinator.renderOrder = renderOrder;
            }
        }
        /**
         * Returns the transform and material parameters of the cursor to allow other
         * cursor implementations to re-use the same values.
         */
        get cursorParameters() {
            const presentation = this.presentation;
            if (presentation?.kind !== "local") {
                // SpecsInteractionModule renders hand cursors without exposing its transform or resolved
                // material parameters. Preserve this compatibility snapshot using module cursor read-back
                // for position and opacity, IK state for interaction fields, and neutral defaults for the
                // remaining renderer-only values. If resolved visual read-back becomes available, project it
                // here instead of reconstructing the module's animation.
                const livePosition = presentation?.frame?.cursor.position;
                const worldPosition = livePosition === undefined ? vec3.zero() : livePosition.clone();
                const masterAlpha = this._isShown ? this._cursorAlpha : 0;
                return {
                    worldPosition,
                    worldRotation: vec3.zero(),
                    worldScale: vec3.one(),
                    isShown: this._isShown,
                    progress: 0,
                    baseAlpha: masterAlpha,
                    masterAlpha,
                    timerFillAmount: this.interactor?.holdTimerProgress ?? 0,
                    timerStartAngle: 0,
                    timerThicknessMult: 0,
                    nonInteractableProgress: 0,
                    strokeArcExtent: 0,
                    strokeArcCenter: 0,
                    unifyingProgress: 0,
                    unifyingAlpha: 0,
                    useTexture: false,
                    cursorTexture: this.pendingCustomTexture ?? DEFAULT_CURSOR_TEXTURE,
                    maxAlpha: masterAlpha,
                    outlineAlpha: masterAlpha,
                    outlineOffset: 0,
                    circleSquishScale: 1,
                    isTriggering: this.interactor?.currentTrigger !== Interactor_1.InteractorTriggerType.None,
                    handType: handTypeToMaterial(presentation?.hand ?? null),
                    multipleInteractorsActive: this.cursorController.hasConvergedActiveCursors()
                };
            }
            const localParameters = presentation.coordinator.cursorParameters;
            return {
                ...localParameters,
                // Deprecated v1/v2 fields — kept populated for backward compatibility.
                maxAlpha: localParameters.masterAlpha,
                outlineAlpha: localParameters.baseAlpha,
                outlineOffset: 0,
                circleSquishScale: 1,
                handType: localParameters.handType,
                multipleInteractorsActive: this.cursorController.hasConvergedActiveCursors()
            };
        }
        // Lifecycle
        onAwake() {
            this.defineScriptEvents();
            const profile = (0, InteractionRuntime_1.interactionRuntime)().getRuntimeProfile();
            const interactor = this.interactor;
            const handInteractor = handInteractorForCursor(interactor);
            const hand = handInteractor === null ? null : (0, CursorPresentationStrategy_1.cursorHandForInput)(handInteractor.inputType);
            if (profile.kind !== "specs" || (interactor !== null && (0, CursorPresentationStrategy_1.selectCursorPresentation)(profile, hand) === "local")) {
                this.visual = (0, LocalCursorCoordinator_1.createLocalCursorVisual)(this.getSceneObject());
                this.visual.enabled = false;
            }
        }
        defineScriptEvents() {
            this.createEvent("OnEnableEvent").bind(() => this.onEnabled());
            this.createEvent("OnDisableEvent").bind(() => this.onDisabled());
            this.createEvent("OnDestroyEvent").bind(() => this.onDestroy());
            this.createEvent("OnStartEvent").bind(() => this.onStart());
        }
        onEnabled() {
            this.lifecycleEnabled = true;
            const presentation = this.presentation;
            if (presentation?.kind === "module-hand") {
                presentation.coordinator.resume();
                presentation.lateUpdateEvent.enabled = true;
            }
            this.show();
        }
        onDisabled() {
            this.lifecycleEnabled = false;
            this.hide();
            this._cursorAlpha = 0;
            this.rayAlpha = 0;
            this.setShown(false);
            const presentation = this.presentation;
            if (presentation?.kind === "module-hand") {
                presentation.coordinator.suspend();
                // The suspended coordinator skips read-back and policy work. Its LateUpdate remains active
                // only to reconcile the hidden claim if SpecsInteractionModule replaces the hand handle.
            }
        }
        onStart() {
            const interactor = this.interactor;
            if (interactor === null) {
                this.log.f("InteractorCursor must have an Interactor set immediately after initialization.");
                return;
            }
            const handInteractor = handInteractorForCursor(interactor);
            const hand = handInteractor === null ? null : (0, CursorPresentationStrategy_1.cursorHandForInput)(handInteractor.inputType);
            const presentationKind = (0, CursorPresentationStrategy_1.selectCursorPresentation)((0, InteractionRuntime_1.interactionRuntime)().getRuntimeProfile(), hand);
            if (!this.cursorController.registerCursor(this, undefined, presentationKind === "module-hand")) {
                return;
            }
            if (presentationKind === "module-hand" && hand !== null && handInteractor !== null) {
                this.startHandPath(hand, handInteractor);
                return;
            }
            this.startLocalPath(interactor, handInteractor);
        }
        startHandPath(hand, interactor) {
            const coordinator = new HandCursorCoordinator_1.HandCursorCoordinator(hand, interactor);
            coordinator.cursorMode = this._cursorMode;
            coordinator.positionOverride = this.effectiveCursorPositionOverride;
            coordinator.setVisible(this.effectiveVisible);
            this.lastPublishedVisible = this.effectiveVisible;
            const eventLabel = `${interactor.inputType}`;
            const lateUpdateEvent = LensConfig_1.LensConfig.getInstance().updateDispatcher.createLateUpdateEvent(`InteractorCursorModuleUpdate_${eventLabel}`, this.onHandLateUpdate, HAND_CURSOR_READBACK_PRIORITY);
            this.presentation = { kind: "module-hand", hand, coordinator, frame: null, lateUpdateEvent };
            this.publishActionTimerProgressOverride();
            lateUpdateEvent.enabled = true;
        }
        startLocalPath(interactor, nearFieldSource) {
            const coordinator = new LocalCursorCoordinator_1.LocalCursorCoordinator({
                parent: this.getSceneObject(),
                visual: this.visual ?? undefined,
                interactor,
                nearFieldSource,
                drawDebug: this.drawDebug,
                cursorMode: this._cursorMode,
                positionOverride: this.effectiveCursorPositionOverride,
                customTexture: this.pendingCustomTexture,
                renderOrder: this.pendingRenderOrder,
                defaultTexture: DEFAULT_CURSOR_TEXTURE,
                requestedVisible: this.effectiveVisible,
                onFrameState: this.onLocalFrameState,
                onVisibilityChanged: this.setShown
            });
            this.presentation = { kind: "local", coordinator };
            this.publishActionTimerProgressOverride();
            this.lastPublishedVisible = this.effectiveVisible;
            this.lastPublishedDuration = null;
            this.visual = coordinator.visual;
        }
        willUseLocalPresentation() {
            const interactor = this.interactor;
            const handInteractor = handInteractorForCursor(interactor);
            const hand = handInteractor === null ? null : (0, CursorPresentationStrategy_1.cursorHandForInput)(handInteractor.inputType);
            return (0, CursorPresentationStrategy_1.selectCursorPresentation)((0, InteractionRuntime_1.interactionRuntime)().getRuntimeProfile(), hand) === "local";
        }
        // Cleanup
        onDestroy() {
            this.lifecycleEnabled = false;
            this.isDestroyed = true;
            this.cursorController.deregisterCursor(this);
            const presentation = this.presentation;
            if (presentation?.kind === "module-hand") {
                LensConfig_1.LensConfig.getInstance().updateDispatcher.removeEvent(presentation.lateUpdateEvent);
                presentation.coordinator.destroy();
            }
            else if (presentation?.kind === "local") {
                presentation.coordinator.destroy();
            }
            else if (this.visual !== null && !isNull(this.visual)) {
                this.visual.destroy();
            }
            this.presentation = null;
            this.actionTimerProgressRequests.length = 0;
            this.cursorPositionRequests.length = 0;
            this.lastPublishedVisible = null;
            this.lastPublishedDuration = null;
            this._cursorAlpha = 0;
            this._rayAlpha = 0;
            this._wasRayVisible = false;
            this._isShown = false;
            this.visual = null;
        }
    };
    __setFunctionName(_classThis, "InteractorCursor");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        InteractorCursor = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return InteractorCursor = _classThis;
})();
exports.InteractorCursor = InteractorCursor;
//# sourceMappingURL=InteractorCursor.js.map