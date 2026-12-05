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
exports.ProgressBar = void 0;
var __selfType = requireType("./ProgressBar");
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
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const ReplayEvent_1 = require("InteractionKit.lspkg/Utils/ReplayEvent");
const springAnimate_1 = require("InteractionKit.lspkg/Utils/springAnimate");
const Colors_1 = require("../../Themes/System-3.0/Colors");
const ThemeService_1 = require("../../Themes/ThemeService");
const CanvasController_1 = require("../../Utility/CanvasController");
const DrawOrderLayering_1 = require("../../Utility/DrawOrderLayering");
const SceneUtilities_1 = require("../../Utility/SceneUtilities");
const RoundedRectangleVisual_1 = require("../../Visuals/RoundedRectangle/RoundedRectangleVisual");
const UIKitBrands_1 = require("../Layout2D/UIKitBrands");
// Side-effect import — register UIKit Layout2D handlers. ProgressBar
// doesn't extend Element, so it needs its own bootstrap reference.
require("../../UIKitBootstrap");
const log = new NativeLogger_1.default("ProgressBar");
const SPRING_EPSILON = 0.001;
// Both renderables are opaque and write depth, so the fill (drawn after the
// track by Canvas tree order) must also be the nearer one for the depth test.
// Z_LAYER_STEP is the kit's minimum that stays clear of z-fighting; the old
// 0.01 was 5× under it and only ever worked by luck of depth precision.
const FILL_Z_OFFSET = DrawOrderLayering_1.Z_LAYER_STEP;
// IK's clamp is Math.min(Math.max(v, min), max), which returns NaN for NaN —
// and every guard downstream of it (`value <= 0`, `value >= 1`, `value !== prev`)
// is a comparison that NaN fails, so a single bad value used to reach the shader
// as a NaN width and position. The usual source is a caller normalizing progress
// against a degenerate range: `(v - min) / (max - min)` with min === max is 0/0.
function sanitizeValue(value) {
    // Only NaN is unusable. +/-Infinity has an unambiguous meaning here and clamp
    // already handles it correctly: +Infinity -> 1, -Infinity -> 0. A caller
    // computing x / 0 for positive x means "complete", so rejecting Infinity and
    // holding the previous value would leave a finished bar reading empty.
    if (isNaN(value)) {
        return null;
    }
    return (0, mathUtils_1.clamp)(value, 0, 1);
}
const DEFAULT_TRACK_STYLE = {
    default: {
        baseType: "Color",
        baseColor: Colors_1.ProgressBarTrackGray,
        hasBorder: false
    }
};
const DEFAULT_FILL_STYLE = {
    default: {
        baseType: "Color",
        baseColor: Colors_1.ProgressBarFillGreen,
        hasBorder: false
    }
};
/**
 * Determinate progress bar: a track and a fill.
 *
 * Draw order: the bar owns a Hierarchy-sorting Canvas on its own SceneObject (or
 * inherits a compatible ancestor one) and keeps both renderables at one flat
 * {@link renderOrder}; the fill is created after the track, so tree order draws
 * it after the track. That alone does not put it on top: both quads are opaque
 * and write depth, so the depth test decides, and FILL_Z_OFFSET (the kit's
 * Z_LAYER_STEP) is what keeps that test from rejecting the fill. Tree order
 * still matters — it decides if a style ever makes either quad transparent
 * (blended quads sort by draw order), and the flat order keeps the bar inside a
 * host Canvas's bucket instead of outranking sibling chrome. The layering
 * model itself is written up in Utility/DrawOrderLayering.ts.
 */
let ProgressBar = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var ProgressBar = _classThis = class extends _classSuper {
        constructor() {
            super();
            /**
             * Type brand consumed by the Layout2D `ElementHandler` finder. ProgressBar
             * is `Layoutable` but doesn't extend Element. See
             * `Components/Layout2D/UIKitBrands.ts`.
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.Element;
            this._size = this._size;
            this._defaultValue = this._defaultValue;
            this._themeOverride = this._themeOverride;
            this.addCallbacks = this.addCallbacks;
            this.onValueChangeCallbacks = this.onValueChangeCallbacks;
            this.onProgressFinishedCallbacks = this.onProgressFinishedCallbacks;
            this._trackVisual = null;
            this._fillVisual = null;
            this.trackObject = null;
            this.fillObject = null;
            // Render order shared by track and fill. Cached so a pre-initialize write
            // survives (applied in initialize()), like Spinner and LoadingBar.
            this._renderOrder = 0;
            // Draw-order Canvas on this SceneObject: tree order (track, then fill) is the
            // draw order, so no renderOrder bump is needed. Which of the two opaque quads
            // is visible is still the depth test's call — see FILL_Z_OFFSET. Inherits a
            // compatible ancestor Canvas rather than nesting one. Reconciled at the
            // update boundary.
            this.canvasController = null;
            this.canvasBindingDirty = false;
            this._currentValue = this._defaultValue;
            this._displayValue = this._defaultValue;
            this._isAnimating = false;
            this._initialized = false;
            this._springAnimate = springAnimate_1.SpringAnimate.smooth();
            this._springCurrent = new vec3(0, 0, 0);
            this._springTarget = new vec3(0, 0, 0);
            this._springResult = new vec3(0, 0, 0);
            this._fillLocalPos = new vec3(0, 0, FILL_Z_OFFSET);
            this._progressFinishedFired = false;
            // A consumer with a broken range drives a bad value every frame; log the
            // first one and stay quiet after that.
            this._warnedBadInput = false;
            this.onSizeChangedEvent = new Event_1.default();
            this.onInitializedEvent = new ReplayEvent_1.default();
            /**
             * Invoked when the progress bar value has changed.
             */
            this.onValueChangedEvent = new Event_1.default();
            /**
             * Invoked when the progress bar has finished progress.
             */
            this.onProgressFinishedEvent = new Event_1.default();
            this.onStart = () => {
                if (!this._initialized) {
                    this.initialize();
                }
            };
            this.onUpdateEvent = () => {
                if (this.canvasBindingDirty) {
                    // Cleared AFTER the call: CanvasController.reconcile() re-arms its own dirty
                    // bit and rethrows on failure, so clearing first strands a dirty controller
                    // with no retry until the next invalidate(). Nothing in reconcile() calls
                    // back into this component, so a late clear cannot swallow a re-entrant
                    // invalidation. Same shape as Dropdown; the batched-flush components
                    // (Calendar, NumberPicker, DatePicker, BaseTextInputComponent) clear first
                    // and re-arm in a catch instead, because they run other work in the same try.
                    this.canvasController?.reconcile();
                    this.canvasBindingDirty = false;
                }
                if (this._initialized) {
                    this.onUpdate();
                }
            };
            this.onDestroy = () => {
                this.release();
            };
            this.onEnabled = () => {
                this.invalidateCanvasBinding();
                this.enableVisuals();
            };
            this.onDisabled = () => {
                this.disableVisuals();
            };
        }
        __initialize() {
            super.__initialize();
            /**
             * Type brand consumed by the Layout2D `ElementHandler` finder. ProgressBar
             * is `Layoutable` but doesn't extend Element. See
             * `Components/Layout2D/UIKitBrands.ts`.
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.Element;
            this._size = this._size;
            this._defaultValue = this._defaultValue;
            this._themeOverride = this._themeOverride;
            this.addCallbacks = this.addCallbacks;
            this.onValueChangeCallbacks = this.onValueChangeCallbacks;
            this.onProgressFinishedCallbacks = this.onProgressFinishedCallbacks;
            this._trackVisual = null;
            this._fillVisual = null;
            this.trackObject = null;
            this.fillObject = null;
            // Render order shared by track and fill. Cached so a pre-initialize write
            // survives (applied in initialize()), like Spinner and LoadingBar.
            this._renderOrder = 0;
            // Draw-order Canvas on this SceneObject: tree order (track, then fill) is the
            // draw order, so no renderOrder bump is needed. Which of the two opaque quads
            // is visible is still the depth test's call — see FILL_Z_OFFSET. Inherits a
            // compatible ancestor Canvas rather than nesting one. Reconciled at the
            // update boundary.
            this.canvasController = null;
            this.canvasBindingDirty = false;
            this._currentValue = this._defaultValue;
            this._displayValue = this._defaultValue;
            this._isAnimating = false;
            this._initialized = false;
            this._springAnimate = springAnimate_1.SpringAnimate.smooth();
            this._springCurrent = new vec3(0, 0, 0);
            this._springTarget = new vec3(0, 0, 0);
            this._springResult = new vec3(0, 0, 0);
            this._fillLocalPos = new vec3(0, 0, FILL_Z_OFFSET);
            this._progressFinishedFired = false;
            // A consumer with a broken range drives a bad value every frame; log the
            // first one and stay quiet after that.
            this._warnedBadInput = false;
            this.onSizeChangedEvent = new Event_1.default();
            this.onInitializedEvent = new ReplayEvent_1.default();
            /**
             * Invoked when the progress bar value has changed.
             */
            this.onValueChangedEvent = new Event_1.default();
            /**
             * Invoked when the progress bar has finished progress.
             */
            this.onProgressFinishedEvent = new Event_1.default();
            this.onStart = () => {
                if (!this._initialized) {
                    this.initialize();
                }
            };
            this.onUpdateEvent = () => {
                if (this.canvasBindingDirty) {
                    // Cleared AFTER the call: CanvasController.reconcile() re-arms its own dirty
                    // bit and rethrows on failure, so clearing first strands a dirty controller
                    // with no retry until the next invalidate(). Nothing in reconcile() calls
                    // back into this component, so a late clear cannot swallow a re-entrant
                    // invalidation. Same shape as Dropdown; the batched-flush components
                    // (Calendar, NumberPicker, DatePicker, BaseTextInputComponent) clear first
                    // and re-arm in a catch instead, because they run other work in the same try.
                    this.canvasController?.reconcile();
                    this.canvasBindingDirty = false;
                }
                if (this._initialized) {
                    this.onUpdate();
                }
            };
            this.onDestroy = () => {
                this.release();
            };
            this.onEnabled = () => {
                this.invalidateCanvasBinding();
                this.enableVisuals();
            };
            this.onDisabled = () => {
                this.disableVisuals();
            };
        }
        get onValueChanged() {
            return (this._onValueChanged ??= this.onValueChangedEvent.publicApi());
        }
        get onProgressFinished() {
            return (this._onProgressFinished ??= this.onProgressFinishedEvent.publicApi());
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
         * Render order shared by the track and the fill. Neither needs a bump: draw
         * order comes from the Canvas tree order and visibility from the depth step
         * (FILL_Z_OFFSET), so both sit at this one value.
         */
        get renderOrder() {
            return this._renderOrder;
        }
        set renderOrder(value) {
            if (value === undefined || value === this._renderOrder) {
                return;
            }
            this._renderOrder = value;
            this.applyRenderOrder();
        }
        get currentValue() {
            return this._currentValue;
        }
        set currentValue(value) {
            if (value === undefined) {
                return;
            }
            this.updateValue(value, false);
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
            // A non-finite extent would propagate straight into the visuals' targetSize;
            // a negative one inverts the fill geometry. Hold on non-finite, floor
            // negatives at 0 (a collapsed bar is degenerate but renders sanely — see
            // updateFillSize, which hides the fill when the usable box is empty).
            if (!isFinite(size.x) || !isFinite(size.y) || !isFinite(size.z)) {
                this.warnOnce(`ignoring non-finite size (${size.x}, ${size.y}, ${size.z}); holding ${this._size}`);
                return;
            }
            size = new vec3(Math.max(0, size.x), Math.max(0, size.y), Math.max(0, size.z));
            if (this._size.x === size.x && this._size.y === size.y && this._size.z === size.z) {
                return;
            }
            this._size = size;
            if (this._initialized && this._trackVisual) {
                this.canvasController?.setSize(new vec2(this._size.x, this._size.y));
                this._trackVisual.size = this._size;
                this._trackVisual.cornerRadius = this._size.y * this.cornerRadiusFactor;
                this.updateFillSize();
                this.onSizeChangedEvent.invoke(this._size);
            }
        }
        updateValue(value, shouldAnimate = false) {
            const sanitized = sanitizeValue(value);
            if (sanitized === null) {
                // Hold the last good value rather than snapping to empty: a consumer with
                // a broken range feeds this every frame, and a bar frozen at its last
                // reading degrades more gracefully than one that empties itself.
                this.warnOnce(`ignoring NaN progress value; holding ${this._currentValue}`);
                return;
            }
            value = sanitized;
            const valueChanged = value !== this._currentValue;
            const needsCancelAnimation = !shouldAnimate && this._isAnimating;
            if (!valueChanged && !needsCancelAnimation) {
                return;
            }
            this._currentValue = value;
            if (this._initialized) {
                if (shouldAnimate) {
                    this._springAnimate.reset();
                    this._isAnimating = true;
                }
                else {
                    this._displayValue = value;
                    this._isAnimating = false;
                    this.updateFillSize();
                }
            }
            else {
                this._displayValue = value;
            }
            if (valueChanged) {
                this.onValueChangedEvent.invoke(this._currentValue);
                if (this._currentValue >= 1 && !this._progressFinishedFired) {
                    this._progressFinishedFired = true;
                    this.onProgressFinishedEvent.invoke();
                }
                else if (this._currentValue < 1) {
                    this._progressFinishedFired = false;
                }
            }
        }
        onAwake() {
            this.createEvent("OnStartEvent").bind(this.onStart);
            this.createEvent("UpdateEvent").bind(this.onUpdateEvent);
            this.createEvent("OnDestroyEvent").bind(this.onDestroy);
            this.createEvent("OnEnableEvent").bind(this.onEnabled);
            this.createEvent("OnDisableEvent").bind(this.onDisabled);
        }
        /**
         * Re-resolves the governing Canvas at the next update, after a reparent or an
         * ancestor Canvas change (the same protocol as VisualElement). No-op before
         * initialize.
         */
        invalidateCanvasBinding() {
            if (!this.canvasController) {
                return;
            }
            this.canvasController.invalidate();
            this.canvasBindingDirty = true;
        }
        warnOnce(message) {
            if (this._warnedBadInput) {
                return;
            }
            this._warnedBadInput = true;
            log.w(`ProgressBar on ${this.sceneObject.name}: ${message}. Further warnings suppressed.`);
        }
        resolveTheme() {
            const mgr = ThemeService_1.ThemeService.getInstance();
            const override = this._themeOverride === "Default" ? "Inherited" : this._themeOverride;
            if (override !== "Inherited") {
                return mgr.getTheme(override) ?? mgr.currentTheme;
            }
            return mgr.currentTheme;
        }
        get cornerRadiusFactor() {
            const data = this.resolveTheme()?.componentData?.["ProgressBar"];
            return data?.cornerRadiusFactor ?? 0.5;
        }
        get trackStyle() {
            const themed = this.resolveTheme()?.styles["ProgressBarTrack"]?.["default"];
            return themed ?? DEFAULT_TRACK_STYLE;
        }
        get fillStyle() {
            const themed = this.resolveTheme()?.styles["ProgressBarFill"]?.["default"];
            return themed ?? DEFAULT_FILL_STYLE;
        }
        initialize() {
            if (this._initialized) {
                return;
            }
            // _currentValue / _displayValue are seeded from the _defaultValue @input at
            // field-init time, bypassing updateValue's guard. The Inspector's
            // SliderWidget keeps that in 0..1, but a hand-edited .meta doesn't have to.
            const seed = sanitizeValue(this._currentValue);
            if (seed === null) {
                this.warnOnce(`NaN default value; starting at 0`);
            }
            this._currentValue = seed ?? 0;
            this._displayValue = this._currentValue;
            // Same for size: an authored negative or non-finite extent would reach the
            // visuals before any setter ran.
            const authoredSize = this._size;
            if (!isFinite(authoredSize.x) || !isFinite(authoredSize.y) || !isFinite(authoredSize.z)) {
                this.warnOnce(`non-finite authored size (${authoredSize.x}, ${authoredSize.y}, ${authoredSize.z}); using 0`);
            }
            this._size = new vec3(Math.max(0, isFinite(authoredSize.x) ? authoredSize.x : 0), Math.max(0, isFinite(authoredSize.y) ? authoredSize.y : 0), Math.max(0, isFinite(authoredSize.z) ? authoredSize.z : 0));
            // The Canvas exists before either renderable, so the flat orders below are
            // never live without it (flatten + canvas is one atomic change).
            this.canvasController ??= new CanvasController_1.CanvasController(this.sceneObject);
            this.canvasController.ensure(new vec2(this._size.x, this._size.y));
            this.trackObject = global.scene.createSceneObject("ProgressBarTrack");
            // createSceneObject does NOT inherit the render layer on setParent.
            this.trackObject.layer = this.sceneObject.layer;
            this.trackObject.setParent(this.sceneObject);
            this._trackVisual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                sceneObject: this.trackObject,
                style: this.trackStyle
            });
            this._trackVisual.initialize();
            this._trackVisual.size = this._size;
            this._trackVisual.cornerRadius = this._size.y * this.cornerRadiusFactor;
            this.fillObject = global.scene.createSceneObject("ProgressBarFill");
            this.fillObject.layer = this.sceneObject.layer;
            this.fillObject.setParent(this.sceneObject);
            this._fillVisual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                sceneObject: this.fillObject,
                style: this.fillStyle
            });
            this._fillVisual.initialize();
            // Flat, no bump. The fill is the later child (draw order) and sits at
            // FILL_Z_OFFSET (depth test) — the step, not the Canvas, puts it on top.
            this.applyRenderOrder();
            this._initialized = true;
            this.updateFillSize();
            if (this.addCallbacks) {
                this.onValueChanged.add((0, SceneUtilities_1.createCallbacks)(this.onValueChangeCallbacks));
                this.onProgressFinished.add((0, SceneUtilities_1.createCallbacks)(this.onProgressFinishedCallbacks));
            }
            this.onInitializedEvent.invoke();
            if (this._currentValue > 0) {
                this.onValueChangedEvent.invoke(this._currentValue);
                if (this._currentValue >= 1) {
                    this._progressFinishedFired = true;
                    this.onProgressFinishedEvent.invoke();
                }
            }
        }
        applyRenderOrder() {
            (0, DrawOrderLayering_1.applyFlatRenderOrder)([this._trackVisual?.renderMeshVisual ?? null, this._fillVisual?.renderMeshVisual ?? null], this._renderOrder);
        }
        updateFillSize() {
            if (!this._fillVisual || !this._trackVisual) {
                return;
            }
            const value = this._displayValue;
            // `!(value > 0)` rather than `value <= 0` so a NaN that slipped past the
            // entry-point guards (e.g. a garbage _defaultValue in the .meta) hides the
            // fill instead of falling through to NaN geometry.
            if (!(value > 0)) {
                this._fillVisual.renderMeshVisual.enabled = false;
                return;
            }
            const borderSize = this._trackVisual.borderSize;
            // Floor at 0: a border thicker than the bar makes these negative, which
            // flips the fill inside out.
            const maxFillWidth = Math.max(0, this._size.x - borderSize * 2);
            const maxFillHeight = Math.max(0, this._size.y - borderSize * 2);
            // Nothing sensible to draw inside an empty box.
            if (maxFillWidth <= 0 || maxFillHeight <= 0) {
                this._fillVisual.renderMeshVisual.enabled = false;
                return;
            }
            this._fillVisual.renderMeshVisual.enabled = true;
            // The pill's cap diameter is its height, but it must never exceed the track
            // width — otherwise a bar taller than it is wide (or one squeezed by a
            // layout) has its minimum-width fill hang out past both ends of the track.
            const cornerDiameter = Math.min(maxFillHeight, maxFillWidth);
            const radiusFactor = this.cornerRadiusFactor;
            const fillWidth = (0, mathUtils_1.lerp)(cornerDiameter, maxFillWidth, value);
            const fillX = (0, mathUtils_1.lerp)(maxFillWidth * -0.5 + cornerDiameter * 0.5, 0, value);
            this._fillLocalPos.x = fillX;
            this._fillVisual.transform.setLocalPosition(this._fillLocalPos);
            const fillSize = new vec3(fillWidth, maxFillHeight, this._size.z);
            this._fillVisual.size = fillSize;
            // cornerDiameter, not maxFillHeight: they're equal for a normal bar (height
            // <= width), and on a narrower-than-tall one this keeps the radius from
            // exceeding half the fill's own width.
            this._fillVisual.cornerRadius = cornerDiameter * radiusFactor;
        }
        onUpdate() {
            if (!this._isAnimating || !this._initialized) {
                return;
            }
            const min = Math.min(this._currentValue, this._displayValue);
            const max = Math.max(this._currentValue, this._displayValue);
            this._springCurrent.x = this._displayValue;
            this._springTarget.x = this._currentValue;
            this._springResult.x = this._displayValue;
            this._springAnimate.evaluate(this._springCurrent, this._springTarget, this._springResult);
            this._displayValue = (0, mathUtils_1.clamp)(this._springResult.x, min, max);
            if (Math.abs(this._displayValue - this._currentValue) <= SPRING_EPSILON) {
                this._displayValue = this._currentValue;
                this._isAnimating = false;
            }
            this.updateFillSize();
        }
        enableVisuals() {
            if (!this._initialized) {
                return;
            }
            if (this._trackVisual && !isNull(this._trackVisual)) {
                this._trackVisual.enable();
            }
            if (this._fillVisual && !isNull(this._fillVisual)) {
                this._fillVisual.enable();
            }
            // Visual.enable() re-enables every managed component, including the fill's
            // RenderMeshVisual — which updateFillSize may have deliberately disabled
            // (value 0, or an empty usable box). Re-derive it from _displayValue so a
            // disable/enable cycle doesn't resurrect a phantom fill at its last size.
            this.updateFillSize();
        }
        disableVisuals() {
            if (!this._initialized) {
                return;
            }
            if (this._trackVisual && !isNull(this._trackVisual)) {
                this._trackVisual.disable();
            }
            if (this._fillVisual && !isNull(this._fillVisual)) {
                this._fillVisual.disable();
            }
        }
        release() {
            if (this._fillVisual && !isNull(this._fillVisual)) {
                this._fillVisual.destroy();
            }
            this._fillVisual = null;
            if (this._trackVisual && !isNull(this._trackVisual)) {
                this._trackVisual.destroy();
            }
            this._trackVisual = null;
            if (this.fillObject && !isNull(this.fillObject)) {
                this.fillObject.destroy();
            }
            this.fillObject = null;
            if (this.trackObject && !isNull(this.trackObject)) {
                this.trackObject.destroy();
            }
            this.trackObject = null;
            // Last, so the Canvas outlives the renderables it governed.
            const canvasController = this.canvasController;
            this.canvasController = null;
            this.canvasBindingDirty = false;
            canvasController?.release();
        }
    };
    __setFunctionName(_classThis, "ProgressBar");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ProgressBar = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ProgressBar = _classThis;
})();
exports.ProgressBar = ProgressBar;
//# sourceMappingURL=ProgressBar.js.map