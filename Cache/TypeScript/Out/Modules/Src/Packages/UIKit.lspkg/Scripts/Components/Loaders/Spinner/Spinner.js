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
exports.Spinner = void 0;
var __selfType = requireType("./Spinner");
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
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const mathUtils_1 = require("InteractionKit.lspkg/Utils/mathUtils");
const ReplayEvent_1 = require("InteractionKit.lspkg/Utils/ReplayEvent");
const SpinnerParameters_1 = require("../../../Themes/System-3.0/Styles/SpinnerParameters");
const ThemeService_1 = require("../../../Themes/ThemeService");
const SpinnerVisual_1 = require("../../../Visuals/Spinner/SpinnerVisual");
const UIKitBrands_1 = require("../../Layout2D/UIKitBrands");
// Side-effect import — register UIKit Layout2D handlers. Spinner
// doesn't extend Element, so it needs its own bootstrap reference.
require("../../../UIKitBootstrap");
const HALF_PI = Math.PI / 2;
const TWO_PI = Math.PI * 2;
/**
 * Frame-time clamp for the spin clock, so a hitch skips animation time
 * instead of teleporting the arc (same guard as the legacy loading
 * spinners).
 */
const MAX_FRAME_DT = 1 / 30;
/**
 * Phases of the completion sequence (see {@link Spinner.complete}). Kept as
 * two explicitly separated sections that play back-to-back so each can be
 * retuned or redesigned independently.
 */
var CompletionPhase;
(function (CompletionPhase) {
    CompletionPhase[CompletionPhase["None"] = 0] = "None";
    /** Section 1: one fast spin settling into a short, dimmed arc. */
    CompletionPhase[CompletionPhase["Spin"] = 1] = "Spin";
    /** Section 2: the arc sweeps out into a full solid ring, then fades. */
    CompletionPhase[CompletionPhase["Fill"] = 2] = "Fill";
})(CompletionPhase || (CompletionPhase = {}));
function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
/**
 * A circular loading indicator ("circle loader").
 *
 * Two modes:
 * - **Indeterminate** — {@link startSpinning}: an arc chases around the
 *   ring, rotating clockwise while its length breathes between the theme's
 *   min/max aperture.
 * - **Determinate** — set {@link progress} (0..1): the arc grows clockwise
 *   from 12 o'clock, reaching a full ring at 1. Setting progress leaves
 *   indeterminate mode; {@link startSpinning} returns to it.
 *
 * Rendering is a single {@link SpinnerVisual} (arc-strip mesh + SDF
 * shader): fragments are paid only over the lit arc, and the per-frame
 * cost while spinning is three uniform writes with zero allocation. When
 * neither spinning nor showing progress the visual is disabled and the
 * update handler early-returns.
 *
 * The current look is a DEBUG PLACEHOLDER (garish magenta-to-cyan
 * gradient from the theme's Spinner data) pending the visual-lock pass.
 */
let Spinner = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var Spinner = _classThis = class extends _classSuper {
        constructor() {
            super();
            /**
             * Type brand consumed by the Layout2D `ElementHandler` finder. Spinner
             * is `Layoutable` but doesn't extend Element. See
             * `Components/Layout2D/UIKitBrands.ts`.
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.Element;
            this._size = this._size;
            this._thickness = this._thickness;
            this._autoStart = this._autoStart;
            this._themeOverride = this._themeOverride;
            this._visual = null;
            // Owner opacity (see opacity), kept so a pre-initialize write reaches the visual.
            this._hostOpacity = 1;
            this.visualObject = null;
            // Render order forwarded to the visual's mesh. Cached so a pre-initialize
            // write survives (applied in initialize()); mirrors the thickness pattern.
            this._renderOrder = 0;
            this._initialized = false;
            this._isSpinning = false;
            this._stopping = false;
            this._progress = null;
            this._progressDisplay = 0;
            this._spinTime = 0;
            this._opacityTarget = 1;
            // Theme-derived animation constants, cached at initialize() (theme swaps
            // only affect components created after the swap — see AGENTS.md).
            this._spinSpeed = SpinnerParameters_1.SpinnerComponentData.spinSpeed;
            this._apertureCycleSeconds = SpinnerParameters_1.SpinnerComponentData.apertureCycleSeconds;
            this._minAperture = Math.PI * SpinnerParameters_1.SpinnerComponentData.minApertureFactor;
            this._maxAperture = Math.PI * SpinnerParameters_1.SpinnerComponentData.maxApertureFactor;
            this._fadeInSeconds = SpinnerParameters_1.SpinnerComponentData.fadeInSeconds;
            this._fadeOutSeconds = SpinnerParameters_1.SpinnerComponentData.fadeOutSeconds;
            this._arcFadeFraction = SpinnerParameters_1.SpinnerComponentData.arcFadeFraction;
            this._themed = SpinnerParameters_1.SpinnerComponentData;
            // Completion-sequence state (see complete()).
            this._completePhase = CompletionPhase.None;
            this._completeTime = 0;
            this._completeStartAperture = 0;
            this._completeStartOpacity = 1;
            this._fillTailAngle = 0;
            this._fillTailOffset = 0;
            this._fillTailMoving = false;
            this._fillStartAperture = 0;
            this._fillStartOpacity = 1;
            this.onSizeChangedEvent = new Event_1.default();
            this.onInitializedEvent = new ReplayEvent_1.default();
            /**
             * Invoked when {@link progress} changes (determinate mode only).
             */
            this.onProgressChangedEvent = new Event_1.default();
            /**
             * Invoked when the completion sequence ({@link complete}) has fully
             * finished and the spinner is hidden.
             */
            this.onCompletedEvent = new Event_1.default();
            this.onStart = () => {
                if (!this._initialized) {
                    this.initialize();
                }
            };
            this.onUpdateEvent = () => {
                if (this._initialized) {
                    this.onUpdate();
                }
            };
            this.onDestroy = () => {
                this.release();
            };
            this.onEnabled = () => {
                this.refreshVisibility();
            };
            this.onDisabled = () => {
                if (this._initialized && this.visualObject && !isNull(this.visualObject)) {
                    this.visualObject.enabled = false;
                }
            };
        }
        __initialize() {
            super.__initialize();
            /**
             * Type brand consumed by the Layout2D `ElementHandler` finder. Spinner
             * is `Layoutable` but doesn't extend Element. See
             * `Components/Layout2D/UIKitBrands.ts`.
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.Element;
            this._size = this._size;
            this._thickness = this._thickness;
            this._autoStart = this._autoStart;
            this._themeOverride = this._themeOverride;
            this._visual = null;
            // Owner opacity (see opacity), kept so a pre-initialize write reaches the visual.
            this._hostOpacity = 1;
            this.visualObject = null;
            // Render order forwarded to the visual's mesh. Cached so a pre-initialize
            // write survives (applied in initialize()); mirrors the thickness pattern.
            this._renderOrder = 0;
            this._initialized = false;
            this._isSpinning = false;
            this._stopping = false;
            this._progress = null;
            this._progressDisplay = 0;
            this._spinTime = 0;
            this._opacityTarget = 1;
            // Theme-derived animation constants, cached at initialize() (theme swaps
            // only affect components created after the swap — see AGENTS.md).
            this._spinSpeed = SpinnerParameters_1.SpinnerComponentData.spinSpeed;
            this._apertureCycleSeconds = SpinnerParameters_1.SpinnerComponentData.apertureCycleSeconds;
            this._minAperture = Math.PI * SpinnerParameters_1.SpinnerComponentData.minApertureFactor;
            this._maxAperture = Math.PI * SpinnerParameters_1.SpinnerComponentData.maxApertureFactor;
            this._fadeInSeconds = SpinnerParameters_1.SpinnerComponentData.fadeInSeconds;
            this._fadeOutSeconds = SpinnerParameters_1.SpinnerComponentData.fadeOutSeconds;
            this._arcFadeFraction = SpinnerParameters_1.SpinnerComponentData.arcFadeFraction;
            this._themed = SpinnerParameters_1.SpinnerComponentData;
            // Completion-sequence state (see complete()).
            this._completePhase = CompletionPhase.None;
            this._completeTime = 0;
            this._completeStartAperture = 0;
            this._completeStartOpacity = 1;
            this._fillTailAngle = 0;
            this._fillTailOffset = 0;
            this._fillTailMoving = false;
            this._fillStartAperture = 0;
            this._fillStartOpacity = 1;
            this.onSizeChangedEvent = new Event_1.default();
            this.onInitializedEvent = new ReplayEvent_1.default();
            /**
             * Invoked when {@link progress} changes (determinate mode only).
             */
            this.onProgressChangedEvent = new Event_1.default();
            /**
             * Invoked when the completion sequence ({@link complete}) has fully
             * finished and the spinner is hidden.
             */
            this.onCompletedEvent = new Event_1.default();
            this.onStart = () => {
                if (!this._initialized) {
                    this.initialize();
                }
            };
            this.onUpdateEvent = () => {
                if (this._initialized) {
                    this.onUpdate();
                }
            };
            this.onDestroy = () => {
                this.release();
            };
            this.onEnabled = () => {
                this.refreshVisibility();
            };
            this.onDisabled = () => {
                if (this._initialized && this.visualObject && !isNull(this.visualObject)) {
                    this.visualObject.enabled = false;
                }
            };
        }
        get onProgressChanged() {
            return (this._onProgressChanged ??= this.onProgressChangedEvent.publicApi());
        }
        get onCompleted() {
            return (this._onCompleted ??= this.onCompletedEvent.publicApi());
        }
        get onSizeChanged() {
            return (this._onSizeChanged ??= this.onSizeChangedEvent.publicApi());
        }
        get onInitialized() {
            return (this._onInitialized ??= this.onInitializedEvent.publicApi());
        }
        get initialized() {
            return this._initialized;
        }
        /**
         * Determinate progress in 0..1, or `null` while in indeterminate mode.
         * Setting a value switches to determinate mode: a soft-ended arc grows
         * clockwise from 12 o'clock, easing smoothly toward each new value.
         * When the displayed arc reaches 1 it finishes itself — seals solid,
         * holds a beat, dissolves, and fires {@link onCompleted} (the same
         * ending {@link complete} plays). Call {@link startSpinning} to return
         * to indeterminate.
         */
        get progress() {
            return this._progress;
        }
        set progress(value) {
            if (value === undefined) {
                return;
            }
            if (value === null) {
                this.startSpinning();
                return;
            }
            value = (0, mathUtils_1.clamp)(value, 0, 1);
            const changed = value !== this._progress;
            const entering = this._progress === null;
            this._progress = value;
            this._isSpinning = false;
            this._stopping = false;
            this._completePhase = CompletionPhase.None;
            if (entering) {
                // Fresh entry fills up from empty.
                this._progressDisplay = 0;
            }
            if (this._initialized && this._visual) {
                this._visual.opacity = 1;
                this._visual.thickness = this._thickness;
                this.applyProgressArc();
                this.refreshVisibility();
            }
            if (changed) {
                this.onProgressChangedEvent.invoke(value);
            }
        }
        /**
         * Enter (or resume) indeterminate mode: the ring fades in over the
         * theme's fadeInSeconds and spins until {@link stop} is called or
         * {@link progress} is set.
         */
        startSpinning() {
            const wasHidden = this._initialized && this.visualObject !== null && !isNull(this.visualObject) && !this.visualObject.enabled;
            this._progress = null;
            this._progressDisplay = 0;
            this._isSpinning = true;
            this._stopping = false;
            this._completePhase = CompletionPhase.None;
            this._opacityTarget = 1;
            if (this._initialized) {
                if (this._visual) {
                    // Undo any in-flight completion dissolve.
                    this._visual.thickness = this._thickness;
                    if (wasHidden) {
                        // Starting from hidden fades in like the first auto-start.
                        this._visual.opacity = 0;
                    }
                }
                this.applySpinArc();
                this.refreshVisibility();
            }
        }
        /**
         * Play the completion sequence, then hide and fire {@link onCompleted}.
         * The base rotation never changes — only the arc's two ends change speed.
         * Two sections play in strict order:
         * 1. the tail accelerates and catches up toward the head, shrinking the
         *    arc to a short, dimmed arc, which rides on at normal speed for a
         *    full revolution;
         * 2. the head accelerates and sweeps all the way around, catching the
         *    still-moving tail to close a solid ring, which then fades away.
         * Called while showing determinate progress it skips section 1 and fills
         * from the current arc. Called while hidden it just fires the event.
         */
        complete() {
            if (!this._initialized || this._completePhase !== CompletionPhase.None) {
                if (!this._initialized) {
                    this._isSpinning = false;
                    this._progress = null;
                    // An explicit pre-initialize call wins over the autoStart input.
                    this._autoStart = false;
                    this.onCompletedEvent.invoke();
                }
                return;
            }
            this._stopping = false;
            this._completeTime = 0;
            if (this._isSpinning) {
                this._isSpinning = false;
                this._completePhase = CompletionPhase.Spin;
                this._completeStartAperture = this.currentSpinAperture();
                this._completeStartOpacity = this._visual ? this._visual.opacity : 1;
            }
            else if (this._progress !== null && this._progressDisplay > 0) {
                // No spin to resolve — go straight to section 2 from the arc as
                // currently displayed. A progress arc's tail is pinned at 12 o'clock.
                this._progress = null;
                this._completePhase = CompletionPhase.Fill;
                this._fillTailMoving = false;
                this._fillTailAngle = HALF_PI;
                this._fillStartAperture = Math.PI * this._progressDisplay;
                this._fillStartOpacity = this._visual ? this._visual.opacity : 1;
                this._progressDisplay = 0;
            }
            else {
                this._progress = null;
                this.onCompletedEvent.invoke();
                return;
            }
            this.refreshVisibility();
        }
        /**
         * Stop the spinner (leaves determinate mode too). Indeterminate spin
         * keeps rotating while the ring fades out over the theme's
         * fadeOutSeconds, then the visual is disabled and the per-frame handler
         * goes idle — a stopped spinner costs nothing.
         */
        stop() {
            this._progress = null;
            this._progressDisplay = 0;
            const wasActive = this._isSpinning || this._completePhase !== CompletionPhase.None;
            this._completePhase = CompletionPhase.None;
            if (!this._initialized) {
                this._isSpinning = false;
                // An explicit pre-initialize call wins over the autoStart input.
                this._autoStart = false;
                return;
            }
            if (wasActive) {
                // Fade out, then hide (finalized in onUpdate). A cancelled completion
                // fades from wherever it was.
                this._isSpinning = true;
                this._stopping = true;
                this._opacityTarget = 0;
            }
            this.refreshVisibility();
        }
        /**
         * Ring thickness in centimeters.
         */
        get thickness() {
            return this._thickness;
        }
        set thickness(value) {
            if (value === undefined || value === this._thickness) {
                return;
            }
            this._thickness = value;
            if (this._initialized && this._visual) {
                this._visual.thickness = value;
            }
        }
        /**
         * Opacity (0..1) of the whole spinner, multiplied with its own start / stop
         * fades, so a spinner fades with the panel it sits on. Safe to set before
         * or after initialization; 1 by default.
         */
        get opacity() {
            return this._hostOpacity;
        }
        set opacity(value) {
            if (value === undefined) {
                return;
            }
            this._hostOpacity = (0, mathUtils_1.clamp)(value, 0, 1);
            if (this._visual) {
                this._visual.hostOpacity = this._hostOpacity;
            }
        }
        /**
         * Render order of the spinner's ring. Raise it above surrounding content to
         * draw the spinner on top (e.g. overlaid on results while loading).
         */
        get renderOrder() {
            return this._renderOrder;
        }
        set renderOrder(value) {
            if (value === undefined || value === this._renderOrder) {
                return;
            }
            this._renderOrder = value;
            if (this._initialized && this._visual) {
                this._visual.renderOrder = value;
            }
        }
        get width() {
            return this._size.x;
        }
        set width(value) {
            this.size = new vec3(value, this._size.y, this._size.z);
        }
        get height() {
            return this._size.y;
        }
        set height(value) {
            this.size = new vec3(this._size.x, value, this._size.z);
        }
        get depth() {
            return this._size.z;
        }
        set depth(value) {
            this.size = new vec3(this._size.x, this._size.y, value);
        }
        get layoutSize() {
            return this._size;
        }
        get size() {
            return this._size;
        }
        set size(size) {
            if (size === undefined) {
                return;
            }
            if (this._size.x === size.x && this._size.y === size.y && this._size.z === size.z) {
                return;
            }
            this._size = size;
            if (this._initialized && this._visual) {
                this._visual.size = new vec2(this._size.x, this._size.y);
                this.onSizeChangedEvent.invoke(this._size);
            }
        }
        onAwake() {
            this.createEvent("OnStartEvent").bind(this.onStart);
            this.createEvent("UpdateEvent").bind(this.onUpdateEvent);
            this.createEvent("OnDestroyEvent").bind(this.onDestroy);
            this.createEvent("OnEnableEvent").bind(this.onEnabled);
            this.createEvent("OnDisableEvent").bind(this.onDisabled);
        }
        resolveTheme() {
            const mgr = ThemeService_1.ThemeService.getInstance();
            const override = this._themeOverride === "Default" ? "Inherited" : this._themeOverride;
            if (override !== "Inherited") {
                return mgr.getTheme(override) ?? mgr.currentTheme;
            }
            return mgr.currentTheme;
        }
        get themeData() {
            return (this.resolveTheme()?.componentData?.["Spinner"] ??
                SpinnerParameters_1.SpinnerComponentData);
        }
        initialize() {
            if (this._initialized) {
                return;
            }
            const data = this.themeData;
            this._themed = { ...SpinnerParameters_1.SpinnerComponentData, ...data };
            this._spinSpeed = data.spinSpeed ?? SpinnerParameters_1.SpinnerComponentData.spinSpeed;
            this._apertureCycleSeconds = data.apertureCycleSeconds ?? SpinnerParameters_1.SpinnerComponentData.apertureCycleSeconds;
            this._minAperture = Math.PI * (data.minApertureFactor ?? SpinnerParameters_1.SpinnerComponentData.minApertureFactor);
            this._maxAperture = Math.PI * (data.maxApertureFactor ?? SpinnerParameters_1.SpinnerComponentData.maxApertureFactor);
            this._fadeInSeconds = data.fadeInSeconds ?? SpinnerParameters_1.SpinnerComponentData.fadeInSeconds;
            this._fadeOutSeconds = data.fadeOutSeconds ?? SpinnerParameters_1.SpinnerComponentData.fadeOutSeconds;
            this._arcFadeFraction = data.arcFadeFraction ?? SpinnerParameters_1.SpinnerComponentData.arcFadeFraction;
            this.visualObject = global.scene.createSceneObject("SpinnerVisual");
            // createSceneObject does NOT inherit the render layer on setParent —
            // copy it explicitly so the ring renders wherever its host renders.
            this.visualObject.layer = this.sceneObject.layer;
            this.visualObject.setParent(this.sceneObject);
            // createComponent runs the visual's startup lifecycle inline, but every
            // SpinnerVisual property below also survives a pre-initialize write, so
            // ordering is safe either way.
            this._visual = this.visualObject.createComponent(SpinnerVisual_1.SpinnerVisual.getTypeName());
            this._visual.size = new vec2(this._size.x, this._size.y);
            this._visual.thickness = this._thickness;
            this._visual.renderOrder = this._renderOrder;
            this._visual.hostOpacity = this._hostOpacity;
            this._visual.colorTail = data.colorTail ?? SpinnerParameters_1.SpinnerComponentData.colorTail;
            this._visual.colorHead = data.colorHead ?? SpinnerParameters_1.SpinnerComponentData.colorHead;
            this._visual.arcFade = this._arcFadeFraction;
            if (this._autoStart && this._progress === null) {
                this._isSpinning = true;
            }
            if (this._isSpinning) {
                // First appearance fades in from nothing, like the reference.
                this._visual.opacity = 0;
                this._opacityTarget = 1;
            }
            this._initialized = true;
            if (this._progress !== null) {
                this.applyProgressArc();
            }
            else if (this._isSpinning) {
                this.applySpinArc();
            }
            this.refreshVisibility();
            this.onInitializedEvent.invoke();
            if (this._progress !== null) {
                this.onProgressChangedEvent.invoke(this._progress);
            }
        }
        onUpdate() {
            const progressAnimating = this._progress !== null && this._progressDisplay !== this._progress;
            if (!this._isSpinning && !this._stopping && !progressAnimating && this._completePhase === CompletionPhase.None) {
                return;
            }
            const dt = Math.min(getDeltaTime(), MAX_FRAME_DT);
            if (this._completePhase !== CompletionPhase.None) {
                this.updateCompletion(dt);
                return;
            }
            if (this._progress !== null) {
                this.updateProgress(dt);
                return;
            }
            this._spinTime += dt;
            this.applySpinArc();
            this.updateFade(dt);
        }
        /**
         * Eases the displayed progress toward the set value; on reaching a full
         * ring, hands off to the completion ending (seal, solid beat, dissolve).
         */
        updateProgress(dt) {
            const target = this._progress;
            if (target === null || !this._visual) {
                return;
            }
            const tau = Math.max(this._themed.progressSmoothingSeconds, 0.001);
            let next = this._progressDisplay + (target - this._progressDisplay) * Math.min(dt / tau, 1);
            if (Math.abs(target - next) < 0.004) {
                next = target;
            }
            this._progressDisplay = next;
            this.applyProgressArc();
            if (next >= 1) {
                this.finishProgress();
            }
        }
        /**
         * The progress arc reached full — play the completion ending from the
         * seal onward. The fill-start aperture is chosen so the seal's fade
         * matches the progress arc's soft-end width exactly (no visual pop).
         */
        finishProgress() {
            this._progress = null;
            this._progressDisplay = 0;
            this._completePhase = CompletionPhase.Fill;
            this._completeTime = this._themed.completeFillSeconds;
            this._fillTailMoving = false;
            this._fillTailAngle = HALF_PI;
            this._fillStartOpacity = 1;
            this._fillStartAperture = (this._themed.progressFadeFraction * TWO_PI) / (2 * Math.max(this._arcFadeFraction, 1e-4));
        }
        updateCompletion(dt) {
            if (!this._visual) {
                return;
            }
            this._completeTime += dt;
            if (this._completePhase === CompletionPhase.Spin || this._fillTailMoving) {
                // The base rotation never stops during the completion — only the
                // arc's two ends change speed relative to it.
                this._spinTime += dt;
            }
            if (this._completePhase === CompletionPhase.Spin) {
                this.updateCompleteSpin();
            }
            if (this._completePhase === CompletionPhase.Fill) {
                this.updateCompleteFill();
            }
        }
        /**
         * Completion section 1: the HEAD keeps cruising at base speed while the
         * TAIL accelerates to catch up, shrinking the arc to the settled size and
         * dimming it; the settled arc then rides on for a full revolution (or the
         * themed number of them).
         */
        updateCompleteSpin() {
            const shrinkSeconds = this._themed.completeShrinkRevolutions / Math.max(this._spinSpeed, 0.01);
            const settleAperture = this._minAperture * this._themed.completeSettleFraction;
            const holdSeconds = this._themed.completeHoldRevolutions / Math.max(this._spinSpeed, 0.01);
            const a0 = this._completeStartAperture;
            if (this._completeTime < shrinkSeconds) {
                const k = easeInOutCubic(this._completeTime / shrinkSeconds);
                const aperture = (0, mathUtils_1.lerp)(a0, settleAperture, k);
                // Head angle rides the base rotation (center0 - a0); the center is
                // wherever head + current aperture puts it, so ALL of the shrink is
                // the tail end closing in.
                this._visual.setArc(this.currentSpinCenter() - a0 + aperture, aperture);
                this._visual.opacity = (0, mathUtils_1.lerp)(this._completeStartOpacity, this._themed.completeSettleOpacity, k);
                return;
            }
            // Settled — ride at base speed for the hold revolution(s).
            this._visual.setArc(this.currentSpinCenter() - a0 + settleAperture, settleAperture);
            this._visual.opacity = this._themed.completeSettleOpacity;
            if (this._completeTime >= shrinkSeconds + holdSeconds) {
                this._completePhase = CompletionPhase.Fill;
                this._completeTime = 0;
                // Section 2's tail keeps riding the base rotation from here: its
                // world angle stays currentSpinCenter() + this constant offset.
                this._fillTailMoving = true;
                this._fillTailOffset = -a0 + 2 * settleAperture;
                this._fillStartAperture = settleAperture;
                this._fillStartOpacity = this._themed.completeSettleOpacity;
            }
        }
        /**
         * Completion section 2: the TAIL keeps cruising at base speed while the
         * HEAD accelerates and sweeps all the way around, catching the tail to
         * close a solid full-opacity ring, which then fades away. (Entered from
         * determinate progress the tail is static at 12 o'clock instead.)
         */
        updateCompleteFill() {
            const fillSeconds = this._themed.completeFillSeconds;
            const sealSeconds = this._themed.completeSealSeconds;
            const solidSeconds = this._themed.completeSolidSeconds;
            const fadeSeconds = this._themed.completeFadeSeconds;
            const tail = this._fillTailMoving ? this.currentSpinCenter() + this._fillTailOffset : this._fillTailAngle;
            // arcFade is a fraction of the arc's LENGTH; holding fade * aperture
            // constant keeps the soft ends a constant angular size while the arc
            // grows — the ends stay soft all the way through the close, and only
            // the solid middle gets longer.
            const fadeAngle = this._arcFadeFraction * this._fillStartAperture;
            if (this._completeTime < fillSeconds) {
                const k = easeInOutCubic(this._completeTime / fillSeconds);
                const aperture = (0, mathUtils_1.lerp)(this._fillStartAperture, Math.PI, k);
                this._visual.arcFade = fadeAngle / aperture;
                this._visual.arcFadeLift = 0;
                // Brightness returns much faster than the sweep in the reference —
                // full opacity by roughly a third of the way through the fill.
                this._visual.opacity = (0, mathUtils_1.lerp)(this._fillStartOpacity, 1, Math.min(k * 3, 1));
                // Keeping (center + aperture) glued to the tail means all growth
                // happens at the head, clockwise, closing exactly onto the tail.
                this._visual.setArc(tail - aperture, aperture);
                return;
            }
            if (this._completeTime < fillSeconds + sealSeconds) {
                // Closed — flood the soft seam up to solid. The fade SHAPE stays
                // untouched (soft end to soft end); lift raises the whole valley, so
                // neither end ever sharpens to a flat edge.
                const k = (this._completeTime - fillSeconds) / sealSeconds;
                this._visual.arcFade = fadeAngle / Math.PI;
                this._visual.arcFadeLift = k;
                this._visual.setArc(tail - Math.PI, Math.PI);
                this._visual.opacity = 1;
                return;
            }
            if (this._completeTime < fillSeconds + sealSeconds + solidSeconds) {
                // Fully solid ring holds for a beat.
                this._visual.arcFadeLift = 1;
                this._visual.setArc(tail - Math.PI, Math.PI);
                this._visual.opacity = 1;
                return;
            }
            if (this._completeTime < fillSeconds + sealSeconds + solidSeconds + fadeSeconds) {
                // Dissolve from the center outward: the outer edge stays anchored
                // (outer radius derives from size, which doesn't change) while the
                // thickness collapses, so the inner edge recedes outward until the
                // ring is gone. Opacity follows in the back half to clean up the
                // final hairline.
                const k = (this._completeTime - fillSeconds - sealSeconds - solidSeconds) / fadeSeconds;
                this._visual.arcFadeLift = 1;
                this._visual.setArc(tail - Math.PI, Math.PI);
                this._visual.thickness = this._thickness * (1 - easeInOutCubic(k));
                this._visual.opacity = 1 - Math.max(0, (k - 0.5) * 2);
                return;
            }
            // Done — hide, restore the ring for its next run, and announce.
            this._completePhase = CompletionPhase.None;
            this._visual.opacity = 0;
            this._visual.thickness = this._thickness;
            this.refreshVisibility();
            this.onCompletedEvent.invoke();
        }
        /**
         * Moves the whole-ring opacity toward its target (start fade-in / stop
         * fade-out); finalizes a stop once fully faded.
         */
        updateFade(dt) {
            if (!this._visual) {
                return;
            }
            const current = this._visual.opacity;
            if (current === this._opacityTarget) {
                return;
            }
            const seconds = this._opacityTarget > current ? this._fadeInSeconds : this._fadeOutSeconds;
            const step = dt / Math.max(seconds, 0.001);
            const next = this._opacityTarget > current
                ? Math.min(current + step, this._opacityTarget)
                : Math.max(current - step, this._opacityTarget);
            this._visual.opacity = next;
            if (this._stopping && next <= 0) {
                this._stopping = false;
                this._isSpinning = false;
                this.refreshVisibility();
            }
        }
        /**
         * Indeterminate choreography (placeholder): constant clockwise rotation
         * while the arc length breathes between the theme's min and max aperture.
         */
        applySpinArc() {
            if (!this._visual) {
                return;
            }
            this._visual.arcFade = this._arcFadeFraction;
            this._visual.arcFadeLift = 0;
            this._visual.setArc(this.currentSpinCenter(), this.currentSpinAperture());
        }
        currentSpinCenter() {
            return HALF_PI - this._spinTime * this._spinSpeed * TWO_PI;
        }
        currentSpinAperture() {
            const pulse = 0.5 - 0.5 * Math.cos((this._spinTime / this._apertureCycleSeconds) * TWO_PI);
            return this._minAperture + (this._maxAperture - this._minAperture) * pulse;
        }
        /**
         * Determinate arc: tail pinned at 12 o'clock, head sweeping clockwise;
         * progress 1 closes the ring exactly (aperture π).
         */
        applyProgressArc() {
            if (!this._visual || this._progress === null) {
                return;
            }
            const aperture = this._progressDisplay * Math.PI;
            if (aperture <= 0) {
                return;
            }
            // Soft ends of constant angular width (same visual language as the
            // completion fill); arcFade is a fraction of arc length, so convert.
            const fadeAngle = this._themed.progressFadeFraction * TWO_PI;
            this._visual.arcFade = Math.min(0.5, fadeAngle / (2 * aperture));
            this._visual.arcFadeLift = 0;
            this._visual.setArc(HALF_PI - aperture, aperture);
        }
        refreshVisibility() {
            if (!this._initialized || !this.visualObject || isNull(this.visualObject)) {
                return;
            }
            const showing = this._isSpinning ||
                this._stopping ||
                this._completePhase !== CompletionPhase.None ||
                (this._progress !== null && this._progress > 0);
            this.visualObject.enabled = showing && this.enabled;
        }
        release() {
            this._visual = null;
            if (this.visualObject && !isNull(this.visualObject)) {
                this.visualObject.destroy();
            }
            this.visualObject = null;
        }
    };
    __setFunctionName(_classThis, "Spinner");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Spinner = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Spinner = _classThis;
})();
exports.Spinner = Spinner;
//# sourceMappingURL=Spinner.js.map