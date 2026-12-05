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
exports.SkeletonBlockVisual = void 0;
var __selfType = requireType("./SkeletonBlockVisual");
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
/** Geometric AA margin (centimeters) — see SpinnerVisual. */
const AA_PAD_CM = 0.05;
/** Floor for the antialiasing half-width (centimeters). */
const EDGE_SOFTNESS_CM = 0.01;
/**
 * One generated skeleton placeholder block — a rounded-rect SDF quad whose
 * material carries the group-pulse parameterization: the shared `phase`
 * clock (fanned out by the Skeleton component), the wave direction, and
 * this block's own placement along the group span (`blockProj`, `spanInv`).
 *
 * Everything here is set ONCE at spawn by the Skeleton component; the only
 * per-frame write is the group's phase fan-out straight to the material
 * pass. Nothing scales the transform — {@link size} drives shader uniforms
 * in local-space centimeters.
 */
let SkeletonBlockVisual = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Shape_1.Shape;
    var SkeletonBlockVisual = _classThis = class extends _classSuper {
        constructor() {
            super();
            // Uniform state cached so pre-initialize writes survive until configureMesh().
            this._baseColor = new vec4(0.16, 0.18, 0.18, 1);
            this._cornerRadius = 0.6;
            this._bandDirX = 1;
            this._bandDirY = 0;
            this._blockProj = 0;
            this._spanInv = 1;
            this._duty = 0.45;
            this._bandWidth = 0.35;
            this._waveBoost = 0.35;
            this._emberBoost = 0.16;
            this._emberFall = 0.26;
            this._phaseDelay = 0;
            this._waveReveal = 0;
            this._pulseMin = 0.75;
            this._pulseMax = 1;
            this._opacity = 1;
            this._barSizeScratch = new vec2(1, 1);
            this._bandDirScratch = new vec2(1, 0);
            this._cullMinScratch = new vec3(0, 0, 0);
            this._cullMaxScratch = new vec3(0, 0, 0);
        }
        __initialize() {
            super.__initialize();
            // Uniform state cached so pre-initialize writes survive until configureMesh().
            this._baseColor = new vec4(0.16, 0.18, 0.18, 1);
            this._cornerRadius = 0.6;
            this._bandDirX = 1;
            this._bandDirY = 0;
            this._blockProj = 0;
            this._spanInv = 1;
            this._duty = 0.45;
            this._bandWidth = 0.35;
            this._waveBoost = 0.35;
            this._emberBoost = 0.16;
            this._emberFall = 0.26;
            this._phaseDelay = 0;
            this._waveReveal = 0;
            this._pulseMin = 0.75;
            this._pulseMax = 1;
            this._opacity = 1;
            this._barSizeScratch = new vec2(1, 1);
            this._bandDirScratch = new vec2(1, 0);
            this._cullMinScratch = new vec3(0, 0, 0);
            this._cullMaxScratch = new vec3(0, 0, 0);
        }
        get materialSource() {
            return SkeletonBlockVisual._materialAsset;
        }
        /**
         * The cloned material whose `phase` uniform the Skeleton clock fan-out
         * writes every tick. Null before initialization.
         */
        get material() {
            return this._material ?? null;
        }
        /**
         * Block fill color (the flat dark placeholder tone).
         */
        get baseColor() {
            return this._baseColor;
        }
        set baseColor(color) {
            if (color === undefined) {
                return;
            }
            this._baseColor = color;
            if (this._material) {
                this._material.mainPass.baseColor = color;
            }
        }
        /**
         * Corner radius in centimeters (clamped by the shader to the block).
         */
        get cornerRadius() {
            return this._cornerRadius;
        }
        set cornerRadius(value) {
            if (value === undefined || value === this._cornerRadius) {
                return;
            }
            this._cornerRadius = value;
            if (this._material) {
                this._material.mainPass.cornerRadius = value;
            }
        }
        /**
         * Whole-block opacity multiplier (0..1) — the group's show/hide fade
         * target (an OpacityWriter for Motion's alpha channel).
         */
        get opacity() {
            return this._opacity;
        }
        set opacity(value) {
            if (value === undefined || value === this._opacity) {
                return;
            }
            this._opacity = Math.min(Math.max(value, 0), 1);
            if (this._material) {
                this._material.mainPass.blockOpacity = this._opacity;
            }
        }
        /**
         * Sets the group-pulse parameterization in one call (spawn-time only).
         */
        setPulseParams(params) {
            this._bandDirX = params.bandDirX;
            this._bandDirY = params.bandDirY;
            this._blockProj = params.blockProj;
            this._spanInv = params.spanInv;
            this._duty = params.duty;
            this._bandWidth = params.bandWidth;
            this._waveBoost = params.waveBoost;
            this._emberBoost = params.emberBoost;
            this._emberFall = params.emberFall;
            this._phaseDelay = params.phaseDelay;
            this._waveReveal = params.waveReveal;
            this._pulseMin = params.pulseMin;
            this._pulseMax = params.pulseMax;
            this.applyPulseUniforms();
        }
        configureMesh() {
            this._rmv.mesh = SkeletonBlockVisual.quadMesh();
            this.applyPulseUniforms();
            if (this._material) {
                const pass = this._material.mainPass;
                pass.baseColor = this._baseColor;
                pass.cornerRadius = this._cornerRadius;
                pass.blockOpacity = this._opacity;
                pass.phase = 0;
            }
        }
        updateSize() {
            this.applyGeometryUniforms();
        }
        applyGeometryUniforms() {
            if (!this._material) {
                return;
            }
            const pass = this._material.mainPass;
            this._barSizeScratch.x = Math.max(this._size.x, 1.0e-4);
            this._barSizeScratch.y = Math.max(this._size.y, 1.0e-4);
            pass.blockSize = this._barSizeScratch;
            pass.aaPad = AA_PAD_CM;
            pass.edgeSoftness = EDGE_SOFTNESS_CM;
            const halfW = this._barSizeScratch.x / 2 + AA_PAD_CM;
            const halfH = this._barSizeScratch.y / 2 + AA_PAD_CM;
            this._cullMinScratch.x = -halfW;
            this._cullMinScratch.y = -halfH;
            this._cullMinScratch.z = -AA_PAD_CM;
            this._cullMaxScratch.x = halfW;
            this._cullMaxScratch.y = halfH;
            this._cullMaxScratch.z = AA_PAD_CM;
            pass.frustumCullMode = FrustumCullMode.UserDefinedAABB;
            pass.frustumCullMin = this._cullMinScratch;
            pass.frustumCullMax = this._cullMaxScratch;
        }
        applyPulseUniforms() {
            if (!this._material) {
                return;
            }
            const pass = this._material.mainPass;
            this._bandDirScratch.x = this._bandDirX;
            this._bandDirScratch.y = this._bandDirY;
            pass.bandDir = this._bandDirScratch;
            pass.blockProj = this._blockProj;
            pass.spanInv = this._spanInv;
            pass.duty = this._duty;
            pass.bandWidth = this._bandWidth;
            pass.waveBoost = this._waveBoost;
            pass.emberBoost = this._emberBoost;
            pass.emberFall = this._emberFall;
            pass.phaseDelay = this._phaseDelay;
            pass.waveReveal = this._waveReveal;
            pass.pulseMin = this._pulseMin;
            pass.pulseMax = this._pulseMax;
        }
        /**
         * Unit quad (positions ±0.5 in XY), shared by every block — the vertex
         * stage inflates it to the padded block rect from uniforms.
         */
        static quadMesh() {
            if (SkeletonBlockVisual._quadMesh !== null) {
                return SkeletonBlockVisual._quadMesh;
            }
            const builder = new MeshBuilder([
                { name: "position", components: 3 },
                { name: "normal", components: 3 },
                { name: "texture0", components: 2 }
            ]);
            builder.topology = MeshTopology.Triangles;
            builder.indexType = MeshIndexType.UInt16;
            const h = 0.5;
            // prettier-ignore
            builder.appendVerticesInterleaved([
                -h, -h, 0, 0, 0, 1, 0, 0,
                h, -h, 0, 0, 0, 1, 1, 0,
                h, h, 0, 0, 0, 1, 1, 1,
                -h, h, 0, 0, 0, 1, 0, 1
            ]);
            builder.appendIndices([0, 1, 2, 2, 3, 0]);
            builder.updateMesh();
            SkeletonBlockVisual._quadMesh = builder.getMesh();
            return SkeletonBlockVisual._quadMesh;
        }
    };
    __setFunctionName(_classThis, "SkeletonBlockVisual");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        SkeletonBlockVisual = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    _classThis._materialAsset = requireAsset("../../../Materials/SkeletonBlock.mat");
    _classThis._quadMesh = null;
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return SkeletonBlockVisual = _classThis;
})();
exports.SkeletonBlockVisual = SkeletonBlockVisual;
//# sourceMappingURL=SkeletonBlockVisual.js.map