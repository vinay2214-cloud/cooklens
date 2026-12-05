"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Shape = void 0;
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const ReplayEvent_1 = require("InteractionKit.lspkg/Utils/ReplayEvent");
const UIKitBrands_1 = require("../Components/Layout2D/UIKitBrands");
const UIKitUtilities_1 = require("../Utility/UIKitUtilities");
// Side-effect import — register UIKit Layout2D handlers. Shape doesn't
// extend Element, so it needs its own bootstrap reference.
require("../UIKitBootstrap");
class Shape extends BaseScriptComponent {
    constructor() {
        super();
        /**
         * Type brand consumed by the Layout2D `ShapeHandler` finder. See
         * `Components/Layout2D/UIKitBrands.ts`.
         */
        this.__uikitBrand = UIKitBrands_1.UIKitBrands.Shape;
        this._renderOrder = this._renderOrder;
        this._size = this._size;
        this._depth = this._depth;
        this._transform = this.sceneObject.getTransform();
        this._usesCustomMaterial = false;
        this._initialized = false;
        // Keeps the RenderMeshVisual off while the Shape stays enabled, for owners that stop drawing
        // when nothing of the pass is visible. The enable handler respects it, so a SceneObject enable
        // cycle can't silently turn the visual back on.
        this._renderSuppressed = false;
        this.onInitializedEvent = new ReplayEvent_1.default();
        this.onSizeChangedEvent = new Event_1.default();
    }
    __initialize() {
        super.__initialize();
        /**
         * Type brand consumed by the Layout2D `ShapeHandler` finder. See
         * `Components/Layout2D/UIKitBrands.ts`.
         */
        this.__uikitBrand = UIKitBrands_1.UIKitBrands.Shape;
        this._renderOrder = this._renderOrder;
        this._size = this._size;
        this._depth = this._depth;
        this._transform = this.sceneObject.getTransform();
        this._usesCustomMaterial = false;
        this._initialized = false;
        // Keeps the RenderMeshVisual off while the Shape stays enabled, for owners that stop drawing
        // when nothing of the pass is visible. The enable handler respects it, so a SceneObject enable
        // cycle can't silently turn the visual back on.
        this._renderSuppressed = false;
        this.onInitializedEvent = new ReplayEvent_1.default();
        this.onSizeChangedEvent = new Event_1.default();
    }
    get onInitialized() {
        return (this._onInitialized ??= this.onInitializedEvent.publicApi());
    }
    /**
     * An event that is triggered when the size or depth of the shape changes.
     * The event payload is a vec3(width, height, depth).
     */
    get onSizeChanged() {
        return (this._onSizeChanged ??= this.onSizeChangedEvent.publicApi());
    }
    /**
     * Gets whether the shape is initialized.
     * @returns True if the shape is initialized, false otherwise.
     */
    get initialized() {
        return this._initialized;
    }
    /**
     * Gets the layout width in local space centimeters.
     * @returns The current width of the shape.
     */
    get width() {
        return this._size.x;
    }
    /**
     * Sets the layout width in local space centimeters.
     * @param value - The new width value.
     */
    set width(value) {
        this.size = new vec2(value, this._size.y);
    }
    /**
     * Gets the layout height in local space centimeters.
     * @returns The current height of the shape.
     */
    get height() {
        return this._size.y;
    }
    /**
     * Sets the layout height in local space centimeters.
     * @param value - The new height value.
     */
    set height(value) {
        this.size = new vec2(this._size.x, value);
    }
    /**
     * Gets the layout size as a vec3 (width, height, depth).
     * @returns The layout size with width, height, and depth.
     */
    get layoutSize() {
        return this.shapeSize;
    }
    /**
     * Gets the transform of the Shape.
     * @returns The transform of the shape.
     */
    get transform() {
        return this._transform;
    }
    /**
     * Gets the render mesh visual of the Shape.
     * @returns The render mesh visual of the shape.
     */
    get renderMeshVisual() {
        return this._rmv;
    }
    /**
     * Whether the render mesh visual is kept off while the Shape itself stays enabled.
     * Use this rather than writing `renderMeshVisual.enabled`, which the Shape resets to true
     * whenever its SceneObject is re-enabled.
     */
    get renderSuppressed() {
        return this._renderSuppressed;
    }
    set renderSuppressed(value) {
        if (value === this._renderSuppressed) {
            return;
        }
        this._renderSuppressed = value;
        if (this._initialized && !isNull(this._rmv)) {
            this._rmv.enabled = !value && this.isEnabledInHierarchy;
        }
    }
    /**
     * Gets the size of the Shape in centimeters in local space.
     * @returns The size as a vec2.
     */
    get size() {
        return this._size;
    }
    /**
     * Sets the size of the Shape in centimeters in local space.
     *
     * Stores by copy via `copyFrom` (matching `Element.set size`) — callers
     * may reuse the same vec2 reference across multiple Shapes, and external
     * mutation of the passed vec2 after the call does not alias this Shape's
     * `_size`. Short-circuits if the new size equals the current one.
     *
     * @param size - A `vec2` object representing the dimensions of the Shape.
     */
    set size(size) {
        if (size === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._size, size)) {
            return;
        }
        this._size.copyFrom(size);
        if (this._initialized) {
            this.updateSize();
            this.onSizeChangedEvent.invoke(this.shapeSize);
        }
    }
    /**
     * The depth of the Shape.
     *
     * @returns The depth of the Shape.
     */
    get depth() {
        return this._depth;
    }
    /**
     * Set the depth of the Shape.
     *
     * @param depth - The new depth of the Shape.
     */
    set depth(depth) {
        if (depth === undefined) {
            return;
        }
        this._depth = depth;
        if (this._initialized) {
            this.updateSize();
            this.onSizeChangedEvent.invoke(this.shapeSize);
        }
    }
    /**
     * The render order of the Shape.
     */
    get renderOrder() {
        return this._renderOrder;
    }
    /**
     * The render order of the Shape.
     */
    set renderOrder(value) {
        if (value === undefined) {
            return;
        }
        this._renderOrder = value;
        if (this._initialized) {
            this._rmv.renderOrder = value;
        }
    }
    onAwake() {
        this.createEvent("OnStartEvent").bind(() => {
            this.initialize();
        });
        this.createEvent("OnEnableEvent").bind(() => {
            if (this._initialized) {
                if (!isNull(this._rmv)) {
                    this._rmv.enabled = !this._renderSuppressed;
                }
            }
        });
        this.createEvent("OnDisableEvent").bind(() => {
            if (this._initialized) {
                if (!isNull(this._rmv)) {
                    this._rmv.enabled = false;
                }
            }
        });
        this.createEvent("OnDestroyEvent").bind(() => {
            if (!isNull(this._rmv)) {
                this._rmv.destroy();
            }
            this._rmv = null;
        });
    }
    initialize() {
        if (this._initialized)
            return;
        // setup mesh
        this._rmv = this.sceneObject.createComponent("RenderMeshVisual");
        if (this._renderSuppressed) {
            this._rmv.enabled = false;
        }
        // A pre-set material that isn't the stock asset means the caller swapped
        // in a bespoke shader (Frame body/panel compose materials) — subclasses
        // use this to keep shader-coupled features on the legacy path.
        this._usesCustomMaterial = !!this._material && this._material !== this.materialSource;
        if (!this._material) {
            this._material = this.materialSource;
        }
        this._material = this._material.clone();
        this._rmv.mainMaterial = this._material;
        this.configureMesh();
        this.updateRenderOrder();
        this.updateSize();
        this._initialized = true;
        this.onInitializedEvent.invoke();
    }
    updateRenderOrder() {
        this._rmv.renderOrder = this._renderOrder;
    }
    /**
     * Gets the shape size as a vec3 (width, height, depth).
     */
    get shapeSize() {
        return new vec3(this._size.x, this._size.y, this._depth);
    }
}
exports.Shape = Shape;
//# sourceMappingURL=Shape.js.map