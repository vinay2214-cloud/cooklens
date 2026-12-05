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
exports.ToolbarToggle = void 0;
var __selfType = requireType("./ToolbarToggle");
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
const Switch_1 = require("../../Switch/Switch");
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
const ToolbarSliderBase_1 = require("./ToolbarSliderBase");
/**
 * Toolbar item that wraps a Switch component. Obtain via {@link Toolbar.getItem} or {@link Toolbar.allItems}.
 */
let ToolbarToggle = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = ToolbarSliderBase_1.ToolbarSliderBase;
    var ToolbarToggle = _classThis = class extends _classSuper {
        constructor() {
            super();
        }
        __initialize() {
            super.__initialize();
        }
        /** Underlying Switch component. */
        get switchComponent() {
            return this.sliderComponent;
        }
        /** Whether the switch is on. Forwards to {@link switchComponent}. */
        get isOn() {
            return this.switchComponent.isOn;
        }
        set isOn(value) {
            this.switchComponent.isOn = value;
        }
        shouldTransposeLayout() {
            return false;
        }
        /** Called by the toolbar when the item is created. Not intended for external callers. */
        initializeWithConfig(config) {
            this._config = config;
            this.createSwitch(config);
            const size = this.intrinsicSize;
            this._size = new vec3(size.x, size.y, 0);
            super.initializeWithConfig(config);
        }
        /** In vertical toolbars, fill-mode toggles need their width set to the full content space width. */
        getFinalLayoutSize(layoutSize, contentSpace) {
            if (this.getSizeMode() === ToolbarSchema_1.ToolbarItemSizeMode.FILL && this.getToolbarDirection() === ToolbarSchema_1.ToolbarDirections.VERTICAL) {
                const crossAxisSize = layoutSize.x > 0 ? layoutSize.x : 3.0;
                return new vec2(contentSpace.x, crossAxisSize);
            }
            return layoutSize;
        }
        // Vertical FILL toggle: the canonical Switch spans the toolbar's content width
        // while its cell stays a primary-axis grow member. The ToolbarFlexItem applies
        // (contentSpace.x, allocated width) so the Switch size, computedSize, and
        // getFinalLayoutSize all agree — no wrapper size write. Matches the width axis
        // of getFinalLayoutSize above; the height (allocated width) is supplied by the
        // ToolbarFlexItem scalar-apply hook.
        getContentApplyWidthOverride(contentSpace, isHorizontal) {
            if (!isHorizontal && this.getSizeMode() === ToolbarSchema_1.ToolbarItemSizeMode.FILL) {
                return contentSpace.x;
            }
            return -1;
        }
        createSwitch(config) {
            // Canonical Switch lives on the Content child; its own onSizeChanged
            // (applyStyleKnobSize, customKnobSize=true) owns knob + corner radius, so the
            // wrapper keeps no post-size behavior (ToolbarSliderBase.onLayoutSizeApplied
            // no-ops here because customKnobSize is true).
            this.sliderComponent = this._contentObject.createComponent(Switch_1.Switch.getTypeName());
            this.managedComponents.add(this.sliderComponent);
            this.sliderComponent.initialize();
            const switchComponent = this.sliderComponent;
            if (config.isOn !== undefined) {
                switchComponent.isOn = config.isOn;
            }
            if (config.onToggled) {
                switchComponent.onValueChange.add((value) => {
                    const isOn = value > 0;
                    config.onToggled?.(isOn);
                });
            }
            if (this.sliderComponent.visual && this.sliderComponent.visual.renderMeshVisual) {
                this.sliderComponent.visual.renderMeshVisual.mainMaterial.mainPass.blendMode = BlendMode.PremultipliedAlphaAuto;
            }
        }
    };
    __setFunctionName(_classThis, "ToolbarToggle");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ToolbarToggle = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ToolbarToggle = _classThis;
})();
exports.ToolbarToggle = ToolbarToggle;
//# sourceMappingURL=ToolbarToggle.js.map