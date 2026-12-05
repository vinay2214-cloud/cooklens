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
exports.Triangle = void 0;
var __selfType = requireType("./Triangle");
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
const Shape_1 = require("../Shape");
/**
 * A flat isosceles triangle (rounded apex) primitive Shape.
 *
 * The unit mesh has its base flat against y = 0 and the apex pointing toward
 * -Y, with the **local origin at the top-middle of the base** — i.e. the
 * natural attach point when joining this shape to another (e.g. a tooltip
 * bubble, popover, callout connector).
 *
 * Because the underlying mesh is unit-sized and the material is a trivial
 * solid-color shader (no SDF / size uniform), {@link size} stretches the
 * mesh by setting the SceneObject's local scale rather than mutating any
 * shader state. The Shape's reported {@link width}/{@link height} continue
 * to reflect the requested logical size for layout purposes.
 *
 * Intended for compositional use; do not parent additional content under a
 * Triangle SceneObject — children would inherit the non-uniform local scale.
 */
let Triangle = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Shape_1.Shape;
    var Triangle = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._baseColor = this._baseColor;
            this._opacity = this._opacity;
        }
        __initialize() {
            super.__initialize();
            this._baseColor = this._baseColor;
            this._opacity = this._opacity;
        }
        get materialSource() {
            return Triangle._materialAsset;
        }
        /**
         * Solid fill color (premultiplied-auto blend, so alpha drives transparency).
         */
        get baseColor() {
            return this._baseColor;
        }
        set baseColor(color) {
            if (color === undefined)
                return;
            this._baseColor = color;
            this.applyMaterialColor();
        }
        /**
         * Opacity multiplier (0..1) applied on top of {@link baseColor}'s own alpha.
         *
         * Implementation note: {@link Triangle} is built on `ImageShader`, which
         * does NOT expose an `opacityFactor` uniform (unlike the `CollapsedSquircle`
         * shader used by `RoundedRectangle`). We therefore fold opacity into the
         * material's `baseColor.a`, relying on the `PremultipliedAlphaAuto` blend
         * mode to handle transparency correctly. The getter always returns a real
         * number — never reads back a non-existent uniform.
         */
        get opacity() {
            return this._opacity;
        }
        set opacity(opacity) {
            if (opacity === undefined)
                return;
            this._opacity = opacity;
            this.applyMaterialColor();
        }
        configureMesh() {
            this._rmv.mesh = Triangle._mesh;
            this.applyMaterialColor();
        }
        applyMaterialColor() {
            if (!this._material)
                return;
            const c = this._baseColor;
            this._material.mainPass.baseColor = new vec4(c.x, c.y, c.z, c.w * this._opacity);
        }
        /**
         * The unit mesh measures 1×1 in local space; scale the SceneObject's
         * transform to project it to the requested width/height. Z scale is
         * pinned to 1 — depth is meaningless for this 2D primitive.
         */
        updateSize() {
            this._transform.setLocalScale(new vec3(this._size.x, this._size.y, 1));
        }
    };
    __setFunctionName(_classThis, "Triangle");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Triangle = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    _classThis._mesh = requireAsset("../../../Meshes/Triangle.mesh");
    _classThis._materialAsset = requireAsset("../../../Materials/Triangle.mat");
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Triangle = _classThis;
})();
exports.Triangle = Triangle;
//# sourceMappingURL=Triangle.js.map