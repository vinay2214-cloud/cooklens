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
exports.Capsule3D = void 0;
var __selfType = requireType("./Capsule3D");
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
const Shape_1 = require("../../../../Scripts/Visuals/Shape");
/**
 * The `Capsule` class represents a 3D capsule component in the scene. It extends the `BaseScriptComponent`
 * and provides functionality for rendering and customizing the capsule's appearance.
 *
 * @decorator `@component`
 */
let Capsule3D = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Shape_1.Shape;
    var Capsule3D = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._backgroundColor = this._backgroundColor;
        }
        __initialize() {
            super.__initialize();
            this._backgroundColor = this._backgroundColor;
        }
        /**
         * Gets the background color of the capsule.
         *
         * @returns {vec4} The current background color as a vec4.
         */
        get backgroundColor() {
            return this._backgroundColor;
        }
        /**
         * Sets the background color of the capsule.
         *
         * @param value - A `vec4` representing the RGBA color to set as the background color.
         */
        set backgroundColor(value) {
            if (value === undefined) {
                return;
            }
            this._backgroundColor = value;
            if (this._initialized) {
                this._material.mainPass.baseColor = value;
            }
        }
        get materialSource() {
            return Capsule3D._materialAsset;
        }
        configureMesh() {
            // setup mesh
            this._rmv.mesh = Capsule3D._mesh;
            this._rmv.mainPass.frustumCullMode = FrustumCullMode.UserDefinedAABB;
            // Initializing Background Color
            this._material.mainPass.baseColor = this._backgroundColor;
        }
        updateSize() {
            if (this.renderMeshVisual.mainPass) {
                const scale = new vec3(this._size.x, this._size.y, this._depth);
                this.renderMeshVisual.mainPass.size = scale;
                // Update frustum culling bounds based on desired size
                this.renderMeshVisual.mainPass.frustumCullMode = FrustumCullMode.UserDefinedAABB;
                this.renderMeshVisual.mainPass.frustumCullMin = new vec3(-this._size.x / 2, -this._size.y / 2, -this._depth / 2);
                this.renderMeshVisual.mainPass.frustumCullMax = new vec3(this._size.x / 2, this._size.y / 2, this._depth / 2);
            }
        }
    };
    __setFunctionName(_classThis, "Capsule3D");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Capsule3D = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    _classThis._mesh = requireAsset("../../../../Meshes/DefaultCapsule.mesh");
    _classThis._materialAsset = requireAsset("../../../../Materials/DefaultCapsule.mat");
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Capsule3D = _classThis;
})();
exports.Capsule3D = Capsule3D;
//# sourceMappingURL=Capsule3D.js.map