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
exports.ConfirmationSlider = void 0;
var __selfType = requireType("./ConfirmationSlider");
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
const animate_1 = require("InteractionKit.lspkg/Utils/animate");
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const ConfirmationSliderParameters_1 = require("../../Themes/System-3.0/Styles/ConfirmationSliderParameters");
const SceneUtilities_1 = require("../../Utility/SceneUtilities");
const BeveledPrismVisual_1 = require("../../Visuals/BeveledPrism/BeveledPrismVisual");
const RoundedRectangle_1 = require("../../Visuals/RoundedRectangle/RoundedRectangle");
const Element_1 = require("../Element");
const Slider_1 = require("./Slider");
const log = new NativeLogger_1.default("ConfirmationSlider");
// System3 default knob icon — the mockup's white arrow. Overridable per
// instance via the inherited `_knobIcon` input.
const DefaultArrowIcon = requireAsset("Icons.lspkg/Iconography/Arrows/arrow-right.png");
const KNOB_FADE_DURATION = 0.3;
// The completion fade waits for the knob to reach (very nearly) the end of
// the track before starting — the spring approaches 1 asymptotically, so a
// hair under 1 avoids waiting on the tail.
const KNOB_SETTLED_VALUE = 0.995;
// Local Z of the knob backer relative to the KNOB's local position (whose
// origin sits at the track's front face under System3) — just behind the
// prism's back-anchored mesh, still well in front of the fill. The backer is a
// sibling created BEFORE the knob (Canvas tree order must draw it first: the
// prism writes depth, so a backer drawn after it would be rejected), and it
// follows the knob's position on every knob move.
const KNOB_BACKER_Z_OFFSET = -0.005;
const DEFAULT_FILL_OPACITY = { idle: 1, full: 1 };
// Cap on the prism knob's depth, as a fraction of track height. The knob's
// depth and its forward offset both derive from `size.z`, but a `.meta`
// default only reaches newly added components — already-authored instances
// keep whatever z they have (e.g. a z=3 track authored at 2.5 cm tall would
// give a 3 cm-deep knob shoved 1.5 cm off the face). Clamping keeps those
// instances sane instead of relying on every consumer re-authoring.
const PRISM_DEPTH_MAX_HEIGHT_FACTOR = 0.5;
/**
 * Component for a confirmation slider that allows users to slide to confirm an action.
 * It provides visual feedback and triggers an event when the confirmation is successful.
 */
let ConfirmationSlider = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Slider_1.Slider;
    var ConfirmationSlider = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.onConfirmationCallbacks = this.onConfirmationCallbacks;
            this.onResetCallbacks = this.onResetCallbacks;
            this._confirmationThreshold = this._confirmationThreshold;
            this.onConfirmationEvent = new Event_1.default();
            this.onResetEvent = new Event_1.default();
            this._fillGradient = ConfirmationSliderParameters_1.ConfirmationSliderComponentData.fillGradient;
            this._fillOpacity = DEFAULT_FILL_OPACITY;
            this.hasTrackVisual = true;
            this._knobSize = new vec2(3, 3);
            // Always true: the 1.5:1 knob is set in createDefaultVisual, and the flag
            // stops Slider's orchestrator + size handler from resetting it to square.
            // Not an inspector input here (absent from this component's meta).
            this.customKnobSize = true;
            this.knobFadeCancel = new animate_1.CancelSet();
            this.knobSettleUnsubscribe = null;
            // Prism visuals can't read their opacity back from mainPass, so the fade
            // tracks it here. 1 = fully visible.
            this._knobOpacity = 1;
            // System 3.0: opaque knob-shaped rounded rect between the fill and the prism.
            // The prism's body is translucent, so the backer is what masks the fill to
            // the knob's exact silhouette — the gradient emerges hugging the knob's
            // rounded corners with no bleed-through and no gaps. A sibling created before
            // the knob (Canvas tree order must draw it under the depth-writing prism), so
            // it follows the knob's position explicitly (syncKnobBackerPosition) and is
            // shown/hidden with it explicitly (setKnobObjectsEnabled).
            this.knobBacker = null;
            this.knobBackerObject = null;
        }
        __initialize() {
            super.__initialize();
            this.onConfirmationCallbacks = this.onConfirmationCallbacks;
            this.onResetCallbacks = this.onResetCallbacks;
            this._confirmationThreshold = this._confirmationThreshold;
            this.onConfirmationEvent = new Event_1.default();
            this.onResetEvent = new Event_1.default();
            this._fillGradient = ConfirmationSliderParameters_1.ConfirmationSliderComponentData.fillGradient;
            this._fillOpacity = DEFAULT_FILL_OPACITY;
            this.hasTrackVisual = true;
            this._knobSize = new vec2(3, 3);
            // Always true: the 1.5:1 knob is set in createDefaultVisual, and the flag
            // stops Slider's orchestrator + size handler from resetting it to square.
            // Not an inspector input here (absent from this component's meta).
            this.customKnobSize = true;
            this.knobFadeCancel = new animate_1.CancelSet();
            this.knobSettleUnsubscribe = null;
            // Prism visuals can't read their opacity back from mainPass, so the fade
            // tracks it here. 1 = fully visible.
            this._knobOpacity = 1;
            // System 3.0: opaque knob-shaped rounded rect between the fill and the prism.
            // The prism's body is translucent, so the backer is what masks the fill to
            // the knob's exact silhouette — the gradient emerges hugging the knob's
            // rounded corners with no bleed-through and no gaps. A sibling created before
            // the knob (Canvas tree order must draw it under the depth-writing prism), so
            // it follows the knob's position explicitly (syncKnobBackerPosition) and is
            // shown/hidden with it explicitly (setKnobObjectsEnabled).
            this.knobBacker = null;
            this.knobBackerObject = null;
        }
        get onConfirmation() {
            return (this._onConfirmation ??= this.onConfirmationEvent.publicApi());
        }
        get onReset() {
            return (this._onReset ??= this.onResetEvent.publicApi());
        }
        /**
         * Sets the value that the slider must reach on finished to trigger a confirmation.
         * @param value - A number between 0 and 1 representing the threshold.
         */
        set confirmationThreshold(value) {
            if (value === undefined) {
                return;
            }
            if (value < 0 || value > 1) {
                log.w("Confirmation threshold must be between 0 and 1.");
                return;
            }
            this._confirmationThreshold = value;
        }
        /**
         * Gets the current confirmation threshold.
         * @returns The confirmation threshold value (0 to 1).
         */
        get confirmationThreshold() {
            return this._confirmationThreshold;
        }
        onAwake() {
            super.onAwake();
        }
        get defaultTrackStyle() {
            return (this.resolveTheme()?.styles?.["ConfirmationSliderTrack"]?.["default"] ??
                ConfirmationSliderParameters_1.ConfirmationSliderParameters.track.default);
        }
        get defaultKnobStyle() {
            return (this.resolveTheme()?.styles?.["ConfirmationSliderKnob"]?.["default"] ??
                ConfirmationSliderParameters_1.ConfirmationSliderParameters.knob.default);
        }
        // The custom fill child below replaces Slider's trackFill.
        get shouldCreateTrackFillVisual() {
            return false;
        }
        createDefaultVisual() {
            const theme = this.resolveTheme();
            const themeData = theme.componentData?.["ConfirmationSlider"];
            this._fillGradient = themeData?.fillGradient ?? ConfirmationSliderParameters_1.ConfirmationSliderComponentData.fillGradient;
            this._fillOpacity = themeData?.fillOpacity ?? DEFAULT_FILL_OPACITY;
            // Wide 1.5:1 knob — set before Slider's orchestrator so
            // createDefaultKnobVisual reads the right size (customKnobSize keeps the
            // orchestrator from squaring it). Re-asserted on resize: this listener
            // registers before Slider's own size handler (added in initialize), so
            // the handler's updateKnobSize picks up the fresh value.
            this.applyKnobSizing();
            super.createDefaultVisual();
            this.applyKnobCornerRadius();
            this.onSizeChanged.add(() => {
                this.applyKnobSizing();
                this.applyKnobCornerRadius();
            });
        }
        // Fill and knob backer are created here — after the track, before the knob —
        // so Canvas tree order draws track → fill → backer → knob → knob icon.
        createPreKnobVisuals() {
            this.customFillObject = global.scene.createSceneObject("ConfirmationSliderFill");
            this.managedSceneObjects.add(this.customFillObject);
            this.customFillObject.layer = this.sceneObject.layer;
            this.customFillObject.setParent(this.sceneObject);
            this.customTrackFill = this.customFillObject.createComponent(RoundedRectangle_1.RoundedRectangle.getTypeName());
            this.addManagedComponent(this.customTrackFill);
            this.customTrackFill.initialize();
            this.customTrackFill.gradient = true;
            // The idle->full progression is opacity-driven, and the raw shape's
            // default Disabled blend ignores opacityFactor — so the faint idle
            // hint needs real blending.
            this.customTrackFill.blendMode = RoundedRectangle_1.RoundedRectBlendMode.Normal;
            // Stops are static; only opacity moves per frame (updateCustomFillSize).
            this.customTrackFill.setBackgroundGradient(this._fillGradient);
            this.updateCustomFillSize();
            this.onKnobMoved.add(this.updateCustomFillSize.bind(this));
            // Only a visible prism knob gets a backer (it masks the fill to the
            // knob's silhouette; the prism body is translucent).
            if (this.prismKnobVisible) {
                const trackBorder = this._visual?.hasBorder ? this._visual.borderSize : 0;
                this.createKnobBacker(new vec2(this._knobSize.x - trackBorder * 2, this._knobSize.y - trackBorder * 2));
            }
        }
        get prismKnobVisible() {
            const knobThemeData = this.resolveTheme()?.componentData?.["ConfirmationSliderKnob"];
            return knobThemeData?.knobVisible !== false;
        }
        // State to fall back to when the slider stops being driven (drag cancelled,
        // reset). `inactive` is a separate flag that drives StateName.inactive, so
        // snapping blindly to `default` would un-gray a slider whose `inactive` is
        // still true.
        get restingStateName() {
            return this.inactive ? Element_1.StateName.inactive : Element_1.StateName.default;
        }
        applyKnobSizing() {
            this._knobSize = new vec2(this.size.y * 1.5, this.size.y);
        }
        // Slider.updateKnobSize skips cornerRadius for non-RR knobs (instanceof
        // guard), so the prism path sets it here — the track formula, matching
        // Switch, so knob and track silhouettes stay in sync at any size.
        applyKnobCornerRadius() {
            if (this._knobVisual instanceof BeveledPrismVisual_1.BeveledPrismVisual) {
                this._knobVisual.cornerRadius = this.size.y * this.cornerRadiusFactor;
            }
            if (this.knobBacker) {
                const trackBorder = this._visual?.hasBorder ? this._visual.borderSize : 0;
                this.knobBacker.size = new vec2(this._knobSize.x - trackBorder * 2, this._knobSize.y - trackBorder * 2);
                this.knobBacker.cornerRadius = this.size.y * this.cornerRadiusFactor;
            }
        }
        // Beveled prism knob (Switch's prism pattern). Honors
        // ConfirmationSliderKnob.knobVisible from componentData, and deliberately
        // skips super's SliderKnob.knobVisible check (false, since plain Sliders
        // hide their knob).
        createDefaultKnobVisual() {
            const knobObject = global.scene.createSceneObject(this.knobObjectName);
            this.managedSceneObjects.add(knobObject);
            // Inherit the component root's render layer so a bespoke layer propagates
            // onto the knob (the backer below already does the same).
            knobObject.layer = this.sceneObject.layer;
            knobObject.setParent(this.sceneObject);
            const prismKnob = new BeveledPrismVisual_1.BeveledPrismVisual({
                sceneObject: knobObject,
                style: {
                    visualElementType: "ConfirmationSliderKnob",
                    style: "default",
                    themeName: "System 3.0"
                }
            });
            const trackBorder = this._visual?.hasBorder ? this._visual.borderSize : 0;
            prismKnob.size = new vec3(this._knobSize.x - trackBorder * 2, this._knobSize.y - trackBorder * 2, this.prismKnobDepth);
            // The backer was created in createPreKnobVisuals (before the knob).
            if (!this.prismKnobVisible) {
                this.setKnobRenderMeshEnabled(false, prismKnob);
            }
            return prismKnob;
        }
        // Opaque, track-colored, knob-shaped rounded rect just behind the prism's
        // back face. Masks the fill to the knob's silhouette (the prism body is
        // translucent). A sibling of the knob created before it, so Canvas tree
        // order draws it above the fill and below the prism at one flat renderOrder;
        // syncKnobBackerPosition keeps it under the knob.
        createKnobBacker(backerSize) {
            const backerObject = global.scene.createSceneObject("SliderKnobBacker");
            this.managedSceneObjects.add(backerObject);
            backerObject.layer = this.sceneObject.layer;
            backerObject.setParent(this.sceneObject);
            backerObject.getTransform().setLocalPosition(new vec3(0, 0, this.knobZOffset + KNOB_BACKER_Z_OFFSET));
            this.knobBackerObject = backerObject;
            this.onKnobMoved.add(() => this.syncKnobBackerPosition());
            const backer = backerObject.createComponent(RoundedRectangle_1.RoundedRectangle.getTypeName());
            this.addManagedComponent(backer);
            backer.initialize();
            // Default blend is Disabled (opaque), which ignores opacityFactor — the
            // completion fade needs alpha blending.
            backer.blendMode = RoundedRectangle_1.RoundedRectBlendMode.Normal;
            backer.renderOrder = this._renderOrder;
            backer.size = backerSize;
            backer.cornerRadius = this.size.y * this.cornerRadiusFactor;
            // Same gradient as the track so the masked region reads as plain track
            // through the prism face.
            const trackGradient = this.defaultTrackStyle?.default?.baseGradient;
            if (trackGradient) {
                backer.gradient = true;
                backer.setBackgroundGradient(trackGradient);
            }
            this.knobBacker = backer;
        }
        // The backer is a sibling of the knob, not a child, so hiding the knob object
        // no longer takes it along — an invisible zero-opacity backer would otherwise
        // keep being submitted after every confirmation until reset().
        setKnobObjectsEnabled(enabled) {
            if (this._knobVisual && !isNull(this._knobVisual)) {
                this._knobVisual.sceneObject.enabled = enabled;
            }
            if (this.knobBackerObject && !isNull(this.knobBackerObject)) {
                this.knobBackerObject.enabled = enabled;
            }
        }
        syncKnobBackerPosition() {
            if (!this.knobBackerObject || isNull(this.knobBackerObject) || !this._knobVisual || isNull(this._knobVisual)) {
                return;
            }
            const knobLocal = this._knobVisual.transform.getLocalPosition();
            this.knobBackerObject
                .getTransform()
                .setLocalPosition(new vec3(knobLocal.x, knobLocal.y, knobLocal.z + KNOB_BACKER_Z_OFFSET));
        }
        // Slider's policy covers `_trackFillVisual` and a RoundedRectangle knob; this
        // slider replaces the fill with a raw Shape (`customTrackFill`) and adds a backer,
        // which Slider cannot see — without this override the real fill kept writing
        // depth and a developer child at z≈0 was rejected over the filled span. Shape
        // has no depthWrite API, so this goes through the pass (as Switch pins its
        // markers). Opacity decides the rule: an opaque fill (blend Disabled) follows
        // the intermediate-fill policy; the default fill is blended (opacity-driven
        // gradient) and, like every other transparent layer in the kit, never writes
        // depth. The backer is opaque at rest and follows the
        // policy; it matters little — the depth-writing prism sits in front of it.
        applyIntermediateFillDepthWritePolicy() {
            super.applyIntermediateFillDepthWritePolicy();
            const write = this.intermediateFillDepthWrite;
            if (this.customTrackFill && !isNull(this.customTrackFill)) {
                const opaque = this.customTrackFill.blendMode === RoundedRectangle_1.RoundedRectBlendMode.Disabled;
                this.customTrackFill.renderMeshVisual.mainPass.depthWrite = opaque ? write : false;
            }
            if (this.knobBacker && !isNull(this.knobBacker)) {
                this.knobBacker.renderMeshVisual.mainPass.depthWrite = write;
            }
        }
        applyOwnedRenderOrders() {
            super.applyOwnedRenderOrders();
            // Shape.renderOrder keeps the Shape's own cache in step with its mesh.
            if (this.customTrackFill && !isNull(this.customTrackFill)) {
                this.customTrackFill.renderOrder = this._renderOrder;
            }
            if (this.knobBacker && !isNull(this.knobBacker)) {
                this.knobBacker.renderOrder = this._renderOrder;
            }
        }
        // The BeveledPrism mesh is back-anchored (back face at local Z=0, front
        // extends to +depth) while the track is centered — push the knob origin to
        // the track's front face so the prism sits on it (Switch's prism offset).
        get knobZOffset() {
            return super.knobZOffset + this.prismKnobDepth * 0.5;
        }
        // Depth of the prism knob, clamped against the track height so an authored
        // `size.z` can't produce a knob deeper than the track is tall (see
        // PRISM_DEPTH_MAX_HEIGHT_FACTOR). Also the basis for `knobZOffset`, so the
        // two can't drift.
        get prismKnobDepth() {
            return Math.min(this.size.z, this.size.y * PRISM_DEPTH_MAX_HEIGHT_FACTOR);
        }
        // Slider.updateKnobSize writes `size.z` straight into the knob's depth on
        // every resize, so the clamp has to be re-asserted afterwards. This
        // listener is registered after super.initialize() — i.e. after Slider's own
        // size handler — so it runs last and wins.
        initialize() {
            const initialized = super.initialize();
            if (initialized) {
                this.syncKnobBackerPosition();
                this.applyPrismKnobDepth();
                this.onSizeChanged.add(() => this.applyPrismKnobDepth());
            }
            return initialized;
        }
        applyPrismKnobDepth() {
            if (!(this._knobVisual instanceof BeveledPrismVisual_1.BeveledPrismVisual)) {
                return;
            }
            const knobSize = this._knobVisual.size;
            const depth = this.prismKnobDepth;
            if (Math.abs(knobSize.z - depth) > 1e-6) {
                this._knobVisual.size = new vec3(knobSize.x, knobSize.y, depth);
            }
        }
        // Ships the mockup's arrow by default; an authored `_knobIcon` still wins.
        get hasKnobIcon() {
            return true;
        }
        get knobIconTexture() {
            return this._knobIcon ?? DefaultArrowIcon;
        }
        setUpEventCallbacks() {
            if (this.addCallbacks) {
                this.onConfirmation.add((0, SceneUtilities_1.createCallbacks)(this.onConfirmationCallbacks));
                this.onReset.add((0, SceneUtilities_1.createCallbacks)(this.onResetCallbacks));
            }
            super.setUpEventCallbacks();
        }
        setState(stateName) {
            super.setState(stateName);
            if (this.customTrackFill) {
                this.updateCustomFillSize();
            }
        }
        updateCustomFillSize() {
            const borderSize = this._visual.borderSize;
            const fillSize = this.customTrackFill.size.uniformScale(1);
            fillSize.y = this.size.y - borderSize * 2;
            fillSize.x = MathUtils.lerp(fillSize.y, this.size.x - borderSize * 2, this.knobValue);
            const xPos = MathUtils.lerp((this.size.x - borderSize * 2) * -0.5 + fillSize.y * 0.5, 0, this.knobValue);
            // Z from Slider's getter, not a local constant: customTrackFill IS this slider's
            // fill, and an override of trackFillZOffset must move it together with the
            // chrome stacked above it (see Slider.updateFillSize).
            this.customFillObject.getTransform().setLocalPosition(new vec3(xPos, 0, this.trackFillZOffset));
            this.customTrackFill.cornerRadius = fillSize.y * this.cornerRadiusFactor;
            this.customTrackFill.size = fillSize;
            // Progress-driven sweep: faint hint -> full palette as the knob travels.
            // Only the opacity moves — the stops were written once at setup, so
            // this is a single uniform write rather than a per-frame gradient
            // rebuild (four HSV round-trips + a full stop re-upload). The fill's
            // leading edge always rides under the knob (verified: fillRight -
            // knobLeft = h + v*(knobW - h) > 0 and fillRight <= knobRight for all
            // v), where the opaque knobBacker masks it to the knob's silhouette —
            // so the gradient emerges exactly at the knob's edge, and the
            // completion fade reveals the already-full-width fill.
            this.customTrackFill.opacity = MathUtils.lerp(this._fillOpacity.idle, this._fillOpacity.full, this.knobValue);
        }
        onInteractableDragEnd(dragEvent) {
            super.onInteractableDragEnd(dragEvent);
            if (this.currentValue < this._confirmationThreshold) {
                this.updateCurrentValue(0, true);
                this.setState(this.restingStateName);
            }
            else {
                this.interactable.enabled = false;
                this.updateCurrentValue(1, true);
                this.setState(Element_1.StateName.toggledDefault);
                // Fade only once the knob has settled at the end of the track —
                // fading mid-travel reads as a muddy half-transparent knob sliding
                // to its resting spot.
                this.fadeOutKnobWhenSettled();
                // Invoke external callbacks LAST: onConfirmation is synchronous, and a
                // listener may call reset() to reuse the control — reset() cancels the
                // fade and clears the settle listener, so nothing here re-arms after it.
                this.onConfirmationEvent.invoke();
            }
        }
        // Knob opacity spans both knob flavors: the prism composes an external
        // multiplier (its material has no opacityFactor), the RR knob writes
        // mainPass directly. The knob's backer and its `_knobIcon` content fade in
        // step.
        //
        // LIMITATION: this only covers renderables this component owns. Content a
        // consumer parents onto `knobVisual.sceneObject` itself does NOT fade — it
        // stays fully opaque through the completion fade and then disappears with
        // the knob object. Consumers that attach their own knob content and want it
        // to fade should drive it themselves (e.g. a VisibilityGroup over their
        // subtree, `Utility/VisibilityGroup`) off `onConfirmation`.
        setKnobOpacity(value) {
            this._knobOpacity = value;
            if (this._knobVisual instanceof BeveledPrismVisual_1.BeveledPrismVisual) {
                this._knobVisual.opacity = value;
            }
            else {
                this._knobVisual.renderMeshVisual.mainPass.opacityFactor = value;
            }
            if (this.knobBacker) {
                this.knobBacker.opacity = value;
            }
            this.setKnobIconOpacity(value);
        }
        clearKnobSettleListener() {
            this.knobSettleUnsubscribe?.();
            this.knobSettleUnsubscribe = null;
        }
        fadeOutKnobWhenSettled() {
            this.clearKnobSettleListener();
            if (this.knobValue >= KNOB_SETTLED_VALUE) {
                this.fadeOutKnob();
                return;
            }
            this.knobSettleUnsubscribe = this.onKnobMoved.add((value) => {
                if (value >= KNOB_SETTLED_VALUE) {
                    this.clearKnobSettleListener();
                    this.fadeOutKnob();
                }
            });
        }
        fadeOutKnob() {
            this.knobFadeCancel.cancel();
            const startOpacity = this._knobOpacity;
            (0, animate_1.default)({
                cancelSet: this.knobFadeCancel,
                duration: KNOB_FADE_DURATION * Math.abs(startOpacity),
                update: (t) => {
                    // The backer fades with the knob, revealing the (already full-width)
                    // gradient fill underneath.
                    this.setKnobOpacity(MathUtils.lerp(startOpacity, 0, t));
                },
                ended: () => {
                    this.setKnobObjectsEnabled(false);
                }
            });
        }
        /**
         * Reset the confirmation slider to its initial state.
         *
         * Runs as a programmatic write: listeners it fires, {@link onReset}
         * included, read {@link isDragging} as false, even mid-drag.
         */
        reset() {
            this.runProgrammaticWrite(() => {
                if (this._initialized) {
                    this.interactable.enabled = true;
                    this.clearKnobSettleListener();
                    this.knobFadeCancel.cancel();
                    this.setKnobObjectsEnabled(true);
                    this.setKnobOpacity(1);
                    this.setState(this.restingStateName);
                }
                this.updateCurrentValue(0, false);
                this.onResetEvent.invoke();
            });
        }
        release() {
            // The fade tween runs on IK's global animation manager and the
            // settle listener holds a knob reference — cancel them all before the
            // base tears down and nulls the visuals, or the next animation frame
            // dereferences a destroyed knob.
            this.clearKnobSettleListener();
            this.knobFadeCancel.cancel();
            super.release();
        }
        enableManagedComponents() {
            for (const { component, disabledWhenInactive } of this.managedComponents) {
                if (!isNull(component) && component) {
                    if (component === this.interactable) {
                        // The interactable also depends on runtime progress, beyond the
                        // inactive flag — the one rule that can't be expressed declaratively.
                        component.enabled = !this.inactive && this.currentValue < this._confirmationThreshold;
                    }
                    else {
                        component.enabled = !(this.inactive && disabledWhenInactive);
                    }
                }
            }
        }
    };
    __setFunctionName(_classThis, "ConfirmationSlider");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ConfirmationSlider = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ConfirmationSlider = _classThis;
})();
exports.ConfirmationSlider = ConfirmationSlider;
//# sourceMappingURL=ConfirmationSlider.js.map