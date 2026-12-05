"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Visual = exports.INACTIVE_COLOR = exports.ERROR_COLOR = exports.COLORS = void 0;
const animate_1 = require("InteractionKit.lspkg/Utils/animate");
const color_1 = require("InteractionKit.lspkg/Utils/color");
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const MotionChannels = require("Motion.lspkg/Channels");
const Eases_1 = require("Motion.lspkg/Eases");
const Motion_1 = require("Motion.lspkg/Motion");
const Element_1 = require("../Components/Element");
const StateMotion_1 = require("../Motion/StateMotion");
const ThemeService_1 = require("../Themes/ThemeService");
const UIKitUtilities_1 = require("../Utility/UIKitUtilities");
exports.COLORS = {
    gray: (0, color_1.withAlpha)((0, color_1.HSLToRGB)(new vec3(0, 0, 0.4)), 1),
    darkGray: (0, color_1.withAlpha)((0, color_1.HSLToRGB)(new vec3(0, 0, 0.24)), 1),
    lightGray: (0, color_1.withAlpha)((0, color_1.HSLToRGB)(new vec3(0, 0, 0.56)), 1),
    brightYellow: (0, color_1.withAlpha)((0, color_1.HSLToRGB)(new vec3(47.7, 0.8, 0.55)), 1),
    brighterYellow: (0, color_1.withAlpha)((0, color_1.HSLToRGB)(new vec3(41.7, 0.847, 0.9253)), 1)
};
// mesh
exports.ERROR_COLOR = new vec4(0.8, 0.2, 0.2, 1);
exports.INACTIVE_COLOR = new vec4(0.2, 0.2, 0.2, 0.2);
const log = new NativeLogger_1.default("Visual");
const DEFAULT_FADE_DURATION = 0.2;
/**
 * The `Visual` abstract class serves as a base class for creating visual components
 * with customizable states, animations, and interactions. It provides a framework
 * for managing visual properties such as color, scale, and position states.
 *
 * @abstract
 */
class Visual {
    get onInitialized() {
        return (this._onInitialized ??= this.onInitializedEvent.publicApi());
    }
    get onDestroyed() {
        return (this._onDestroyed ??= this.onDestroyedEvent.publicApi());
    }
    get onScaleChanged() {
        return (this._onScaleChanged ??= this.onScaleChangedEvent.publicApi());
    }
    get onPositionChanged() {
        return (this._onPositionChanged ??= this.onPositionChangedEvent.publicApi());
    }
    get onContentZOffsetChanged() {
        return (this._onContentZOffsetChanged ??= this.onContentZOffsetChangedEvent.publicApi());
    }
    get onColliderBoundsChanged() {
        return (this._onColliderBoundsChanged ??= this.onColliderBoundsChangedEvent.publicApi());
    }
    /**
     * Schedules a one-shot visual-state rebuild on the next LateUpdate. Setting
     * this `true` enables the (otherwise-disabled) update event; the handler runs
     * once and disables it again — so an idle Visual costs nothing per frame.
     * All `= true` writers (this class + subclasses) route through this setter.
     */
    get needsVisualStateUpdate() {
        return this._needsVisualStateUpdate;
    }
    set needsVisualStateUpdate(value) {
        this._needsVisualStateUpdate = value;
        if (value && this._visualStateUpdateEvent !== undefined) {
            this._visualStateUpdateEvent.enabled = true;
        }
    }
    /**
     * Gets the associated `SceneObject` instance.
     *
     * @returns {SceneObject} The `SceneObject` associated with this visual.
     */
    get sceneObject() {
        return this._sceneObject;
    }
    /**
     * Controls whether this visual participates in depth testing.
     */
    get depthTest() {
        return this.renderMeshVisual.mainPass.depthTest;
    }
    /**
     * Controls whether this visual participates in depth testing.
     *
     * @param depthTest - Whether depth testing is enabled for this visual.
     * @see depthTest
     */
    set depthTest(depthTest) {
        this.renderMeshVisual.mainPass.depthTest = depthTest;
    }
    /**
     * Controls whether this visual writes to the depth buffer.
     */
    get depthWrite() {
        return this.renderMeshVisual.mainPass.depthWrite;
    }
    /**
     * Controls whether this visual writes to the depth buffer.
     *
     * @param depthWrite - Whether depth writing is enabled for this visual.
     * @see depthWrite
     */
    set depthWrite(depthWrite) {
        this.renderMeshVisual.mainPass.depthWrite = depthWrite;
    }
    /**
     * Additional local +Z offset companion content should apply to render in
     * front of this visual. Most visuals are flat and need no extra offset.
     */
    get contentZOffset() {
        return 0;
    }
    notifyContentZOffsetChanged(contentZOffset) {
        this.onContentZOffsetChangedEvent.invoke(contentZOffset);
    }
    /**
     * Render-order delta companion content must add to composite above this
     * visual when no Canvas governs draw order. Zero for opaque visuals: they
     * render in the opaque pass, ahead of all blended content, so a positive Z
     * offset is enough. Blended visuals need this — see the override on
     * BeveledPrismVisual.
     *
     * Leave this at 0 when a Canvas (SortingType.Hierarchy) is in play. A
     * non-zero renderOrder outranks Canvas hierarchy sorting entirely, which
     * would lift content above sibling chrome that relies on child-after-parent
     * order (e.g. EdgeFade). Consumers resolve that — see
     * ElementContent.getBaseRenderOrder.
     */
    get contentRenderOrderOffset() {
        return 0;
    }
    /**
     * Additional size to add to the owning element's fitted collider.
     */
    get colliderSizeOffset() {
        return vec3.zero();
    }
    /**
     * Additional local position to add to the owning element's fitted collider.
     */
    get colliderCenterOffset() {
        return vec3.zero();
    }
    notifyColliderBoundsChanged() {
        this.onColliderBoundsChangedEvent.invoke({
            sizeOffset: this.colliderSizeOffset,
            centerOffset: this.colliderCenterOffset
        });
    }
    /**
     * Gets the transform associated with this visual.
     *
     * @returns {Transform} The current transform of the visual.
     */
    get transform() {
        return this._transform;
    }
    /**
     * Gets the size of the visual element.
     *
     * @returns A `vec3` representing the dimensions of the visual element.
     */
    get size() {
        return this._size;
    }
    /**
     * Sets the size of the visual element.
     * Updates both the internal `_size` property.
     *
     * @param size - A `vec3` object representing the dimensions of the visual element.
     */
    set size(size) {
        if (size === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._size, size)) {
            return;
        }
        this._size.copyFrom(size);
    }
    /**
     * Determines whether the color should change when transition to a new state.
     *
     * @returns {boolean} A boolean value indicating if the color change is enabled.
     */
    get shouldColorChange() {
        return this._shouldColorChange;
    }
    /**
     * Sets whether to enable the color changing behavior for the visual.
     *
     * @param shouldColorChange - A boolean indicating whether the color change is enabled (`true`) or disabled (`false`).
     */
    set shouldColorChange(shouldColorChange) {
        if (shouldColorChange === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._shouldColorChange, shouldColorChange)) {
            return;
        }
        const wasColorChanging = this._shouldColorChange;
        this._shouldColorChange = shouldColorChange;
        if (wasColorChanging && !this._shouldColorChange) {
            Motion_1.Motion.killTweensOf(this, "visual.stateColor");
        }
    }
    /**
     * Gets the default base color for the visual element.
     *
     * @returns A `vec4` representing the current base default color.
     */
    get baseDefaultColor() {
        return this._states.default.color;
    }
    /**
     * Sets the default base color for the visual element.
     *
     * @param baseDefaultColor - A `vec4` representing the RGBA color to be used as the default.
     */
    set baseDefaultColor(baseDefaultColor) {
        if (baseDefaultColor === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.default.color, baseDefaultColor)) {
            return;
        }
        this._states.default.color = baseDefaultColor;
        if (!this._shouldColorChange) {
            this.baseColor = baseDefaultColor;
        }
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the hovered color for the visual element.
     *
     * @returns A `vec4` representing the current hovered color.
     */
    get baseHoveredColor() {
        return this._states.hovered.color;
    }
    /**
     *  Sets the hovered color for the visual element.
     *
     * @returns A `vec4` representing the current base hovered color.
     */
    set baseHoveredColor(baseHoveredColor) {
        if (baseHoveredColor === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.hovered.color, baseHoveredColor)) {
            return;
        }
        this._states.hovered.color = baseHoveredColor;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the triggered color for the visual element.
     *
     * @returns A `vec4` representing the current triggered color.
     */
    get baseTriggeredColor() {
        return this._states.triggered.color;
    }
    /**
     * Gets the triggered color for the visual element.
     *
     * @returns A `vec4` representing the current triggered color.
     */
    set baseTriggeredColor(baseTriggeredColor) {
        if (baseTriggeredColor === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.triggered.color, baseTriggeredColor)) {
            return;
        }
        this._states.triggered.color = baseTriggeredColor;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled default color for the visual element.
     *
     * @returns A `vec4` representing the current toggled default color.
     */
    get baseToggledDefaultColor() {
        return this._states.toggledDefault.color;
    }
    /**
     * Sets the toggled default color for the visual element.
     *
     * @param baseToggledDefaultColor - A `vec4` representing the RGBA color to be used as the toggled default color.
     */
    set baseToggledDefaultColor(baseToggledDefaultColor) {
        if (baseToggledDefaultColor === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledDefault.color, baseToggledDefaultColor)) {
            return;
        }
        this._states.toggledDefault.color = baseToggledDefaultColor;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled hovered color for the visual element.
     *
     * @returns A `vec4` representing the current toggled hovered color.
     */
    get baseToggledHoveredColor() {
        return this._states.toggledHovered.color;
    }
    /**
     * Sets the toggled hovered color for the visual element.
     *
     * @param baseToggledHoveredColor - A `vec4` representing the RGBA color to be used as the toggled hovered color.
     */
    set baseToggledHoveredColor(baseToggledHoveredColor) {
        if (baseToggledHoveredColor === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledHovered.color, baseToggledHoveredColor)) {
            return;
        }
        this._states.toggledHovered.color = baseToggledHoveredColor;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled triggered color for the visual element.
     *
     * @returns A `vec4` representing the current toggled triggered color.
     */
    get baseToggledTriggeredColor() {
        return this._states.toggledTriggered.color;
    }
    /**
     * Sets the toggled triggered color for the visual element.
     *
     * @param baseToggledTriggeredColor - A `vec4` representing the RGBA color to be used as the toggled triggered color.
     */
    set baseToggledTriggeredColor(baseToggledTriggeredColor) {
        if (baseToggledTriggeredColor === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledTriggered.color, baseToggledTriggeredColor)) {
            return;
        }
        this._states.toggledTriggered.color = baseToggledTriggeredColor;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the inactive color for the visual element.
     *
     * @returns A `vec4` representing the current inactive color.
     */
    get baseInactiveColor() {
        return this._states.inactive.color;
    }
    /**
     * Sets the inactive color for the visual element.
     *
     * @param baseInactiveColor - A `vec4` representing the RGBA color to be used as the inactive color.
     */
    set baseInactiveColor(baseInactiveColor) {
        if (baseInactiveColor === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.inactive.color, baseInactiveColor)) {
            return;
        }
        this._states.inactive.color = baseInactiveColor;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the error color for the visual element.
     *
     * @returns A `vec4` representing the current error color.
     */
    get baseErrorColor() {
        return this._states.error.color;
    }
    /**
     * Sets the error color for the visual element.
     *
     * @param baseErrorColor - A `vec4` representing the RGBA color to be used as the error color.
     */
    set baseErrorColor(baseErrorColor) {
        if (baseErrorColor === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.error.color, baseErrorColor)) {
            return;
        }
        this._states.error.color = baseErrorColor;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Determines whether the visual element should scale when transitioning to a new state
     *
     * @returns {boolean} `true` if the visual element should scale, otherwise `false`.
     */
    get shouldScale() {
        return this._shouldScale;
    }
    /**
     * Gets the default scale of the visual element.
     *
     * @returns A `vec3` representing the current default scale.
     */
    get defaultScale() {
        return this._states.default.scale;
    }
    /**
     * Sets the default scale of the visual and initializes its visual states.
     *
     * @param scale - A `vec3` object representing the default scale to be applied.
     */
    set defaultScale(scale) {
        if (scale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.default.scale, scale)) {
            return;
        }
        this._states.default.scale = scale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the hovered scale of the visual element.
     *
     * @returns A `vec3` representing the current hovered scale.
     */
    get hoveredScale() {
        return this._states.hovered.scale;
    }
    /**
     * Sets the hovered scale for the visual element and initializes its visual states.
     *
     * @param hoveredScale - A `vec3` object representing the hovered scale to be applied.
     */
    set hoveredScale(hoveredScale) {
        if (hoveredScale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.hovered.scale, hoveredScale)) {
            return;
        }
        this._states.hovered.scale = hoveredScale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the triggered scale of the visual element.
     *
     * @returns A `vec3` representing the current triggered scale.
     */
    get triggeredScale() {
        return this._states.triggered.scale;
    }
    /**
     * Sets the triggered scale of the visual and initializes its visual states.
     *
     * @param scale - A `vec3` representing the scale to be applied to the visual.
     */
    set triggeredScale(scale) {
        if (scale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.triggered.scale, scale)) {
            return;
        }
        this._states.triggered.scale = scale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled scale of the visual element.
     *
     * @returns A `vec3` representing the current toggled scale.
     */
    get toggledScale() {
        return this._states.toggledDefault.scale;
    }
    /**
     * Sets the scale to be applied when the visual is toggled and initializes its visual states.
     *
     * @param scale - A `vec3` representing the new scale to apply when toggled.
     */
    set toggledScale(scale) {
        if (scale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledDefault.scale, scale)) {
            return;
        }
        this._states.toggledDefault.scale = scale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled hovered scale of the visual element.
     *
     * @returns A `vec3` representing the current toggled hovered scale.
     */
    get toggledHoveredScale() {
        return this._states.toggledHovered.scale;
    }
    /**
     * Sets the scale to be applied when the visual is toggled and hovered.
     *
     * @param toggledHoveredScale - A `vec3` representing the new scale to apply when toggled and hovered.
     */
    set toggledHoveredScale(toggledHoveredScale) {
        if (toggledHoveredScale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledHovered.scale, toggledHoveredScale)) {
            return;
        }
        this._states.toggledHovered.scale = toggledHoveredScale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled triggered scale of the visual element.
     *
     * @returns A `vec3` representing the current toggled triggered scale.
     */
    get toggledTriggeredScale() {
        return this._states.toggledTriggered.scale;
    }
    /**
     * Sets the toggled triggered scale of the visual element.
     *
     * @param scale - A `vec3` object representing the new toggled triggered scale.
     */
    set toggledTriggeredScale(scale) {
        if (scale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledTriggered.scale, scale)) {
            return;
        }
        this._states.toggledTriggered.scale = scale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the scale applied when the visual is in a inactive state.
     *
     * @returns A `vec3` representing the current inactive scale.
     */
    get inactiveScale() {
        return this._states.inactive.scale;
    }
    /**
     * Sets the scale to be applied when the visual is in a inactive state and initializes its visual states.
     *
     * @param scale - A `vec3` object representing the scale to apply in the inactive state.
     */
    set inactiveScale(scale) {
        if (scale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.inactive.scale, scale)) {
            return;
        }
        this._states.inactive.scale = scale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the scale applied when the visual is in an error state.
     *
     * @returns A `vec3` representing the current error scale.
     */
    get errorScale() {
        return this._states.error.scale;
    }
    /**
     * Sets the scale for the error visualization and initializes its visual states.
     *
     * @param scale - A `vec3` object representing the scale to be applied to the error visualization.
     */
    set errorScale(scale) {
        if (scale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.error.scale, scale)) {
            return;
        }
        this._states.error.scale = scale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Indicates whether the visual element should be translated when transitioning to a new state.
     *
     * @returns {boolean} `true` if the visual element should be translated; otherwise, `false`.
     */
    get shouldTranslate() {
        return this._shouldTranslate;
    }
    /**
     * Gets the default position of the visual element.
     *
     * @returns A `vec3` representing the current default position.
     */
    get defaultPosition() {
        return this._states.default.position;
    }
    /**
     * Sets the default position of the visual element.
     *
     * @param position - A `vec3` object representing the new default position.
     */
    set defaultPosition(position) {
        if (position === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.default.position, position)) {
            return;
        }
        this._states.default.position = position;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
            if (!this._shouldTranslate) {
                this._transform.setLocalPosition(position);
            }
        }
    }
    /**
     * Gets the hovered position of the visual element.
     *
     * @returns A `vec3` representing the current hovered position.
     */
    get hoveredPosition() {
        return this._states.hovered.position;
    }
    /**
     * Gets the hovered position of the visual element.
     *
     * @returns A `vec3` representing the new hovered position.
     */
    set hoveredPosition(hoveredPosition) {
        if (hoveredPosition === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.hovered.position, hoveredPosition)) {
            return;
        }
        this._states.hovered.position = hoveredPosition;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the triggered position of the visual element.
     *
     * @returns A `vec3` representing the current triggered position.
     */
    get triggeredPosition() {
        return this._states.triggered.position;
    }
    /**
     * Sets the triggered position of the visual element.
     *
     * @param position - A `vec3` object representing the new triggered position.
     */
    set triggeredPosition(position) {
        if (position === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.triggered.position, position)) {
            return;
        }
        this._states.triggered.position = position;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled position of the visual element.
     *
     * @returns A `vec3` representing the current toggled position.
     */
    get toggledPosition() {
        return this._states.toggledDefault.position;
    }
    /**
     * Sets the toggled position of the visual element.
     *
     * @param position - A `vec3` object representing the new toggled position.
     */
    set toggledPosition(position) {
        if (position === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledDefault.position, position)) {
            return;
        }
        this._states.toggledDefault.position = position;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled hovered position for the visual element.
     *
     * @returns A `vec3` representing the current toggled hovered position.
     */
    get toggledHoveredPosition() {
        return this._states.toggledHovered.position;
    }
    /**
     * Sets the toggled hovered position for the visual element.
     *
     * @param toggledHoveredPosition - A `vec3` object representing the new toggled hovered position.
     */
    set toggledHoveredPosition(toggledHoveredPosition) {
        if (toggledHoveredPosition === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledHovered.position, toggledHoveredPosition)) {
            return;
        }
        this._states.toggledHovered.position = toggledHoveredPosition;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the toggled triggered position of the visual element.
     *
     * @returns A `vec3` representing the current toggled triggered position.
     */
    get toggledTriggeredPosition() {
        return this._states.toggledTriggered.position;
    }
    /**
     * Sets the toggled triggered position of the visual element.
     *
     * @param position - A `vec3` object representing the new toggled triggered position.
     */
    set toggledTriggeredPosition(position) {
        if (position === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledTriggered.position, position)) {
            return;
        }
        this._states.toggledTriggered.position = position;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the position of the visual element when it is in a inactive state.
     *
     * @returns A `vec3` representing the current inactive position.
     */
    get inactivePosition() {
        return this._states.inactive.position;
    }
    /**
     * Sets the position of the visual element when it is in a inactive state.
     *
     * @param position - A `vec3` object representing the new position for the inactive state.
     */
    set inactivePosition(position) {
        if (position === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.inactive.position, position)) {
            return;
        }
        this._states.inactive.position = position;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets the position of the visual element when it is in an error state.
     *
     * @returns A `vec3` representing the current error position.
     */
    get errorPosition() {
        return this._states.error.position;
    }
    /**
     * Sets the position of the visual element when it is in an error state.
     *
     * @param position - A `vec3` object representing the new position for the error state.
     */
    set errorPosition(position) {
        if (position === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.error.position, position)) {
            return;
        }
        this._states.error.position = position;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the default state should apply position changes.
     *
     * @returns `true` if the default state should apply position changes; otherwise, `false`.
     */
    get defaultShouldPosition() {
        return this._states.default.shouldPosition;
    }
    /**
     * Sets whether the default state should apply position changes and initializes the visual states.
     *
     * @param shouldPosition - A boolean indicating whether the default state should apply position changes.
     */
    set defaultShouldPosition(shouldPosition) {
        if (shouldPosition === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.default.shouldPosition, shouldPosition)) {
            return;
        }
        this._states.default.shouldPosition = shouldPosition;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the hover state should apply position changes.
     *
     * @returns `true` if the hovered state should apply position changes; otherwise, `false`.
     */
    get hoveredShouldPosition() {
        return this._states.hovered.shouldPosition;
    }
    /**
     * Sets whether the hovered state should apply position changes and initializes the visual states.
     *
     * @param hoveredShouldPosition - A boolean indicating whether the hovered state should apply position changes.
     */
    set hoveredShouldPosition(hoveredShouldPosition) {
        if (hoveredShouldPosition === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.hovered.shouldPosition, hoveredShouldPosition)) {
            return;
        }
        this._states.hovered.shouldPosition = hoveredShouldPosition;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the triggered state should apply position changes.
     *
     * @returns `true` if the triggered state should apply position changes; otherwise, `false`.
     */
    get triggeredShouldPosition() {
        return this._states.triggered.shouldPosition;
    }
    /**
     * Sets whether the triggered state should apply position changes and initializes the visual states.
     *
     * @param shouldPosition - A boolean indicating whether the triggered state should apply position changes.
     */
    set triggeredShouldPosition(shouldPosition) {
        if (shouldPosition === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.triggered.shouldPosition, shouldPosition)) {
            return;
        }
        this._states.triggered.shouldPosition = shouldPosition;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the inactive state should apply position changes.
     *
     * @returns `true` if the inactive state should apply position changes; otherwise, `false`.
     */
    get inactiveShouldPosition() {
        return this._states.inactive.shouldPosition;
    }
    /**
     * Sets whether the inactive state should apply position changes and initializes the visual states.
     *
     * @param shouldPosition - A boolean indicating whether the inactive state should apply position changes.
     */
    set inactiveShouldPosition(shouldPosition) {
        if (shouldPosition === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.inactive.shouldPosition, shouldPosition)) {
            return;
        }
        this._states.inactive.shouldPosition = shouldPosition;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the toggled default state should apply position changes.
     *
     * @returns `true` if the toggled default state should apply position changes; otherwise, `false`.
     */
    get toggledDefaultShouldPosition() {
        return this._states.toggledDefault.shouldPosition;
    }
    /**
     * Sets whether the toggled default state should apply position changes and initializes the visual states.
     *
     * @param shouldPosition - A boolean indicating whether the toggled default state should apply position changes.
     */
    set toggledDefaultShouldPosition(shouldPosition) {
        if (shouldPosition === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledDefault.shouldPosition, shouldPosition)) {
            return;
        }
        this._states.toggledDefault.shouldPosition = shouldPosition;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the toggled hovered state should apply position changes.
     *
     * @returns `true` if the toggled hovered state should apply position changes; otherwise, `false`.
     */
    get toggledHoveredShouldPosition() {
        return this._states.toggledHovered.shouldPosition;
    }
    /**
     * Sets whether the toggled hovered state should apply position changes and initializes the visual states.
     *
     * @param toggledHoveredShouldPosition - A boolean indicating whether the toggled hovered state should apply position changes.
     */
    set toggledHoveredShouldPosition(toggledHoveredShouldPosition) {
        if (toggledHoveredShouldPosition === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledHovered.shouldPosition, toggledHoveredShouldPosition)) {
            return;
        }
        this._states.toggledHovered.shouldPosition = toggledHoveredShouldPosition;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the toggled triggered state should apply position changes.
     *
     * @returns `true` if the toggled triggered state should apply position changes; otherwise, `false`.
     */
    get toggledTriggeredShouldPosition() {
        return this._states.toggledTriggered.shouldPosition;
    }
    /**
     * Sets whether the toggled triggered state should apply position changes and initializes the visual states.
     *
     * @param shouldPosition - A boolean indicating whether the toggled triggered state should apply position changes.
     */
    set toggledTriggeredShouldPosition(shouldPosition) {
        if (shouldPosition === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledTriggered.shouldPosition, shouldPosition)) {
            return;
        }
        this._states.toggledTriggered.shouldPosition = shouldPosition;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the default state should apply scale changes.
     *
     * @returns `true` if the default state should apply scale changes; otherwise, `false`.
     */
    get defaultShouldScale() {
        return this._states.default.shouldScale;
    }
    /**
     * Sets whether the default state should apply scale changes and initializes the visual states.
     *
     * @param shouldScale - A boolean indicating whether the default state should apply scale changes.
     */
    set defaultShouldScale(shouldScale) {
        if (shouldScale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.default.shouldScale, shouldScale)) {
            return;
        }
        this._states.default.shouldScale = shouldScale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the hovered state should apply scale changes.
     *
     * @returns `true` if the hovered state should apply scale changes; otherwise, `false`.
     */
    get hoveredShouldScale() {
        return this._states.hovered.shouldScale;
    }
    /**
     * Sets whether the hovered state should apply scale changes and initializes the visual states.
     *
     * @param hoveredShouldScale - A boolean indicating whether the hovered state should apply scale changes.
     */
    set hoveredShouldScale(hoveredShouldScale) {
        if (hoveredShouldScale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.hovered.shouldScale, hoveredShouldScale)) {
            return;
        }
        this._states.hovered.shouldScale = hoveredShouldScale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the triggered state should apply scale changes.
     *
     * @returns `true` if the triggered state should apply scale changes; otherwise, `false`.
     */
    get triggeredShouldScale() {
        return this._states.triggered.shouldScale;
    }
    /**
     * Sets whether the triggered state should apply scale changes and initializes the visual states.
     *
     * @param shouldScale - A boolean indicating whether the triggered state should apply scale changes.
     */
    set triggeredShouldScale(shouldScale) {
        if (shouldScale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.triggered.shouldScale, shouldScale)) {
            return;
        }
        this._states.triggered.shouldScale = shouldScale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the inactive state should apply scale changes.
     *
     * @returns `true` if the inactive state should apply scale changes; otherwise, `false`.
     */
    get inactiveShouldScale() {
        return this._states.inactive.shouldScale;
    }
    /**
     * Sets whether the inactive state should apply scale changes and initializes the visual states.
     *
     * @param shouldScale - A boolean indicating whether the inactive state should apply scale changes.
     */
    set inactiveShouldScale(shouldScale) {
        if (shouldScale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.inactive.shouldScale, shouldScale)) {
            return;
        }
        this._states.inactive.shouldScale = shouldScale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the toggled default state should apply scale changes.
     *
     * @returns `true` if the toggled default state should apply scale changes; otherwise, `false`.
     */
    get toggledDefaultShouldScale() {
        return this._states.toggledDefault.shouldScale;
    }
    /**
     * Sets whether the toggled default state should apply scale changes and initializes the visual states.
     *
     * @param shouldScale - A boolean indicating whether the toggled default state should apply scale changes.
     */
    set toggledDefaultShouldScale(shouldScale) {
        if (shouldScale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledDefault.shouldScale, shouldScale)) {
            return;
        }
        this._states.toggledDefault.shouldScale = shouldScale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the toggled hovered state should apply scale changes.
     *
     * @returns `true` if the toggled hovered state should apply scale changes; otherwise, `false`.
     */
    get toggledHoveredShouldScale() {
        return this._states.toggledHovered.shouldScale;
    }
    /**
     * Sets whether the toggled hovered state should apply scale changes and initializes the visual states.
     *
     * @param toggledHoveredShouldScale - A boolean indicating whether the toggled hovered state should apply scale changes.
     */
    set toggledHoveredShouldScale(toggledHoveredShouldScale) {
        if (toggledHoveredShouldScale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledHovered.shouldScale, toggledHoveredShouldScale)) {
            return;
        }
        this._states.toggledHovered.shouldScale = toggledHoveredShouldScale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Gets whether the toggled triggered state should apply scale changes.
     *
     * @returns `true` if the toggled triggered state should apply scale changes; otherwise, `false`.
     */
    get toggledTriggeredShouldScale() {
        return this._states.toggledTriggered.shouldScale;
    }
    /**
     * Sets whether the toggled triggered state should apply scale changes and initializes the visual states.
     *
     * @param shouldScale - A boolean indicating whether the toggled triggered state should apply scale changes.
     */
    set toggledTriggeredShouldScale(shouldScale) {
        if (shouldScale === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._states.toggledTriggered.shouldScale, shouldScale)) {
            return;
        }
        this._states.toggledTriggered.shouldScale = shouldScale;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    /**
     * Easing curve for state-driven motion tweens (position / scale). Base is
     * linear to preserve every existing visual's feel; subclasses override to
     * ease their motion (BeveledPrismVisual uses "ease-out-cubic"). Color
     * tweens are unaffected — a color lerp reads fine linear.
     */
    get motionEasing() {
        return "linear";
    }
    /**
     * Gets the duration of the animation.
     *
     * @returns The duration of the animation in milliseconds.
     */
    get animateDuration() {
        return this._animateDuration;
    }
    /**
     * Sets the duration of the animation.
     *
     * @param animateDuration - The duration of the animation in milliseconds.
     */
    set animateDuration(animateDuration) {
        if (animateDuration === undefined) {
            return;
        }
        this._animateDuration = animateDuration;
    }
    /**
     * Initializes the visual component by setting up its initial scale and position,
     * and preparing its visual states. This method is typically called during the
     * setup phase to ensure the visual component is ready for use.
     */
    initialize() {
        if (this.initialized)
            return;
        if (this.visualArgs.style) {
            if (this.isVisualStyleKey(this.visualArgs.style)) {
                const mgr = ThemeService_1.ThemeService.getInstance();
                const styleKey = this.visualArgs.style;
                const requestedThemeName = styleKey.themeName;
                const resolvedTheme = requestedThemeName ? mgr.getTheme(requestedThemeName) : undefined;
                if (requestedThemeName && !resolvedTheme) {
                    log.d(`[Visual] Unknown theme '${requestedThemeName}' for ${styleKey.visualElementType}; falling back to ${mgr.currentTheme.name}`);
                }
                const theme = resolvedTheme ?? mgr.currentTheme;
                const componentStyles = theme.styles[styleKey.visualElementType];
                const style = componentStyles?.[styleKey.style] ?? componentStyles?.[theme.defaultStyleName];
                if (style) {
                    this.applyStyleParameters(style);
                }
                else {
                    log.d(`[Visual] Missing style '${styleKey.style}' for ${styleKey.visualElementType} in theme '${theme.name}'. Visual will be unstyled.`);
                }
            }
            else {
                this.applyStyleParameters(this.visualArgs.style);
            }
        }
        if (this.visualArgs.depthSettings) {
            this.depthTest = this.visualArgs.depthSettings.depthTest;
            this.depthWrite = this.visualArgs.depthSettings.depthWrite;
        }
        this.updateVisualStates();
        this._currentPosition = this.defaultPosition;
        this._currentScale = this.defaultScale;
        this.initialized = true;
        // Clear the dirty flag BEFORE firing onInitialized: a setter called in an
        // onInitialized callback raises needsVisualStateUpdate=true to schedule the
        // LateUpdate rebuild, and clearing it afterward would silently drop that.
        this._needsVisualStateUpdate = false;
        this.onInitializedEvent.invoke();
        // First paint. Visuals that can paint synchronously (RoundedRectangleVisual)
        // apply the resolved state now, snapped — prevState is still null, so the update*
        // helpers don't animate (no fade-in on creation).
        //
        // Visuals without a synchronous first paint (BeveledPrismVisual, DropShadowVisual)
        // fall back to setState, which identity-early-returns here: updateVisualStates()
        // already set _state to the current map entry. Their initial themed apply comes
        // from the one-shot LateUpdate rebuild — their updateVisualStates() rebuilds the
        // state map with fresh object identities, so the deferred setState applies where
        // this one short-circuits. Re-arm needsVisualStateUpdate so that rebuild runs;
        // without it these visuals would render component defaults until first interaction.
        if (!this.applyInitialVisualState()) {
            this.setState(this.stateName);
            this.needsVisualStateUpdate = true;
        }
        const visualStateEvent = this._visualComponent?.createEvent("LateUpdateEvent");
        if (visualStateEvent !== undefined) {
            this._visualStateUpdateEvent = visualStateEvent;
            visualStateEvent.bind(() => {
                if (this._needsVisualStateUpdate) {
                    this._needsVisualStateUpdate = false;
                    this.updateVisualStates();
                }
                // Self-disable unless a setter re-dirtied us during updateVisualStates().
                visualStateEvent.enabled = this._needsVisualStateUpdate;
            });
            // Start enabled only if already dirty (the initial state needs one apply).
            visualStateEvent.enabled = this._needsVisualStateUpdate;
        }
        const disableEvent = this._visualComponent?.createEvent("OnDisableEvent");
        if (disableEvent !== undefined) {
            disableEvent.bind(() => {
                this.cancelAnimations();
                if (!isNull(this._transform) && !this._currentPosition.equal(vec3.zero())) {
                    this._transform.setLocalPosition(this._transform.getLocalPosition().sub(this._currentPosition));
                    this._currentPosition = vec3.zero();
                }
            });
        }
    }
    /**
     * Hover hooks. VisualElement bridges its own Element-level
     * `onHoverEnter` / `onHoverExit` into these so subclasses (e.g.
     * BeveledPrismVisual's cursor-following highlight) can react without
     * holding a reference to the owning Element. Default no-op.
     */
    onHoverEnter(_event) { }
    onHoverExit(_event) { }
    /**
     * Updates the visual state of the object based on the provided state type.
     *
     * @param stateName - The type of state to set, which determines the visual properties
     * such as color, scale, and position.
     */
    setState(stateName) {
        const newState = this.visualStates.get(stateName);
        if (this._state === newState) {
            // skip redundant calls
            return;
        }
        this.stateName = stateName;
        this.prevState = this._state;
        this._state = newState;
        if (this.initialized) {
            this.updateColors(this._state.baseColor);
            this.updateScale(this._state.localScale);
            this.updatePosition(this._state.localPosition);
            this.updateShouldPosition(this._state.shouldPosition);
            this.updateShouldScale(this._state.shouldScale);
        }
    }
    /**
     * Creates an instance of the Visual class.
     *
     * @param args - Configuration for this visual.
     */
    constructor(args) {
        this._size = new vec3(1, 1, 1);
        this._currentPosition = vec3.zero();
        this._currentScale = vec3.one();
        // Per-state storage grouped into one object to keep the instance's own-property
        // count low (was 38 separate fields). Pure storage relocation — every
        // public/protected accessor below reads/writes through this, behavior unchanged.
        // The uniform slot shape across all states keeps the object shape stable. `error`
        // carries
        // shouldPosition/shouldScale for shape uniformity; they are unused (the
        // error state borrows default's should-flags in the visualStates builders).
        this._states = {
            default: {
                color: exports.COLORS.darkGray,
                scale: vec3.one(),
                position: vec3.zero(),
                shouldPosition: false,
                shouldScale: false
            },
            hovered: {
                color: exports.COLORS.brightYellow,
                scale: vec3.one(),
                position: vec3.zero(),
                shouldPosition: false,
                shouldScale: false
            },
            triggered: {
                color: exports.COLORS.brightYellow.uniformScale(0.3),
                scale: new vec3(0.9, 0.9, 0.9),
                position: new vec3(0, 0, 0.5),
                shouldPosition: false,
                shouldScale: false
            },
            toggledDefault: {
                color: exports.COLORS.brightYellow.uniformScale(0.3),
                scale: new vec3(1.05, 1.05, 1.05),
                position: vec3.forward(),
                shouldPosition: false,
                shouldScale: false
            },
            toggledHovered: {
                color: exports.COLORS.brightYellow.uniformScale(0.3),
                scale: new vec3(1.05, 1.05, 1.05),
                position: vec3.forward(),
                shouldPosition: false,
                shouldScale: false
            },
            toggledTriggered: {
                color: exports.COLORS.brightYellow.uniformScale(0.3),
                scale: new vec3(1, 1, 1),
                position: new vec3(0, 0, 0.5),
                shouldPosition: false,
                shouldScale: false
            },
            inactive: {
                color: exports.INACTIVE_COLOR,
                scale: vec3.one(),
                position: vec3.zero(),
                shouldPosition: false,
                shouldScale: false
            },
            error: {
                color: exports.ERROR_COLOR,
                scale: vec3.one(),
                position: vec3.zero(),
                shouldPosition: false,
                shouldScale: false
            }
        };
        this._shouldColorChange = true;
        this._shouldScale = false;
        this._shouldTranslate = false;
        this.prevState = undefined;
        this._state = undefined;
        this.stateName = Element_1.StateName.default;
        this.initialized = false;
        // Amount of time it takes to animate 1 unit of distance
        this._animateDuration = DEFAULT_FADE_DURATION;
        // State-transition motion channels. Scale/position writes are DELTAS
        // composed onto the live transform — layout owns the absolute pose, the
        // visual owns its state offset (the transform-space "write factors, not
        // final values" rule). `_current*` is the visual's state-space value;
        // Motion's lerp hands the write a scratch vector, so stores COPY it.
        this._scaleTransitionFrom = vec3.zero();
        this._positionTransitionFrom = vec3.zero();
        // Colour rides a scalar progress channel so the write can use colorLerp
        // (shortest-path HSV, the legacy behavior) — Motion's built-in vec4 lerp
        // is component-wise RGB, which muddies hue-distant transitions.
        this._colorTransition = null;
        // Live progress, so `read()` reports where the transition actually is — a
        // hardcoded 1 would tell a retargeting driver it had already arrived.
        this._colorProgress = 1;
        this._colorChannel = MotionChannels.custom("visual.stateColor", () => ({
            read: () => this._colorProgress,
            write: (t) => {
                this._colorProgress = t;
                const transition = this._colorTransition;
                if (transition === null) {
                    return;
                }
                this.baseColor = (0, UIKitUtilities_1.colorLerp)(transition.from, transition.to, t);
            }
        }));
        this._scaleChannel = MotionChannels.custom("visual.stateScale", () => ({
            read: () => this._currentScale,
            write: (value) => {
                const delta = value.div(this._currentScale);
                this.transform.setLocalScale(this.transform.getLocalScale().mult(delta));
                this._currentScale = new vec3(value.x, value.y, value.z);
                this.onScaleChangedEvent.invoke({ from: this._scaleTransitionFrom, current: this._currentScale });
            }
        }));
        this._positionChannel = MotionChannels.custom("visual.statePosition", () => ({
            read: () => this._currentPosition,
            write: (value) => {
                const previous = this._currentPosition;
                this._currentPosition = new vec3(value.x, value.y, value.z);
                const delta = this._currentPosition.sub(previous);
                this.transform.setLocalPosition(this.transform.getLocalPosition().add(delta));
                this.onPositionChangedEvent.invoke({ from: this._positionTransitionFrom, current: this._currentPosition });
            }
        }));
        this.onInitializedEvent = new Event_1.default();
        this.onDestroyedEvent = new Event_1.default();
        this.onScaleChangedEvent = new Event_1.default();
        this.onPositionChangedEvent = new Event_1.default();
        this.onContentZOffsetChangedEvent = new Event_1.default();
        this.onColliderBoundsChangedEvent = new Event_1.default();
        this._needsVisualStateUpdate = true;
        this.managedComponents = [];
        this.visualArgs = args;
    }
    enable() {
        this.managedComponents.forEach((component) => {
            if (!isNull(component) && component) {
                component.enabled = true;
            }
        });
    }
    disable() {
        this.managedComponents.forEach((component) => {
            if (!isNull(component) && component) {
                component.enabled = false;
            }
        });
    }
    /**
     * Cancels in-flight state transition animations (color, scale, position).
     * Subclasses with additional animated properties should override and call `super`.
     */
    cancelAnimations() {
        Motion_1.Motion.killTweensOf(this, "visual.stateColor");
        Motion_1.Motion.killTweensOf(this, "visual.stateScale");
        Motion_1.Motion.killTweensOf(this, "visual.statePosition");
    }
    /**
     * Destroys the current instance.
     *
     */
    destroy() {
        this.cancelAnimations();
        this.managedComponents.forEach((component) => {
            if (!isNull(component) && component) {
                component.destroy();
            }
        });
        this.managedComponents = [];
        this.onDestroyedEvent.invoke();
    }
    updateColors(targetColor) {
        if (!this._shouldColorChange) {
            return;
        }
        // First apply (no prevState) or animation disabled: snap, don't fade in.
        if (!this.prevState || this._animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "visual.stateColor");
            this.baseColor = targetColor;
            return;
        }
        // Duration scales with the REMAINING colour distance (a mid-flight state
        // change replays only the leftover fraction — the legacy ratio math),
        // and the transition captures the LIVE colour, so there is no pop.
        const live = this.baseColor;
        const remaining = (0, UIKitUtilities_1.colorDistance)(targetColor, live);
        const full = this.prevState?.baseColor ? (0, UIKitUtilities_1.colorDistance)(targetColor, this.prevState.baseColor) : remaining;
        const ratio = full > 1e-6 ? Math.min(Math.max(remaining / full, 0), 1) : 0;
        this._colorTransition = {
            from: new vec4(live.x, live.y, live.z, live.w),
            to: new vec4(targetColor.x, targetColor.y, targetColor.z, targetColor.w)
        };
        (0, StateMotion_1.animateState)({
            intent: "state.visual.color",
            target: this,
            channel: this._colorChannel,
            from: 0,
            value: 1,
            duration: ratio * this._animateDuration,
            ease: Eases_1.linear,
            onFinish: (forward) => {
                if (forward) {
                    // Land on the exact target, not the last lerped frame.
                    this.baseColor = targetColor;
                }
            }
        });
    }
    updateScale(scale) {
        if (!this._shouldScale) {
            return;
        }
        // First apply (no prevState) or animation disabled: snap to scale, don't animate.
        if (!this.prevState || this._animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "visual.stateScale");
            const fromScale = this._currentScale;
            if (!scale.equal(fromScale)) {
                // Apply the relative scale (localScale * target/from) with native vec methods:
                // scaleInPlace is one crossing and allocation-free. Component math (local.x = …)
                // would be cheaper-looking but each .x/.y/.z access is its own native crossing.
                const local = this.transform.getLocalScale();
                local.scaleInPlace(scale.div(fromScale));
                this.transform.setLocalScale(local);
                this.onScaleChangedEvent.invoke({ from: fromScale, current: scale });
            }
            this._currentScale = scale.clone();
            return;
        }
        const from = this._currentScale;
        // Same guard as updatePosition: a same-frame A→B→A lands here before B
        // ticks, and a zero-distance tween would sit claimed until the next one.
        if (scale.equal(from)) {
            Motion_1.Motion.killTweensOf(this, "visual.stateScale");
            return;
        }
        this._scaleTransitionFrom = new vec3(from.x, from.y, from.z);
        (0, StateMotion_1.animateState)({
            intent: "state.visual.scale",
            target: this,
            channel: this._scaleChannel,
            value: new vec3(scale.x, scale.y, scale.z),
            duration: scale.distance(from) * this._animateDuration,
            ease: animate_1.easingFunctions[this.motionEasing]
        });
    }
    updatePosition(pos) {
        if (!this._shouldTranslate) {
            return;
        }
        // First apply (no prevState) or animation disabled: snap to position, don't animate.
        if (!this.prevState || this._animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "visual.statePosition");
            const fromPos = this._currentPosition;
            if (!pos.equal(fromPos)) {
                // Apply the relative translation (localPos + (target - from)) with native vec
                // methods: addInPlace is one crossing and allocation-free. Component math
                // (local.x = …) would be more native crossings (one per .x/.y/.z access).
                const local = this.transform.getLocalPosition();
                local.addInPlace(pos.sub(fromPos));
                this.transform.setLocalPosition(local);
                this.onPositionChangedEvent.invoke({ from: fromPos, current: pos });
            }
            this._currentPosition = pos.clone();
            return;
        }
        const from = this._currentPosition;
        // If both zero, return early — but kill any in-flight tween first: a
        // same-frame A→B→A lands here before B ever ticks and must not leave B
        // claimed and running.
        if (pos.equal(from) && pos.equal(vec3.zero())) {
            Motion_1.Motion.killTweensOf(this, "visual.statePosition");
            return;
        }
        this._positionTransitionFrom = new vec3(from.x, from.y, from.z);
        (0, StateMotion_1.animateState)({
            intent: "state.visual.position",
            target: this,
            channel: this._positionChannel,
            value: new vec3(pos.x, pos.y, pos.z),
            duration: pos.distance(from) * this._animateDuration,
            ease: animate_1.easingFunctions[this.motionEasing]
        });
    }
    updateShouldPosition(shouldPosition) {
        // This would be used by the parent Visual class to determine
        // whether to apply position changes for the current state
        // The actual position updates are handled by the base Visual class
        const wasTranslating = this._shouldTranslate;
        this._shouldTranslate = shouldPosition;
        if (wasTranslating && !this._shouldTranslate) {
            Motion_1.Motion.killTweensOf(this, "visual.statePosition");
        }
    }
    updateShouldScale(shouldScale) {
        // This would be used by the parent Visual class to determine
        // whether to apply scale changes for the current state
        // The actual scale updates are handled by the base Visual class
        const wasScaling = this._shouldScale;
        this._shouldScale = shouldScale;
        if (wasScaling && !this._shouldScale) {
            Motion_1.Motion.killTweensOf(this, "visual.stateScale");
        }
    }
    applyStyleProperty(parameters, parameterName, setters) {
        const defaultParams = parameters.default;
        const defaultValue = defaultParams?.[parameterName];
        const hasDefault = defaultValue !== undefined;
        for (const stateName in setters) {
            const stateParams = parameters[stateName];
            const stateValue = stateParams?.[parameterName];
            const valueToSet = stateValue !== undefined ? stateValue : hasDefault ? defaultValue : undefined;
            if (valueToSet !== undefined) {
                setters[stateName](valueToSet);
            }
        }
    }
    applyStyleParameters(parameters) {
        this.applyStyleProperty(parameters, "baseColor", {
            default: (value) => (this.baseDefaultColor = value),
            hovered: (value) => (this.baseHoveredColor = value),
            triggered: (value) => (this.baseTriggeredColor = value),
            inactive: (value) => (this.baseInactiveColor = value),
            toggledDefault: (value) => (this.baseToggledDefaultColor = value),
            toggledHovered: (value) => (this.baseToggledHoveredColor = value),
            toggledTriggered: (value) => (this.baseToggledTriggeredColor = value)
        });
        // shouldPosition
        this.applyStyleProperty(parameters, "shouldPosition", {
            default: (value) => (this.defaultShouldPosition = value),
            hovered: (value) => (this.hoveredShouldPosition = value),
            triggered: (value) => (this.triggeredShouldPosition = value),
            inactive: (value) => (this.inactiveShouldPosition = value),
            toggledDefault: (value) => (this.toggledDefaultShouldPosition = value),
            toggledHovered: (value) => (this.toggledHoveredShouldPosition = value),
            toggledTriggered: (value) => (this.toggledTriggeredShouldPosition = value)
        });
        // shouldScale
        this.applyStyleProperty(parameters, "shouldScale", {
            default: (value) => (this.defaultShouldScale = value),
            hovered: (value) => (this.hoveredShouldScale = value),
            triggered: (value) => (this.triggeredShouldScale = value),
            inactive: (value) => (this.inactiveShouldScale = value),
            toggledDefault: (value) => (this.toggledDefaultShouldScale = value),
            toggledHovered: (value) => (this.toggledHoveredShouldScale = value),
            toggledTriggered: (value) => (this.toggledTriggeredShouldScale = value)
        });
        // localPosition
        this.applyStyleProperty(parameters, "localPosition", {
            default: (value) => (this.defaultPosition = value),
            hovered: (value) => (this.hoveredPosition = value),
            triggered: (value) => (this.triggeredPosition = value),
            inactive: (value) => (this.inactivePosition = value),
            toggledDefault: (value) => (this.toggledPosition = value),
            toggledHovered: (value) => (this.toggledHoveredPosition = value),
            toggledTriggered: (value) => (this.toggledTriggeredPosition = value)
        });
        // localScale
        this.applyStyleProperty(parameters, "localScale", {
            default: (value) => (this.defaultScale = value),
            hovered: (value) => (this.hoveredScale = value),
            triggered: (value) => (this.triggeredScale = value),
            inactive: (value) => (this.inactiveScale = value),
            toggledDefault: (value) => (this.toggledScale = value),
            toggledHovered: (value) => (this.toggledHoveredScale = value),
            toggledTriggered: (value) => (this.toggledTriggeredScale = value)
        });
    }
    /**
     * Applies the current state object without changing state identity.
     */
    applyCurrentVisualState() {
        if (!this._state) {
            return;
        }
        this.updateColors(this._state.baseColor);
        this.updateScale(this._state.localScale);
        this.updatePosition(this._state.localPosition);
        this.updateShouldPosition(this._state.shouldPosition);
        this.updateShouldScale(this._state.shouldScale);
    }
    /**
     * First-paint hook. Subclasses that can paint synchronously override this to apply
     * the resolved state through the normal appliers (with prevState still null, so the
     * update* helpers snap instead of animating). Returning true tells initialize() the
     * paint already happened, so the deferred LateUpdate rebuild can stay dormant. The
     * default returns false — the visual relies on configureMesh defaults plus the
     * one-shot LateUpdate rebuild.
     */
    applyInitialVisualState() {
        return false;
    }
    updateVisualStates() {
        this.verifyStates();
        this.setState(this.stateName);
    }
    verifyStates() {
        for (const stateName of Object.values(Element_1.StateName)) {
            if (!this.visualStates.has(stateName)) {
                log.d(`WARNING, missing state: ${stateName}, replaced with default state`);
                const isToggleState = stateName === Element_1.StateName.toggledDefault || stateName === Element_1.StateName.toggledHovered;
                this.visualStates.set(stateName, isToggleState ? this.visualStates.get(Element_1.StateName.hovered) : this.visualStates.get(Element_1.StateName.default));
            }
        }
    }
    /**
     * This function checks if the input is an object with both `visualElementType` and `style` properties,
     * and that both properties are strings. Returns `true` if the input matches the `VisualStyleKey`,
     * otherwise returns `false`.
     *
     * @param style - The value to check, which may be a `VisualStyleKey`, a partial `VisualParameters`, or `undefined`.
     * @returns `true` if `style` is a `VisualStyleKey`, otherwise `false`.
     */
    isVisualStyleKey(style) {
        return (style !== undefined &&
            typeof style === "object" &&
            "visualElementType" in style &&
            "style" in style &&
            typeof style.visualElementType === "string" &&
            typeof style.style === "string");
    }
}
exports.Visual = Visual;
//# sourceMappingURL=Visual.js.map