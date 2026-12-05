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
exports.ToolbarSlider = void 0;
var __selfType = requireType("./ToolbarSlider");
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
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const Slider_1 = require("../../Slider/Slider");
const ToolbarSliderBase_1 = require("./ToolbarSliderBase");
const log = new NativeLogger_1.default("ToolbarSlider");
/**
 * Toolbar slider item. Obtain via {@link Toolbar.getItem} or {@link Toolbar.allItems}.
 */
let ToolbarSlider = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = ToolbarSliderBase_1.ToolbarSliderBase;
    var ToolbarSlider = _classThis = class extends _classSuper {
        constructor() {
            super();
        }
        __initialize() {
            super.__initialize();
        }
        /** Lower bound of the value range, from config. */
        get min() {
            return this.sliderConfig.min;
        }
        /** Upper bound of the value range, from config. */
        get max() {
            return this.sliderConfig.max;
        }
        /** Step the value snaps to, or undefined for a continuous slider. */
        get step() {
            return this.sliderConfig.step;
        }
        /**
         * The current value in the configured [min, max] range, snapped to `step` when
         * one is set. Read and write the value here rather than through
         * {@link sliderComponent}: the underlying Slider works in normalized 0..1 and
         * rejects anything outside it with a warning, so writing 50 to
         * `sliderComponent.currentValue` on a 0..100 slider is silently dropped.
         * A NaN write is ignored with a warning; ±Infinity clamps to max or min.
         */
        get value() {
            const config = this.sliderConfig;
            return this.denormalizeValue(this.sliderComponent.currentValue, config.min, config.max, config.step);
        }
        set value(value) {
            const config = this.sliderConfig;
            // Rejected here rather than left to the clamps: Lens Studio's native
            // MathUtils.clamp turns NaN into 0 first, so a NaN would silently move the
            // slider to wherever 0 clamps and fire onValueChanged.
            if (Number.isNaN(value)) {
                log.w(`ToolbarSlider "${config.id}": ignoring a NaN value`);
                return;
            }
            this.sliderComponent.currentValue = this.normalizeValue(this.snapToRange(value, config), config.min, config.max);
        }
        /** Called by the toolbar when the item is created. Not intended for external callers. */
        initializeWithConfig(config) {
            this._config = config;
            this.createSlider(config);
            const intrinsicSize = this.intrinsicSize;
            this._size = new vec3(intrinsicSize.x, intrinsicSize.y, 0);
            super.initializeWithConfig(config);
        }
        createSlider(config) {
            // Canonical Slider lives on the Content child (its own ElementHandler owns
            // size); the 90° rotation for a vertical toolbar is applied to the Content
            // child by ToolbarFlexItem.transposeAxes, not the wrapper transform.
            this.sliderComponent = this._contentObject.createComponent(Slider_1.Slider.getTypeName());
            this.managedComponents.add(this.sliderComponent);
            this.sliderComponent.initialize();
            if (config.segmented) {
                this.sliderComponent.segmented = true;
                const n = config.numberOfSegments ?? 2;
                this.sliderComponent.numberOfSegments = Math.max(2, n);
            }
            let requestedValue = config.value ?? config.min;
            if (Number.isNaN(requestedValue)) {
                log.w(`ToolbarSlider "${config.id}": config.value is NaN; starting at min (${config.min})`);
                requestedValue = config.min;
            }
            const initialValue = this.snapToRange(requestedValue, config);
            const normalizedValue = this.normalizeValue(initialValue, config.min, config.max);
            this.sliderComponent.currentValue = normalizedValue;
            if (config.onValueChanged) {
                this.sliderComponent.onValueChange.add((normalizedValue) => {
                    const actualValue = this.denormalizeValue(normalizedValue, config.min, config.max, config.step);
                    config.onValueChanged?.(actualValue);
                });
            }
            if (this.sliderComponent.visual && this.sliderComponent.visual.renderMeshVisual) {
                this.sliderComponent.visual.renderMeshVisual.mainMaterial.mainPass.blendMode = BlendMode.PremultipliedAlphaAuto;
            }
        }
        get sliderConfig() {
            return this._config;
        }
        // Snaps to `step` when one is set, then clamps to [min, max]. Shared by the
        // initial value and the `value` setter so both round the same way. Clamped
        // with Math.min/Math.max, not MathUtils.clamp: the native clamp maps
        // ±Infinity to 0 before clamping, so Infinity on a 0..100 slider landed at 0.
        snapToRange(value, config) {
            if (config.step !== undefined && config.step > 0) {
                value = config.min + Math.round((value - config.min) / config.step) * config.step;
            }
            return Math.min(Math.max(value, config.min), config.max);
        }
        normalizeValue(value, min, max) {
            if (max === min)
                return 0;
            return MathUtils.clamp((value - min) / (max - min), 0, 1);
        }
        denormalizeValue(normalized, min, max, step) {
            let value = min + normalized * (max - min);
            if (step !== undefined && step > 0) {
                value = min + Math.round((value - min) / step) * step;
            }
            return MathUtils.clamp(value, min, max);
        }
    };
    __setFunctionName(_classThis, "ToolbarSlider");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ToolbarSlider = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ToolbarSlider = _classThis;
})();
exports.ToolbarSlider = ToolbarSlider;
//# sourceMappingURL=ToolbarSlider.js.map