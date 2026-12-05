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
exports.ToolbarFlexItem = void 0;
var __selfType = requireType("./ToolbarFlexItem");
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
const mathUtils_1 = require("InteractionKit.lspkg/Utils/mathUtils");
const FlexItem_1 = require("../../Layout2D/Flex/FlexItem");
const ToolbarItemTranspose_1 = require("./ToolbarItemTranspose");
// Lazily constructed on first use and cached at module scope, so no quaternion or
// vec3 is built at module evaluation (CC16), on any layout/apply pass, or per
// instance — each rotation is created at most once across all ToolbarFlexItems.
let contentRotationTransposed = null;
let contentRotationIdentity = null;
function getContentRotationTransposed() {
    return (contentRotationTransposed ??= quat.fromEulerVec(new vec3(0, 0, 90 * mathUtils_1.DegToRad)));
}
function getContentRotationIdentity() {
    return (contentRotationIdentity ??= quat.fromEulerVec(new vec3(0, 0, 0)));
}
/**
 * FlexItem on a canonical toolbar item's Content child (Button, Slider, Switch,
 * or TextInputField). It leaves measurement and allocated-size application with
 * the content's own ItemHandler and only bends the axis-frame hooks
 * {@link LayoutItem2D} exposes, in two independent, mutually-exclusive modes:
 *
 * - {@link transposeAxes} (a vertical Slider / TextInputField): the content is
 *   rotated 90° relative to the toolbar's layout axes. {@link toLayoutMeasurement}
 *   transposes the handler's measurement into layout axes before the base
 *   override/min/max merge, and the scalar {@link handlerApplyWidth} /
 *   {@link handlerApplyHeight} hooks swap the allocation fed to `handler.apply`
 *   (allocation-free — a single dimension each). The 90° Content-object rotation
 *   is applied once, in the setter, from a shared lazily cached quaternion —
 *   never per layout pass.
 * - {@link applyWidthOverride} (the vertical FILL Toggle): the Switch must span
 *   the toolbar's content width while its cell stays a primary-axis grow member,
 *   so {@link handlerApplyWidth} returns the override and {@link handlerApplyHeight}
 *   returns the flex-allocated width.
 *
 * In both modes `fillInput` and `allocatedSize` stay inherited, so exported flex
 * input and the recorded allocation remain the logical flex cell in layout axes.
 */
let ToolbarFlexItem = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = FlexItem_1.FlexItem;
    var ToolbarFlexItem = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._transposeAxes = false;
            this._applyWidthOverride = -1;
        }
        __initialize() {
            super.__initialize();
            this._transposeAxes = false;
            this._applyWidthOverride = -1;
        }
        /**
         * Whether this item's content is rotated 90° relative to the toolbar's layout
         * axes. Setting it rotates the Content SceneObject once and invalidates the
         * cached measurement so the next layout pass re-measures in the new frame.
         */
        get transposeAxes() {
            return this._transposeAxes;
        }
        set transposeAxes(value) {
            if (this._transposeAxes === value) {
                return;
            }
            this._transposeAxes = value;
            // Rotate the Content SceneObject here (config-time), not in the per-layout
            // apply path; the quaternion is built at most once and cached at module scope.
            this.sceneObject
                .getTransform()
                .setLocalRotation(value ? getContentRotationTransposed() : getContentRotationIdentity());
            this.invalidateMeasure();
        }
        /**
         * Apply-time width the canonical component receives, or -1 for the flex-allocated
         * width (identity). Set >= 0 for the vertical FILL toggle: the Switch must span
         * the toolbar's content width while its cell stays a primary-axis grow member,
         * so `handler.apply` gets (override, allocated width) while measurement and
         * {@link allocatedSize} stay the logical flex cell. Apply-only (allocation-free,
         * a single stored scalar) — no re-measure; a re-layout is requested so the new
         * apply value lands. Mutually exclusive with {@link transposeAxes} (the toggle
         * never transposes). Reset to -1 by the toolbar each layout pass, so a direction
         * or config change that stops needing it restores identity.
         */
        get applyWidthOverride() {
            return this._applyWidthOverride;
        }
        set applyWidthOverride(value) {
            const next = value >= 0 ? value : -1;
            if (this._applyWidthOverride === next) {
                return;
            }
            this._applyWidthOverride = next;
            this._parentLayout?.markDirty();
        }
        toLayoutMeasurement(measurement) {
            return this._transposeAxes ? (0, ToolbarItemTranspose_1.transposeContentMeasurement)(measurement) : measurement;
        }
        // A transposed item's "height" is the content's width; the fit-content pass
        // would measure the wrong axis, so it only runs in the untransposed frame.
        supportsHeightForWidth() {
            return !this._transposeAxes;
        }
        handlerApplyWidth(width, height) {
            if (this._applyWidthOverride >= 0) {
                return this._applyWidthOverride;
            }
            return this._transposeAxes ? height : width;
        }
        handlerApplyHeight(width, height) {
            if (this._applyWidthOverride >= 0) {
                // The flex-allocated width becomes the canonical height, matching the
                // pre-canonical getFinalLayoutSize(contentSpace.x, allocatedWidth).
                return width;
            }
            return this._transposeAxes ? width : height;
        }
    };
    __setFunctionName(_classThis, "ToolbarFlexItem");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ToolbarFlexItem = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ToolbarFlexItem = _classThis;
})();
exports.ToolbarFlexItem = ToolbarFlexItem;
//# sourceMappingURL=ToolbarFlexItem.js.map