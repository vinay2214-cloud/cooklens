"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DropShadowVisual = void 0;
const MotionChannels = require("Motion.lspkg/Channels");
const Eases_1 = require("Motion.lspkg/Eases");
const Motion_1 = require("Motion.lspkg/Motion");
const Element_1 = require("../Components/Element");
const DropShadow_1 = require("../DropShadow");
const StateMotion_1 = require("../Motion/StateMotion");
const UIKitUtilities_1 = require("../Utility/UIKitUtilities");
const Visual_1 = require("./Visual");
const DEFAULT_BLUR = 0.75;
const DEFAULT_SPREAD_RADIUS = -0.125;
// Reference radius for converting legacy style keys: the standard button
// corner radius the old fraction-based styles were designed against (the same
// constant used to convert VisualElement.DEFAULT_SHADOW_STYLE).
const LEGACY_REFERENCE_RADIUS = 1.5;
/**
 * Visual implementation that renders a drop shadow quad using the
 * underlying `DropShadow` component. Adds support for stateful
 * `blur` and `spreadRadius` with animated transitions.
 */
class DropShadowVisual extends Visual_1.Visual {
    /**
     * Gets the size of the drop shadow visual.
     *
     * @returns {vec3} The size of the drop shadow visual.
     */
    get size() {
        return super.size;
    }
    /**
     * Sets the size of the drop shadow visual.
     * Updates both the internal `_size` and the `dropShadow.size` properties.
     * State-driven growth is handled by the shadow's `spreadRadius`/`blur`.
     *
     * @param size - A `vec3` representing the dimensions of the drop shadow visual.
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
            this.dropShadow.size = new vec2(size.x, size.y);
        }
    }
    /**
     * Gets the underlying render visual for the drop shadow visual.
     *
     * @returns {RenderMeshVisual} The render mesh visual used to render the shadow.
     */
    get renderMeshVisual() {
        return this.dropShadow?.renderMeshVisual ?? null;
    }
    /**
     * Gets whether the drop shadow visual supports a border.
     *
     * @returns {boolean} Whether the drop shadow visual supports a border.
     */
    get hasBorder() {
        return false;
    }
    /**
     * Gets the border size of the drop shadow visual.
     *
     * @returns {number} The border size of the drop shadow visual.
     */
    get borderSize() {
        return 0;
    }
    /**
     * Gets the corner radius of the drop shadow visual.
     *
     * @returns {number} The corner radius in world units.
     */
    get cornerRadius() {
        return this.dropShadow?.cornerRadius ?? 0;
    }
    /**
     * Sets the corner radius of the drop shadow visual.
     *
     * @param value - The corner radius in world units.
     */
    set cornerRadius(value) {
        this.dropShadow.cornerRadius = value;
    }
    /**
     * Gets the base color of the drop shadow visual.
     *
     * @returns {vec4} The RGBA color.
     */
    get baseColor() {
        return this.dropShadow?.color ?? undefined;
    }
    /**
     * Sets the base color of the drop shadow visual.
     *
     * @param value - A `vec4` representing the RGBA color.
     */
    set baseColor(value) {
        this.dropShadow.color = value;
    }
    /**
     * Creates a `DropShadow` component on the provided `sceneObject` and
     * initializes default state values.
     *
     * @param args - Visual construction arguments including `sceneObject`.
     */
    constructor(args) {
        super(args);
        this.defaultBlur = DEFAULT_BLUR;
        this.hoveredBlur = DEFAULT_BLUR;
        this.triggeredBlur = DEFAULT_BLUR;
        this.inactiveBlur = DEFAULT_BLUR;
        this.toggledDefaultBlur = DEFAULT_BLUR;
        this.toggledHoveredBlur = DEFAULT_BLUR;
        this.toggledTriggeredBlur = DEFAULT_BLUR;
        this.defaultSpreadRadius = DEFAULT_SPREAD_RADIUS;
        this.hoveredSpreadRadius = DEFAULT_SPREAD_RADIUS;
        this.triggeredSpreadRadius = DEFAULT_SPREAD_RADIUS;
        this.inactiveSpreadRadius = DEFAULT_SPREAD_RADIUS;
        this.toggledDefaultSpreadRadius = DEFAULT_SPREAD_RADIUS;
        this.toggledHoveredSpreadRadius = DEFAULT_SPREAD_RADIUS;
        this.toggledTriggeredSpreadRadius = DEFAULT_SPREAD_RADIUS;
        // State transitions on Motion channels ("ease-out-quad" ≙ power1.out).
        this._blurChannel = MotionChannels.custom("shadow.blur", () => ({
            read: () => this.dropShadow.blur,
            write: (value) => {
                this.dropShadow.blur = value;
            }
        }));
        this._spreadRadiusChannel = MotionChannels.custom("shadow.spreadRadius", () => ({
            read: () => this.dropShadow.spreadRadius,
            write: (value) => {
                this.dropShadow.spreadRadius = value;
            }
        }));
        this._state = undefined;
        this.prevState = undefined;
        this._sceneObject = args.sceneObject;
        this.dropShadow = this._sceneObject.createComponent(DropShadow_1.DropShadow.getTypeName());
        // Explicit init: createComponent defers onAwake while the hierarchy is
        // disabled, and the base Visual (and VisualElement right after) touch
        // renderMeshVisual/property state synchronously.
        this.dropShadow.initialize();
        this.managedComponents.push(this.dropShadow);
        this._transform = this._sceneObject.getTransform();
        this.initialize();
    }
    /** Cancels in-flight animations and destroys base resources. */
    destroy() {
        Motion_1.Motion.killTweensOf(this, "shadow.blur");
        Motion_1.Motion.killTweensOf(this, "shadow.spreadRadius");
        super.destroy();
    }
    /**
     * Applies a new visual state and animates stateful properties.
     *
     * Updates the current `blur` and `spreadRadius` based on the target state
     * using this visual's `animateDuration` easing.
     *
     * @param stateName - The visual state to apply.
     */
    setState(stateName) {
        if (this._state === this.visualStates.get(stateName)) {
            // skip redundant calls
            return;
        }
        super.setState(stateName);
        this.updateBlur(this._state.blur);
        this.updateSpreadRadius(this._state.spreadRadius);
    }
    applyInitialVisualState() {
        if (!this._state) {
            return false;
        }
        this.applyCurrentVisualState();
        this.updateBlur(this._state.blur);
        this.updateSpreadRadius(this._state.spreadRadius);
        return true;
    }
    /**
     * Blur and spreadRadius both animate the same way: kill-and-snap when there
     * is nothing to animate from, otherwise a Motion tween whose duration is
     * scaled by how far is LEFT of the full state-to-state distance — so an
     * interrupted transition finishes in proportion rather than restarting.
     */
    updateBlur(blur) {
        // First apply (no prevState) or animation disabled: snap, don't animate.
        if (!this.prevState || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "shadow.blur");
            this.dropShadow.blur = blur;
            return;
        }
        const remaining = Math.abs(this.dropShadow.blur - blur);
        if (remaining === 0) {
            // Already at the requested value, but a rapid A→B→A can land here with
            // B's tween still in flight — kill it or the visual keeps moving.
            Motion_1.Motion.killTweensOf(this, "shadow.sizeOffset");
            return;
        }
        const full = Math.abs(this.prevState.blur - blur);
        (0, StateMotion_1.animateState)({
            intent: "state.shadow.blur",
            target: this,
            channel: this._blurChannel,
            value: blur,
            duration: full > 1e-6 ? (this.animateDuration * remaining) / full : this.animateDuration,
            ease: Eases_1.power1.out
        });
    }
    updateSpreadRadius(spreadRadius) {
        // First apply (no prevState) or animation disabled: snap, don't animate.
        if (!this.prevState || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "shadow.spreadRadius");
            this.dropShadow.spreadRadius = spreadRadius;
            return;
        }
        const remaining = Math.abs(this.dropShadow.spreadRadius - spreadRadius);
        if (remaining === 0) {
            // Same A→B→A guard as sizeOffset above.
            Motion_1.Motion.killTweensOf(this, "shadow.spread");
            return;
        }
        const full = Math.abs(this.prevState.spreadRadius - spreadRadius);
        (0, StateMotion_1.animateState)({
            intent: "state.shadow.spreadRadius",
            target: this,
            channel: this._spreadRadiusChannel,
            value: spreadRadius,
            duration: full > 1e-6 ? (this.animateDuration * remaining) / full : this.animateDuration,
            ease: Eases_1.power1.out
        });
    }
    /**
     * Back-compat for pre-CSS styles: a state authored with legacy
     * `spread` (fraction) / `sizeOffset` (per-axis growth) and no CSS keys gets
     * them converted in place — band width = fraction × the reference radius,
     * silhouette growth = (sizeOffset − blur) / 2 (the same conversion used for
     * the built-in default style).
     */
    normalizeLegacyStyleState(state) {
        if (!state) {
            return;
        }
        if (state.blur === undefined && state.spread !== undefined) {
            state.blur = state.spread * LEGACY_REFERENCE_RADIUS;
        }
        if (state.spreadRadius === undefined && state.sizeOffset !== undefined) {
            state.spreadRadius = (state.sizeOffset.x - (state.blur ?? 0)) / 2;
        }
    }
    applyStyleParameters(parameters) {
        this.normalizeLegacyStyleState(parameters.default);
        this.normalizeLegacyStyleState(parameters.hovered);
        this.normalizeLegacyStyleState(parameters.triggered);
        this.normalizeLegacyStyleState(parameters.inactive);
        this.normalizeLegacyStyleState(parameters.toggledDefault);
        this.normalizeLegacyStyleState(parameters.toggledHovered);
        this.normalizeLegacyStyleState(parameters.toggledTriggered);
        // First call the parent method to handle base VisualState properties
        super.applyStyleParameters(parameters);
        this.applyStyleProperty(parameters, "blur", {
            default: (value) => (this.defaultBlur = value),
            hovered: (value) => (this.hoveredBlur = value),
            triggered: (value) => (this.triggeredBlur = value),
            inactive: (value) => (this.inactiveBlur = value),
            toggledDefault: (value) => (this.toggledDefaultBlur = value),
            toggledHovered: (value) => (this.toggledHoveredBlur = value),
            toggledTriggered: (value) => (this.toggledTriggeredBlur = value)
        });
        this.applyStyleProperty(parameters, "spreadRadius", {
            default: (value) => (this.defaultSpreadRadius = value),
            hovered: (value) => (this.hoveredSpreadRadius = value),
            triggered: (value) => (this.triggeredSpreadRadius = value),
            inactive: (value) => (this.inactiveSpreadRadius = value),
            toggledDefault: (value) => (this.toggledDefaultSpreadRadius = value),
            toggledHovered: (value) => (this.toggledHoveredSpreadRadius = value),
            toggledTriggered: (value) => (this.toggledTriggeredSpreadRadius = value)
        });
    }
    /**
     * Gets the map of visual states for the drop shadow visual.
     *
     * @returns {Map<StateName, DropShadowVisualState>} The map of visual states.
     */
    get visualStates() {
        return this._dropShadowVisualStates;
    }
    updateVisualStates() {
        this._dropShadowVisualStates = new Map([
            [
                Element_1.StateName.default,
                {
                    baseColor: this.baseDefaultColor,
                    shouldPosition: this.defaultShouldPosition,
                    shouldScale: this.defaultShouldScale,
                    localScale: this.defaultScale,
                    localPosition: this.defaultPosition,
                    blur: this.defaultBlur,
                    spreadRadius: this.defaultSpreadRadius
                }
            ],
            [
                Element_1.StateName.hovered,
                {
                    baseColor: this.baseHoveredColor,
                    shouldPosition: this.hoveredShouldPosition,
                    shouldScale: this.hoveredShouldScale,
                    blur: this.hoveredBlur,
                    spreadRadius: this.hoveredSpreadRadius
                }
            ],
            [
                Element_1.StateName.triggered,
                {
                    baseColor: this.baseTriggeredColor,
                    shouldPosition: this.triggeredShouldPosition,
                    shouldScale: this.triggeredShouldScale,
                    blur: this.triggeredBlur,
                    spreadRadius: this.triggeredSpreadRadius
                }
            ],
            [
                Element_1.StateName.toggledHovered,
                {
                    baseColor: this.baseToggledHoveredColor,
                    shouldPosition: this.toggledHoveredShouldPosition,
                    shouldScale: this.toggledHoveredShouldScale,
                    blur: this.toggledHoveredBlur,
                    spreadRadius: this.toggledHoveredSpreadRadius
                }
            ],
            [
                Element_1.StateName.toggledDefault,
                {
                    baseColor: this.baseToggledDefaultColor,
                    shouldPosition: this.toggledDefaultShouldPosition,
                    shouldScale: this.toggledDefaultShouldScale,
                    blur: this.toggledDefaultBlur,
                    spreadRadius: this.toggledDefaultSpreadRadius
                }
            ],
            [
                Element_1.StateName.toggledTriggered,
                {
                    baseColor: this.baseToggledTriggeredColor,
                    shouldPosition: this.toggledTriggeredShouldPosition,
                    shouldScale: this.toggledTriggeredShouldScale,
                    blur: this.toggledTriggeredBlur,
                    spreadRadius: this.toggledTriggeredSpreadRadius
                }
            ],
            [
                Element_1.StateName.error,
                {
                    baseColor: this.baseErrorColor,
                    shouldPosition: this.defaultShouldPosition,
                    shouldScale: this.defaultShouldScale,
                    localScale: this.errorScale,
                    localPosition: this.errorPosition,
                    blur: this.defaultBlur,
                    spreadRadius: this.defaultSpreadRadius
                }
            ],
            [
                Element_1.StateName.errorHovered,
                {
                    baseColor: this.baseErrorColor,
                    shouldPosition: this.hoveredShouldPosition,
                    shouldScale: this.hoveredShouldScale,
                    localScale: this.hoveredScale,
                    localPosition: this.errorPosition,
                    blur: this.hoveredBlur,
                    spreadRadius: this.hoveredSpreadRadius
                }
            ],
            [
                Element_1.StateName.inactive,
                {
                    baseColor: this.baseInactiveColor,
                    shouldPosition: this.inactiveShouldPosition,
                    shouldScale: this.inactiveShouldScale,
                    localScale: this.inactiveScale,
                    localPosition: this.inactivePosition,
                    blur: this.inactiveBlur,
                    spreadRadius: this.inactiveSpreadRadius
                }
            ]
        ]);
        super.updateVisualStates();
    }
    /**
     * Gets the underlying `DropShadow` component.
     *
     * @returns {DropShadow} The underlying drop shadow component.
     */
    get dropShadow() {
        return this._visualComponent;
    }
    /**
     * Sets the underlying `DropShadow` component.
     *
     * @param value - The drop shadow component.
     */
    set dropShadow(value) {
        this._visualComponent = value;
    }
}
exports.DropShadowVisual = DropShadowVisual;
//# sourceMappingURL=DropShadowVisual.js.map