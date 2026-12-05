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
exports.ToolbarSeparator = void 0;
var __selfType = requireType("./ToolbarSeparator");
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
const RoundedRectangleVisual_1 = require("../../../Visuals/RoundedRectangle/RoundedRectangleVisual");
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
const ToolbarItem_1 = require("./ToolbarItem");
/**
 * Toolbar separator (divider) item. Obtain via {@link Toolbar.getItem} or {@link Toolbar.allItems}.
 */
let ToolbarSeparator = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = ToolbarItem_1.ToolbarItem;
    var ToolbarSeparator = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.DEFAULT_THICKNESS = 0.1;
            this.DEFAULT_HEIGHT = 3.0;
            this.DEFAULT_COLOR = new vec4(0.5, 0.5, 0.5, 0.5);
        }
        __initialize() {
            super.__initialize();
            this.DEFAULT_THICKNESS = 0.1;
            this.DEFAULT_HEIGHT = 3.0;
            this.DEFAULT_COLOR = new vec4(0.5, 0.5, 0.5, 0.5);
        }
        /** Separator color (RGBA). */
        get color() {
            return this.separatorConfig?.color ?? this.visual?.baseDefaultColor ?? this.DEFAULT_COLOR;
        }
        set color(value) {
            if (this.separatorConfig)
                this.separatorConfig.color = value;
            if (this.visual)
                this.visual.baseDefaultColor = value;
        }
        /** Separator thickness in centimeters. */
        get thickness() {
            return this.separatorConfig?.thickness ?? this.DEFAULT_THICKNESS;
        }
        set thickness(value) {
            if (this.separatorConfig) {
                this.separatorConfig.thickness = value;
                this.updateVisualSize();
            }
        }
        /** Overrides base to update separator visual size when layout assigns size. */
        get computedSize() {
            return super.computedSize;
        }
        set computedSize(size) {
            super.computedSize = size;
            this.updateVisualSize();
        }
        /** Intrinsic size from thickness and height (or defaults). */
        get intrinsicSize() {
            const thickness = this.separatorConfig?.thickness ?? this.DEFAULT_THICKNESS;
            const height = this.separatorConfig?.height ?? this.DEFAULT_HEIGHT;
            const direction = this.getToolbarDirection();
            return direction === ToolbarSchema_1.ToolbarDirections.VERTICAL ? new vec2(height, thickness) : new vec2(thickness, height);
        }
        /** Size mode: separator always uses explicit size (manual). */
        getSizeMode() {
            return ToolbarSchema_1.ToolbarItemSizeMode.MANUAL;
        }
        applyLayoutSize(size, _transpose) {
            this.computedSize = size;
            this.transform.setLocalScale(vec3.one());
        }
        applyRenderOrder(renderOrder) {
            if (renderOrder !== undefined && this.visual?.renderMeshVisual) {
                this.visual.renderMeshVisual.renderOrder = renderOrder;
            }
        }
        /** Called by the toolbar when the item is created. Not intended for external callers. */
        initializeWithConfig(config) {
            this.separatorConfig = config;
            super.initializeWithConfig(config);
            this.createVisual(config);
            if (config.inactive) {
                this.updateDisabledVisuals(config.inactive);
            }
        }
        setVisualAlpha(_alpha, effectiveAlpha) {
            if (this.visual?.renderMeshVisual?.mainMaterial?.mainPass) {
                this.visual.renderMeshVisual.mainMaterial.mainPass.opacityFactor = effectiveAlpha;
                this.visual.renderMeshVisual.enabled = effectiveAlpha > 0;
            }
        }
        createVisual(config) {
            this.visual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                sceneObject: this.sceneObject,
                transparent: true
            });
            const color = config.color ?? this.DEFAULT_COLOR;
            this.visual.cornerRadius = 0;
            this.visual.baseDefaultColor = color;
            this.visual.renderMeshVisual.renderOrder = this.renderOrder;
            this.updateVisualSize();
        }
        updateVisualSize() {
            if (!this.visual)
                return;
            const computed = this._computedSize;
            const size = computed && computed.x > 0 && computed.y > 0 ? computed : this.intrinsicSize;
            this.visual.size = new vec3(size.x, size.y, 0);
            this.visual.cornerRadius = 0;
        }
    };
    __setFunctionName(_classThis, "ToolbarSeparator");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ToolbarSeparator = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ToolbarSeparator = _classThis;
})();
exports.ToolbarSeparator = ToolbarSeparator;
//# sourceMappingURL=ToolbarSeparator.js.map