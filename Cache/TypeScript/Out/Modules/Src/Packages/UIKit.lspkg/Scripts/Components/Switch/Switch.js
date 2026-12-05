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
exports.Switch = void 0;
var __selfType = requireType("./Switch");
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
const SwitchParameters_1 = require("../../Themes/System-3.0/Styles/SwitchParameters");
const Assets_1 = require("../../Utility/Assets");
const DrawOrderLayering_1 = require("../../Utility/DrawOrderLayering");
const SceneUtilities_1 = require("../../Utility/SceneUtilities");
const UIKitUtilities_1 = require("../../Utility/UIKitUtilities");
const BeveledPrismVisual_1 = require("../../Visuals/BeveledPrism/BeveledPrismVisual");
const Slider_1 = require("../Slider/Slider");
// _trackIconSize is a cm footprint (icon markers scale a unit quad by it). Text
// markers need a font size in LS units, so map cm -> font size with this
// empirical factor to keep text and icon markers a similar footprint. Tunable.
const TRACK_TEXT_SIZE_PER_CM = 32;
/**
 * Represents a Switch component that extends the Slider functionality.
 *
 * @extends Slider
 * @implements Toggleable
 */
let Switch = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Slider_1.Slider;
    var Switch = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._size = this._size;
            this._styleSystem3 = this._styleSystem3;
            this.onFinishedCallbacks = this.onFinishedCallbacks;
            this._defaultValue = this._defaultValue;
            this._leftIsText = this._leftIsText;
            this._leftIcon = this._leftIcon;
            this._leftText = this._leftText;
            this._rightIsText = this._rightIsText;
            this._rightIcon = this._rightIcon;
            this._rightText = this._rightText;
            this._trackIconSize = this._trackIconSize;
            // Hidden inputs
            this._segmented = true;
            this.snapToTriggerPosition = true;
            this._numberOfSegments = 2;
            /**
             * An internal event invoked when the switch interaction is finished.
             *
             * @remarks
             * The `explicit` parameter indicates the source of the change:
             * - `true` — triggered by direct user interaction or developer action.
             * - `false` — triggered programmatically by a ToggleGroup.
             */
            this.onFinishedEvent = new Event_1.default();
            // Gray background markers (Image or Text per side); owned renderables, so they
            // sit at the switch's flat renderOrder like the knob (applyOwnedRenderOrders).
            this.trackMarkers = [];
            // Set once a script writes knobSize; the style then leaves the knob size alone.
            this._knobSizePinned = false;
        }
        __initialize() {
            super.__initialize();
            this._size = this._size;
            this._styleSystem3 = this._styleSystem3;
            this.onFinishedCallbacks = this.onFinishedCallbacks;
            this._defaultValue = this._defaultValue;
            this._leftIsText = this._leftIsText;
            this._leftIcon = this._leftIcon;
            this._leftText = this._leftText;
            this._rightIsText = this._rightIsText;
            this._rightIcon = this._rightIcon;
            this._rightText = this._rightText;
            this._trackIconSize = this._trackIconSize;
            // Hidden inputs
            this._segmented = true;
            this.snapToTriggerPosition = true;
            this._numberOfSegments = 2;
            /**
             * An internal event invoked when the switch interaction is finished.
             *
             * @remarks
             * The `explicit` parameter indicates the source of the change:
             * - `true` — triggered by direct user interaction or developer action.
             * - `false` — triggered programmatically by a ToggleGroup.
             */
            this.onFinishedEvent = new Event_1.default();
            // Gray background markers (Image or Text per side); owned renderables, so they
            // sit at the switch's flat renderOrder like the knob (applyOwnedRenderOrders).
            this.trackMarkers = [];
            // Set once a script writes knobSize; the style then leaves the knob size alone.
            this._knobSizePinned = false;
        }
        get isToggle() {
            return true;
        }
        get effectiveStyle() {
            const raw = this._styleSystem3;
            // Migrate old style names that were removed in favor of the Prism
            // family. Without this, stale scenes serialized with "Float" or "System"
            // would pass the string through unchecked and miss the theme lookup.
            if (raw === "Float" || raw === "System")
                return "Flat";
            return raw;
        }
        /** Theme-styles lookup key: "Flat" | "Prism" | "PrismWide" | "PrismSquare". */
        get styleKey() {
            return this.effectiveStyle;
        }
        get onFinished() {
            return (this._onFinished ??= this.onFinishedEvent.publicApi());
        }
        /**
         * Gets the current state of the switch.
         *
         * @returns {boolean} - Returns `true` if the switch's current state is not set to 0, otherwise `false`.
         */
        get isOn() {
            return this._currentValue !== 0;
        }
        /**
         * Sets the state of the switch to either "on" or "off".
         *
         * @param on - A boolean value indicating whether the switch should be turned on (`true`) or off (`false`).
         */
        set isOn(on) {
            if (on === undefined) {
                return;
            }
            this.setOn(on, false);
        }
        /**
         * Toggles the switch to the on/off state.
         *
         * This method sets the current state of the switch to 1 or 0 and updates the knob position accordingly.
         * @param on - A boolean value indicating the desired toggle state.
         */
        toggle(on) {
            this.setOn(on, true);
        }
        /**
         * Initializes the switch component.
         *
         * This method sets the default state
         */
        initialize() {
            if (!super.initialize()) {
                return false;
            }
            // Snap the startup sync so a pre-init snapToValue/isOn write doesn't tween.
            this.withZeroAnimateDuration(() => {
                this._interactableStateMachine.toggle = this.currentValue > 0;
            });
            this.createSwitchIcons();
            this.updateSwitchKnobIcon();
            return true;
        }
        // Gray background icons are pinned to each half of the track. Slider's
        // ElementContent-backed knob icon rides the knob and swaps texture by side.
        // The markers are created after the knob (post-initialize), so the knob is
        // re-appended last: the switch's Hierarchy Canvas then paints it above the
        // background pair, and developer children go back in front of the knob.
        createSwitchIcons() {
            // Markers are transparent chrome drawn AFTER the fill (when one exists, at
            // trackFillZOffset) and BEFORE the knob. Against the opaque, depth-writing fill
            // an equal Z is a coin toss (LESS rejects, LEQUAL z-fights), so they sit a real
            // Z_LAYER_STEP above it; against the knob they rely on draw order alone — they
            // never write depth, so the later-drawn knob paints over them at any Z.
            const markerZ = this.trackFillZOffset + DrawOrderLayering_1.Z_LAYER_STEP;
            const makeImageBg = (name, texture, x) => {
                const obj = global.scene.createSceneObject(name);
                this.managedSceneObjects.add(obj);
                obj.layer = this.sceneObject.layer;
                obj.setParent(this.sceneObject);
                const image = obj.createComponent("Component.Image");
                image.mainMaterial = Assets_1.IMAGE_MATERIAL_ASSET.clone();
                image.mainPass.baseTex = texture;
                image.mainPass.baseColor = new vec4(0.6, 0.6, 0.6, 1); // idle gray
                image.stretchMode = StretchMode.Stretch;
                image.mainPass.depthTest = true;
                image.mainPass.depthWrite = false;
                image.renderOrder = this._renderOrder;
                this.trackMarkers.push(image);
                const t = obj.getTransform();
                t.setLocalPosition(new vec3(x, 0, markerZ));
                t.setLocalScale(new vec3(this._trackIconSize, this._trackIconSize, 1));
            };
            const makeTextBg = (name, text, x) => {
                const obj = global.scene.createSceneObject(name);
                this.managedSceneObjects.add(obj);
                obj.layer = this.sceneObject.layer;
                obj.setParent(this.sceneObject);
                const label = obj.createComponent("Component.Text");
                label.text = text;
                label.size = this.markerTextSize;
                label.textFill.color = new vec4(0.6, 0.6, 0.6, 1); // idle gray, matches icon markers
                label.horizontalAlignment = HorizontalAlignment.Center;
                label.verticalAlignment = VerticalAlignment.Center;
                label.horizontalOverflow = HorizontalOverflow.Overflow;
                label.verticalOverflow = VerticalOverflow.Overflow;
                // Lens Studio's Text defaults depthTest to false (it would show through geometry in
                // front of the switch); every other Text in the kit turns it on.
                label.depthTest = true;
                // Text declares no depthWrite, but at runtime it exposes a per-instance mainPass
                // (measured: toggling one Text's pass leaves another's unchanged — see the
                // ComponentCanvasSortingTest legacy-switch guard). Pin it: the marker sits in front of
                // the knob in Z, and only "never writes depth" keeps the later-drawn knob on top.
                const labelPass = label.mainPass;
                if (labelPass) {
                    labelPass.depthWrite = false;
                }
                label.renderOrder = this._renderOrder;
                this.trackMarkers.push(label);
                (0, UIKitUtilities_1.setTextRect)(label, obj, this._trackIconSize, this._trackIconSize);
                obj.getTransform().setLocalPosition(new vec3(x, 0, markerZ));
            };
            // Truthy checks, not `!== null`: unassigned @allowUndefined icons are
            // `undefined`, and `undefined !== null` would wrongly build an Image with
            // no texture (renders LS's missing-texture placeholder over the switch).
            const showLeft = this._leftIsText ? this._leftText !== "" : !!this._leftIcon;
            const showRight = this._rightIsText ? this._rightText !== "" : !!this._rightIcon;
            const q = this.size.x * 0.25;
            if (showLeft) {
                if (this._leftIsText)
                    makeTextBg("TrackTextLeft", this._leftText, -q);
                else
                    makeImageBg("TrackIconLeft", this._leftIcon, -q);
            }
            if (showRight) {
                if (this._rightIsText)
                    makeTextBg("TrackTextRight", this._rightText, q);
                else
                    makeImageBg("TrackIconRight", this._rightIcon, q);
            }
            if (showLeft || showRight) {
                this.moveKnobToFrontOfOwnedChildren();
            }
        }
        applyOwnedRenderOrders() {
            super.applyOwnedRenderOrders();
            (0, DrawOrderLayering_1.applyFlatRenderOrder)(this.trackMarkers, this._renderOrder);
        }
        /** Font size (LS units) for text markers, derived from the cm footprint. */
        get markerTextSize() {
            return this._trackIconSize * TRACK_TEXT_SIZE_PER_CM;
        }
        /** True when the given side shows text (and has a non-empty label). */
        sideIsText(right) {
            return right ? this._rightIsText : this._leftIsText;
        }
        get hasKnobIcon() {
            return (super.hasKnobIcon ||
                !!this._leftIcon ||
                !!this._rightIcon ||
                (this._leftIsText && this._leftText !== "") ||
                (this._rightIsText && this._rightText !== ""));
        }
        // Side-specific textures take precedence; Slider's inherited icon is the
        // fallback when the current side has no dedicated texture. A text-mode side
        // has no texture, so the knob mirror uses knobIconText instead. Coerce to
        // null so an unassigned (undefined) icon disables the knob renderable
        // instead of sampling a missing-texture placeholder.
        get knobIconTexture() {
            if (this.sideIsText(this.currentValue > 0))
                return null;
            const sideTexture = this.currentValue > 0 ? this._rightIcon : this._leftIcon;
            return sideTexture ?? super.knobIconTexture ?? null;
        }
        // Mirror the active side's text onto the knob (null → icon path).
        get knobIconText() {
            if (!this.sideIsText(this.currentValue > 0))
                return null;
            return this.currentValue > 0 ? this._rightText : this._leftText;
        }
        get knobTextSize() {
            return this.markerTextSize;
        }
        get knobIconSize() {
            return this._trackIconSize;
        }
        updateSwitchKnobIcon() {
            this.syncKnobIcon();
        }
        setUpEventCallbacks() {
            if (this.addCallbacks) {
                this.onFinished.add((0, SceneUtilities_1.createCallbacks)(this.onFinishedCallbacks));
            }
            super.setUpEventCallbacks();
        }
        onTriggerUpHandler(event) {
            super.onTriggerUpHandler(event);
            if (!this._isDragged) {
                this.onFinishedEvent.invoke(true);
            }
        }
        onInteractableDragEnd(dragEvent) {
            super.onInteractableDragEnd(dragEvent);
            this.onFinishedEvent.invoke(true);
        }
        onInteractableDragUpdate(dragEvent) {
            super.onInteractableDragUpdate(dragEvent);
            const knobDraggedOn = this.knobValue > 0;
            if (this._interactableStateMachine.toggle !== knobDraggedOn)
                this._interactableStateMachine.toggle = knobDraggedOn;
        }
        onTriggerRespond() {
            if (!this._isDragged) {
                if (this._segmented && this.snapToTriggerPosition) {
                    const newValue = this.currentValue === 0 ? 1 : 0;
                    this.updateCurrentValue(newValue, true);
                }
            }
        }
        setOn(on, explicit) {
            if ((on && this._currentValue === 1) || (!on && this._currentValue === 0)) {
                return;
            }
            // onFinished belongs to the write too, so it reads isDragging false mid-drag.
            this.runProgrammaticWrite(() => {
                this.updateCurrentValue(on ? 1 : 0, true);
                if (this._initialized) {
                    this.onFinishedEvent.invoke(explicit);
                }
            });
        }
        updateCurrentValue(value, shouldAnimate = false) {
            // The toggle sync runs before super's write; keep isDragging false for it too.
            this.runProgrammaticWrite(() => {
                if (this._initialized && !shouldAnimate) {
                    this.updateCurrentValueWithZeroAnimateDuration(value);
                    return;
                }
                if (this._initialized) {
                    this._interactableStateMachine.toggle = value > 0;
                }
                super.updateCurrentValue(value, shouldAnimate);
                this.updateSwitchKnobIcon();
            });
        }
        /**
         * Snap to `value` (0 or 1) immediately, without animating colors.
         */
        snapToValue(value) {
            this.updateCurrentValue(value, false);
        }
        updateCurrentValueWithZeroAnimateDuration(value) {
            this.withZeroAnimateDuration(() => {
                this._interactableStateMachine.toggle = value > 0;
                super.updateCurrentValue(value, false);
            });
            this.updateSwitchKnobIcon();
        }
        withZeroAnimateDuration(action) {
            // Every visual the state cascade reaches. Add new visuals here if the cascade grows.
            const visuals = [this._visual, this._knobVisual, this._trackFillVisual, this.shadowVisual];
            const saved = visuals.map((v) => v?.animateDuration);
            for (const v of visuals) {
                if (v)
                    v.animateDuration = 0;
            }
            try {
                action();
            }
            finally {
                for (let i = 0; i < visuals.length; i++) {
                    const v = visuals[i];
                    const d = saved[i];
                    if (v && d !== undefined)
                        v.animateDuration = d;
                }
            }
        }
        /**
         * @override Syncs the interactable toggle state before delegating to super.
         * The whole reset, toggle sync included, reads isDragging as false.
         */
        resetToValue(value) {
            this.runProgrammaticWrite(() => {
                if (this._initialized) {
                    this.withZeroAnimateDuration(() => {
                        this._interactableStateMachine.toggle = value > 0;
                    });
                }
                super.resetToValue(value);
                this.updateSwitchKnobIcon();
            });
        }
        get defaultTrackStyle() {
            return this.resolveTheme()?.styles["SwitchTrack"]?.[this.styleKey] ?? SwitchParameters_1.SwitchParameters.track.Flat;
        }
        get defaultKnobStyle() {
            return this.resolveTheme()?.styles["SwitchKnob"]?.[this.styleKey] ?? SwitchParameters_1.SwitchParameters.knob.Flat ?? {};
        }
        get defaultTrackFillStyle() {
            return this.resolveTheme()?.styles["SwitchFill"]?.[this.styleKey] ?? SwitchParameters_1.SwitchParameters.fill.Flat ?? {};
        }
        get cornerRadiusFactor() {
            const data = this.resolveTheme()?.componentData?.["Switch"];
            return data?.cornerRadiusFactor?.[this.styleKey] ?? 0.5;
        }
        get knobObjectName() {
            return "SwitchKnob";
        }
        get trackFillObjectName() {
            return "SwitchTrackFill";
        }
        createDefaultVisual() {
            super.createDefaultVisual();
            // Slider's createDefaultKnobVisual honors componentData["SliderKnob"].knobVisible,
            // which is `false` under System 3.0 (Sliders hide their knob). Switch needs its
            // knob for every Switch style, so override that decision with SwitchKnob.knobVisible —
            // explicit true re-enables, explicit false keeps it off, undefined leaves
            // whatever super decided.
            const knobData = this.resolveTheme()?.componentData?.["SwitchKnob"];
            const visible = knobData?.knobVisible?.[this.styleKey];
            if (visible !== undefined) {
                this.setKnobRenderMeshEnabled(visible);
            }
            this.applyStyleKnobSize();
            this.onSizeChanged.add(() => this.applyStyleKnobSize());
        }
        // Prism styles construct BeveledPrismVisual directly instead of letting
        // Slider build a RoundedRectangleVisual that we then destroy and replace
        // (the old swap pattern). For non-prism styles we defer to Slider's
        // default RR knob. _knobSize is already populated by Slider's orchestrator
        // before this hook fires, so the prism's initial size lines up with what
        // Slider.updateKnobSize will write later.
        createDefaultKnobVisual() {
            if (!this.usesPrismKnob) {
                return super.createDefaultKnobVisual();
            }
            // Inherit the component root's render layer so a bespoke layer propagates
            // onto the prism knob (see Slider.createDefaultKnobVisual).
            const knobObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(this.knobObjectName, this.sceneObject);
            this.managedSceneObjects.add(knobObject);
            const prismKnob = new BeveledPrismVisual_1.BeveledPrismVisual({
                sceneObject: knobObject,
                style: {
                    visualElementType: "SwitchKnob",
                    style: this.effectiveStyle,
                    themeName: "System 3.0"
                }
            });
            const trackBorder = this._visual?.hasBorder ? this._visual.borderSize : 0;
            prismKnob.size = new vec3(this._knobSize.x - trackBorder * 2, this._knobSize.y - trackBorder * 2, this.size.z);
            return prismKnob;
        }
        // No track fill on switches: the knob carries on/off via its position +
        // colour, so the fill bar isn't wanted. Prism styles never had one (the
        // prism knob carries the colour and a transparent RR fill would punch depth
        // against it); Flat matches. Routed through this hook instead of mutating
        // the public `hasTrackVisual` @input (which still drives the track itself).
        get shouldCreateTrackFillVisual() {
            return false;
        }
        // Prism styles render the knob with BeveledPrismVisual instead of the
        // RoundedRectangleVisual Slider builds.
        get usesPrismKnob() {
            const style = this.effectiveStyle;
            return style === "Prism" || style === "PrismWide" || style === "PrismSquare";
        }
        // Pull the prism knob forward so its back face sits just in front of the
        // track's front face. The BeveledPrism mesh is back-anchored (back at
        // its SceneObject's local Z=0, front extends to +depth), and the track is
        // centered with front face at size.z/2 — so placing the knob origin at
        // size.z/2 + epsilon lines the prism's back up with the track's front.
        get knobZOffset() {
            return this.usesPrismKnob ? super.knobZOffset + this.size.z * 0.5 : super.knobZOffset;
        }
        // The Flat knob is inset (smaller than the track), so travel it between the
        // track's rounded-end centres — one corner-radius in from each edge —
        // instead of flush to the track edges. That keeps the smaller knob
        // concentric with the track's corner radius, with a uniform margin all
        // round. Display (getKnobPositionFromValue) and drag range (trackLength)
        // share the same span. Prism knobs are full track height, so they keep
        // Slider's default flush travel.
        get flatKnobTravel() {
            return this.size.x - 2 * this.size.y * this.cornerRadiusFactor;
        }
        getKnobPositionFromValue(value) {
            if (this.usesPrismKnob)
                return super.getKnobPositionFromValue(value);
            return (value - 0.5) * this.flatKnobTravel;
        }
        get trackLength() {
            return this.usesPrismKnob ? super.trackLength : this.flatKnobTravel;
        }
        // Per-style knob aspect strategy. `Wide` gives a half-track-wide
        // rectangular knob; `Square` forces a square knob. undefined (record-miss)
        // leaves Slider's default sizing in place (square pill at track height).
        get knobAspect() {
            const data = this.resolveTheme()?.componentData?.["SwitchKnob"];
            return data?.knobAspect?.[this.styleKey];
        }
        /**
         * The knob size. Setting it from script with {@link customKnobSize} on pins
         * it: the style's knob aspect (and the flat-knob inset) no longer resize the
         * knob on initialize or on size changes, so an explicit `knobSize` wins. A
         * size authored in the Inspector loads without this setter and stays the
         * style's, and a write with customKnobSize off (ToolbarToggle's layout) never
         * pins.
         */
        get knobSize() {
            return super.knobSize;
        }
        set knobSize(size) {
            if (size === undefined) {
                return;
            }
            if (this.customKnobSize) {
                this._knobSizePinned = true;
            }
            super.knobSize = size;
        }
        applyStyleKnobSize() {
            const aspect = this.knobAspect;
            if (this._knobSizePinned) {
                // A script set knobSize; keep it. Only the prism radius below follows the track.
            }
            else if (aspect !== undefined) {
                this.customKnobSize = true;
                // Direct write to the protected `_knobSize` field instead of the
                // public knobSize setter: the setter fires `updateKnobSize()` as a
                // side effect, which Slider's own onSizeChanged listener also calls
                // moments later — doubling the work. Writing the field directly lets
                // Slider's listener pick up the new value with a single update.
                if (aspect === SwitchParameters_1.SwitchKnobAspect.Wide) {
                    const w = Math.max(this.size.x * 0.5, this.size.y);
                    this._knobSize = new vec2(w, this.size.y * 1.1);
                }
                else if (aspect === SwitchParameters_1.SwitchKnobAspect.Square) {
                    const side = this.size.y * 1.1;
                    this._knobSize = new vec2(side, side);
                }
            }
            else if (!this.usesPrismKnob) {
                // Flat knob: square pill inset 0.1 cm in radius (0.2 cm in diameter)
                // below the track height, so the knob reads slightly smaller than the
                // track. customKnobSize stops Slider's size handler resetting it to the
                // full track height. (Prism pill: left at Slider's default.)
                this.customKnobSize = true;
                const side = this.size.y - 0.2;
                this._knobSize = new vec2(side, side);
            }
            // Single cornerRadius formula for every prism style: match Slider's
            // track formula so knob and track silhouettes stay in sync at any
            // track size. For the pill (Prism, cornerRadiusFactor=0.5) this
            // produces a radius >= the knob's actual half-height — BeveledPrism
            // clamps internally so it still reads as a pill. Slider's updateKnobSize
            // skips cornerRadius for non-RR knobs (instanceof guard), so we set it
            // explicitly here for the prism path.
            if (this._knobVisual instanceof BeveledPrismVisual_1.BeveledPrismVisual) {
                this._knobVisual.cornerRadius = this.size.y * this.cornerRadiusFactor;
            }
        }
    };
    __setFunctionName(_classThis, "Switch");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Switch = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Switch = _classThis;
})();
exports.Switch = Switch;
//# sourceMappingURL=Switch.js.map