"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GrabHandle = exports.HANDLE_ACTIVE_COLOR = exports.HANDLE_DEFAULT_COLOR = exports.HANDLE_HEIGHT_RATIO = exports.HANDLE_WIDTH_RATIO = void 0;
const Interactable_1 = require("InteractionKit.lspkg/Components/Interaction/Interactable/Interactable");
const Interactor_1 = require("InteractionKit.lspkg/Core/Interactor/Interactor");
const animate_1 = require("InteractionKit.lspkg/Utils/animate");
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const Assets_1 = require("../../../../Utility/Assets");
const SceneUtilities_1 = require("../../../../Utility/SceneUtilities");
const TextManipulationUtils_1 = require("../../../../Utility/TextManipulationUtils");
const UIKitUtilities_1 = require("../../../../Utility/UIKitUtilities");
const GRAB_HANDLE_MATERIAL_ASSET = requireAsset("../../../../../Materials/GrabHandleMat.mat");
// Handle size ratios relative to visual height
exports.HANDLE_WIDTH_RATIO = 0.15; // Width as fraction of visual height
exports.HANDLE_HEIGHT_RATIO = 1.3;
exports.HANDLE_DEFAULT_COLOR = new vec4(85 / 255, 115 / 255, 101 / 255, 0.4);
exports.HANDLE_ACTIVE_COLOR = new vec4(1, 1, 1, 0.4);
// Foreground-most of the text-manipulation visuals; the Z ladder (highlight
// 0.005 -> caret 0.008 -> handles) is cosmetic agreement with the draw order,
// see CaretRenderer.
const HANDLE_Z_OFFSET = 0.01;
// Collider size ratio
const HANDLE_COLLIDER_RELATIVE_WIDTH = 5;
const HANDLE_COLLIDER_RELATIVE_HEIGHT = 2;
const HANDLE_COLLIDER_DEPTH = 0.1;
// Animation
const COLOR_ANIMATION_DURATION = 0.15;
const SNAP_BACK_ANIMATION_DURATION = 0.2;
/**
 * Handles visual rendering and interaction for a text selection grab handle.
 */
class GrabHandle {
    /**
     * Gets the local position of the handle.
     */
    get position() {
        return this.transform.getLocalPosition();
    }
    /**
     * Sets the local position of the handle, cancelling any ongoing snap-back animations.
     *
     * @param pos - The new local position
     */
    set position(pos) {
        this.targetPosition.x = pos.x;
        this.targetPosition.y = pos.y;
        this.targetPosition.z = pos.z;
        // Cancel any ongoing snap-back animations so it doesn't fight this setter
        this.positionAnimationCancelSet.cancel();
        this.transform.setLocalPosition(pos);
    }
    get defaultColor() {
        return this._defaultColor;
    }
    set defaultColor(color) {
        if (color === undefined)
            return;
        this._defaultColor.copyFrom(color);
        if (!this.isHovered && !this.isDragging) {
            this.colorAnimationCancelSet.cancel();
            this.setHandleColor(this._defaultColor);
        }
    }
    get activeColor() {
        return this._activeColor;
    }
    set activeColor(color) {
        if (color === undefined)
            return;
        this._activeColor.copyFrom(color);
        if (this.isHovered || this.isDragging) {
            this.colorAnimationCancelSet.cancel();
            this.setHandleColor(this._activeColor);
        }
    }
    constructor(parent, renderOrder, handleSide, defaultColor = exports.HANDLE_DEFAULT_COLOR, activeColor = exports.HANDLE_ACTIVE_COLOR) {
        this.colorAnimationCancelSet = new animate_1.CancelSet();
        this.positionAnimationCancelSet = new animate_1.CancelSet();
        this.isHovered = false;
        this.isDragging = false;
        this.targetPosition = vec3.zero();
        this._compensatedAnchorPosition = vec3.zero();
        this._handlePosition = vec3.zero();
        this._handleScale = vec3.one();
        this._handleColor = vec4.zero();
        this._defaultColor = vec4.zero();
        this._activeColor = vec4.zero();
        this._startPosition = vec3.zero();
        this._startColor = vec4.zero();
        this._endColor = vec4.zero();
        // Visual height for scaling - all sizes derive from this
        this._visualHeight = 0;
        this._handleWidth = 0;
        this.dragStartWorldPos = null;
        this.unsubscribes = [];
        this.onDragUpdateEvent = new Event_1.default();
        /**
         * Event triggered when the handle is dragged.
         */
        this.onDragUpdate = this.onDragUpdateEvent.publicApi();
        this.onDragStartEvent = new Event_1.default();
        /**
         * Event triggered when the handle drag starts.
         */
        this.onDragStart = this.onDragStartEvent.publicApi();
        this.onDragEndEvent = new Event_1.default();
        /**
         * Event triggered when the handle drag ends.
         */
        this.onDragEnd = this.onDragEndEvent.publicApi();
        this.onPositionAnimationUpdate = (t) => {
            this._handlePosition.x = this._startPosition.x + (this.targetPosition.x - this._startPosition.x) * t;
            this._handlePosition.y = this._startPosition.y + (this.targetPosition.y - this._startPosition.y) * t;
            this._handlePosition.z = this._startPosition.z + (this.targetPosition.z - this._startPosition.z) * t;
            this.transform.setLocalPosition(this._handlePosition);
        };
        this.onColorAnimationUpdate = (t) => {
            this.rmv.mainPass.baseColor = (0, UIKitUtilities_1.colorLerp)(this._startColor, this._endColor, t);
        };
        this.handleSide = handleSide;
        this._defaultColor.copyFrom(defaultColor);
        this._activeColor.copyFrom(activeColor);
        // Create scene object
        this.sceneObject = global.scene.createSceneObject(`Handle_${handleSide}`);
        // Layer is not inherited from the parent; copy it so the Text's Camera renders the handle.
        this.sceneObject.layer = parent.layer;
        this.sceneObject.setParent(parent);
        this.transform = this.sceneObject.getTransform();
        // Create visual
        this.rmv = this.sceneObject.createComponent("RenderMeshVisual");
        this.rmv.mesh = Assets_1.UNIT_PLANE_MESH_ASSET;
        this.rmv.mainMaterial = GRAB_HANDLE_MATERIAL_ASSET.clone();
        // Transparent chrome: depth-test, never depth-write (see CaretRenderer).
        // GrabHandleMat.mat already ships these flags; set here so the invariant
        // does not depend on the asset.
        this.rmv.mainMaterial.mainPass.depthTest = true;
        this.rmv.mainMaterial.mainPass.depthWrite = false;
        // Flat by default; TextManipulationModule.applyRenderOrders owns the
        // no-Canvas fallback bump.
        this.rmv.setRenderOrder(renderOrder);
        this.setHandleColor(this._defaultColor);
        // Create collider
        this.collider = this.sceneObject.createComponent("Physics.ColliderComponent");
        this.initColliderShape();
        this.collider.intangible = false;
        this.collider.fitVisual = false;
        this.collider.debugDrawEnabled = false;
        // Create interactable
        this.interactable = this.sceneObject.createComponent(Interactable_1.Interactable.getTypeName());
        this.interactable.targetingMode = Interactor_1.TargetingMode.All;
        this.interactable.enableInstantDrag = true;
        this.interactable.colliders = [this.collider];
        // Bind events
        this.unsubscribes.push(this.interactable.onHoverEnter.add(() => {
            this.isHovered = true;
            this.onHandleHoverEnter();
        }), this.interactable.onHoverExit.add(() => {
            this.isHovered = false;
            if (!this.isDragging) {
                this.onHandleHoverExit();
            }
        }), this.interactable.onDragStart.add((event) => {
            this.isDragging = true;
            this.onHandleDragStart(event);
        }), this.interactable.onDragUpdate.add((event) => {
            if (this.isDragging) {
                this.onHandleDragUpdate(event);
            }
        }), this.interactable.onDragEnd.add((event) => {
            if (this.isDragging) {
                this.isDragging = false;
                this.onHandleDragEnd(event);
            }
        }), this.interactable.onTriggerEnd.add((event) => {
            if (this.isDragging) {
                this.isDragging = false;
                this.onHandleDragEnd(event);
            }
        }), this.interactable.onTriggerEndOutside.add((event) => {
            if (this.isDragging) {
                this.isDragging = false;
                this.onHandleDragEnd(event);
            }
        }), this.interactable.onTriggerCanceled.add((event) => {
            if (this.isDragging) {
                this.isDragging = false;
                this.onHandleDragEnd(event);
            }
        }));
        // Initialize as hidden. Mirror the RMV's enabled flag to the scene object's at every toggle
        // site so a hidden handle doesn't leave an alpha-0 RenderMeshVisual enabled in the render pipeline.
        this.sceneObject.enabled = false;
        this.rmv.enabled = false;
    }
    /** Keeps the handle in the text input's shared hierarchy-sorted render-order band. */
    set renderOrder(renderOrder) {
        this.rmv.setRenderOrder(renderOrder);
    }
    /** Re-appends the handle after a lazily created caret while preserving its local transform. */
    moveToForeground() {
        if (isNull(this.sceneObject))
            return;
        (0, SceneUtilities_1.reappendChild)(this.sceneObject);
    }
    /**
     * Destroys the handle and cleans up resources.
     */
    destroy() {
        this.colorAnimationCancelSet.cancel();
        this.positionAnimationCancelSet.cancel();
        this.unsubscribes.forEach((unsub) => unsub());
        this.unsubscribes = [];
        if (!isNull(this.sceneObject)) {
            this.sceneObject.destroy();
        }
    }
    /**
     * Shows the handle.
     */
    show() {
        this.sceneObject.enabled = true;
        this.rmv.enabled = true;
    }
    /**
     * Hides the handle.
     */
    hide() {
        this.colorAnimationCancelSet.cancel();
        this.positionAnimationCancelSet.cancel();
        this.sceneObject.enabled = false;
        this.rmv.enabled = false;
        this.isHovered = false;
        this.setHandleColor(this._defaultColor);
    }
    /**
     * Updates the visual position of the handle, either animating to it (if releasing)
     * or snapping directly to it.
     * Note: `pos` should already be compensated for this handle's physical side.
     *
     * @param pos - The compensated local anchor to align with
     * @param isReleasing - Whether the handle is being released and should animate to position
     */
    updateVisualState(pos, isReleasing) {
        const widthOffset = this.getSideDirection(this.handleSide) * (this._handleWidth / 2);
        this._handlePosition.x = pos.x + widthOffset;
        this._handlePosition.y = pos.y + this._visualHeight * TextManipulationUtils_1.LINE_CENTER_OFFSET_RATIO;
        this._handlePosition.z = HANDLE_Z_OFFSET;
        if (!this.isDragging && isReleasing) {
            this.targetPosition.x = this._handlePosition.x;
            this.targetPosition.y = this._handlePosition.y;
            this.targetPosition.z = this._handlePosition.z;
            this.animateToTargetPosition(() => {
                if (!this.isHovered)
                    this.animateToDefaultColor();
            });
        }
        else {
            this.position = this._handlePosition;
        }
    }
    /**
     * Updates from highlight rect bounds, compensating when the anchor side differs
     * from this handle's physical side.
     *
     * @param rect - The highlight rect to align with
     * @param anchorSide - The side of the highlight rect this handle should attach to
     * @param isReleasing - Whether the handle is being released and should animate to position
     */
    updateVisualStateFromRect(rect, anchorSide, isReleasing) {
        const anchorX = anchorSide === "left" ? rect.leftX : rect.rightX;
        this.updateVisualHeight(rect.height);
        this._compensatedAnchorPosition.x = this.getCompensatedAnchorX(anchorX, anchorSide);
        this._compensatedAnchorPosition.y = rect.handleAnchorY;
        this._compensatedAnchorPosition.z = 0;
        this.updateVisualState(this._compensatedAnchorPosition, isReleasing);
    }
    updateVisualHeight(height) {
        if (this._visualHeight === height) {
            return;
        }
        this._visualHeight = height;
        this._handleWidth = height * exports.HANDLE_WIDTH_RATIO;
        this._handleScale.x = this._handleWidth;
        this._handleScale.y = height * exports.HANDLE_HEIGHT_RATIO;
        this._handleScale.z = 1;
        this.transform.setLocalScale(this._handleScale);
    }
    /**
     * Event handler for when dragging starts.
     *
     * @param event - The interactor event
     */
    onHandleDragStart(event) {
        this.dragStartWorldPos = event.interactor?.planecastPoint;
        this.onDragStartEvent.invoke(event);
        this.animateToActiveColor();
    }
    /**
     * Event handler for when the handle is hovered.
     */
    onHandleHoverEnter() {
        this.animateToActiveColor();
    }
    /**
     * Event handler for when the handle hover ends.
     */
    onHandleHoverExit() {
        this.animateToDefaultColor();
    }
    /**
     * Event handler for drag updates.
     *
     * @param event - The interactor event
     */
    onHandleDragUpdate(event) {
        const pos = event.interactor?.planecastPoint;
        // Skip update to avoid janky jumps
        if (!pos || !this.dragStartWorldPos)
            return;
        this.onDragUpdateEvent.invoke({
            dragStartWorldPosition: this.dragStartWorldPos,
            dragCurrentWorldPosition: pos
        });
    }
    /**
     * Event handler for when dragging ends.
     *
     * @param event - The interactor event
     */
    onHandleDragEnd(event) {
        this.dragStartWorldPos = null;
        this.onDragEndEvent.invoke(event);
        if (!this.isHovered) {
            this.animateToDefaultColor();
        }
    }
    getSideDirection(side) {
        return side === "left" ? -1 : 1;
    }
    getCompensatedAnchorX(anchorX, anchorSide) {
        const desiredOffsetDirection = this.getSideDirection(anchorSide);
        const handleOffsetDirection = this.getSideDirection(this.handleSide);
        return anchorX + ((desiredOffsetDirection - handleOffsetDirection) * this._handleWidth) / 2;
    }
    setHandleColor(color) {
        this._handleColor.x = color.x;
        this._handleColor.y = color.y;
        this._handleColor.z = color.z;
        this._handleColor.w = color.w;
        this.rmv.mainPass.baseColor = this._handleColor;
    }
    animateToDefaultColor() {
        this.animateToTargetColor(this._defaultColor);
    }
    animateToActiveColor() {
        this.animateToTargetColor(this._activeColor);
    }
    /**
     * Animates the handle position back to its target highlight side.
     *
     * @param onComplete - Optional callback when animation finishes
     */
    animateToTargetPosition(onComplete) {
        this.positionAnimationCancelSet.cancel();
        const startPos = this.position;
        this._startPosition.x = startPos.x;
        this._startPosition.y = startPos.y;
        this._startPosition.z = startPos.z;
        (0, animate_1.default)({
            duration: SNAP_BACK_ANIMATION_DURATION,
            easing: "ease-out-cubic",
            cancelSet: this.positionAnimationCancelSet,
            update: this.onPositionAnimationUpdate,
            ended: onComplete
        });
    }
    /**
     * Animates the handle color to a target color.
     *
     * @param targetColor - The color to animate to
     */
    animateToTargetColor(targetColor) {
        this.colorAnimationCancelSet.cancel();
        const currentColor = this.rmv.mainPass.baseColor;
        this._startColor.x = currentColor.x;
        this._startColor.y = currentColor.y;
        this._startColor.z = currentColor.z;
        this._startColor.w = currentColor.w;
        this._endColor.x = targetColor.x;
        this._endColor.y = targetColor.y;
        this._endColor.z = targetColor.z;
        this._endColor.w = targetColor.w;
        (0, animate_1.default)({
            duration: COLOR_ANIMATION_DURATION,
            easing: "ease-out-cubic",
            cancelSet: this.colorAnimationCancelSet,
            update: this.onColorAnimationUpdate
        });
    }
    initColliderShape() {
        const shape = Shape.createBoxShape();
        shape.size = new vec3(HANDLE_COLLIDER_RELATIVE_WIDTH, HANDLE_COLLIDER_RELATIVE_HEIGHT, HANDLE_COLLIDER_DEPTH);
        this.collider.shape = shape;
    }
}
exports.GrabHandle = GrabHandle;
//# sourceMappingURL=GrabHandle.js.map