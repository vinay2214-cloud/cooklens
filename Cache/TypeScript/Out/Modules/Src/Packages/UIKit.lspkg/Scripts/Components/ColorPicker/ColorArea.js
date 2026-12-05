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
exports.ColorArea = void 0;
var __selfType = requireType("./ColorArea");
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
const RoundedRectangleVisual_1 = require("../../Visuals/RoundedRectangle/RoundedRectangleVisual");
const VisualElement_1 = require("../VisualElement");
const ColorPickerUtilities_1 = require("./ColorPickerUtilities");
const KNOB_Z_OFFSET = 0.015;
const VALUE_OVERLAY_Z_OFFSET = 0.01;
const MIN_KNOB_TRAVEL = 0.001;
// The area is a large square, so it reads as barely-rounded in the spec —
// a much smaller radius than the plates that frame it.
const AREA_CORNER_RADIUS = 0.4;
const KNOB_CORNER_RADIUS_FACTOR = 0.3;
const WHITE = new vec4(1, 1, 1, 1);
const BLACK = new vec4(0, 0, 0, 1);
const TRANSPARENT_BLACK = new vec4(0, 0, 0, 0);
const KnobBorderTop = new vec4(0.45, 0.45, 0.45, 0.6);
const KnobBorderBottom = new vec4(0.25, 0.25, 0.25, 0.3);
// Vertical value ramp composited over the saturation gradient: transparent at
// the top (full brightness) to opaque black at the bottom (zero brightness).
// Seeds the overlay's style; applyValueOverlayGradient replaces it with the
// knob-inset version once the area initializes.
const VALUE_OVERLAY_GRADIENT = {
    type: "Linear",
    start: new vec2(0, 1),
    end: new vec2(0, -1),
    stop0: { percent: 0, color: TRANSPARENT_BLACK },
    stop1: { percent: 1, color: BLACK }
};
const AreaTrackParameters = {
    default: {
        // Fill gradient is updated at runtime from the hue; solid placeholder
        // avoids painting a default gradient before the first hue applies.
        baseType: "Color",
        baseColor: BLACK,
        hasBorder: true,
        borderSize: 0.07,
        borderType: "Gradient",
        borderGradient: {
            type: "Linear",
            start: new vec2(-0.8, 1),
            end: new vec2(0.8, -1),
            stop0: { percent: 0, color: KnobBorderTop },
            stop1: { percent: 1, color: KnobBorderBottom }
        }
    },
    hovered: {
        borderGradient: {
            type: "Linear",
            start: new vec2(-0.8, 1),
            end: new vec2(0.8, -1),
            stop0: { percent: 0, color: new vec4(0.55, 0.55, 0.55, 0.7) },
            stop1: { percent: 1, color: new vec4(0.35, 0.35, 0.35, 0.4) }
        }
    },
    triggered: {
        borderGradient: {
            type: "Linear",
            start: new vec2(-0.8, 1),
            end: new vec2(0.8, -1),
            stop0: { percent: 0, color: new vec4(0.6, 0.6, 0.6, 0.8) },
            stop1: { percent: 1, color: new vec4(0.4, 0.4, 0.4, 0.5) }
        }
    }
};
const ValueOverlayParameters = {
    default: {
        baseType: "Gradient",
        baseGradient: VALUE_OVERLAY_GRADIENT,
        hasBorder: false
    }
};
const AreaKnobParameters = {
    default: {
        // Fill color is updated at runtime from the selected color.
        baseType: "Color",
        baseColor: new vec4(1, 0, 0, 1),
        hasBorder: true,
        borderSize: 0.07,
        borderType: "Gradient",
        borderGradient: {
            type: "Linear",
            start: new vec2(-0.8, 1),
            end: new vec2(0.8, -1),
            stop0: { percent: 0, color: KnobBorderTop },
            stop1: { percent: 1, color: KnobBorderBottom }
        }
    },
    hovered: {
        borderGradient: {
            type: "Linear",
            start: new vec2(-0.8, 1),
            end: new vec2(0.8, -1),
            stop0: { percent: 0, color: new vec4(0.55, 0.55, 0.55, 0.7) },
            stop1: { percent: 1, color: new vec4(0.35, 0.35, 0.35, 0.4) }
        }
    },
    triggered: {
        borderGradient: {
            type: "Linear",
            start: new vec2(-0.8, 1),
            end: new vec2(0.8, -1),
            stop0: { percent: 0, color: new vec4(0.6, 0.6, 0.6, 0.8) },
            stop1: { percent: 1, color: new vec4(0.4, 0.4, 0.4, 0.5) }
        }
    }
};
/**
 * A two-dimensional saturation/value picking area for a fixed hue.
 *
 * The body renders the classic color-picker square: a horizontal
 * white-to-hue saturation gradient with a vertical transparent-to-black
 * value ramp composited on top. The knob maps saturation to the x axis
 * (0 = left) and value to the y axis (0 = bottom), stays inset within the
 * area's edges at the extremes, and reflects the color at its
 * position. Dragging moves the knob relative to the drag start; triggering
 * anywhere on the area snaps the knob to that position when
 * {@link snapToTriggerPosition} is enabled.
 *
 * Fill colors are managed manually ({@link Visual.shouldColorChange} =
 * false) while borders continue to animate normally on hover/trigger.
 *
 * @extends VisualElement
 */
let ColorArea = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = VisualElement_1.VisualElement;
    var ColorArea = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._size = this._size;
            this._defaultHue = this._defaultHue;
            this._defaultSaturation = this._defaultSaturation;
            this._defaultValue = this._defaultValue;
            this.snapToTriggerPosition = this.snapToTriggerPosition;
            this._knobSize = this._knobSize;
            this._hue = (0, ColorPickerUtilities_1.clampHue)(this._defaultHue);
            this._saturation = (0, ColorPickerUtilities_1.clampUnit)(this._defaultSaturation, 1);
            this._value = (0, ColorPickerUtilities_1.clampUnit)(this._defaultValue, 1);
            this._knobVisual = null;
            this._valueOverlayVisual = null;
            this._trackRoundedRectangleVisual = null;
            this._trackRoundedRectangleVisualDestroyUnsubscribe = null;
            this.knobVisualEventHandlerUnsubscribes = [];
            this.overlayVisualEventHandlerUnsubscribes = [];
            this._initialDragPosition = null;
            this._saturationAtDragStart = 0;
            this._valueAtDragStart = 0;
            this._knobLocalPos = new vec3(0, 0, KNOB_Z_OFFSET);
            this._overlayLocalPos = new vec3(0, 0, VALUE_OVERLAY_Z_OFFSET);
            this.sizeListenerAttached = false;
            this.onColorChangeEvent = new Event_1.default();
        }
        __initialize() {
            super.__initialize();
            this._size = this._size;
            this._defaultHue = this._defaultHue;
            this._defaultSaturation = this._defaultSaturation;
            this._defaultValue = this._defaultValue;
            this.snapToTriggerPosition = this.snapToTriggerPosition;
            this._knobSize = this._knobSize;
            this._hue = (0, ColorPickerUtilities_1.clampHue)(this._defaultHue);
            this._saturation = (0, ColorPickerUtilities_1.clampUnit)(this._defaultSaturation, 1);
            this._value = (0, ColorPickerUtilities_1.clampUnit)(this._defaultValue, 1);
            this._knobVisual = null;
            this._valueOverlayVisual = null;
            this._trackRoundedRectangleVisual = null;
            this._trackRoundedRectangleVisualDestroyUnsubscribe = null;
            this.knobVisualEventHandlerUnsubscribes = [];
            this.overlayVisualEventHandlerUnsubscribes = [];
            this._initialDragPosition = null;
            this._saturationAtDragStart = 0;
            this._valueAtDragStart = 0;
            this._knobLocalPos = new vec3(0, 0, KNOB_Z_OFFSET);
            this._overlayLocalPos = new vec3(0, 0, VALUE_OVERLAY_Z_OFFSET);
            this.sizeListenerAttached = false;
            this.onColorChangeEvent = new Event_1.default();
        }
        /**
         * Invoked whenever the color at the knob position is recomputed — from
         * dragging, triggering, initialization, or programmatic
         * hue/saturation/value updates. Not deduplicated: the payload can repeat
         * the previous color byte-for-byte (once from initialize(), or on a
         * hue-only change at zero saturation or value, where the RGBA is
         * unchanged). The event payload is the RGBA color.
         */
        get onColorChange() {
            return (this._onColorChange ??= this.onColorChangeEvent.publicApi());
        }
        /**
         * Gets the color at the current knob position.
         * @returns The selected RGBA color (alpha is always 1).
         */
        get selectedColor() {
            return (0, UIKitUtilities_1.HSVtoRGB)(this._hue, this._saturation, this._value, 1);
        }
        /**
         * Gets the hue rendered by the saturation gradient, in degrees.
         * @returns The hue in degrees [0, 360].
         */
        get hue() {
            return this._hue;
        }
        /**
         * Sets the hue rendered by the saturation gradient.
         * @param value - The hue in degrees [0, 360].
         */
        set hue(value) {
            if (value === undefined || !isFinite(value)) {
                return;
            }
            this.setHSV(value, this._saturation, this._value);
        }
        /**
         * Gets the selected saturation — the knob's normalized x position.
         * @returns The saturation in [0, 1].
         */
        get saturation() {
            return this._saturation;
        }
        /**
         * Sets the selected saturation, moving the knob horizontally.
         * @param value - The saturation in [0, 1].
         */
        set saturation(value) {
            if (value === undefined || !isFinite(value)) {
                return;
            }
            this.setHSV(this._hue, value, this._value);
        }
        /**
         * Gets the selected value (brightness) — the knob's normalized y position.
         * @returns The value in [0, 1].
         */
        get value() {
            return this._value;
        }
        /**
         * Sets the selected value (brightness), moving the knob vertically.
         * @param value - The value in [0, 1].
         */
        set value(value) {
            if (value === undefined || !isFinite(value)) {
                return;
            }
            this.setHSV(this._hue, this._saturation, value);
        }
        /**
         * Gets the size of the knob.
         * @returns The knob size in centimeters.
         */
        get knobSize() {
            return this._knobSize;
        }
        /**
         * Sets the size of the knob.
         * @param size - The knob size in centimeters.
         */
        set knobSize(size) {
            if (size === undefined) {
                return;
            }
            this._knobSize = size;
            if (this._initialized) {
                this.updateKnobSize();
                this.updateKnobPosition();
                // The gradients are inset by half the knob, so they follow its size.
                this.applySaturationGradient();
                this.applyValueOverlayGradient();
            }
        }
        /**
         * Gets the visual representation of the area's knob.
         * @returns The knob visual, or null before initialization.
         */
        get knobVisual() {
            return this._knobVisual;
        }
        /**
         * Gets a value indicating whether the area is draggable — always true.
         * @returns True.
         */
        get isDraggable() {
            return true;
        }
        get shouldEnableInstantDrag() {
            return !this.snapToTriggerPosition;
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
            super.visual = value;
            if (!this._initialized) {
                this.cacheTrackRoundedRectangleVisual(this.visual);
            }
            else {
                this.applySaturationGradient();
            }
        }
        /**
         * Sets the hue, saturation, and value in a single pass, updating the
         * gradient, knob position, and knob color once and firing at most one
         * {@link onColorChange} event.
         * @param hue - The hue in degrees [0, 360].
         * @param saturation - The saturation in [0, 1].
         * @param value - The value (brightness) in [0, 1].
         */
        setHSV(hue, saturation, value) {
            const nextHue = (0, ColorPickerUtilities_1.clampHue)(hue, this._hue);
            const nextSaturation = (0, ColorPickerUtilities_1.clampUnit)(saturation, this._saturation);
            const nextValue = (0, ColorPickerUtilities_1.clampUnit)(value, this._value);
            const hueChanged = nextHue !== this._hue;
            const positionChanged = nextSaturation !== this._saturation || nextValue !== this._value;
            if (!hueChanged && !positionChanged) {
                return;
            }
            this._hue = nextHue;
            this._saturation = nextSaturation;
            this._value = nextValue;
            if (!this._initialized) {
                return;
            }
            if (hueChanged) {
                this.applySaturationGradient();
            }
            if (positionChanged) {
                this.updateKnobPosition();
            }
            this.updateKnobColor();
        }
        /**
         * Initializes the color area: applies the saturation gradient for the
         * current hue and settles the knob on the stored saturation and value.
         */
        initialize() {
            if (this.initialized) {
                return false;
            }
            if (!super.initialize()) {
                return false;
            }
            this.interactable.keepHoverOnTrigger = true;
            // Defensive only: a visual's first paint SNAPS rather than animating
            // (RoundedRectangleVisual.applyInitialVisualState — prevState is null
            // there), so there is normally no tween to cancel. Kept so the manual
            // gradients below land on a settled visual.
            this._trackRoundedRectangleVisual?.cancelAnimations();
            this._valueOverlayVisual?.cancelAnimations();
            this.applySaturationGradient();
            this.applyValueOverlayGradient();
            this.updateOverlayLayout();
            this.updateKnobSize();
            this.updateKnobPosition();
            this.updateKnobColor();
            if (!this.sizeListenerAttached) {
                this.onSizeChanged.add(() => {
                    if (this._visual instanceof RoundedRectangleVisual_1.RoundedRectangleVisual) {
                        this._visual.cornerRadius = AREA_CORNER_RADIUS;
                    }
                    this.updateOverlayLayout();
                    this.updateKnobSize();
                    this.updateKnobPosition();
                    // Both gradients are laid out from the size and knob size, so they
                    // are rebuilt after those settle above.
                    this.applySaturationGradient();
                    this.applyValueOverlayGradient();
                });
                this.sizeListenerAttached = true;
            }
            return true;
        }
        /**
         * Gets the render order of the color area.
         * @returns The render order.
         */
        get renderOrder() {
            return this._renderOrder;
        }
        /**
         * Sets the render order of the color area. The value overlay and knob
         * render above the body at +1 and +2.
         * @param order - The new render order.
         */
        set renderOrder(order) {
            if (order === undefined) {
                return;
            }
            super.renderOrder = order;
            if (this._initialized) {
                if (this._valueOverlayVisual) {
                    this._valueOverlayVisual.renderMeshVisual.renderOrder = order + 1;
                }
                if (this._knobVisual) {
                    this._knobVisual.renderMeshVisual.renderOrder = order + 2;
                }
            }
        }
        createDefaultVisual() {
            if (!this._visual) {
                const visual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                    sceneObject: this.sceneObject,
                    style: this.defaultTrackStyle
                });
                visual.cornerRadius = AREA_CORNER_RADIUS;
                this._visual = visual;
                this.cacheTrackRoundedRectangleVisual(visual);
            }
            if (!this._valueOverlayVisual) {
                this._valueOverlayVisual = this.createValueOverlayVisual();
            }
            if (!this._knobVisual) {
                this._knobVisual = this.createDefaultKnobVisual();
            }
            this._valueOverlayVisual.renderMeshVisual.renderOrder = this._renderOrder + 1;
            this._knobVisual.renderMeshVisual.renderOrder = this._renderOrder + 2;
        }
        get defaultTrackStyle() {
            const themed = this.resolveTheme()?.styles["ColorAreaTrack"]?.["default"];
            return themed ?? AreaTrackParameters;
        }
        get defaultKnobStyle() {
            const themed = this.resolveTheme()?.styles["ColorAreaKnob"]?.["default"];
            return themed ?? AreaKnobParameters;
        }
        // The value ramp renders on a child so its alpha gradient composites over
        // the saturation gradient. Transparent blending is required — without it
        // the transparent stop would paint opaque black.
        createValueOverlayVisual() {
            const overlayObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)("ColorAreaValueOverlay", this.sceneObject);
            this.managedSceneObjects.add(overlayObject);
            const visual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                sceneObject: overlayObject,
                style: ValueOverlayParameters,
                transparent: true
            });
            visual.shouldColorChange = false;
            visual.cornerRadius = AREA_CORNER_RADIUS;
            return visual;
        }
        createDefaultKnobVisual() {
            const knobObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)("ColorAreaKnob", this.sceneObject);
            this.managedSceneObjects.add(knobObject);
            const visual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                sceneObject: knobObject,
                style: this.defaultKnobStyle
            });
            visual.shouldColorChange = false;
            return visual;
        }
        configureVisual() {
            super.configureVisual();
            this.cacheTrackRoundedRectangleVisual(this.visual);
            const trackVisual = this._trackRoundedRectangleVisual;
            if (trackVisual) {
                trackVisual.shouldColorChange = false;
            }
            // No body onDestroyed handler: VisualElement.destroyVisual drains its
            // subscriptions before destroying the visual, so one could never fire.
            // configureVisual re-runs on every post-init visual reassignment —
            // drain the overlay/knob subscriptions so they don't accumulate.
            this.overlayVisualEventHandlerUnsubscribes.forEach((unsubscribe) => unsubscribe());
            this.overlayVisualEventHandlerUnsubscribes = [];
            this.knobVisualEventHandlerUnsubscribes.forEach((unsubscribe) => unsubscribe());
            this.knobVisualEventHandlerUnsubscribes = [];
            if (this._valueOverlayVisual) {
                this.overlayVisualEventHandlerUnsubscribes.push(this._valueOverlayVisual.onDestroyed.add(() => {
                    this._valueOverlayVisual = null;
                }));
            }
            if (this._knobVisual) {
                this.knobVisualEventHandlerUnsubscribes.push(this._knobVisual.onDestroyed.add(() => {
                    this._knobVisual = null;
                }));
            }
        }
        cacheTrackRoundedRectangleVisual(visual) {
            this.clearTrackRoundedRectangleVisual();
            if (visual instanceof RoundedRectangleVisual_1.RoundedRectangleVisual) {
                this._trackRoundedRectangleVisual = visual;
                this._trackRoundedRectangleVisualDestroyUnsubscribe = visual.onDestroyed.add(() => {
                    this._trackRoundedRectangleVisual = null;
                    this._trackRoundedRectangleVisualDestroyUnsubscribe = null;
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
        clearOverlayVisual() {
            this.overlayVisualEventHandlerUnsubscribes.forEach((unsubscribe) => unsubscribe());
            this.overlayVisualEventHandlerUnsubscribes = [];
            this._valueOverlayVisual = null;
        }
        clearKnobVisual() {
            this.knobVisualEventHandlerUnsubscribes.forEach((unsubscribe) => unsubscribe());
            this.knobVisualEventHandlerUnsubscribes = [];
            this._knobVisual = null;
        }
        setState(stateName) {
            super.setState(stateName);
            this._knobVisual?.setState(stateName);
        }
        onTriggerUpHandler(stateEvent) {
            super.onTriggerUpHandler(stateEvent);
            if (this._isDragged || !this.snapToTriggerPosition) {
                return;
            }
            const interactionPosition = this.getInteractionPosition(stateEvent.interactor);
            if (!interactionPosition) {
                return;
            }
            // Mapped through the inset travel and clamped, so a tap in the border
            // strip outside the knob's reach still resolves to the nearest edge
            // value rather than being unreachable.
            this.setHSV(this._hue, (0, mathUtils_1.clamp)(interactionPosition.x / this.knobTravelX + 0.5, 0, 1), (0, mathUtils_1.clamp)(interactionPosition.y / this.knobTravelY + 0.5, 0, 1));
        }
        onInteractableDragStart(dragEvent) {
            super.onInteractableDragStart(dragEvent);
            this._initialDragPosition = this.getInteractionPosition(dragEvent.interactor);
            this._saturationAtDragStart = this._saturation;
            this._valueAtDragStart = this._value;
        }
        onInteractableDragUpdate(dragEvent) {
            if (this._isDragged && dragEvent.interactor && this._initialDragPosition) {
                const currentDragPosition = this.getInteractionPosition(dragEvent.interactor);
                if (currentDragPosition) {
                    const dragDelta = currentDragPosition.sub(this._initialDragPosition);
                    this.setHSV(this._hue, (0, mathUtils_1.clamp)(this._saturationAtDragStart + dragDelta.x / this.knobTravelX, 0, 1), (0, mathUtils_1.clamp)(this._valueAtDragStart + dragDelta.y / this.knobTravelY, 0, 1));
                }
            }
            super.onInteractableDragUpdate(dragEvent);
        }
        /**
         * The fraction of each axis given up to the knob at both ends, since the
         * knob's center travels only the inset range (see {@link knobTravelX}).
         * The gradients are laid out over that same range so the color under the
         * knob is the color its position selects; without this they would sit
         * one half-knob out of step, rendering (for example) full saturation
         * while the knob sits over a slightly desaturated column.
         */
        get gradientInsetX() {
            return (0, UIKitUtilities_1.knobTravelInsetFraction)(this._knobSize.x, this.size.x);
        }
        get gradientInsetY() {
            return (0, UIKitUtilities_1.knobTravelInsetFraction)(this._knobSize.y, this.size.y);
        }
        /**
         * Applies the horizontal white-to-hue saturation gradient for the current
         * hue to the body visual, laid out over the knob's travel range. Columns
         * outside that range clamp to the end colors.
         */
        applySaturationGradient() {
            const trackVisual = this._trackRoundedRectangleVisual;
            if (!trackVisual) {
                return;
            }
            const inset = this.gradientInsetX;
            const gradient = {
                type: "Linear",
                start: vec2.left(),
                end: vec2.right(),
                stop0: { percent: inset, color: WHITE },
                stop1: { percent: 1 - inset, color: (0, UIKitUtilities_1.HSVtoRGB)(this._hue, 1, 1, 1) }
            };
            trackVisual.defaultBaseType = "Gradient";
            trackVisual.defaultGradient = gradient;
            trackVisual.applyBaseGradientNow(gradient);
        }
        /**
         * Applies the vertical value ramp over the knob's vertical travel range,
         * for the same reason the saturation gradient is inset.
         */
        applyValueOverlayGradient() {
            const overlayVisual = this._valueOverlayVisual;
            if (!overlayVisual) {
                return;
            }
            const inset = this.gradientInsetY;
            const gradient = {
                type: "Linear",
                start: new vec2(0, 1),
                end: new vec2(0, -1),
                stop0: { percent: inset, color: TRANSPARENT_BLACK },
                stop1: { percent: 1 - inset, color: BLACK }
            };
            overlayVisual.defaultBaseType = "Gradient";
            overlayVisual.defaultGradient = gradient;
            overlayVisual.applyBaseGradientNow(gradient);
        }
        updateOverlayLayout() {
            if (!this._valueOverlayVisual) {
                return;
            }
            this._valueOverlayVisual.size = this.size;
            this._valueOverlayVisual.cornerRadius = AREA_CORNER_RADIUS;
            this._valueOverlayVisual.transform.setLocalPosition(this._overlayLocalPos);
        }
        updateKnobSize() {
            if (!this._knobVisual) {
                return;
            }
            this._knobVisual.size = new vec3(this._knobSize.x, this._knobSize.y, this.size.z);
            this._knobVisual.cornerRadius = this._knobSize.y * KNOB_CORNER_RADIUS_FACTOR;
        }
        /**
         * Horizontal knob travel — the area width less the knob width, so the
         * knob stays inside the area's edges at saturation 0 and 1 instead of
         * hanging half-out. Position, dragging, and tap-to-snap all map through
         * this, so a drag tracks the knob rather than outrunning it.
         */
        get knobTravelX() {
            return Math.max(this.size.x - this._knobSize.x, MIN_KNOB_TRAVEL);
        }
        /** Vertical knob travel. @see knobTravelX */
        get knobTravelY() {
            return Math.max(this.size.y - this._knobSize.y, MIN_KNOB_TRAVEL);
        }
        updateKnobPosition() {
            if (!this._knobVisual) {
                return;
            }
            this._knobLocalPos.x = (this._saturation - 0.5) * this.knobTravelX;
            this._knobLocalPos.y = (this._value - 0.5) * this.knobTravelY;
            this._knobLocalPos.z = KNOB_Z_OFFSET;
            this._knobVisual.transform.setLocalPosition(this._knobLocalPos);
        }
        updateKnobColor() {
            const color = this.selectedColor;
            this._knobVisual?.applyBaseColorNow(color);
            this.onColorChangeEvent.invoke(color);
        }
        enableVisuals() {
            super.enableVisuals();
            if (this._initialized) {
                if (!isNull(this._valueOverlayVisual) && this._valueOverlayVisual) {
                    this._valueOverlayVisual.enable();
                }
                if (!isNull(this._knobVisual) && this._knobVisual) {
                    this._knobVisual.enable();
                }
            }
        }
        disableVisuals() {
            super.disableVisuals();
            if (this._initialized) {
                if (!isNull(this._valueOverlayVisual) && this._valueOverlayVisual) {
                    this._valueOverlayVisual.disable();
                }
                if (!isNull(this._knobVisual) && this._knobVisual) {
                    this._knobVisual.disable();
                }
            }
        }
        release() {
            this.clearTrackRoundedRectangleVisual();
            if (!isNull(this._valueOverlayVisual) && this._valueOverlayVisual) {
                this._valueOverlayVisual.destroy();
            }
            this.clearOverlayVisual();
            if (!isNull(this._knobVisual) && this._knobVisual) {
                this._knobVisual.destroy();
            }
            this.clearKnobVisual();
            super.release();
        }
    };
    __setFunctionName(_classThis, "ColorArea");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ColorArea = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ColorArea = _classThis;
})();
exports.ColorArea = ColorArea;
//# sourceMappingURL=ColorArea.js.map