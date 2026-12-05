"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoundedRectangleVisual = void 0;
exports.applyVisualCornerRadius = applyVisualCornerRadius;
const color_1 = require("InteractionKit.lspkg/Utils/color");
const MotionChannels = require("Motion.lspkg/Channels");
const Eases_1 = require("Motion.lspkg/Eases");
const Motion_1 = require("Motion.lspkg/Motion");
const Element_1 = require("../../Components/Element");
const StateMotion_1 = require("../../Motion/StateMotion");
const UIKitUtilities_1 = require("../../Utility/UIKitUtilities");
const Visual_1 = require("../Visual");
const BaseRoundedRectangle_1 = require("./BaseRoundedRectangle");
const RoundedRectangleTypes_1 = require("./RoundedRectangleTypes");
// Border-thickness changes tween on their own (snappier) duration rather than
// the shared state fade, so size pops feel quick without speeding up colors.
const BORDER_SIZE_FADE_DURATION = 0.15;
const BACKGROUND_GRADIENT_PARAMETERS = {
    default: {
        enabled: true,
        type: "Rectangle",
        stop0: { enabled: true, percent: 0, color: Visual_1.COLORS.darkGray },
        stop1: { enabled: true, percent: 0.5, color: Visual_1.COLORS.darkGray },
        stop2: { enabled: true, percent: 0.95, color: Visual_1.COLORS.darkGray },
        stop3: { enabled: true, percent: 0.99, color: Visual_1.COLORS.darkGray }
    },
    hovered: {
        enabled: true,
        type: "Rectangle",
        stop0: { enabled: true, percent: 0, color: Visual_1.COLORS.darkGray },
        stop1: { enabled: true, percent: 0.5, color: Visual_1.COLORS.darkGray },
        stop2: { enabled: true, percent: 0.95, color: Visual_1.COLORS.darkGray },
        stop3: { enabled: true, percent: 0.99, color: Visual_1.COLORS.darkGray }
    },
    toggled: {
        enabled: true,
        type: "Rectangle",
        stop0: { enabled: true, percent: -1, color: (0, color_1.withAlpha)(Visual_1.COLORS.brightYellow.uniformScale(0.3), 1) },
        stop1: { enabled: true, percent: -1, color: (0, color_1.withAlpha)(Visual_1.COLORS.brightYellow.uniformScale(0.3), 1) },
        stop2: { enabled: true, percent: -1, color: (0, color_1.withAlpha)(Visual_1.COLORS.brightYellow.uniformScale(0.3), 1) },
        stop3: { enabled: true, percent: 3, color: (0, color_1.withAlpha)(Visual_1.COLORS.brightYellow.uniformScale(0.9), 1) }
    }
};
const BORDER_GRADIENT_PARAMETERS = {
    default: {
        enabled: true,
        start: new vec2(-1, 0),
        end: new vec2(1, 0),
        stop0: { enabled: true, percent: 0, color: Visual_1.COLORS.lightGray },
        stop1: { enabled: true, percent: 0.5, color: (0, color_1.withAlpha)(Visual_1.COLORS.lightGray.uniformScale(0.66), 1) },
        stop2: { enabled: true, percent: 1, color: Visual_1.COLORS.lightGray }
    },
    hovered: {
        enabled: true,
        start: new vec2(-1, 0),
        end: new vec2(1, 0),
        stop0: { enabled: true, percent: 0, color: (0, color_1.withAlpha)(Visual_1.COLORS.brightYellow.uniformScale(0.9), 1) },
        stop1: { enabled: true, percent: 0.5, color: (0, color_1.withAlpha)(Visual_1.COLORS.brightYellow.uniformScale(0.66), 1) },
        stop2: { enabled: true, percent: 1, color: (0, color_1.withAlpha)(Visual_1.COLORS.brightYellow.uniformScale(0.9), 1) }
    },
    toggled: {
        enabled: true,
        start: new vec2(-1, 0),
        end: new vec2(1, 0),
        stop0: { enabled: true, percent: 0, color: Visual_1.COLORS.brightYellow },
        stop1: { enabled: true, percent: 0.5, color: Visual_1.COLORS.brightYellow },
        stop2: { enabled: true, percent: 1, color: Visual_1.COLORS.brightYellow }
    },
    toggledHovered: {
        enabled: true,
        start: new vec2(-1, 0),
        end: new vec2(1, 0),
        stop0: { enabled: true, percent: 0, color: (0, color_1.withAlpha)(Visual_1.COLORS.brightYellow.uniformScale(0.9), 1) },
        stop1: { enabled: true, percent: 0.5, color: (0, color_1.withAlpha)(Visual_1.COLORS.brightYellow.uniformScale(0.66), 1) },
        stop2: { enabled: true, percent: 1, color: (0, color_1.withAlpha)(Visual_1.COLORS.brightYellow.uniformScale(0.9), 1) }
    }
};
/**
 * The `RoundedRectangleVisual` class represents a visual component that renders a rounded rectangle
 * with customizable properties such as border, gradients, and colors. It extends the base `Visual` class
 * and provides additional functionality specific to rounded rectangles.
 *
 * @extends Visual
 */
class RoundedRectangleVisual extends Visual_1.Visual {
    get visualStates() {
        return this._roundedRectangleVisualStates;
    }
    get needsVisualStateUpdate() {
        return super.needsVisualStateUpdate;
    }
    set needsVisualStateUpdate(value) {
        super.needsVisualStateUpdate = value;
        if (value) {
            // RRV owns no ScriptComponent host, so Visual's LateUpdateEvent batching is inert here -
            // drain visual-state updates synchronously (converges in one pass; the i < 4 cap is defensive).
            this.flushVisualStateUpdateNow();
        }
    }
    flushVisualStateUpdateNow() {
        if (!this.initialized || this._syncVisualStateUpdateInProgress) {
            return;
        }
        this._syncVisualStateUpdateInProgress = true;
        try {
            for (let i = 0; i < 4 && super.needsVisualStateUpdate; i++) {
                super.needsVisualStateUpdate = false;
                this.updateVisualStates();
            }
        }
        finally {
            this._syncVisualStateUpdateInProgress = false;
        }
    }
    /**
     * Controls the opacity of this visual.
     */
    get opacity() {
        return this.roundedRectangle.opacity;
    }
    /**
     * @param opacity - Opacity value in the range [0, 1].
     * @see opacity
     */
    set opacity(opacity) {
        this.roundedRectangle.opacity = opacity;
    }
    set transparencyEnabled(transparencyEnabled) {
        this.roundedRectangle.blendMode = transparencyEnabled ? RoundedRectangleTypes_1.RoundedRectBlendMode.Normal : RoundedRectangleTypes_1.RoundedRectBlendMode.Disabled;
    }
    /**
     * Whether the material variant ladder may swap this visual's material.
     * Disable BEFORE overriding renderMeshVisual.mainMaterial with a bespoke
     * shader, or a later state change would swap the override away.
     */
    get materialVariantsEnabled() {
        return this.roundedRectangle.materialVariantsEnabled;
    }
    set materialVariantsEnabled(enabled) {
        this.roundedRectangle.materialVariantsEnabled = enabled;
    }
    get transparencyEnabled() {
        return this.roundedRectangle.blendMode == RoundedRectangleTypes_1.RoundedRectBlendMode.Normal;
    }
    /**
     * Gets the size of the RoundedRectangleVisual.
     *
     * @returns A `vec3` representing the dimensions of the RoundedRectangleVisual.
     */
    get size() {
        return super.size;
    }
    /**
     * Sets the size of the RoundedRectangleVisual, propagating it to the underlying shape.
     *
     * @param size - A `vec3` object representing the dimensions of the RoundedRectangleVisual.
     */
    set size(size) {
        if (size === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this.size, size)) {
            return;
        }
        super.size = size;
        if (this.initialized) {
            this.roundedRectangle.size = new vec2(size.x, size.y);
        }
    }
    /**
     * Gets the `RenderMeshVisual` associated with the rounded rectangle.
     *
     * @returns {RenderMeshVisual} The visual representation of the rounded rectangle's mesh.
     */
    get renderMeshVisual() {
        return this._renderMeshVisual;
    }
    /**
     * Skips the draw while every fill and border color is fully transparent, for example an idle
     * Ghost button. On by default. Turn off for a transparent visual that must still write depth.
     */
    get cullWhenTransparent() {
        return this.roundedRectangle.cullWhenTransparent;
    }
    set cullWhenTransparent(value) {
        this.roundedRectangle.cullWhenTransparent = value;
    }
    /**
     * Also skips the draw at opacity 0. Only for owners that drive this visual's opacity
     * themselves; off by default because VisibilityGroup writes the pass opacity directly.
     */
    get cullIncludesOpacity() {
        return this.roundedRectangle.cullIncludesOpacity;
    }
    set cullIncludesOpacity(value) {
        this.roundedRectangle.cullIncludesOpacity = value;
    }
    /**
     * Retrieves the base color of the rounded rectangle visual.
     *
     * @returns {vec4} The background color of the rounded rectangle as a `vec4` value.
     */
    get baseColor() {
        return this.roundedRectangle.backgroundColor;
    }
    /**
     * Indicates whether the rounded rectangle visual has a border.
     *
     * @returns `true` if the visual has a border; otherwise, `false`.
     */
    get hasBorder() {
        return this._hasBorder;
    }
    /**
     * Gets the size of the border for the rounded rectangle.
     *
     * @returns The border size as a number.
     */
    get borderSize() {
        return this.roundedRectangle.borderSize;
    }
    /**
     * Sets the border thickness (centimeters in local space). Note the border
     * only renders while it is enabled, and disabling the border forces the
     * size back to 0 — so when enabling transiently (e.g. via
     * applyBorderGradientNow on a borderless style), set the size AFTER.
     */
    set borderSize(borderSize) {
        this.roundedRectangle.borderSize = borderSize;
    }
    /**
     * Updates the visual state of the RoundedRectangleVisual component.
     *
     * This method overrides the base `setState` method to apply visual updates
     * specific to the RoundedRectangleVisual, such as gradients and border colors.
     *
     * @param stateName - The new state to apply, represented as a `stateName` object.
     */
    setState(stateName) {
        if (this._state === this.visualStates.get(stateName)) {
            return;
        }
        super.setState(stateName);
        if (this.initialized) {
            this.applyRoundedRectangleState();
        }
    }
    applyInitialVisualState() {
        if (!this._state) {
            return false;
        }
        // Push the resolved first state onto the shape through the same appliers as a state
        // change (base color/scale/position + fill/border). The shape is not yet initialized,
        // so its setters write backing fields without touching mainPass; initialize() then
        // paints the full themed state once via configureMesh — a single paint, no throwaway
        // default paint. prevState is null here, so the update* helpers snap instead of
        // animating — no fade-in on creation.
        this.applyCurrentVisualState();
        this.applyRoundedRectangleState();
        this.roundedRectangle.initialize();
        this.roundedRectangle.updateSize(new vec2(this.size.x, this.size.y));
        if (this.visualArgs.transparent === true) {
            this.renderMeshVisual.mainPass.colorMask = new vec4b(true, true, true, true);
        }
        return true;
    }
    applyRoundedRectangleState(includeBaseColor = false, forceRestoreBaseGradient = false, forceRestoreBorderGradient = false) {
        const state = this._state;
        if (!state) {
            return;
        }
        const shouldApplyBase = !this.baseTransientGradientOverrideActive && (this.shouldColorChange || includeBaseColor);
        if (shouldApplyBase) {
            // RoundedRectangle.baseType setter self-guards undefined.
            this.baseType = state.baseType;
            if (includeBaseColor && state.baseColor !== undefined) {
                this.updateColors(state.baseColor);
            }
            if (state.baseGradient !== undefined) {
                if (forceRestoreBaseGradient) {
                    this.forceRestoreBaseGradient(state.baseGradient);
                }
                else {
                    this.updateGradient(state.baseGradient);
                }
            }
            this.updateBaseTexture(state.baseTexture);
        }
        if (!this.borderTransientGradientOverrideActive) {
            this.updateHasBorder(state.hasBorder);
            if (state.borderType !== undefined) {
                this.isBorderGradient = state.borderType === "Gradient";
            }
            this.updateBorderColors(state.borderColor);
            if (state.borderGradient !== undefined) {
                if (forceRestoreBorderGradient) {
                    this.forceRestoreBorderGradient(state.borderGradient);
                }
                else {
                    this.updateBorderGradient(state.borderGradient);
                }
            }
            this.updateBorderSize(state.borderSize);
        }
    }
    /**
     * Constructs a new instance of the `RoundedRectangleVisual` class.
     *
     * @param sceneObject - The parent `SceneObject` to which this visual will be attached.
     */
    constructor(args) {
        super(args);
        // Per-state styling grouped into one object (was 56 separate fields) to keep the
        // instance's own-property count low. Pure storage relocation: every accessor below
        // reads/writes through this, render output unchanged. The uniform slot shape keeps
        // the object shape stable. Defaults transcribed 1:1 from the previous field
        // initializers.
        this._rrStates = {
            default: {
                baseType: "Color",
                gradient: BACKGROUND_GRADIENT_PARAMETERS.default,
                texture: null,
                hasBorder: false,
                borderType: "Gradient",
                borderSize: 0.1,
                borderColor: Visual_1.COLORS.lightGray,
                borderGradient: BORDER_GRADIENT_PARAMETERS.default
            },
            hovered: {
                baseType: "Color",
                gradient: BACKGROUND_GRADIENT_PARAMETERS.default,
                texture: null,
                hasBorder: false,
                borderType: "Gradient",
                borderSize: 0.1,
                borderColor: Visual_1.COLORS.brightYellow,
                borderGradient: BORDER_GRADIENT_PARAMETERS.hovered
            },
            triggered: {
                baseType: "Color",
                gradient: BACKGROUND_GRADIENT_PARAMETERS.toggled,
                texture: null,
                hasBorder: false,
                borderType: "Gradient",
                borderSize: 0.1,
                borderColor: Visual_1.COLORS.brightYellow,
                borderGradient: BORDER_GRADIENT_PARAMETERS.toggled
            },
            inactive: {
                baseType: "Color",
                gradient: BACKGROUND_GRADIENT_PARAMETERS.default,
                texture: null,
                hasBorder: false,
                borderType: "Gradient",
                borderSize: 0.1,
                borderColor: Visual_1.INACTIVE_COLOR,
                borderGradient: BORDER_GRADIENT_PARAMETERS.default
            },
            toggledDefault: {
                baseType: "Color",
                gradient: BACKGROUND_GRADIENT_PARAMETERS.default,
                texture: null,
                hasBorder: false,
                borderType: "Gradient",
                borderSize: 0.1,
                borderColor: Visual_1.COLORS.brightYellow,
                borderGradient: BORDER_GRADIENT_PARAMETERS.toggled
            },
            toggledHovered: {
                baseType: "Color",
                gradient: BACKGROUND_GRADIENT_PARAMETERS.default,
                texture: null,
                hasBorder: false,
                borderType: "Gradient",
                borderSize: 0.1,
                borderColor: Visual_1.COLORS.brightYellow,
                borderGradient: BORDER_GRADIENT_PARAMETERS.toggledHovered
            },
            toggledTriggered: {
                baseType: "Color",
                gradient: BACKGROUND_GRADIENT_PARAMETERS.toggled,
                texture: null,
                hasBorder: false,
                borderType: "Gradient",
                borderSize: 0.1,
                borderColor: Visual_1.COLORS.brightYellow,
                borderGradient: BORDER_GRADIENT_PARAMETERS.toggled
            }
        };
        // Gradient state transitions ride a scalar progress channel — gradients
        // aren't an AnimatableValue, so Motion owns the clock and interruption
        // while the write lerps the captured endpoints. Ratio-scaled durations
        // preserve the legacy mid-flight-replay compensation.
        this._gradientTransition = null;
        this._borderGradientTransition = null;
        this._gradientProgress = 1;
        this._gradientChannel = MotionChannels.custom("rr.gradient", () => ({
            read: () => this._gradientProgress,
            write: (t) => {
                this._gradientProgress = t;
                const transition = this._gradientTransition;
                if (transition === null) {
                    return;
                }
                this.currentGradient = RoundedRectangleTypes_1.GradientParameters.lerp(transition.from, transition.to, t);
                this.roundedRectangle.setBackgroundGradient(this.currentGradient);
            }
        }));
        this._borderGradientProgress = 1;
        this._borderGradientChannel = MotionChannels.custom("rr.borderGradient", () => ({
            read: () => this._borderGradientProgress,
            write: (t) => {
                this._borderGradientProgress = t;
                const transition = this._borderGradientTransition;
                if (transition === null) {
                    return;
                }
                this.currentBorderGradient = RoundedRectangleTypes_1.GradientParameters.lerp(transition.from, transition.to, t);
                this.roundedRectangle.setBorderGradient(this.currentBorderGradient);
            }
        }));
        // Scalar progress channel so the write can use colorLerp (shortest-path
        // HSV, the legacy behavior, and the same metric colorDistance scales the
        // duration by) — Motion's built-in vec4 lerp is component-wise RGB.
        this._borderColorTransition = null;
        this._borderColorProgress = 1;
        this._borderColorChannel = MotionChannels.custom("rr.borderColor", () => ({
            read: () => this._borderColorProgress,
            write: (t) => {
                this._borderColorProgress = t;
                const transition = this._borderColorTransition;
                if (transition === null) {
                    return;
                }
                this.roundedRectangle.borderColor = (0, UIKitUtilities_1.colorLerp)(transition.from, transition.to, t);
            }
        }));
        this._borderSizeChannel = MotionChannels.custom("rr.borderSize", () => ({
            read: () => this.roundedRectangle.borderSize,
            write: (value) => {
                this.roundedRectangle.borderSize = value;
            }
        }));
        this.currentGradient = this.defaultGradient;
        this.baseTransientGradientOverrideActive = false;
        this.baseTransientGradientPositionsCaptured = false;
        this.baseTransientGradientStartPosition = new vec2(0, 0);
        this.baseTransientGradientEndPosition = new vec2(0, 0);
        this._hasBorder = false;
        this.currentBorderGradient = this.borderDefaultGradient;
        this.borderTransientGradientOverrideActive = false;
        this.borderTransientGradientPositionsCaptured = false;
        this.borderTransientGradientStartPosition = new vec2(0, 0);
        this.borderTransientGradientEndPosition = new vec2(0, 0);
        this._syncVisualStateUpdateInProgress = false;
        this._roundedRectangleVisualStates = new Map();
        this._state = undefined;
        this.prevState = undefined;
        this._sceneObject = args.sceneObject;
        this._transform = this._sceneObject.getTransform();
        this._renderMeshVisual = this._sceneObject.createComponent("RenderMeshVisual");
        this.managedComponents.push(this._renderMeshVisual);
        const material = BaseRoundedRectangle_1.BaseRoundedRectangle.cloneMaterialAsset();
        this._baseRoundedRectangle = new BaseRoundedRectangle_1.BaseRoundedRectangle(this._renderMeshVisual, material, (0, RoundedRectangleTypes_1.createDefaultRoundedRectangleConfig)(new vec2(this.size.x, this.size.y), RoundedRectangleTypes_1.RoundedRectBlendMode.Disabled));
        // Element visuals rest fully transparent often (idle Ghost, unchecked toggle layers); skip those draws.
        this._baseRoundedRectangle.cullWhenTransparent = true;
        // roundedRectangle.initialize() is deferred to applyInitialVisualState(): the resolved
        // theme state is pushed onto the base as plain fields first (its setters are no-ops on
        // mainPass until initialized), so Base.initialize() paints the themed state in a single pass
        // instead of painting defaults here and overwriting them once the theme resolves.
        // size/blendMode set backing fields now; configureMesh reads them on initialize().
        this.roundedRectangle.size = new vec2(this.size.x, this.size.y);
        this.transparencyEnabled = args.transparent === true;
        this.initialize();
    }
    destroy() {
        this.clearTransientGradientOverrides();
        this.cancelAnimations();
        this.roundedRectangle.dispose();
        super.destroy();
    }
    /**
     * Cancels any in-flight gradient and border color/gradient animations.
     */
    cancelAnimations() {
        Motion_1.Motion.killTweensOf(this, "rr.gradient");
        Motion_1.Motion.killTweensOf(this, "rr.borderColor");
        Motion_1.Motion.killTweensOf(this, "rr.borderGradient");
        Motion_1.Motion.killTweensOf(this, "rr.borderSize");
        super.cancelAnimations();
    }
    clearTransientGradientOverrides() {
        this.baseTransientGradientOverrideActive = false;
        this.borderTransientGradientOverrideActive = false;
        this.baseTransientGradientPositionsCaptured = false;
        this.borderTransientGradientPositionsCaptured = false;
    }
    copyVec2(from, to) {
        to.x = from.x;
        to.y = from.y;
    }
    cloneVec2(value) {
        return new vec2(value.x, value.y);
    }
    captureBaseTransientGradientPositions() {
        const start = this.roundedRectangle.gradientStartPosition;
        const end = this.roundedRectangle.gradientEndPosition;
        if (start === undefined || end === undefined) {
            this.baseTransientGradientPositionsCaptured = false;
            return;
        }
        this.copyVec2(start, this.baseTransientGradientStartPosition);
        this.copyVec2(end, this.baseTransientGradientEndPosition);
        this.baseTransientGradientPositionsCaptured = true;
    }
    captureBorderTransientGradientPositions() {
        const start = this.roundedRectangle.borderGradientStartPosition;
        const end = this.roundedRectangle.borderGradientEndPosition;
        if (start === undefined || end === undefined) {
            this.borderTransientGradientPositionsCaptured = false;
            return;
        }
        this.copyVec2(start, this.borderTransientGradientStartPosition);
        this.copyVec2(end, this.borderTransientGradientEndPosition);
        this.borderTransientGradientPositionsCaptured = true;
    }
    restoreBaseTransientGradientPositions() {
        if (!this.baseTransientGradientPositionsCaptured) {
            return;
        }
        const start = this.cloneVec2(this.baseTransientGradientStartPosition);
        const end = this.cloneVec2(this.baseTransientGradientEndPosition);
        this.roundedRectangle.setBackgroundGradientPositions(start, end);
        this.currentGradient = {
            ...this.currentGradient,
            start,
            end
        };
        this.baseTransientGradientPositionsCaptured = false;
    }
    restoreBorderTransientGradientPositions() {
        if (!this.borderTransientGradientPositionsCaptured) {
            return;
        }
        const start = this.cloneVec2(this.borderTransientGradientStartPosition);
        const end = this.cloneVec2(this.borderTransientGradientEndPosition);
        this.roundedRectangle.setBorderGradientPositions(start, end);
        this.currentBorderGradient = {
            ...this.currentBorderGradient,
            start,
            end
        };
        this.borderTransientGradientPositionsCaptured = false;
    }
    set baseColor(value) {
        this.roundedRectangle.backgroundColor = value;
    }
    applyBaseColorNow(color) {
        if (color === undefined) {
            return;
        }
        this._states.default.color = color;
        this.baseColor = color;
    }
    updateColors(meshColor) {
        if (this.baseType !== "Color") {
            return;
        }
        super.updateColors(meshColor);
    }
    /****  Rounded Rectangle explicit  ******************/
    /**
     * Gets the corner radius of the rounded rectangle.
     *
     * @returns The current corner radius of the rounded rectangle in pixels.
     */
    get cornerRadius() {
        return this.roundedRectangle.cornerRadius;
    }
    /**
     * Sets the corner radius of the rounded rectangle.
     *
     * @param cornerRadius - The radius of the corners in pixels.
     */
    set cornerRadius(cornerRadius) {
        if (cornerRadius === undefined) {
            return;
        }
        this.roundedRectangle.cornerRadius = cornerRadius;
    }
    /**
     * The background fill mode: "Color", "Gradient", or "Texture".
     */
    get baseType() {
        return this.roundedRectangle.baseType;
    }
    /**
     * Sets the background fill mode.
     *
     * @param baseType - "Color" (solid), "Gradient", or "Texture".
     */
    set baseType(baseType) {
        if (baseType === undefined) {
            return;
        }
        this.roundedRectangle.baseType = baseType;
    }
    /**
     * Gets the default gradient parameters for the visual.
     *
     * @returns The default gradient parameters.
     */
    get defaultGradient() {
        return this._rrStates.default.gradient;
    }
    /**
     * Sets the default gradient parameters for the visual and initializes the visual states.
     *
     * @param gradient - The gradient parameters to be set as the default.
     */
    set defaultGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.default.gradient, gradient)) {
            return;
        }
        this._rrStates.default.gradient = gradient;
        if (!this.shouldColorChange && this.baseType === "Gradient") {
            this.roundedRectangle.setBackgroundGradient(gradient);
        }
        else if (this.shouldColorChange) {
            if (this.initialized) {
                this.needsVisualStateUpdate = true;
            }
        }
    }
    /**
     * Gets the hovered gradient parameters for the visual.
     *
     * @returns The hovered gradient parameters.
     */
    get hoveredGradient() {
        return this._rrStates.hovered.gradient;
    }
    /**
     * Sets the hovered gradient parameters for the visual and initializes the visual states.
     *
     * @param hoveredGradient - The gradient parameters to be set for the hovered state.
     */
    set hoveredGradient(hoveredGradient) {
        if (hoveredGradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.hovered.gradient, hoveredGradient)) {
            return;
        }
        this._rrStates.hovered.gradient = hoveredGradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the triggered gradient parameters for the visual.
     *
     * @returns The triggered gradient parameters.
     */
    get triggeredGradient() {
        return this._rrStates.triggered.gradient;
    }
    /**
     * Sets the triggered gradient parameters for the visual and initializes the visual states.
     *
     * @param gradient - The gradient parameters to be set for the triggered state.
     */
    set triggeredGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.triggered.gradient, gradient)) {
            return;
        }
        this._rrStates.triggered.gradient = gradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled default gradient parameters for the visual.
     *
     * @returns The toggled default gradient parameters.
     */
    get toggledDefaultGradient() {
        return this._rrStates.toggledDefault.gradient;
    }
    /**
     * Sets the toggled default gradient parameters for the visual and initializes the visual states.
     *
     * @param gradient - The gradient parameters to be set for the toggled default state.
     */
    set toggledDefaultGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledDefault.gradient, gradient)) {
            return;
        }
        this._rrStates.toggledDefault.gradient = gradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled hovered gradient parameters for the visual.
     *
     * @returns The toggled hovered gradient parameters.
     */
    get toggledHoveredGradient() {
        return this._rrStates.toggledHovered.gradient;
    }
    /**
     * Sets the toggled hovered gradient parameters for the visual and initializes the visual states.
     *
     * @param toggledHoveredGradient - The gradient parameters to be set for the toggled hovered state.
     */
    set toggledHoveredGradient(toggledHoveredGradient) {
        if (toggledHoveredGradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledHovered.gradient, toggledHoveredGradient)) {
            return;
        }
        this._rrStates.toggledHovered.gradient = toggledHoveredGradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled triggered gradient parameters for the visual.
     *
     * @returns The toggled triggered gradient parameters.
     */
    get toggledTriggeredGradient() {
        return this._rrStates.toggledTriggered.gradient;
    }
    /**
     * Sets the toggled triggered gradient parameters for the visual and initializes the visual states.
     *
     * @param gradient - The gradient parameters to be set for the toggled triggered state.
     */
    set toggledTriggeredGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledTriggered.gradient, gradient)) {
            return;
        }
        this._rrStates.toggledTriggered.gradient = gradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the inactive gradient parameters for the visual.
     *
     * @returns The inactive gradient parameters.
     */
    get inactiveGradient() {
        return this._rrStates.inactive.gradient;
    }
    /**
     * Sets the inactive gradient parameters for the visual and initializes the visual states.
     *
     * @param gradient - The gradient parameters to be set for the inactive state.
     */
    set inactiveGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.inactive.gradient, gradient)) {
            return;
        }
        this._rrStates.inactive.gradient = gradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Sets the gradient start and end positions for the base of the rounded rectangle.
     *
     * @param gradientStartPosition - A 2D vector representing the starting position of the gradient.
     * @param gradientEndPosition - A 2D vector representing the ending position of the gradient.
     */
    setBaseGradientPositions(gradientStartPosition, gradientEndPosition) {
        this.currentGradient = {
            ...this.currentGradient,
            start: gradientStartPosition,
            end: gradientEndPosition
        };
        this.roundedRectangle.setBackgroundGradientPositions(gradientStartPosition, gradientEndPosition);
    }
    /**
     * Applies a background gradient immediately, bypassing state-transition animation.
     * The transient override remains active until refreshRoundedRectangleState() or destroy().
     * Gradient positions are restored to their pre-override values on refresh.
     */
    applyBaseGradientNow(gradient) {
        if (gradient === undefined) {
            return;
        }
        if (!this.baseTransientGradientOverrideActive) {
            this.baseTransientGradientOverrideActive = true;
            this.captureBaseTransientGradientPositions();
            Motion_1.Motion.killTweensOf(this, "rr.gradient");
        }
        if (this.baseType !== "Gradient") {
            this.baseType = "Gradient";
        }
        this.currentGradient = gradient;
        this.roundedRectangle.setBackgroundGradient(gradient);
    }
    /**
     * Gets the default texture for the rounded rectangle.
     *
     * @returns The default texture as a `Texture` value.
     */
    get defaultTexture() {
        return this._rrStates.default.texture;
    }
    /**
     * Sets the default texture for the rounded rectangle.
     *
     * @param texture - The texture to be set for the default state.
     */
    set defaultTexture(texture) {
        if (texture === undefined) {
            return;
        }
        if (this._rrStates.default.texture?.isSame(texture)) {
            return;
        }
        this._rrStates.default.texture = texture;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the hovered texture for the rounded rectangle.
     *
     * @returns The hovered texture as a `Texture` value.
     */
    get hoveredTexture() {
        return this._rrStates.hovered.texture;
    }
    /**
     * Sets the hovered texture for the rounded rectangle.
     *
     * @param hoveredTexture - The texture to be set for the hovered state.
     */
    set hoveredTexture(hoveredTexture) {
        if (hoveredTexture === undefined) {
            return;
        }
        if (this._rrStates.hovered.texture?.isSame(hoveredTexture)) {
            return;
        }
        this._rrStates.hovered.texture = hoveredTexture;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the triggered texture for the rounded rectangle.
     *
     * @returns The triggered texture as a `Texture` value.
     */
    get triggeredTexture() {
        return this._rrStates.triggered.texture;
    }
    /**
     * Sets the triggered texture for the rounded rectangle.
     *
     * @param texture - The texture to be set for the triggered state.
     */
    set triggeredTexture(texture) {
        if (texture === undefined) {
            return;
        }
        if (this._rrStates.triggered.texture?.isSame(texture)) {
            return;
        }
        this._rrStates.triggered.texture = texture;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the inactive texture for the rounded rectangle.
     *
     * @returns The inactive texture as a `Texture` value.
     */
    get inactiveTexture() {
        return this._rrStates.inactive.texture;
    }
    /**
     * Sets the inactive texture for the rounded rectangle.
     *
     * @param texture - The texture to be set for the inactive state.
     */
    set inactiveTexture(texture) {
        if (texture === undefined) {
            return;
        }
        if (this._rrStates.inactive.texture?.isSame(texture)) {
            return;
        }
        this._rrStates.inactive.texture = texture;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled default texture for the rounded rectangle.
     *
     * @returns The toggled default texture as a `Texture` value.
     */
    get toggledDefaultTexture() {
        return this._rrStates.toggledDefault.texture;
    }
    /**
     * Sets the toggled default texture for the rounded rectangle.
     *
     * @param texture - The texture to be set for the toggled default state.
     */
    set toggledDefaultTexture(texture) {
        if (texture === undefined) {
            return;
        }
        if (this._rrStates.toggledDefault.texture?.isSame(texture)) {
            return;
        }
        this._rrStates.toggledDefault.texture = texture;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled hovered texture for the rounded rectangle.
     *
     * @returns The toggled hovered texture as a `Texture` value.
     */
    get toggledHoveredTexture() {
        return this._rrStates.toggledHovered.texture;
    }
    /**
     * Sets the toggled hovered texture for the rounded rectangle.
     *
     * @param toggledHoveredTexture - The texture to be set for the toggled hovered state.
     */
    set toggledHoveredTexture(toggledHoveredTexture) {
        if (toggledHoveredTexture === undefined) {
            return;
        }
        if (this._rrStates.toggledHovered.texture?.isSame(toggledHoveredTexture)) {
            return;
        }
        this._rrStates.toggledHovered.texture = toggledHoveredTexture;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled triggered texture for the rounded rectangle.
     *
     * @returns The toggled triggered texture as a `Texture` value.
     */
    get toggledTriggeredTexture() {
        return this._rrStates.toggledTriggered.texture;
    }
    /**
     * Sets the toggled triggered texture for the rounded rectangle.
     *
     * @param texture - The texture to be set for the toggled triggered state.
     */
    set toggledTriggeredTexture(texture) {
        if (texture === undefined) {
            return;
        }
        if (this._rrStates.toggledTriggered.texture?.isSame(texture)) {
            return;
        }
        this._rrStates.toggledTriggered.texture = texture;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Whether the border uses a gradient (vs a solid color).
     *
     * @returns True if the border type is "Gradient", false otherwise.
     */
    get isBorderGradient() {
        return this.roundedRectangle.borderType === "Gradient";
    }
    /**
     * Sets whether the rounded rectangle uses a gradient for its border.
     *
     * @param gradient - A boolean indicating whether to use a gradient (`true`) or a solid color (`false`) for the border.
     */
    set isBorderGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        this.roundedRectangle.borderType = gradient ? "Gradient" : "Color";
    }
    /**
     * Gets the default color for the border of the rounded rectangle.
     *
     * @returns The default border color as a `vec4` value.
     */
    get borderDefaultColor() {
        return this._rrStates.default.borderColor;
    }
    /**
     * Sets the default color for the border of the rounded rectangle and initializes the visual states.
     *
     * @param color - The default color to be set for the border.
     */
    set borderDefaultColor(color) {
        if (color === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.default.borderColor, color)) {
            return;
        }
        this._rrStates.default.borderColor = color;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the hovered color for the border of the rounded rectangle.
     *
     * @returns The hovered border color as a `vec4` value.
     */
    get borderHoveredColor() {
        return this._rrStates.hovered.borderColor;
    }
    /**
     * Sets the hovered color for the border of the rounded rectangle and initializes the visual states.
     *
     * @param borderHoveredColor - The hovered color to be set for the border.
     */
    set borderHoveredColor(borderHoveredColor) {
        if (borderHoveredColor === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.hovered.borderColor, borderHoveredColor)) {
            return;
        }
        this._rrStates.hovered.borderColor = borderHoveredColor;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the triggered color for the border of the rounded rectangle.
     *
     * @returns The triggered border color as a `vec4` value.
     */
    get borderTriggeredColor() {
        return this._rrStates.triggered.borderColor;
    }
    /**
     * Sets the triggered color for the border of the rounded rectangle and initializes the visual states.
     *
     * @param color - The triggered color to be set for the border.
     */
    set borderTriggeredColor(color) {
        if (color === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.triggered.borderColor, color)) {
            return;
        }
        this._rrStates.triggered.borderColor = color;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the gradient parameters for the toggled default state of the border.
     */
    get borderToggledDefaultGradient() {
        return this._rrStates.toggledDefault.borderGradient;
    }
    /**
     * Sets the gradient parameters for the toggled default state of the border
     */
    set borderToggledDefaultGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledDefault.borderGradient, gradient)) {
            return;
        }
        this._rrStates.toggledDefault.borderGradient = gradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the gradient parameters for the toggled hovered state of the border.
     */
    get borderToggledHoveredGradient() {
        return this._rrStates.toggledHovered.borderGradient;
    }
    /**
     * Sets the gradient parameters for the toggled hovered state of the border and initializes the visual states.
     */
    set borderToggledHoveredGradient(borderToggledHoveredGradient) {
        if (borderToggledHoveredGradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledHovered.borderGradient, borderToggledHoveredGradient)) {
            return;
        }
        this._rrStates.toggledHovered.borderGradient = borderToggledHoveredGradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the gradient parameters for the toggled triggered state of the border.
     */
    get borderToggledTriggeredGradient() {
        return this._rrStates.toggledTriggered.borderGradient;
    }
    /**
     * Sets the gradient parameters for the toggled triggered state of the border and initializes the visual states.
     */
    set borderToggledTriggeredGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledTriggered.borderGradient, gradient)) {
            return;
        }
        this._rrStates.toggledTriggered.borderGradient = gradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the inactive color for the border of the rounded rectangle.
     *
     * @returns The inactive border color as a `vec4` value.
     */
    get borderInactiveColor() {
        return this._rrStates.inactive.borderColor;
    }
    /**
     * Sets the inactive color for the border of the rounded rectangle and initializes the visual states.
     *
     * @param color - The inactive color to be set for the border.
     */
    set borderInactiveColor(color) {
        if (color === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.inactive.borderColor, color)) {
            return;
        }
        this._rrStates.inactive.borderColor = color;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled default color for the border of the rounded rectangle.
     *
     * @returns The toggled default border color as a `vec4` value.
     */
    get borderToggledDefaultColor() {
        return this._rrStates.toggledDefault.borderColor;
    }
    /**
     * Sets the toggled default color for the border of the rounded rectangle and initializes the visual states.
     *
     * @param color - The toggled default color to be set for the border.
     */
    set borderToggledDefaultColor(color) {
        if (color === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledDefault.borderColor, color)) {
            return;
        }
        this._rrStates.toggledDefault.borderColor = color;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled hovered color for the border of the rounded rectangle.
     *
     * @returns The toggled hovered border color as a `vec4` value.
     */
    get borderToggledHoveredColor() {
        return this._rrStates.toggledHovered.borderColor;
    }
    /**
     * Sets the toggled hovered color for the border of the rounded rectangle and initializes the visual states.
     *
     * @param borderToggledHoveredColor - The toggled hovered color to be set for the border.
     */
    set borderToggledHoveredColor(borderToggledHoveredColor) {
        if (borderToggledHoveredColor === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledHovered.borderColor, borderToggledHoveredColor)) {
            return;
        }
        this._rrStates.toggledHovered.borderColor = borderToggledHoveredColor;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled triggered color for the border of the rounded rectangle.
     *
     * @returns The toggled triggered border color as a `vec4` value.
     */
    get borderToggledTriggeredColor() {
        return this._rrStates.toggledTriggered.borderColor;
    }
    /**
     * Sets the toggled triggered color for the border of the rounded rectangle and initializes the visual states.
     *
     * @param color - The toggled triggered color to be set for the border.
     */
    set borderToggledTriggeredColor(color) {
        if (color === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledTriggered.borderColor, color)) {
            return;
        }
        this._rrStates.toggledTriggered.borderColor = color;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the default gradient parameters for the border of the rounded rectangle.
     *
     * @returns The default border gradient parameters.
     */
    get borderDefaultGradient() {
        return this._rrStates.default.borderGradient;
    }
    /**
     * Sets the gradient parameters for the default state of the border and initializes the visual states.
     *
     * @param gradient - The gradient parameters to be set for the default state of the border.
     */
    set borderDefaultGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.default.borderGradient, gradient)) {
            return;
        }
        this._rrStates.default.borderGradient = gradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the gradient parameters for the hovered state of the border.
     *
     * @returns The hovered border gradient parameters.
     */
    get borderHoveredGradient() {
        return this._rrStates.hovered.borderGradient;
    }
    /**
     * Sets the gradient parameters for the hovered state of the border and initializes the visual states.
     *
     * @param borderHoveredGradient - The gradient parameters to be set for the hovered state of the border.
     */
    set borderHoveredGradient(borderHoveredGradient) {
        if (borderHoveredGradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.hovered.borderGradient, borderHoveredGradient)) {
            return;
        }
        this._rrStates.hovered.borderGradient = borderHoveredGradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the gradient parameters for the triggered state of the border.
     *
     * @returns The triggered border gradient parameters.
     */
    get borderTriggeredGradient() {
        return this._rrStates.triggered.borderGradient;
    }
    /**
     * Sets the gradient parameters for the triggered state of the border and initializes the visual states.
     *
     * @param gradient - The gradient parameters to be set for the triggered state of the border.
     */
    set borderTriggeredGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.triggered.borderGradient, gradient)) {
            return;
        }
        this._rrStates.triggered.borderGradient = gradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the gradient parameters for the inactive state of the border.
     *
     * @returns The inactive border gradient parameters.
     */
    get borderInactiveGradient() {
        return this._rrStates.inactive.borderGradient;
    }
    /**
     * Sets the gradient parameters for the inactive state of the border and initializes the visual states.
     *
     * @param gradient - The gradient parameters to be set for the inactive state of the border.
     */
    set borderInactiveGradient(gradient) {
        if (gradient === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.inactive.borderGradient, gradient)) {
            return;
        }
        this._rrStates.inactive.borderGradient = gradient;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Sets the start and end positions for the border gradient of the rounded rectangle.
     *
     * @param gradientStartPosition - A 2D vector representing the starting position of the border gradient.
     * @param gradientEndPosition - A 2D vector representing the ending position of the border gradient.
     */
    setBorderGradientPositions(gradientStartPosition, gradientEndPosition) {
        this.currentBorderGradient = {
            ...this.currentBorderGradient,
            start: gradientStartPosition,
            end: gradientEndPosition
        };
        this.roundedRectangle.setBorderGradientPositions(gradientStartPosition, gradientEndPosition);
    }
    /**
     * Applies a border gradient immediately, bypassing state-transition animation.
     * The transient override remains active until refreshRoundedRectangleState() or destroy().
     * Gradient positions are restored to their pre-override values on refresh.
     */
    applyBorderGradientNow(gradient) {
        if (gradient === undefined) {
            return;
        }
        if (!this.borderTransientGradientOverrideActive) {
            this.borderTransientGradientOverrideActive = true;
            this.captureBorderTransientGradientPositions();
            Motion_1.Motion.killTweensOf(this, "rr.borderGradient");
        }
        if (!this._hasBorder) {
            this.updateHasBorder(true);
        }
        this.currentBorderGradient = gradient;
        this.roundedRectangle.setBorderGradient(gradient);
    }
    /**
     * Gets the base type for the default state.
     *
     * @returns The base type for the default state.
     */
    get defaultBaseType() {
        return this._rrStates.default.baseType;
    }
    /**
     * Sets the base type for the default state and initializes the visual states.
     *
     * @param baseType - The base type to be set for the default state.
     */
    set defaultBaseType(baseType) {
        if (baseType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.default.baseType, baseType)) {
            return;
        }
        this._rrStates.default.baseType = baseType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the base type for the hovered state.
     *
     * @returns The base type for the hovered state.
     */
    get hoveredBaseType() {
        return this._rrStates.hovered.baseType;
    }
    /**
     * Sets the base type for the hovered state and initializes the visual states.
     *
     * @param hoveredBaseType - The base type to be set for the hovered state.
     */
    set hoveredBaseType(hoveredBaseType) {
        if (hoveredBaseType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.hovered.baseType, hoveredBaseType)) {
            return;
        }
        this._rrStates.hovered.baseType = hoveredBaseType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the base type for the triggered state.
     *
     * @returns The base type for the triggered state.
     */
    get triggeredBaseType() {
        return this._rrStates.triggered.baseType;
    }
    /**
     * Sets the base type for the triggered state and initializes the visual states.
     *
     * @param baseType - The base type to be set for the triggered state.
     */
    set triggeredBaseType(baseType) {
        if (baseType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.triggered.baseType, baseType)) {
            return;
        }
        this._rrStates.triggered.baseType = baseType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the base type for the inactive state.
     *
     * @returns The base type for the inactive state.
     */
    get inactiveBaseType() {
        return this._rrStates.inactive.baseType;
    }
    /**
     * Sets the base type for the inactive state and initializes the visual states.
     *
     * @param baseType - The base type to be set for the inactive state.
     */
    set inactiveBaseType(baseType) {
        if (baseType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.inactive.baseType, baseType)) {
            return;
        }
        this._rrStates.inactive.baseType = baseType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the base type for the toggled default state.
     *
     * @returns The base type for the toggled default state.
     */
    get toggledDefaultBaseType() {
        return this._rrStates.toggledDefault.baseType;
    }
    /**
     * Sets the base type for the toggled default state and initializes the visual states.
     *
     * @param baseType - The base type to be set for the toggled default state.
     */
    set toggledDefaultBaseType(baseType) {
        if (baseType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledDefault.baseType, baseType)) {
            return;
        }
        this._rrStates.toggledDefault.baseType = baseType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the base type for the toggled hovered state.
     *
     * @returns The base type for the toggled hovered state.
     */
    get toggledHoveredBaseType() {
        return this._rrStates.toggledHovered.baseType;
    }
    /**
     * Sets the base type for the toggled hovered state and initializes the visual states.
     *
     * @param toggledHoveredBaseType - The base type to be set for the toggled hovered state.
     */
    set toggledHoveredBaseType(toggledHoveredBaseType) {
        if (toggledHoveredBaseType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledHovered.baseType, toggledHoveredBaseType)) {
            return;
        }
        this._rrStates.toggledHovered.baseType = toggledHoveredBaseType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the base type for the toggled triggered state.
     *
     * @returns The base type for the toggled triggered state.
     */
    get toggledTriggeredBaseType() {
        return this._rrStates.toggledTriggered.baseType;
    }
    /**
     * Sets the base type for the toggled triggered state and initializes the visual states.
     *
     * @param baseType - The base type to be set for the toggled triggered state.
     */
    set toggledTriggeredBaseType(baseType) {
        if (baseType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledTriggered.baseType, baseType)) {
            return;
        }
        this._rrStates.toggledTriggered.baseType = baseType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the default state has a border.
     *
     * @returns `true` if the default state has a border; otherwise, `false`.
     */
    get defaultHasBorder() {
        return this._rrStates.default.hasBorder;
    }
    /**
     * Sets whether the default state has a border and initializes the visual states.
     *
     * @param hasBorder - A boolean indicating whether the default state should have a border.
     */
    set defaultHasBorder(hasBorder) {
        if (hasBorder === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.default.hasBorder, hasBorder)) {
            return;
        }
        this._rrStates.default.hasBorder = hasBorder;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the hovered state has a border.
     *
     * @returns `true` if the hovered state has a border; otherwise, `false`.
     */
    get hoveredHasBorder() {
        return this._rrStates.hovered.hasBorder;
    }
    /**
     * Sets whether the hovered state has a border and initializes the visual states.
     *
     * @param hoveredHasBorder - A boolean indicating whether the hovered state should have a border.
     */
    set hoveredHasBorder(hoveredHasBorder) {
        if (hoveredHasBorder === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.hovered.hasBorder, hoveredHasBorder)) {
            return;
        }
        this._rrStates.hovered.hasBorder = hoveredHasBorder;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the triggered state has a border.
     *
     * @returns `true` if the triggered state has a border; otherwise, `false`.
     */
    get triggeredHasBorder() {
        return this._rrStates.triggered.hasBorder;
    }
    /**
     * Sets whether the triggered state has a border and initializes the visual states.
     *
     * @param hasBorder - A boolean indicating whether the triggered state should have a border.
     */
    set triggeredHasBorder(hasBorder) {
        if (hasBorder === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.triggered.hasBorder, hasBorder)) {
            return;
        }
        this._rrStates.triggered.hasBorder = hasBorder;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the inactive state has a border.
     *
     * @returns `true` if the inactive state has a border; otherwise, `false`.
     */
    get inactiveHasBorder() {
        return this._rrStates.inactive.hasBorder;
    }
    /**
     * Sets whether the inactive state has a border and initializes the visual states.
     *
     * @param hasBorder - A boolean indicating whether the inactive state should have a border.
     */
    set inactiveHasBorder(hasBorder) {
        if (hasBorder === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.inactive.hasBorder, hasBorder)) {
            return;
        }
        this._rrStates.inactive.hasBorder = hasBorder;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the toggled default state has a border.
     *
     * @returns `true` if the toggled default state has a border; otherwise, `false`.
     */
    get toggledDefaultHasBorder() {
        return this._rrStates.toggledDefault.hasBorder;
    }
    /**
     * Sets whether the toggled default state has a border and initializes the visual states.
     *
     * @param hasBorder - A boolean indicating whether the toggled default state should have a border.
     */
    set toggledDefaultHasBorder(hasBorder) {
        if (hasBorder === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledDefault.hasBorder, hasBorder)) {
            return;
        }
        this._rrStates.toggledDefault.hasBorder = hasBorder;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the toggled hovered state has a border.
     *
     * @returns `true` if the toggled hovered state has a border; otherwise, `false`.
     */
    get toggledHoveredHasBorder() {
        return this._rrStates.toggledHovered.hasBorder;
    }
    /**
     * Sets whether the toggled hovered state has a border and initializes the visual states.
     *
     * @param toggledHoveredHasBorder - A boolean indicating whether the toggled hovered state should have a border.
     */
    set toggledHoveredHasBorder(toggledHoveredHasBorder) {
        if (toggledHoveredHasBorder === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledHovered.hasBorder, toggledHoveredHasBorder)) {
            return;
        }
        this._rrStates.toggledHovered.hasBorder = toggledHoveredHasBorder;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the toggled triggered state has a border.
     *
     * @returns `true` if the toggled triggered state has a border; otherwise, `false`.
     */
    get toggledTriggeredHasBorder() {
        return this._rrStates.toggledTriggered.hasBorder;
    }
    /**
     * Sets whether the toggled triggered state has a border and initializes the visual states.
     *
     * @param hasBorder - A boolean indicating whether the toggled triggered state should have a border.
     */
    set toggledTriggeredHasBorder(hasBorder) {
        if (hasBorder === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledTriggered.hasBorder, hasBorder)) {
            return;
        }
        this._rrStates.toggledTriggered.hasBorder = hasBorder;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border type for the default state.
     *
     * @returns The border type for the default state.
     */
    get defaultBorderType() {
        return this._rrStates.default.borderType;
    }
    /**
     * Sets the border type for the default state and initializes the visual states.
     *
     * @param borderType - The border type to be set for the default state.
     */
    set defaultBorderType(borderType) {
        if (borderType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.default.borderType, borderType)) {
            return;
        }
        this._rrStates.default.borderType = borderType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border type for the hovered state.
     *
     * @returns The border type for the hovered state.
     */
    get hoveredBorderType() {
        return this._rrStates.hovered.borderType;
    }
    /**
     * Sets the border type for the hovered state and initializes the visual states.
     *
     * @param hoveredBorderType - The border type to be set for the hovered state.
     */
    set hoveredBorderType(hoveredBorderType) {
        if (hoveredBorderType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.hovered.borderType, hoveredBorderType)) {
            return;
        }
        this._rrStates.hovered.borderType = hoveredBorderType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border type for the triggered state.
     *
     * @returns The border type for the triggered state.
     */
    get triggeredBorderType() {
        return this._rrStates.triggered.borderType;
    }
    /**
     * Sets the border type for the triggered state and initializes the visual states.
     *
     * @param borderType - The border type to be set for the triggered state.
     */
    set triggeredBorderType(borderType) {
        if (borderType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.triggered.borderType, borderType)) {
            return;
        }
        this._rrStates.triggered.borderType = borderType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border type for the inactive state.
     *
     * @returns The border type for the inactive state.
     */
    get inactiveBorderType() {
        return this._rrStates.inactive.borderType;
    }
    /**
     * Sets the border type for the inactive state and initializes the visual states.
     *
     * @param borderType - The border type to be set for the inactive state.
     */
    set inactiveBorderType(borderType) {
        if (borderType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.inactive.borderType, borderType)) {
            return;
        }
        this._rrStates.inactive.borderType = borderType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border type for the toggled default state.
     *
     * @returns The border type for the toggled default state.
     */
    get toggledDefaultBorderType() {
        return this._rrStates.toggledDefault.borderType;
    }
    /**
     * Sets the border type for the toggled default state and initializes the visual states.
     *
     * @param borderType - The border type to be set for the toggled default state.
     */
    set toggledDefaultBorderType(borderType) {
        if (borderType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledDefault.borderType, borderType)) {
            return;
        }
        this._rrStates.toggledDefault.borderType = borderType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border type for the toggled hovered state.
     *
     * @returns The border type for the toggled hovered state.
     */
    get toggledHoveredBorderType() {
        return this._rrStates.toggledHovered.borderType;
    }
    /**
     * Sets the border type for the toggled hovered state and initializes the visual states.
     *
     * @param toggledHoveredBorderType - The border type to be set for the toggled hovered state.
     */
    set toggledHoveredBorderType(toggledHoveredBorderType) {
        if (toggledHoveredBorderType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledHovered.borderType, toggledHoveredBorderType)) {
            return;
        }
        this._rrStates.toggledHovered.borderType = toggledHoveredBorderType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border type for the toggled triggered state.
     *
     * @returns The border type for the toggled triggered state.
     */
    get toggledTriggeredBorderType() {
        return this._rrStates.toggledTriggered.borderType;
    }
    /**
     * Sets the border type for the toggled triggered state and initializes the visual states.
     *
     * @param borderType - The border type to be set for the toggled triggered state.
     */
    set toggledTriggeredBorderType(borderType) {
        if (borderType === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledTriggered.borderType, borderType)) {
            return;
        }
        this._rrStates.toggledTriggered.borderType = borderType;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border size for the default state.
     *
     * @returns The border size for the default state.
     */
    get defaultBorderSize() {
        return this._rrStates.default.borderSize;
    }
    /**
     * Sets the border size for the default state and initializes the visual states.
     *
     * @param borderSize - The border size to be set for the default state.
     */
    set defaultBorderSize(borderSize) {
        if (borderSize === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.default.borderSize, borderSize)) {
            return;
        }
        this._rrStates.default.borderSize = borderSize;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border size for the hovered state.
     *
     * @returns The border size for the hovered state.
     */
    get hoveredBorderSize() {
        return this._rrStates.hovered.borderSize;
    }
    /**
     * Sets the border size for the hovered state and initializes the visual states.
     *
     * @param hoveredBorderSize - The border size to be set for the hovered state.
     */
    set hoveredBorderSize(hoveredBorderSize) {
        if (hoveredBorderSize === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.hovered.borderSize, hoveredBorderSize)) {
            return;
        }
        this._rrStates.hovered.borderSize = hoveredBorderSize;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border size for the triggered state.
     *
     * @returns The border size for the triggered state.
     */
    get triggeredBorderSize() {
        return this._rrStates.triggered.borderSize;
    }
    /**
     * Sets the border size for the triggered state and initializes the visual states.
     *
     * @param borderSize - The border size to be set for the triggered state.
     */
    set triggeredBorderSize(borderSize) {
        if (borderSize === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.triggered.borderSize, borderSize)) {
            return;
        }
        this._rrStates.triggered.borderSize = borderSize;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border size for the inactive state.
     *
     * @returns The border size for the inactive state.
     */
    get inactiveBorderSize() {
        return this._rrStates.inactive.borderSize;
    }
    /**
     * Sets the border size for the inactive state and initializes the visual states.
     *
     * @param borderSize - The border size to be set for the inactive state.
     */
    set inactiveBorderSize(borderSize) {
        if (borderSize === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.inactive.borderSize, borderSize)) {
            return;
        }
        this._rrStates.inactive.borderSize = borderSize;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border size for the toggled default state.
     *
     * @returns The border size for the toggled default state.
     */
    get toggledDefaultBorderSize() {
        return this._rrStates.toggledDefault.borderSize;
    }
    /**
     * Sets the border size for the toggled default state and initializes the visual states.
     *
     * @param borderSize - The border size to be set for the toggled default state.
     */
    set toggledDefaultBorderSize(borderSize) {
        if (borderSize === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledDefault.borderSize, borderSize)) {
            return;
        }
        this._rrStates.toggledDefault.borderSize = borderSize;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border size for the toggled hovered state.
     *
     * @returns The border size for the toggled hovered state.
     */
    get toggledHoveredBorderSize() {
        return this._rrStates.toggledHovered.borderSize;
    }
    /**
     * Sets the border size for the toggled hovered state and initializes the visual states.
     *
     * @param toggledHoveredBorderSize - The border size to be set for the toggled hovered state.
     */
    set toggledHoveredBorderSize(toggledHoveredBorderSize) {
        if (toggledHoveredBorderSize === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledHovered.borderSize, toggledHoveredBorderSize)) {
            return;
        }
        this._rrStates.toggledHovered.borderSize = toggledHoveredBorderSize;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the border size for the toggled triggered state.
     *
     * @returns The border size for the toggled triggered state.
     */
    get toggledTriggeredBorderSize() {
        return this._rrStates.toggledTriggered.borderSize;
    }
    /**
     * Sets the border size for the toggled triggered state and initializes the visual states.
     *
     * @param borderSize - The border size to be set for the toggled triggered state.
     */
    set toggledTriggeredBorderSize(borderSize) {
        if (borderSize === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._rrStates.toggledTriggered.borderSize, borderSize)) {
            return;
        }
        this._rrStates.toggledTriggered.borderSize = borderSize;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    updateGradient(gradient) {
        if (this.baseTransientGradientOverrideActive || !this.shouldColorChange || this.baseType !== "Gradient") {
            return;
        }
        // First apply or animation disabled: snap before identity/distance checks.
        if (!this.prevState || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "rr.gradient");
            this.currentGradient = gradient;
            this.roundedRectangle.setBackgroundGradient(gradient);
            return;
        }
        if (gradient === this.currentGradient) {
            // Reference equality only holds when nothing has ticked since the last
            // settle (the channel write replaces currentGradient every frame), so
            // this is the SAME-FRAME A→B→A case: B's tween is created but hasn't
            // ticked — kill it and land on A exactly. A mid-flight A→B→A misses
            // this branch and tweens back smoothly from the intermediate value.
            Motion_1.Motion.killTweensOf(this, "rr.gradient");
            this.roundedRectangle.setBackgroundGradient(gradient);
            return;
        }
        const initialGradient = this.currentGradient;
        const remaining = RoundedRectangleTypes_1.GradientParameters.distance(gradient, initialGradient);
        if (remaining <= 1e-6) {
            // Already within 1e-6 of the target: push the exact target so the pass
            // lands on it, not the last animation frame.
            Motion_1.Motion.killTweensOf(this, "rr.gradient");
            this.currentGradient = gradient;
            this.roundedRectangle.setBackgroundGradient(gradient);
            return;
        }
        const full = this.prevState?.baseGradient
            ? RoundedRectangleTypes_1.GradientParameters.distance(gradient, this.prevState.baseGradient)
            : remaining;
        const ratio = full > 1e-6 ? Math.min(Math.max(remaining / full, 0), 1) : 0;
        this._gradientTransition = { from: initialGradient, to: gradient };
        (0, StateMotion_1.animateState)({
            intent: "state.rr.gradient",
            target: this,
            channel: this._gradientChannel,
            from: 0,
            value: 1,
            duration: ratio * this.animateDuration,
            ease: Eases_1.linear,
            onFinish: (forward) => {
                if (forward) {
                    // Land on the exact target, not the last lerped frame.
                    this.currentGradient = gradient;
                    this.roundedRectangle.setBackgroundGradient(gradient);
                }
            }
        });
    }
    forceRestoreBaseGradient(gradient) {
        if (gradient === undefined || this.baseType !== "Gradient") {
            return;
        }
        Motion_1.Motion.killTweensOf(this, "rr.gradient");
        this.currentGradient = gradient;
        this.roundedRectangle.setBackgroundGradient(this.currentGradient);
    }
    updateBaseTexture(texture) {
        if (this.baseType !== "Texture") {
            return;
        }
        this.roundedRectangle.texture = texture;
    }
    updateBorderColors(borderColor) {
        if (!this.hasBorder || this.isBorderGradient) {
            return;
        }
        // First apply (no prevState) or animation disabled: snap, don't fade in.
        if (!this.prevState || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "rr.borderColor");
            this.roundedRectangle.borderColor = borderColor;
            return;
        }
        const live = this.roundedRectangle.borderColor;
        const remaining = (0, UIKitUtilities_1.colorDistance)(borderColor, live);
        const full = this.prevState?.borderColor ? (0, UIKitUtilities_1.colorDistance)(borderColor, this.prevState.borderColor) : remaining;
        const ratio = full > 1e-6 ? Math.min(Math.max(remaining / full, 0), 1) : 0;
        this._borderColorTransition = {
            from: new vec4(live.x, live.y, live.z, live.w),
            to: new vec4(borderColor.x, borderColor.y, borderColor.z, borderColor.w)
        };
        (0, StateMotion_1.animateState)({
            intent: "state.rr.borderColor",
            target: this,
            channel: this._borderColorChannel,
            from: 0,
            value: 1,
            duration: ratio * this.animateDuration,
            ease: Eases_1.linear,
            onFinish: (forward) => {
                if (forward) {
                    // Land on the exact target, not the last lerped frame.
                    this.roundedRectangle.borderColor = borderColor;
                }
            }
        });
    }
    updateBorderGradient(gradient) {
        if (this.borderTransientGradientOverrideActive || !this.hasBorder || !this.isBorderGradient) {
            return;
        }
        // First apply or animation disabled: snap before identity/distance checks.
        if (!this.prevState || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "rr.borderGradient");
            this.currentBorderGradient = gradient;
            this.roundedRectangle.setBorderGradient(gradient);
            return;
        }
        if (gradient === this.currentBorderGradient) {
            // Same same-frame A→B→A guard as updateGradient above (mid-flight
            // interrupts miss this branch and tween back smoothly).
            Motion_1.Motion.killTweensOf(this, "rr.borderGradient");
            this.roundedRectangle.setBorderGradient(gradient);
            return;
        }
        const initialGradient = this.currentBorderGradient;
        const remaining = RoundedRectangleTypes_1.GradientParameters.distance(gradient, initialGradient);
        if (remaining <= 1e-6) {
            // Already within 1e-6 of the target: push the exact target so the pass
            // lands on it, not the last animation frame.
            Motion_1.Motion.killTweensOf(this, "rr.borderGradient");
            this.currentBorderGradient = gradient;
            this.roundedRectangle.setBorderGradient(gradient);
            return;
        }
        const full = this.prevState?.borderGradient
            ? RoundedRectangleTypes_1.GradientParameters.distance(gradient, this.prevState.borderGradient)
            : remaining;
        const ratio = full > 1e-6 ? Math.min(Math.max(remaining / full, 0), 1) : 0;
        this._borderGradientTransition = { from: initialGradient, to: gradient };
        (0, StateMotion_1.animateState)({
            intent: "state.rr.borderGradient",
            target: this,
            channel: this._borderGradientChannel,
            from: 0,
            value: 1,
            duration: ratio * this.animateDuration,
            ease: Eases_1.linear,
            onFinish: (forward) => {
                if (forward) {
                    // Land on the exact target, not the last lerped frame.
                    this.currentBorderGradient = gradient;
                    this.roundedRectangle.setBorderGradient(gradient);
                }
            }
        });
    }
    forceRestoreBorderGradient(gradient) {
        if (gradient === undefined || !this.hasBorder || !this.isBorderGradient) {
            return;
        }
        Motion_1.Motion.killTweensOf(this, "rr.borderGradient");
        this.currentBorderGradient = gradient;
        this.roundedRectangle.setBorderGradient(this.currentBorderGradient);
    }
    updateBorderSize(borderSize) {
        if (!this.hasBorder || borderSize === undefined) {
            return;
        }
        if (this.roundedRectangle.borderSize === borderSize) {
            Motion_1.Motion.killTweensOf(this, "rr.borderSize");
            return;
        }
        // Snap on the first state application (no prior state) or when animation is
        // off; otherwise tween so border-thickness changes don't pop.
        if (!this.prevState || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "rr.borderSize");
            this.roundedRectangle.borderSize = borderSize;
            return;
        }
        (0, StateMotion_1.animateState)({
            intent: "state.rr.borderSize",
            target: this,
            channel: this._borderSizeChannel,
            value: borderSize,
            duration: BORDER_SIZE_FADE_DURATION,
            ease: Eases_1.linear
        });
    }
    updateHasBorder(hasBorder) {
        if (hasBorder === undefined) {
            return;
        }
        this._hasBorder = hasBorder;
        if (this.initialized) {
            this.roundedRectangle.border = hasBorder;
        }
    }
    /**
     * Re-applies the current visual state's rounded-rectangle styling.
     * This restores state-owned gradients after transient direct overrides.
     *
     * @param preserveBorderOverride - When true, the BORDER channel is left
     * untouched: an active border transient override (applyBorderGradientNow)
     * stays active and the state's border/hasBorder/borderSize are not
     * re-applied. Use when a separate animator owns the border (e.g. the
     * VoiceInputButton border light) and only the base should snap back to
     * its state style. The border owner performs its own full refresh when
     * it finishes.
     */
    refreshRoundedRectangleState(preserveBorderOverride = false) {
        if (!this._state) {
            return;
        }
        const shouldForceRestoreBaseGradient = this.baseTransientGradientOverrideActive;
        const shouldForceRestoreBorderGradient = !preserveBorderOverride && this.borderTransientGradientOverrideActive;
        this.baseTransientGradientOverrideActive = false;
        this.restoreBaseTransientGradientPositions();
        if (!preserveBorderOverride) {
            this.borderTransientGradientOverrideActive = false;
            this.restoreBorderTransientGradientPositions();
        }
        this.applyRoundedRectangleState(true, shouldForceRestoreBaseGradient, shouldForceRestoreBorderGradient);
    }
    /**
     * Prints the configuration of the rounded rectangle visual to the console.
     */
    printConfig() {
        this.roundedRectangle.printConfig();
    }
    resolveStyleValue(stateValue, defaultValue) {
        return stateValue !== undefined ? stateValue : defaultValue;
    }
    applyRoundedRectangleStyleState(target, stateParams, defaultParams) {
        const baseType = this.resolveStyleValue(stateParams?.baseType, defaultParams?.baseType);
        if (baseType !== undefined)
            target.baseType = baseType;
        const gradient = this.resolveStyleValue(stateParams?.baseGradient, defaultParams?.baseGradient);
        if (gradient !== undefined)
            target.gradient = gradient;
        const texture = this.resolveStyleValue(stateParams?.baseTexture, defaultParams?.baseTexture);
        if (texture !== undefined)
            target.texture = texture;
        const hasBorder = this.resolveStyleValue(stateParams?.hasBorder, defaultParams?.hasBorder);
        if (hasBorder !== undefined)
            target.hasBorder = hasBorder;
        const borderType = this.resolveStyleValue(stateParams?.borderType, defaultParams?.borderType);
        if (borderType !== undefined)
            target.borderType = borderType;
        const borderSize = this.resolveStyleValue(stateParams?.borderSize, defaultParams?.borderSize);
        if (borderSize !== undefined)
            target.borderSize = borderSize;
        const borderColor = this.resolveStyleValue(stateParams?.borderColor, defaultParams?.borderColor);
        if (borderColor !== undefined)
            target.borderColor = borderColor;
        const borderGradient = this.resolveStyleValue(stateParams?.borderGradient, defaultParams?.borderGradient);
        if (borderGradient !== undefined)
            target.borderGradient = borderGradient;
    }
    applyRoundedRectangleStyleParameters(parameters) {
        const defaultParams = parameters.default;
        this.applyRoundedRectangleStyleState(this._rrStates.default, parameters.default, defaultParams);
        this.applyRoundedRectangleStyleState(this._rrStates.hovered, parameters.hovered, defaultParams);
        this.applyRoundedRectangleStyleState(this._rrStates.triggered, parameters.triggered, defaultParams);
        this.applyRoundedRectangleStyleState(this._rrStates.inactive, parameters.inactive, defaultParams);
        this.applyRoundedRectangleStyleState(this._rrStates.toggledDefault, parameters.toggledDefault, defaultParams);
        this.applyRoundedRectangleStyleState(this._rrStates.toggledHovered, parameters.toggledHovered, defaultParams);
        this.applyRoundedRectangleStyleState(this._rrStates.toggledTriggered, parameters.toggledTriggered, defaultParams);
        const borderSoftness = defaultParams?.borderSoftness;
        if (borderSoftness !== undefined) {
            this.roundedRectangle.borderSoftness = borderSoftness;
        }
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    applyStyleParameters(parameters) {
        super.applyStyleParameters(parameters);
        this.applyRoundedRectangleStyleParameters(parameters);
    }
    /**
     * Resolves the per-state RoundedRectangleVisualState from its base (color/scale/
     * position) and rounded-rectangle (fill/border) source states, mutating the stored
     * object in place (no per-rebuild allocation). `shouldState` / `borderColor` /
     * `localScale` default to `baseState` / `rrState` but are overridden for the error
     * states, which mix sources. Returns true only when the currently-applied state's
     * resolved values changed.
     */
    setRoundedRectangleVisualState(stateName, baseState, rrState, shouldState = baseState, borderColor = rrState.borderColor, localScale = baseState.scale) {
        const stored = this._roundedRectangleVisualStates.get(stateName);
        if (stored === undefined) {
            this._roundedRectangleVisualStates.set(stateName, {
                baseColor: baseState.color,
                baseType: rrState.baseType,
                baseGradient: rrState.gradient,
                baseTexture: rrState.texture,
                hasBorder: rrState.hasBorder,
                borderType: rrState.borderType,
                borderColor: borderColor,
                borderGradient: rrState.borderGradient,
                borderSize: rrState.borderSize,
                shouldPosition: shouldState.shouldPosition,
                shouldScale: shouldState.shouldScale,
                localScale: localScale,
                localPosition: baseState.position
            });
            return false;
        }
        const changed = stored.baseColor !== baseState.color ||
            stored.baseType !== rrState.baseType ||
            stored.baseGradient !== rrState.gradient ||
            stored.baseTexture !== rrState.texture ||
            stored.hasBorder !== rrState.hasBorder ||
            stored.borderType !== rrState.borderType ||
            stored.borderColor !== borderColor ||
            stored.borderGradient !== rrState.borderGradient ||
            stored.borderSize !== rrState.borderSize ||
            stored.shouldPosition !== shouldState.shouldPosition ||
            stored.shouldScale !== shouldState.shouldScale ||
            stored.localScale !== localScale ||
            stored.localPosition !== baseState.position;
        if (!changed) {
            return false;
        }
        stored.baseColor = baseState.color;
        stored.baseType = rrState.baseType;
        stored.baseGradient = rrState.gradient;
        stored.baseTexture = rrState.texture;
        stored.hasBorder = rrState.hasBorder;
        stored.borderType = rrState.borderType;
        stored.borderColor = borderColor;
        stored.borderGradient = rrState.borderGradient;
        stored.borderSize = rrState.borderSize;
        stored.shouldPosition = shouldState.shouldPosition;
        stored.shouldScale = shouldState.shouldScale;
        stored.localScale = localScale;
        stored.localPosition = baseState.position;
        return stored === this._state;
    }
    updateVisualStates() {
        const baseStates = this._states;
        const rrStates = this._rrStates;
        // `|| currentStateChanged` keeps a prior true while still evaluating every call
        // (the call has the side effect of (re)building the stored state — don't short it).
        let currentStateChanged = false;
        currentStateChanged =
            this.setRoundedRectangleVisualState(Element_1.StateName.default, baseStates.default, rrStates.default) ||
                currentStateChanged;
        currentStateChanged =
            this.setRoundedRectangleVisualState(Element_1.StateName.hovered, baseStates.hovered, rrStates.hovered) ||
                currentStateChanged;
        currentStateChanged =
            this.setRoundedRectangleVisualState(Element_1.StateName.triggered, baseStates.triggered, rrStates.triggered) ||
                currentStateChanged;
        currentStateChanged =
            this.setRoundedRectangleVisualState(Element_1.StateName.toggledHovered, baseStates.toggledHovered, rrStates.toggledHovered) || currentStateChanged;
        currentStateChanged =
            this.setRoundedRectangleVisualState(Element_1.StateName.toggledDefault, baseStates.toggledDefault, rrStates.toggledDefault) || currentStateChanged;
        currentStateChanged =
            this.setRoundedRectangleVisualState(Element_1.StateName.toggledTriggered, baseStates.toggledTriggered, rrStates.toggledTriggered) || currentStateChanged;
        // error / errorHovered mix sources: base color/position from `error`, fill+border
        // config and should* from default/hovered, and border color forced to the error color.
        currentStateChanged =
            this.setRoundedRectangleVisualState(Element_1.StateName.error, baseStates.error, rrStates.default, baseStates.default, baseStates.error.color) || currentStateChanged;
        currentStateChanged =
            this.setRoundedRectangleVisualState(Element_1.StateName.errorHovered, baseStates.error, rrStates.hovered, baseStates.hovered, baseStates.error.color, baseStates.hovered.scale) || currentStateChanged;
        currentStateChanged =
            this.setRoundedRectangleVisualState(Element_1.StateName.inactive, baseStates.inactive, rrStates.inactive) ||
                currentStateChanged;
        const currentState = this._state;
        const nextState = this._roundedRectangleVisualStates.get(this.stateName);
        if (currentState !== nextState) {
            this.setState(this.stateName);
        }
        else if (this.initialized && currentStateChanged) {
            this.applyCurrentVisualState();
            this.applyRoundedRectangleState();
        }
    }
    get roundedRectangle() {
        return this._baseRoundedRectangle;
    }
}
exports.RoundedRectangleVisual = RoundedRectangleVisual;
/**
 * Applies a corner radius to a control's visual when it is a rounded
 * rectangle, skipping redundant writes. The composite components derive
 * their radii from row heights, so this runs both at build time and from
 * layout after a resize. Non-rounded-rect visuals (e.g. the prism styles'
 * BeveledPrismVisual) are deliberately left alone — they own their own
 * radius.
 */
function applyVisualCornerRadius(visual, cornerRadius) {
    if (visual instanceof RoundedRectangleVisual && visual.cornerRadius !== cornerRadius) {
        visual.cornerRadius = cornerRadius;
    }
}
//# sourceMappingURL=RoundedRectangleVisual.js.map