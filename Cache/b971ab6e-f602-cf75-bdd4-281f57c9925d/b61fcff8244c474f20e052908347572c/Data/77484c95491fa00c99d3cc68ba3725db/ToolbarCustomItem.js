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
exports.ToolbarCustomItem = void 0;
var __selfType = requireType("./ToolbarCustomItem");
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
const Interactable_1 = require("InteractionKit.lspkg/Components/Interaction/Interactable/Interactable");
const CanvasController_1 = require("../../../Utility/CanvasController");
const VisibilityGroup_1 = require("../../../Utility/VisibilityGroup");
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
const ToolbarItem_1 = require("./ToolbarItem");
/**
 * Toolbar item that wraps a custom scene object. Obtain via {@link Toolbar.getItem} or {@link Toolbar.allItems}.
 *
 * Alpha: unless `config.onSetAlpha` takes it over, the custom subtree fades through a {@link VisibilityGroup}
 * rooted at the custom object. Every RenderMeshVisual, Image and Text under it has its AUTHORED alpha
 * multiplied by the item's effective alpha (content authored at 50% returns to 50%, not 100%), and
 * renderables are disabled while the effective alpha is exactly 0. Discovery runs when the item is created,
 * rescans over the next couple of frames (UIKit Shapes build their RenderMeshVisual at their own OnStart), and
 * rescans again after every layout pass; see {@link visibilityGroup} for content restructured at other times.
 */
let ToolbarCustomItem = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = ToolbarItem_1.ToolbarItem;
    var ToolbarCustomItem = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.customObject = null;
            this.customObjectTransform = null;
            this.cachedInteractables = [];
            this._visibilityGroup = null;
            // Short rescan window, armed at creation and re-armed by every layout pass.
            // A UIKit Shape realizes its RenderMeshVisual at its OWN OnStart, so content
            // handed to a custom item on the frame it was built has no fade surface when
            // the group first walks it. A couple of ticks covers both engine orderings
            // (this frame's Update still precedes that OnStart; the next one follows it)
            // without polling forever, the same shape as Frame's spawn-fade rescan.
            this._visibilityRescanEvent = null;
            this._visibilityRescanTicksLeft = 0;
        }
        __initialize() {
            super.__initialize();
            this.customObject = null;
            this.customObjectTransform = null;
            this.cachedInteractables = [];
            this._visibilityGroup = null;
            // Short rescan window, armed at creation and re-armed by every layout pass.
            // A UIKit Shape realizes its RenderMeshVisual at its OWN OnStart, so content
            // handed to a custom item on the frame it was built has no fade surface when
            // the group first walks it. A couple of ticks covers both engine orderings
            // (this frame's Update still precedes that OnStart; the next one follows it)
            // without polling forever, the same shape as Frame's spawn-fade rescan.
            this._visibilityRescanEvent = null;
            this._visibilityRescanTicksLeft = 0;
        }
        /** The custom scene object attached to this item. */
        get customObjectRef() {
            return this.customObject;
        }
        /**
         * The fade group over the custom object, or null when `config.onSetAlpha` owns the fade instead. Call its
         * `refresh()` after restructuring the custom content outside a layout pass (e.g. adding a child from an
         * event handler) so the new renderables adopt the toolbar's current alpha.
         */
        get visibilityGroup() {
            return this._visibilityGroup;
        }
        /** Intrinsic size from config or custom object scale. */
        get intrinsicSize() {
            if (!this._config) {
                if (this.customObject) {
                    const transform = this.customObjectTransform;
                    const scale = transform.getLocalScale();
                    return new vec2(scale.x, scale.y);
                }
                return vec2.zero();
            }
            const sizeConfig = this._config.size;
            if (sizeConfig instanceof vec2) {
                return new vec2(sizeConfig.x, sizeConfig.y);
            }
            if (typeof sizeConfig === "object") {
                if (this.customObject) {
                    const transform = this.customObjectTransform;
                    const scale = transform.getLocalScale();
                    const x = typeof sizeConfig.x === "number" ? sizeConfig.x : scale.x;
                    const y = typeof sizeConfig.y === "number" ? sizeConfig.y : scale.y;
                    return new vec2(x, y);
                }
                const x = typeof sizeConfig.x === "number" ? sizeConfig.x : 0;
                const y = typeof sizeConfig.y === "number" ? sizeConfig.y : 0;
                return new vec2(x, y);
            }
            if (this.customObject) {
                const transform = this.customObjectTransform;
                const scale = transform.getLocalScale();
                return new vec2(scale.x, scale.y);
            }
            return vec2.zero();
        }
        /** Called by the toolbar when the item is created. Not intended for external callers. */
        initializeWithConfig(config) {
            this._config = config;
            const size = this.intrinsicSize;
            this._size = new vec3(size.x, size.y, 0);
            this.createCustomObject(config);
            this.cacheComponents(this.customObject);
            // Before the base init: it applies config.alpha / config.inactive, which
            // must land on the group.
            this.createVisibilityGroup(config);
            super.initializeWithConfig(config);
            // Draw order: the custom subtree is developer-owned, so there are three cases.
            //  - `config.renderOrder` set, INCLUDING 0: written through every renderable,
            //    verbatim, per the ToolbarItemConfig contract. 0 is a real value here — it
            //    flattens the subtree's authored orders into the toolbar's Canvas bucket,
            //    and it is the only way to ask for that, since the unset default writes
            //    nothing. The `attachTo` path already honoured it (applyToolbarItemLayout
            //    forwards the raw optional into applyRenderOrder, guarded on `!== undefined`),
            //    as did a band reset back to 0 through setBaseRenderOrder.
            //  - unset, at the toolbar's flat default: nothing is written, so authored
            //    orders stand and the Canvas plus the +0.1 cm z step place the content over
            //    the item plane.
            //  - unset, under a non-zero toolbar band: the band is written so it reaches the
            //    content too.
            // The explicit-set test cannot be folded into `renderOrder !== 0`:
            // ToolbarItem.renderOrder collapses an explicit 0 and the unset default into the
            // same number, so a lone `!== 0` gate silently drops the explicit one.
            const renderOrder = this.renderOrder;
            if (this._config.renderOrder !== undefined || renderOrder !== 0) {
                this.setupCustomObjectRenderProperties(this.customObject, renderOrder);
            }
        }
        /** Size mode: fill or manual from config.size. */
        getSizeMode() {
            return (0, ToolbarSchema_1.getSizeModeFromSize)(this._config.size);
        }
        applyLayoutSize(size, _transpose) {
            this.computedSize = size;
            this.transform.setLocalScale(vec3.one());
        }
        /**
         * Called after layout with the computed cell size so a consumer can fit its
         * custom content through its own size channel (config.onResize). The toolbar
         * never scales custom content itself.
         */
        onLayoutSizeApplied() {
            const size = this.computedSize;
            if (size.x <= 0 || size.y <= 0) {
                return;
            }
            const customConfig = this._config;
            customConfig.onResize?.(size);
            // onResize may have built or re-sized content: whatever already has a fade
            // surface joins the fade now, and whatever realizes at next frame's
            // OnStart is caught by the re-armed rescan.
            this.rescanVisibilityGroup();
        }
        /**
         * Applies an explicit render order to the custom object and its descendants.
         * Called by ToolbarAttachedItemPositioner when a consumer sets config.renderOrder;
         * not intended for external callers.
         */
        applyRenderOrder(renderOrder) {
            if (renderOrder !== undefined) {
                this.setupCustomObjectRenderProperties(this.customObject, renderOrder);
            }
        }
        setVisualAlpha(_alpha, effectiveAlpha) {
            const customConfig = this._config;
            if (customConfig.onSetAlpha) {
                customConfig.onSetAlpha(effectiveAlpha);
            }
            else if (this._visibilityGroup) {
                this._visibilityGroup.opacity = effectiveAlpha;
            }
        }
        updateDisabledVisuals(inactive) {
            const customConfig = this._config;
            if (customConfig.onUpdateDisabledVisuals) {
                customConfig.onUpdateDisabledVisuals(inactive);
                return;
            }
            super.updateDisabledVisuals(inactive);
            for (const interactable of this.cachedInteractables) {
                interactable.enabled = !inactive;
            }
        }
        release() {
            if (this._visibilityRescanEvent) {
                this._visibilityRescanEvent.enabled = false;
                this._visibilityRescanEvent = null;
            }
            this._visibilityRescanTicksLeft = 0;
            // Hands the subtree back at its authored alpha and enabled state before the
            // managed objects (the custom object among them) go down with the item.
            this._visibilityGroup?.release();
            this._visibilityGroup = null;
            super.release();
        }
        createVisibilityGroup(config) {
            if (config.onSetAlpha || !this.customObject) {
                return;
            }
            // disableRenderablesAtZero keeps the previous walker's contract: nothing
            // under a fully faded item stays renderable.
            this._visibilityGroup = new VisibilityGroup_1.VisibilityGroup(this.customObject, { disableRenderablesAtZero: true });
            const rescan = this.createEvent("UpdateEvent");
            rescan.bind(() => {
                this._visibilityGroup?.refresh();
                if (--this._visibilityRescanTicksLeft <= 0) {
                    rescan.enabled = false;
                }
            });
            this._visibilityRescanEvent = rescan;
            // A disabled object runs no events, so an item created (or parked) disabled
            // discovers nothing until it comes back. Re-arm on enable: the cached group
            // has no other way to learn about content realized while it was away.
            this.createEvent("OnEnableEvent").bind(() => this.armVisibilityRescan());
            this.armVisibilityRescan();
        }
        // Rescan now for content that already has a fade surface, and again over the
        // next frames for content whose surface realizes at its own OnStart.
        rescanVisibilityGroup() {
            if (!this._visibilityGroup) {
                return;
            }
            this._visibilityGroup.refresh();
            this.armVisibilityRescan();
        }
        armVisibilityRescan() {
            if (!this._visibilityRescanEvent || isNull(this._visibilityRescanEvent)) {
                return;
            }
            this._visibilityRescanTicksLeft = ToolbarCustomItem.VISIBILITY_RESCAN_TICKS;
            this._visibilityRescanEvent.enabled = true;
        }
        cacheComponents(sceneObject) {
            if (!sceneObject)
                return;
            const interactable = sceneObject.getComponent(Interactable_1.Interactable.getTypeName());
            if (interactable) {
                this.cachedInteractables.push(interactable);
                // Forward the custom object's own hover so base-class features that key off
                // hover (tooltip, config.onHoverEnter/onHoverExit) work for custom items too.
                interactable.onHoverEnter.add((e) => this.invokeOnHoverEnter(e));
                interactable.onHoverExit.add((e) => this.invokeOnHoverExit(e));
            }
            const childCount = sceneObject.getChildrenCount();
            for (let i = 0; i < childCount; i++) {
                this.cacheComponents(sceneObject.getChild(i));
            }
        }
        createCustomObject(config) {
            if (!config.customObject) {
                throw new Error("ToolbarCustomItem: customObject is required");
            }
            this.customObject = config.customObject;
            this.customObject.setParent(this.sceneObject);
            // The subtree may have been built outside any Canvas and cached that answer
            // (an ElementContent's content bump, a nested ScrollWindow's fade order); it
            // now sits under the toolbar's Canvas, so re-resolve it — the same walk
            // ScrollWindow.addObject and Dropdown's item reparent sites do.
            (0, CanvasController_1.invalidateCanvasBindingsIn)(this.customObject);
            this.managedSceneObjects.add(this.customObject);
            this.customObjectTransform = this.customObject.getTransform();
            const transform = this.customObjectTransform;
            const currentPos = transform.getLocalPosition();
            transform.setLocalPosition(new vec3(currentPos.x, currentPos.y, 0.1));
            const screenTransform = this.customObject.getComponent("ScreenTransform");
            if (screenTransform) {
                const screenPos = screenTransform.position;
                screenTransform.position = new vec3(screenPos.x, screenPos.y, 0.1);
            }
        }
        setupCustomObjectRenderProperties(sceneObject, renderOrder) {
            if (!sceneObject)
                return;
            // Depth state is left at the material default: the custom object sits 0.1 cm
            // ahead of the item, which itself sits 0.1 cm ahead of the toolbar
            // background, so consumer content clears the bar in z rather than by draw
            // order. Content authored at a negative local z would sink behind the bar.
            // Plural, like the alpha walk in setAlphaOnSceneObject: one SceneObject can
            // carry several Images or an extra RenderMeshVisual, and the singular
            // getComponent used to band only the first of each, leaving its siblings on
            // the same object at their authored order.
            //
            // KNOWN LIMITATION (documented in the Toolbar README): these are raw component
            // writes. A UIKit component nested in the subtree keeps its OWN stored order
            // (VisualElement._renderOrder, ElementContent._explicitRenderOrder), so a later
            // re-push from that store reverts what we write here — ElementContent does this
            // from invalidateCanvasBinding() and for renderables it creates lazily, and
            // VisualElement's hasShadow setter writes the shadow at storedOrder - 1. Going
            // through those setters instead is the fix, but it makes a band invoke arbitrary
            // kit setters recursively inside developer-owned content, so it needs a probe
            // built around real nested kit components first. Consumers who nest a kit
            // component in a banded custom item should set its renderOrder themselves.
            sceneObject.getComponents("RenderMeshVisual").forEach((renderMeshVisual) => {
                renderMeshVisual.renderOrder = renderOrder;
            });
            sceneObject.getComponents("Component.Text").forEach((textComponent) => {
                textComponent.renderOrder = renderOrder;
            });
            sceneObject.getComponents("Component.Image").forEach((imageComponent) => {
                imageComponent.renderOrder = renderOrder;
            });
            const childCount = sceneObject.getChildrenCount();
            for (let i = 0; i < childCount; i++) {
                const child = sceneObject.getChild(i);
                this.setupCustomObjectRenderProperties(child, renderOrder);
            }
        }
    };
    __setFunctionName(_classThis, "ToolbarCustomItem");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ToolbarCustomItem = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    _classThis.VISIBILITY_RESCAN_TICKS = 2;
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ToolbarCustomItem = _classThis;
})();
exports.ToolbarCustomItem = ToolbarCustomItem;
//# sourceMappingURL=ToolbarCustomItem.js.map