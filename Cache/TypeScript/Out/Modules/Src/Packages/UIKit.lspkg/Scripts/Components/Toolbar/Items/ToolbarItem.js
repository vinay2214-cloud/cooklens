"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolbarItem = void 0;
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const ReplayEvent_1 = require("InteractionKit.lspkg/Utils/ReplayEvent");
const Tooltip_1 = require("../../../Tooltip");
const SceneUtilities_1 = require("../../../Utility/SceneUtilities");
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
/**
 * Base class for toolbar items (button, text field, slider, toggle, separator, custom).
 * Obtained via {@link Toolbar.getItem} or {@link Toolbar.allItems}. Subclasses are created by the toolbar factory.
 */
class ToolbarItem extends BaseScriptComponent {
    constructor() {
        super();
        this._computedSize = vec2.zero();
        this.DISABLED_ALPHA = 0.2;
        this._size = new vec3(6, 3, 3);
        this._inactive = false;
        this.managedSceneObjects = new Set();
        this.managedComponents = new Set();
        this._transform = this.sceneObject.getTransform();
        this._cachedDirection = ToolbarSchema_1.ToolbarDirections.HORIZONTAL;
        // The toolbar's flat base render order (invariant 4 of the Canvas model):
        // every renderable this item creates carries it, so the toolbar's Hierarchy
        // Canvas orders items by tree order and z rather than by a per-item bump.
        // Set by the factory before initializeWithConfig and re-pushed by
        // Toolbar.renderOrder; an explicit config.renderOrder outranks it.
        this._baseRenderOrder = 0;
        this._itemInitialized = false;
        // The toolbar-level display alpha last pushed by Toolbar.applyDisplayAlpha():
        // the reveal gate times any auto-hide fade, WITHOUT this item's own
        // config.alpha. Stored because every later alpha write has to fold it back in.
        // Re-deriving from config.alpha alone made an `inactive` toggle REVEAL the item
        // on a hidden bar and leave it there, since applyDisplayAlpha() re-runs only on
        // the one-shot reveal flip or an explicit alpha/opacity write.
        this._toolbarAlpha = 1;
        // Canonical-component host. The wrapper stays on the anchor SceneObject
        // (pinned at container-local origin); the Button / Slider / Switch /
        // TextInputField and its single ToolbarFlexItem live on this Content child so
        // the flow layout writes the child's local position in container-local space.
        // Null for Separator and Custom, which keep no Content-child canonical Element.
        this._contentObject = null;
        this._contentTransform = null;
        this._tooltip = null;
        this._tooltipTransform = null;
        this._tooltipSize = vec2.zero();
        this.onTriggerUpEvent = new Event_1.default();
        /** Fires when the user completes a trigger interaction on this item. */
        this.onTriggerUp = this.onTriggerUpEvent.publicApi();
        this.onTriggerDownEvent = new Event_1.default();
        /** Fires when the user begins a trigger interaction on this item. */
        this.onTriggerDown = this.onTriggerDownEvent.publicApi();
        this.onHoverEnterEvent = new Event_1.default();
        /** Fires when the user's hand or pointer enters this item. */
        this.onHoverEnter = this.onHoverEnterEvent.publicApi();
        this.onHoverExitEvent = new Event_1.default();
        /** Fires when the user's hand or pointer exits this item. */
        this.onHoverExit = this.onHoverExitEvent.publicApi();
        this.onInitializedEvent = new ReplayEvent_1.default();
        /** Fires once when the item has been fully initialized via initializeWithConfig. */
        this.onInitialized = this.onInitializedEvent.publicApi();
        this.onSizeChangedEvent = new Event_1.default();
        /** Fires when the item's computed size changes. */
        this.onSizeChanged = this.onSizeChangedEvent.publicApi();
    }
    __initialize() {
        super.__initialize();
        this._computedSize = vec2.zero();
        this.DISABLED_ALPHA = 0.2;
        this._size = new vec3(6, 3, 3);
        this._inactive = false;
        this.managedSceneObjects = new Set();
        this.managedComponents = new Set();
        this._transform = this.sceneObject.getTransform();
        this._cachedDirection = ToolbarSchema_1.ToolbarDirections.HORIZONTAL;
        // The toolbar's flat base render order (invariant 4 of the Canvas model):
        // every renderable this item creates carries it, so the toolbar's Hierarchy
        // Canvas orders items by tree order and z rather than by a per-item bump.
        // Set by the factory before initializeWithConfig and re-pushed by
        // Toolbar.renderOrder; an explicit config.renderOrder outranks it.
        this._baseRenderOrder = 0;
        this._itemInitialized = false;
        // The toolbar-level display alpha last pushed by Toolbar.applyDisplayAlpha():
        // the reveal gate times any auto-hide fade, WITHOUT this item's own
        // config.alpha. Stored because every later alpha write has to fold it back in.
        // Re-deriving from config.alpha alone made an `inactive` toggle REVEAL the item
        // on a hidden bar and leave it there, since applyDisplayAlpha() re-runs only on
        // the one-shot reveal flip or an explicit alpha/opacity write.
        this._toolbarAlpha = 1;
        // Canonical-component host. The wrapper stays on the anchor SceneObject
        // (pinned at container-local origin); the Button / Slider / Switch /
        // TextInputField and its single ToolbarFlexItem live on this Content child so
        // the flow layout writes the child's local position in container-local space.
        // Null for Separator and Custom, which keep no Content-child canonical Element.
        this._contentObject = null;
        this._contentTransform = null;
        this._tooltip = null;
        this._tooltipTransform = null;
        this._tooltipSize = vec2.zero();
        this.onTriggerUpEvent = new Event_1.default();
        /** Fires when the user completes a trigger interaction on this item. */
        this.onTriggerUp = this.onTriggerUpEvent.publicApi();
        this.onTriggerDownEvent = new Event_1.default();
        /** Fires when the user begins a trigger interaction on this item. */
        this.onTriggerDown = this.onTriggerDownEvent.publicApi();
        this.onHoverEnterEvent = new Event_1.default();
        /** Fires when the user's hand or pointer enters this item. */
        this.onHoverEnter = this.onHoverEnterEvent.publicApi();
        this.onHoverExitEvent = new Event_1.default();
        /** Fires when the user's hand or pointer exits this item. */
        this.onHoverExit = this.onHoverExitEvent.publicApi();
        this.onInitializedEvent = new ReplayEvent_1.default();
        /** Fires once when the item has been fully initialized via initializeWithConfig. */
        this.onInitialized = this.onInitializedEvent.publicApi();
        this.onSizeChangedEvent = new Event_1.default();
        /** Fires when the item's computed size changes. */
        this.onSizeChanged = this.onSizeChangedEvent.publicApi();
    }
    // --- ToolbarItem API ---
    /** Unique id of this item (from config or generated). */
    get id() {
        return this._config.id;
    }
    /** Config used to create this item. */
    get config() {
        return this._config;
    }
    /**
     * The draw order this item's renderables carry: `config.renderOrder` when the
     * consumer set one, else the toolbar's flat base order ({@link Toolbar.renderOrder}).
     */
    get renderOrder() {
        return this._config?.renderOrder ?? this._baseRenderOrder;
    }
    /**
     * Adopts the toolbar's base render order. Called by the toolbar factory before
     * {@link initializeWithConfig} and by the toolbar whenever its `renderOrder`
     * changes; not for external callers. A live item without an explicit
     * `config.renderOrder` re-applies the new order through its own visual hierarchy.
     */
    setBaseRenderOrder(order) {
        if (this._baseRenderOrder === order) {
            return;
        }
        this._baseRenderOrder = order;
        if (this._itemInitialized && this._config?.renderOrder === undefined) {
            this.applyRenderOrder(order);
        }
        this.syncTooltipRenderOrder();
    }
    /**
     * The hover tooltip for this item, or null when `config.tooltip` was unset.
     * Set its `tip` to change the text at runtime (e.g. refresh/cancel). Its render
     * order follows the item's, 1000 above it; an order set on the tooltip directly
     * lasts until the toolbar's `renderOrder` next changes.
     */
    get tooltip() {
        return this._tooltip;
    }
    /** Size assigned by layout in centimeters (width, height). */
    get computedSize() {
        return this._computedSize;
    }
    set computedSize(size) {
        this._computedSize = size;
        this._size = new vec3(size.x, size.y, this._size.z);
        this.onSizeChangedEvent.invoke(this._size);
    }
    /** Transform of this item's scene object. */
    get transform() {
        return this._transform;
    }
    /**
     * The Content child hosting the canonical component and its ToolbarFlexItem,
     * or null for Separator / Custom (which keep no Content-child Element). Set by
     * the factory before {@link initializeWithConfig}.
     */
    get contentObject() {
        return this._contentObject;
    }
    /** Transform of the {@link contentObject}, or null when there is none. */
    get contentTransform() {
        return this._contentTransform;
    }
    /**
     * Assigns the Content child that hosts this item's canonical component. Called
     * by the toolbar factory before {@link initializeWithConfig}; not for external
     * callers.
     */
    setContentObject(contentObject) {
        this._contentObject = contentObject;
        this._contentTransform = contentObject.getTransform();
    }
    /**
     * The width the canonical component must span at apply time, or -1 for the
     * flex-allocated width (identity). Overridden by items whose canonical size
     * differs from the flex cross allocation (vertical FILL toggle spans the
     * toolbar content width while its cell stays a primary-axis grow member).
     */
    getContentApplyWidthOverride(_contentSpace, _isHorizontal) {
        return -1;
    }
    /** Current size of this item. */
    get size() {
        return this._size;
    }
    /** When true, the item is visible but not interactive. */
    get inactive() {
        return this._inactive;
    }
    set inactive(value) {
        this._inactive = value;
        this._config.inactive = value;
        if (value) {
            this._tooltip?.setOn(false);
        }
        this.onInactiveChanged(value);
        this.updateDisabledVisuals(value);
    }
    /** Whether this item's canonical content rotates for the current toolbar direction. */
    shouldTransposeLayout() {
        return false;
    }
    /** Final geometry used when another item is positioned relative to this item. */
    getAttachmentTargetSize() {
        const computed = this.computedSize;
        if (computed.x > 0 && computed.y > 0) {
            return computed;
        }
        const intrinsic = this.intrinsicSize;
        return intrinsic.x > 0 && intrinsic.y > 0 ? intrinsic : new vec2(3, 3);
    }
    /**
     * Called by the toolbar when the item is created. Not intended for external callers.
     */
    initializeWithConfig(config) {
        this._config = config;
        this._cachedDirection = (0, ToolbarSchema_1.getToolbarDirectionFromSceneObject)(this.sceneObject);
        if (config.alpha !== undefined) {
            this.setAlpha(config.alpha);
        }
        this.setupCallbacks();
        this.initialize();
        if (this._config.tooltip) {
            this.createTooltip(this._config.tooltip);
        }
        if (config.inactive !== undefined) {
            this.inactive = config.inactive;
        }
        this._itemInitialized = true;
        this.onInitializedEvent.invoke();
    }
    /**
     * Called by the toolbar to determine the final layout size before positioning.
     * Override in subclasses to apply type-specific size corrections.
     */
    getFinalLayoutSize(layoutSize, _contentSpace) {
        return layoutSize;
    }
    /**
     * Adopts the toolbar's display alpha: the reveal gate times any auto-hide fade.
     * Called by Toolbar when that changes. This item folds in its own
     * `config.alpha`, so the caller passes the toolbar factor, NOT the product.
     */
    applyAlpha(toolbarAlpha) {
        this._toolbarAlpha = toolbarAlpha;
        this.refreshVisualAlpha();
    }
    /** Returns the direction (horizontal or vertical) of the parent toolbar. */
    getToolbarDirection() {
        return this._cachedDirection;
    }
    onAwake() {
        this.createEvent("OnDestroyEvent").bind(() => this.release());
        // A disabled item keeps receiving the toolbar's alpha, but enabling it runs its
        // components' own OnEnable after this one (the engine enables top-down), and
        // those turn their renderables back on at any alpha (VisualElement.onEnabled).
        // So the alpha is re-applied in that frame's LateUpdate, once they have run.
        const reapplyAlpha = this.createEvent("LateUpdateEvent");
        reapplyAlpha.enabled = false;
        reapplyAlpha.bind(() => {
            reapplyAlpha.enabled = false;
            if (this._config) {
                this.refreshVisualAlpha();
            }
        });
        this.createEvent("OnEnableEvent").bind(() => {
            reapplyAlpha.enabled = true;
        });
    }
    initialize() { }
    release() {
        this.managedComponents.forEach((component) => {
            if (!isNull(component) && component) {
                component.destroy();
            }
        });
        this.managedComponents.clear();
        this.managedSceneObjects.forEach((sceneObject) => {
            if (!isNull(sceneObject) && sceneObject) {
                sceneObject.destroy();
            }
        });
        this.managedSceneObjects.clear();
    }
    setupCallbacks() {
        if (this._config.onTriggerUp) {
            this.onTriggerUp.add(this._config.onTriggerUp);
        }
        if (this._config.onTriggerDown) {
            this.onTriggerDown.add(this._config.onTriggerDown);
        }
        if (this._config.onHoverEnter) {
            this.onHoverEnter.add(this._config.onHoverEnter);
        }
        if (this._config.onHoverExit) {
            this.onHoverExit.add(this._config.onHoverExit);
        }
    }
    /** The alpha this item's visuals carry: the toolbar's display alpha times `config.alpha`. */
    get composedAlpha() {
        return this._toolbarAlpha * (this._config?.alpha ?? 1);
    }
    /** Re-applies the composed alpha, folding in the inactive dim. */
    refreshVisualAlpha() {
        const alpha = this.composedAlpha;
        this.setVisualAlpha(alpha, this._inactive ? alpha * this.DISABLED_ALPHA : alpha);
    }
    setAlpha(alpha) {
        this._config.alpha = alpha;
        this.refreshVisualAlpha();
    }
    /** Forwards inactive state to the wrapped component. */
    onInactiveChanged(_inactive) { }
    /** Re-applies visual alpha for the disabled state; override for type-specific handling. */
    updateDisabledVisuals(_inactive) {
        this.refreshVisualAlpha();
    }
    /** Forwards the inner component's trigger-up event to this item's subscribers. */
    invokeOnTriggerUp(event) {
        this.onTriggerUpEvent.invoke(event);
    }
    /** Forwards the inner component's trigger-down event to this item's subscribers. */
    invokeOnTriggerDown(event) {
        this.onTriggerDownEvent.invoke(event);
    }
    /** Forwards the inner component's hover-enter event to this item's subscribers. */
    invokeOnHoverEnter(event) {
        if (this._tooltip && !this._inactive) {
            this._tooltip.setOn(true);
        }
        this.onHoverEnterEvent.invoke(event);
    }
    /** Forwards the inner component's hover-exit event to this item's subscribers. */
    invokeOnHoverExit(event) {
        this._tooltip?.setOn(false);
        this.onHoverExitEvent.invoke(event);
    }
    /**
     * Builds the hover tooltip and places it outside the item on the toolbar's
     * cross axis: above a horizontal bar (tail down), to the right of a vertical
     * bar (tail left). Repositions when either the item or the tooltip changes
     * size. The SceneObject is managed, so it is torn down with the item.
     * A top/bottom-docked frame is not yet accounted for; the tail follows the
     * toolbar direction only.
     */
    createTooltip(text) {
        const tooltipObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)("ToolbarItemTooltip", this.sceneObject);
        this.managedSceneObjects.add(tooltipObject);
        const tooltip = tooltipObject.createComponent(Tooltip_1.Tooltip.getTypeName());
        tooltip.tip = text;
        tooltip.tailEnabled = true;
        tooltip.tailDirection =
            this.getToolbarDirection() === ToolbarSchema_1.ToolbarDirections.VERTICAL ? Tooltip_1.TailDirection.Left : Tooltip_1.TailDirection.Down;
        this._tooltip = tooltip;
        this._tooltipTransform = tooltipObject.getTransform();
        this.syncTooltipRenderOrder();
        tooltip.onSizeChanged.add((size) => {
            this._tooltipSize = size;
            this.positionTooltip();
        });
        this.onSizeChanged.add(() => this.positionTooltip());
        this.positionTooltip();
    }
    // Keeps the tooltip above its item as the item's order moves.
    syncTooltipRenderOrder() {
        if (this._tooltip && !isNull(this._tooltip)) {
            this._tooltip.renderOrder = this.renderOrder + ToolbarItem.TOOLTIP_RENDER_ORDER_OFFSET;
        }
    }
    /**
     * Places the tooltip clear of the item on the cross axis, offset by both the
     * item's and the tooltip's half-size so the backing never overlaps the item.
     * The tooltip parents to the anchor, which stays at container-local origin for
     * canonical items, so the offset is measured from the Content child's laid-out
     * local position (the flow member the outer layout actually placed). Separator
     * and Custom have no Content child; their anchor is placed by the flow layout,
     * so the base is origin and the anchor-relative offset already tracks the item.
     */
    positionTooltip() {
        if (!this._tooltipTransform)
            return;
        const base = this._contentTransform ? this._contentTransform.getLocalPosition() : vec3.zero();
        if (this.getToolbarDirection() === ToolbarSchema_1.ToolbarDirections.VERTICAL) {
            const x = base.x + this._size.x / 2 + this._tooltipSize.x / 2 + ToolbarItem.TOOLTIP_GAP;
            this._tooltipTransform.setLocalPosition(new vec3(x, base.y, base.z + 0.1));
        }
        else {
            const y = base.y + this._size.y / 2 + this._tooltipSize.y / 2 + ToolbarItem.TOOLTIP_GAP;
            this._tooltipTransform.setLocalPosition(new vec3(base.x, y, base.z + 0.1));
        }
    }
}
exports.ToolbarItem = ToolbarItem;
ToolbarItem.TOOLTIP_GAP = 0.5;
// How far above its item a tooltip draws: the 1000 that Tooltip's field
// initializer intends. A Tooltip created at runtime starts at 0 instead (its
// int input's default), so the item sets the order itself.
ToolbarItem.TOOLTIP_RENDER_ORDER_OFFSET = 1000;
//# sourceMappingURL=ToolbarItem.js.map