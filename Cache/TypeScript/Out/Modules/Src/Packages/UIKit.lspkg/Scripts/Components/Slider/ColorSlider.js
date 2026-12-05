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
exports.ColorSlider = exports.ColorSliderMode = void 0;
var __selfType = requireType("./ColorSlider");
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
const SceneUtilities_1 = require("../../Utility/SceneUtilities");
const UIKitUtilities_1 = require("../../Utility/UIKitUtilities");
const RoundedRectangle_1 = require("../../Visuals/RoundedRectangle/RoundedRectangle");
const RoundedRectangleVisual_1 = require("../../Visuals/RoundedRectangle/RoundedRectangleVisual");
const Slider_1 = require("./Slider");
var ColorSliderMode;
(function (ColorSliderMode) {
    ColorSliderMode["Hue"] = "Hue";
    ColorSliderMode["Value"] = "Value";
    ColorSliderMode["Alpha"] = "Alpha";
})(ColorSliderMode || (exports.ColorSliderMode = ColorSliderMode = {}));
const BLACK = new vec4(0, 0, 0, 1);
// ─── Alpha checkerboard ───────────────────────────────────────────────
//
// Alpha mode's track fades to fully transparent, which on its own just
// shows whatever sits behind the slider — so a half-transparent red and a
// half-transparent grey background are indistinguishable. The checkerboard
// is the universal "this is transparency, not colour" backing, so Alpha
// mode paints one behind the track. The texture itself is kit-wide and
// shared (see getTransparencyCheckerboardTexture); what stays here is only
// how this component places it.
//
// Behind the track, matching the sign the rest of the kit uses for "one
// layer back" (see ColorPicker's PANEL_Z_OFFSET).
const CHECKER_Z_OFFSET = -0.01;
const CHECKER_OBJECT_NAME = "ColorSliderAlphaCheckerboard";
const FULL_HUE_RANGE_DEGREES = 360;
// One ramp stop per 60° of hue keeps every primary and secondary color a
// true stop, and caps the full 360° wrap at exactly the shader's 7-stop
// budget (0, 60, ..., 300, plus the range end).
const HUE_GRADIENT_STOP_INTERVAL_DEGREES = 60;
/**
 * A color slider for selecting hue, value (brightness), or alpha (opacity).
 *
 * In Hue mode the track displays a rainbow gradient spanning
 * {@link hueRangeDegrees} and the slider value maps linearly onto it. At
 * the default 360° span both ends are red (hue is circular); a smaller
 * span ends the ramp early so the two ends select distinct hues.
 *
 * In Value mode the track displays a gradient from black to a given hue
 * color, and the slider value maps to brightness (0 = black, 1 = full color).
 *
 * In Alpha mode the track displays a gradient from fully transparent to a
 * given hue color, and the slider value maps to opacity (0 = transparent,
 * 1 = opaque).
 *
 * The knob dynamically reflects the color at the current slider position.
 * Fill is managed manually ({@link Visual.shouldColorChange} = false) while
 * borders continue to animate normally on hover/trigger.
 *
 * @extends Slider
 */
let ColorSlider = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Slider_1.Slider;
    var ColorSlider = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._mode = this._mode;
            this._hueRangeDegrees = this._hueRangeDegrees;
            this._hueColor = new vec4(1, 0, 0, 1);
            this._knobOverflow = true;
            this._trackRoundedRectangleVisual = null;
            this._knobRoundedRectangleVisual = null;
            this._trackRoundedRectangleVisualDestroyUnsubscribe = null;
            this._knobRoundedRectangleVisualDestroyUnsubscribe = null;
            // Alpha-mode only; built on first use and then kept in sync with the
            // track it backs (see updateAlphaCheckerboard).
            this._checkerObject = null;
            this._checkerRectangle = null;
            this.onColorChangeEvent = new Event_1.default();
            this.hasTrackVisual = false;
        }
        __initialize() {
            super.__initialize();
            this._mode = this._mode;
            this._hueRangeDegrees = this._hueRangeDegrees;
            this._hueColor = new vec4(1, 0, 0, 1);
            this._knobOverflow = true;
            this._trackRoundedRectangleVisual = null;
            this._knobRoundedRectangleVisual = null;
            this._trackRoundedRectangleVisualDestroyUnsubscribe = null;
            this._knobRoundedRectangleVisualDestroyUnsubscribe = null;
            // Alpha-mode only; built on first use and then kept in sync with the
            // track it backs (see updateAlphaCheckerboard).
            this._checkerObject = null;
            this._checkerRectangle = null;
            this.onColorChangeEvent = new Event_1.default();
            this.hasTrackVisual = false;
        }
        /**
         * Invoked whenever the color at the knob position is recomputed — from
         * dragging, a value reset, initialization, or a programmatic mode / hue
         * range / hue color change. Fires regardless of whether the knob visual
         * could be recolored, so a custom knob can be painted from here. Not
         * deduplicated: the payload can repeat the previous color byte-for-byte
         * (once from initialize(), or when a change doesn't move the resulting
         * color). The event payload is the RGBA color.
         */
        get onColorChange() {
            return (this._onColorChange ??= this.onColorChangeEvent.publicApi());
        }
        /**
         * The color at the current knob position.
         */
        get selectedColor() {
            return this.getColorAtValue(this.knobValue);
        }
        /**
         * The slider mode: "Hue", "Value", or "Alpha".
         */
        get mode() {
            return this._mode;
        }
        set mode(value) {
            // Guarded like the other setters: a same-value write must not re-upload
            // the gradient and re-fire onColorChange, and an unrecognized string
            // must not reach the mode branches (whose fallbacks disagree —
            // applyTrackGradient's else paints Alpha, getColorAtValue's returns
            // Value).
            if (value !== ColorSliderMode.Hue && value !== ColorSliderMode.Value && value !== ColorSliderMode.Alpha) {
                return;
            }
            if (value === this._mode) {
                return;
            }
            this._mode = value;
            if (this._initialized) {
                // A recolor, not a drag: onColorChange reads isDragging false.
                this.runProgrammaticWrite(() => {
                    // Blend state is per-mode: Alpha needs the track and knob to
                    // alpha-blend, and leaving Alpha must turn it back off or a reused
                    // slider keeps blending in Hue/Value. This transition is the only
                    // place that CLEARS the flag. applyAlphaGradient still ASSERTS it on
                    // every Alpha rebuild, deliberately, not redundantly: that assert is
                    // load-bearing for the pre-init mode write (the normal path; this
                    // branch never runs then, and configureKnobRoundedRectangleVisual
                    // covers only the knob) and for visual swaps while in Alpha, where
                    // the fresh visual arrives with the flag unset and no mode
                    // transition fires.
                    const transparencyEnabled = value === ColorSliderMode.Alpha;
                    if (this._trackRoundedRectangleVisual) {
                        this._trackRoundedRectangleVisual.transparencyEnabled = transparencyEnabled;
                    }
                    if (this._knobRoundedRectangleVisual) {
                        this._knobRoundedRectangleVisual.transparencyEnabled = transparencyEnabled;
                    }
                    this.applyTrackGradient();
                    // Separate from applyTrackGradient: a mode change flips the backing's
                    // visibility without touching the track's size, so it is not covered
                    // by the resize path in updateKnobSize.
                    this.updateAlphaCheckerboard();
                    this.updateKnobColor();
                });
            }
        }
        /**
         * The hue span in degrees mapped across the slider in Hue mode: the value
         * t selects hue `t * hueRangeDegrees`. Clamped to [1, 360]. At 360 the
         * ramp wraps back to red, so both ends select the same hue; smaller spans
         * end the ramp early, at the cost of the trailing hues not being
         * reachable by the knob.
         */
        get hueRangeDegrees() {
            return this._hueRangeDegrees;
        }
        set hueRangeDegrees(value) {
            if (value === undefined || !isFinite(value)) {
                return;
            }
            const range = (0, mathUtils_1.clamp)(value, 1, FULL_HUE_RANGE_DEGREES);
            if (range === this._hueRangeDegrees) {
                return;
            }
            this._hueRangeDegrees = range;
            if (this._initialized) {
                this.runProgrammaticWrite(() => {
                    if (this._mode === ColorSliderMode.Hue) {
                        this.applyTrackGradient();
                    }
                    this.updateKnobColor();
                });
            }
        }
        /**
         * The reference hue color used by the Value and Alpha mode track
         * gradients. Setting this rebuilds that gradient and refreshes the knob
         * color in real time. In Hue mode it has no visual effect — both the
         * track ramp and the knob color derive from the hue span rather than
         * from this color, so the gradient rebuild is skipped and the knob
         * recompute yields the same color — but {@link onColorChange} still
         * fires, per that event's not-deduplicated contract.
         */
        get hueColor() {
            return this._hueColor;
        }
        set hueColor(color) {
            if (color === undefined || color === null) {
                return;
            }
            this._hueColor = color;
            if (this._initialized) {
                this.runProgrammaticWrite(() => {
                    if (this._mode !== ColorSliderMode.Hue) {
                        this.applyTrackGradient();
                    }
                    this.updateKnobColor();
                });
            }
        }
        /**
         * When true the knob can travel past the track edges. When false
         * it stays inset by half the knob width (default Slider behavior).
         */
        get knobOverflow() {
            return this._knobOverflow;
        }
        set knobOverflow(value) {
            if (value === this._knobOverflow) {
                return;
            }
            this._knobOverflow = value;
            if (this._initialized) {
                // The gradient's inset is a function of this flag, so it has to be
                // rebuilt alongside the knob's travel.
                this.applyTrackGradient();
                this.relayoutKnobPosition();
            }
        }
        get defaultTrackStyle() {
            const themed = this.resolveTheme()?.styles["ColorSliderTrack"]?.["default"];
            return themed ?? super.defaultTrackStyle;
        }
        get defaultKnobStyle() {
            const themed = this.resolveTheme()?.styles["ColorSliderKnob"]?.["default"];
            return themed ?? super.defaultKnobStyle;
        }
        get cornerRadiusFactor() {
            const data = this.resolveTheme()?.componentData?.["ColorSlider"];
            return data?.cornerRadiusFactor ?? Slider_1.DEFAULT_CORNER_RADIUS_FACTOR;
        }
        get knobObjectName() {
            return "ColorSliderKnob";
        }
        get trackFillObjectName() {
            return "ColorSliderTrackFill";
        }
        get visual() {
            return super.visual;
        }
        set visual(value) {
            if (value === undefined) {
                return;
            }
            if (this.visual === value) {
                return;
            }
            // The knob cache is deliberately NOT cleared here: the knob lives on its
            // own child SceneObject and Visual.destroy() never destroys a
            // SceneObject, so it survives a track-visual swap intact. Clearing it
            // would strand it — configureVisual re-caches only the track, and
            // configureKnobVisual (the only knob re-cache) runs from initialize and
            // the knobVisual setter, never from this path — leaving updateKnobColor
            // to early-return forever: frozen knob fill and a dead onColorChange.
            super.visual = value;
            if (!this._initialized) {
                this.cacheTrackRoundedRectangleVisual(this.visual);
            }
            else {
                this.applyTrackGradient();
            }
        }
        get knobVisual() {
            return super.knobVisual;
        }
        set knobVisual(value) {
            if (value === undefined) {
                return;
            }
            if (this.knobVisual === value) {
                return;
            }
            super.knobVisual = value;
            if (!this._initialized) {
                this.cacheKnobRoundedRectangleVisual(this.knobVisual);
            }
        }
        createDefaultTrackVisual() {
            const visual = super.createDefaultTrackVisual();
            this.cacheTrackRoundedRectangleVisual(visual);
            return visual;
        }
        createDefaultKnobVisual() {
            const visual = super.createDefaultKnobVisual();
            this.cacheKnobRoundedRectangleVisual(visual);
            return visual;
        }
        configureVisual() {
            super.configureVisual();
            this.cacheTrackRoundedRectangleVisual(this.visual);
            this.configureTrackRoundedRectangleVisual();
        }
        configureKnobVisual() {
            super.configureKnobVisual();
            this.cacheKnobRoundedRectangleVisual(this.knobVisual);
            this.configureKnobRoundedRectangleVisual();
        }
        createDefaultVisual() {
            super.createDefaultVisual();
            this.configureKnobRoundedRectangleVisual();
            this.configureTrackRoundedRectangleVisual();
        }
        configureKnobRoundedRectangleVisual() {
            const knobVisual = this._knobRoundedRectangleVisual;
            if (knobVisual) {
                const knobData = this.resolveTheme()?.componentData?.["ColorSliderKnob"];
                const knobVisible = knobData?.knobVisible ?? true;
                this.setKnobRenderMeshEnabled(knobVisible, knobVisual);
                knobVisual.shouldColorChange = false;
                if (this.defaultKnobStyle?.default?.baseType === "Color") {
                    knobVisual.baseType = "Color";
                }
                if (this._mode === ColorSliderMode.Alpha) {
                    knobVisual.transparencyEnabled = true;
                }
            }
        }
        configureTrackRoundedRectangleVisual() {
            const trackVisual = this._trackRoundedRectangleVisual;
            if (trackVisual) {
                trackVisual.shouldColorChange = false;
            }
        }
        cacheTrackRoundedRectangleVisual(visual) {
            this.clearTrackRoundedRectangleVisual();
            if (visual instanceof RoundedRectangleVisual_1.RoundedRectangleVisual) {
                this._trackRoundedRectangleVisual = visual;
                this._trackRoundedRectangleVisualDestroyUnsubscribe = visual.onDestroyed.add(() => {
                    this._trackRoundedRectangleVisual = null;
                    this._trackRoundedRectangleVisualDestroyUnsubscribe = null;
                    // Track destruction does not imply knob destruction (see the visual
                    // setter): the knob's own onDestroyed handler owns that cache.
                });
            }
        }
        cacheKnobRoundedRectangleVisual(visual) {
            this.clearKnobRoundedRectangleVisual();
            if (visual instanceof RoundedRectangleVisual_1.RoundedRectangleVisual) {
                this._knobRoundedRectangleVisual = visual;
                this._knobRoundedRectangleVisualDestroyUnsubscribe = visual.onDestroyed.add(() => {
                    this._knobRoundedRectangleVisual = null;
                    this._knobRoundedRectangleVisualDestroyUnsubscribe = null;
                });
            }
        }
        clearTrackRoundedRectangleVisual() {
            if (this._trackRoundedRectangleVisualDestroyUnsubscribe) {
                this._trackRoundedRectangleVisualDestroyUnsubscribe();
                this._trackRoundedRectangleVisualDestroyUnsubscribe = null;
            }
            this._trackRoundedRectangleVisual = null;
        }
        clearKnobRoundedRectangleVisual() {
            if (this._knobRoundedRectangleVisualDestroyUnsubscribe) {
                this._knobRoundedRectangleVisualDestroyUnsubscribe();
                this._knobRoundedRectangleVisualDestroyUnsubscribe = null;
            }
            this._knobRoundedRectangleVisual = null;
        }
        initialize() {
            if (!super.initialize()) {
                return false;
            }
            // Serialized @input values bypass the setters' guards, so normalize
            // them here (Slider.initialize validates its own inputs the same way,
            // though it throws; these clamp because the inspector widgets already
            // bound them — an out-of-range value is stale data, not intent). An
            // unclamped 0 range would leave buildHueGradient's loop empty: stop1
            // undefined and every value mapping to red.
            this._hueRangeDegrees = isFinite(this._hueRangeDegrees)
                ? (0, mathUtils_1.clamp)(this._hueRangeDegrees, 1, FULL_HUE_RANGE_DEGREES)
                : FULL_HUE_RANGE_DEGREES;
            if (this._mode !== ColorSliderMode.Hue &&
                this._mode !== ColorSliderMode.Value &&
                this._mode !== ColorSliderMode.Alpha) {
                this._mode = ColorSliderMode.Hue;
            }
            // Defensive only: a visual's first paint SNAPS rather than animating
            // (RoundedRectangleVisual.applyInitialVisualState — prevState is null
            // there), so there is normally no tween to cancel. Kept because the
            // manual gradient below must land on a settled visual, and a state
            // change on a pre-assigned visual is the one way a tween could be in
            // flight here.
            this._trackRoundedRectangleVisual?.cancelAnimations();
            this.applyTrackGradient();
            this.updateKnobColor();
            return true;
        }
        /**
         * An inset gradient is laid out from the track AND knob widths, so it has
         * to be rebuilt whenever either changes. Hooking the knob-size refresh
         * rather than `onSizeChanged` covers every path that moves either one —
         * a track resize (the size listener calls this), a `knobSize` write, a
         * knob-visual swap, and a knob-size-only `resetDimensions`. `super` runs
         * first so the knob visual and collider are settled before the rebuild;
         * the width the rebuild reads is `_knobSize`, which callers assign before
         * invoking (`super` only reads it, never writes it). With an
         * overflowing knob the inset is 0 regardless of knob width, so there is
         * nothing to rebuild (the `knobOverflow` setter handles that transition).
         */
        updateKnobSize() {
            super.updateKnobSize();
            if (!this.initialized) {
                return;
            }
            if (!this._knobOverflow) {
                this.applyTrackGradient();
            }
            // OUTSIDE that branch on purpose. The gradient only needs rebuilding
            // when the knob travels inset, but the backing plate has to re-fit the
            // track on EVERY resize — and with knobOverflow true (the default) the
            // branch above never runs, so this is the only path that reaches it.
            // Also the creation trigger: Slider.initialize calls this before
            // attaching its size listener.
            this.updateAlphaCheckerboard();
        }
        /**
         * Keeps the backing plate one step behind the track. Slider's own setter
         * re-derives the fill and knob orders the same way; the plate needs the
         * same treatment or a later write — e.g. a host lowering the whole
         * picker's order — would leave it ordered AFTER the track, painting over
         * the gradient (or being depth-rejected at its z offset).
         */
        get renderOrder() {
            return super.renderOrder;
        }
        set renderOrder(order) {
            super.renderOrder = order;
            if (this.initialized) {
                this.updateAlphaCheckerboard();
            }
        }
        getKnobPositionFromValue(value) {
            if (this._knobOverflow) {
                return (value - 0.5) * this.size.x;
            }
            return super.getKnobPositionFromValue(value);
        }
        get trackLength() {
            if (this._knobOverflow) {
                return this.size.x;
            }
            return super.trackLength;
        }
        updateKnobPositionFromValue() {
            super.updateKnobPositionFromValue();
            this.updateKnobColor();
        }
        /**
         * Applies the gradient to the track visual based on the current mode.
         */
        applyTrackGradient() {
            if (!this._trackRoundedRectangleVisual) {
                return;
            }
            if (this._mode === ColorSliderMode.Hue) {
                this.applyHueGradient();
            }
            else if (this._mode === ColorSliderMode.Value) {
                this.applyValueGradient();
            }
            else {
                this.applyAlphaGradient();
            }
        }
        /**
         * Brings the Alpha-mode checkerboard backing in line with the track:
         * creates it on first Alpha use, hides it in the other modes, and
         * re-fits its size, corner radius, and draw order.
         *
         * Kept as a plain {@link RoundedRectangle} rather than a
         * RoundedRectangleVisual because it is inert decoration — it has no
         * interaction states to animate, and only the raw rectangle exposes the
         * texture tiling this needs (the visual's style stores a texture but not
         * its mode or wrap).
         */
        updateAlphaCheckerboard() {
            const wanted = this._mode === ColorSliderMode.Alpha;
            if (!wanted && !this._checkerObject) {
                // Never been in Alpha mode: nothing built, nothing to hide.
                return;
            }
            if (wanted && !this._checkerRectangle) {
                this.createAlphaCheckerboard();
            }
            const object = this._checkerObject;
            const rectangle = this._checkerRectangle;
            if (!object || isNull(object) || !rectangle || isNull(rectangle)) {
                return;
            }
            if (object.enabled !== wanted) {
                object.enabled = wanted;
            }
            if (!wanted) {
                return;
            }
            const width = this.size.x;
            const height = this.size.y;
            if (rectangle.size.x !== width || rectangle.size.y !== height) {
                rectangle.size = new vec2(width, height);
                // The tile count is baked into the textureMode uniform, derived from
                // the texture-to-rect aspect when that uniform is written — and
                // RoundedRectangle's resize path does NOT rewrite it, so on its own a
                // resize keeps tiling for the old dimensions and the squares stretch.
                // Re-assigning the texture re-derives it; textureMode cannot, its
                // setter being equality-guarded.
                rectangle.texture = (0, UIKitUtilities_1.getTransparencyCheckerboardTexture)();
            }
            rectangle.cornerRadius = height * this.cornerRadiusFactor;
            // One step behind the track so the blended ramp composites over it.
            rectangle.renderOrder = this.renderOrder - 1;
        }
        /** Mounts the checkerboard plate on its own child, once. */
        createAlphaCheckerboard() {
            const texture = (0, UIKitUtilities_1.getTransparencyCheckerboardTexture)();
            if (!texture) {
                return;
            }
            // Inherits the component root's render layer, like the knob and fill.
            const object = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(CHECKER_OBJECT_NAME, this.sceneObject);
            this.managedSceneObjects.add(object);
            object.getTransform().setLocalPosition(new vec3(0, 0, CHECKER_Z_OFFSET));
            const rectangle = object.createComponent(RoundedRectangle_1.RoundedRectangle.getTypeName());
            rectangle.gradient = false;
            rectangle.useTexture = true;
            rectangle.texture = texture;
            // The pair that turns one square tile into a two-row strip; see
            // getTransparencyCheckerboardTexture.
            rectangle.textureMode = "Fill Height";
            rectangle.textureWrap = "Repeat";
            this._checkerObject = object;
            this._checkerRectangle = rectangle;
        }
        /**
         * The fraction of the track each end gives up to the knob when the knob
         * travels inset ({@link knobOverflow} = false). The knob's center then
         * spans only `[inset, 1 - inset]` of the track, so a gradient laid out
         * across the full track would sit that far out of step with the value —
         * the knob would render one color while sitting over another.
         */
        get knobTravelInset() {
            if (this._knobOverflow) {
                return 0;
            }
            return (0, UIKitUtilities_1.knobTravelInsetFraction)(this.knobSize.x, this.size.x);
        }
        /**
         * Remaps a gradient into the knob's travel range (see
         * {@link insetGradientStops}). The clamp-derived shoulders it relies on
         * are load-bearing here: the hue ramp can spend the entire 7-stop budget
         * (any span above 300°, per {@link buildHueGradient}), leaving none to
         * spell the shoulders out explicitly.
         */
        insetGradientToKnobTravel(gradient) {
            return (0, UIKitUtilities_1.insetGradientStops)(gradient, this.knobTravelInset);
        }
        applyHueGradient() {
            const trackVisual = this._trackRoundedRectangleVisual;
            if (!trackVisual) {
                return;
            }
            const gradient = this.insetGradientToKnobTravel(this.buildHueGradient());
            trackVisual.defaultBaseType = "Gradient";
            trackVisual.defaultGradient = gradient;
            trackVisual.applyBaseGradientNow(gradient);
        }
        /**
         * Builds the rainbow ramp for the current hue range: a stop every 60° of
         * hue plus one at the range end — at most 7 stops, exactly the shader's
         * budget, spent by any range above 300° (the picker's 330 included, not
         * just the full 360° wrap).
         */
        buildHueGradient() {
            const range = this._hueRangeDegrees;
            const stops = [];
            for (let hue = 0; hue < range; hue += HUE_GRADIENT_STOP_INTERVAL_DEGREES) {
                stops.push({ percent: hue / range, color: (0, UIKitUtilities_1.HSVtoRGB)(hue, 1, 1, 1) });
            }
            stops.push({ percent: 1, color: (0, UIKitUtilities_1.HSVtoRGB)(range, 1, 1, 1) });
            // Static-key writes: GradientParameters spells out stop0..stop6, and
            // the range setter's [1, 360] clamp bounds the loop to at most 7 stops.
            const gradient = {
                type: "Linear",
                start: vec2.left(),
                end: vec2.right(),
                stop0: stops[0],
                stop1: stops[1]
            };
            if (stops.length > 2)
                gradient.stop2 = stops[2];
            if (stops.length > 3)
                gradient.stop3 = stops[3];
            if (stops.length > 4)
                gradient.stop4 = stops[4];
            if (stops.length > 5)
                gradient.stop5 = stops[5];
            if (stops.length > 6)
                gradient.stop6 = stops[6];
            return gradient;
        }
        applyValueGradient() {
            const trackVisual = this._trackRoundedRectangleVisual;
            if (!trackVisual) {
                return;
            }
            const gradient = this.insetGradientToKnobTravel({
                type: "Linear",
                start: vec2.left(),
                end: vec2.right(),
                stop0: { percent: 0, color: BLACK },
                stop1: { percent: 1, color: this._hueColor }
            });
            trackVisual.defaultBaseType = "Gradient";
            trackVisual.defaultGradient = gradient;
            trackVisual.applyBaseGradientNow(gradient);
        }
        applyAlphaGradient() {
            const trackVisual = this._trackRoundedRectangleVisual;
            if (!trackVisual) {
                return;
            }
            // The alpha ramp only reads as transparency when the track and knob
            // actually blend with what's behind them; the default material state
            // would paint the transparent stop as opaque black.
            trackVisual.transparencyEnabled = true;
            if (this._knobRoundedRectangleVisual) {
                this._knobRoundedRectangleVisual.transparencyEnabled = true;
            }
            const gradient = this.insetGradientToKnobTravel({
                type: "Linear",
                start: vec2.left(),
                end: vec2.right(),
                stop0: { percent: 0, color: new vec4(this._hueColor.r, this._hueColor.g, this._hueColor.b, 0) },
                stop1: { percent: 1, color: new vec4(this._hueColor.r, this._hueColor.g, this._hueColor.b, 1) }
            });
            trackVisual.defaultBaseType = "Gradient";
            trackVisual.defaultGradient = gradient;
            trackVisual.applyBaseGradientNow(gradient);
        }
        updateKnobColor() {
            const color = this.getColorAtValue(this.knobValue);
            // Paint is optional, the event is not: onColorChange reports the
            // SELECTED COLOR, which changed whether or not a knob could display it.
            // The cache is empty whenever the knob visual isn't a
            // RoundedRectangleVisual (the BeveledPrismVisual pattern Switch uses),
            // and a consumer with such a knob subscribes to this event precisely to
            // paint it themselves — gating the invoke on the cache would break the
            // one workaround available to them. Mirrors ColorArea.updateKnobColor.
            this._knobRoundedRectangleVisual?.applyBaseColorNow(color);
            this.onColorChangeEvent.invoke(color);
        }
        getColorAtValue(value) {
            if (this._mode === ColorSliderMode.Hue) {
                return (0, UIKitUtilities_1.HSVtoRGB)(value * this._hueRangeDegrees, 1, 1, 1);
            }
            if (this._mode === ColorSliderMode.Alpha) {
                return new vec4(this._hueColor.r, this._hueColor.g, this._hueColor.b, value);
            }
            return new vec4(this._hueColor.r * value, this._hueColor.g * value, this._hueColor.b * value, 1);
        }
    };
    __setFunctionName(_classThis, "ColorSlider");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ColorSlider = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ColorSlider = _classThis;
})();
exports.ColorSlider = ColorSlider;
//# sourceMappingURL=ColorSlider.js.map