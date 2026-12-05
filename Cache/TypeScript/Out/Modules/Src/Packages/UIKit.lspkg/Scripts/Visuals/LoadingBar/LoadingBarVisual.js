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
exports.LoadingBarVisual = void 0;
var __selfType = requireType("./LoadingBarVisual");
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
 * Geometric AA margin (centimeters) added around the analytic bar on every
 * side. The fragment SDF antialiases with `fwidth`, so the quad only needs
 * to *cover* about one screen pixel beyond the crisp edge.
 */
const AA_PAD_CM = 0.05;
/**
 * Floor for the antialiasing half-width (centimeters) — see SpinnerVisual.
 */
const EDGE_SOFTNESS_CM = 0.01;
/**
 * The Loading Bar's render layer — a single quad whose fragment shader
 * draws the swept band (indeterminate) or the fill (determinate) as a light
 * FIELD: the band's own leading bloom and trailing falloff define its ends,
 * and the bar's extents are only a square bounding clip. There is no
 * silhouette, so there is no corner radius to tune. Nothing here scales the
 * transform: {@link size} drives shader uniforms in local-space centimeters
 * (the vertex stage inflates a unit quad), so edges stay crisp at any size,
 * and extra height buys the comet glow more room to bleed.
 *
 * The sweep itself is driven EXTERNALLY: the LoadingBar component points
 * Motion channels (`Channels.shaderFloat(visual.material, "headPos")` and
 * `"lagSpan"`) at the cloned material, each on its own tween — the head's
 * position and how far the trail hangs back behind it — so this class only
 * owns the static look uniforms.
 */
let LoadingBarVisual = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Shape_1.Shape;
    var LoadingBarVisual = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._colorTail = this._colorTail;
            this._colorHead = this._colorHead;
            // Uniform state cached so pre-initialize writes survive until configureMesh().
            // A resting pose rather than an empty span, so a standalone
            // LoadingBarVisual dropped into a scene renders something sensible (the
            // same courtesy SpinnerVisual's default full ring pays). The LoadingBar
            // component overwrites both as soon as a sweep or fill starts.
            this._headPos = 0.7;
            this._lagSpan = 0.6;
            this._solid = false;
            this._glowShape = 0;
            this._headSoftness = 0.3;
            this._opacity = 1;
            // Preallocated scratch (color writes run during fades).
            this._barSizeScratch = new vec2(1, 1);
            this._colorTailScratch = new vec4(0, 0, 0, 0);
            this._colorHeadScratch = new vec4(0, 0, 0, 0);
            this._cullMinScratch = new vec3(0, 0, 0);
            this._cullMaxScratch = new vec3(0, 0, 0);
        }
        __initialize() {
            super.__initialize();
            this._colorTail = this._colorTail;
            this._colorHead = this._colorHead;
            // Uniform state cached so pre-initialize writes survive until configureMesh().
            // A resting pose rather than an empty span, so a standalone
            // LoadingBarVisual dropped into a scene renders something sensible (the
            // same courtesy SpinnerVisual's default full ring pays). The LoadingBar
            // component overwrites both as soon as a sweep or fill starts.
            this._headPos = 0.7;
            this._lagSpan = 0.6;
            this._solid = false;
            this._glowShape = 0;
            this._headSoftness = 0.3;
            this._opacity = 1;
            // Preallocated scratch (color writes run during fades).
            this._barSizeScratch = new vec2(1, 1);
            this._colorTailScratch = new vec4(0, 0, 0, 0);
            this._colorHeadScratch = new vec4(0, 0, 0, 0);
            this._cullMinScratch = new vec3(0, 0, 0);
            this._cullMaxScratch = new vec3(0, 0, 0);
        }
        get materialSource() {
            return LoadingBarVisual._materialAsset;
        }
        /**
         * The cloned material whose `progress` uniform the LoadingBar component
         * drives through `Channels.shaderFloat`. Null before initialization.
         */
        get material() {
            return this._material ?? null;
        }
        /**
         * Trailing color of the sweep gradient.
         */
        get colorTail() {
            return this._colorTail;
        }
        set colorTail(color) {
            if (color === undefined) {
                return;
            }
            this._colorTail = color;
            this.applyColorUniforms();
        }
        /**
         * Head (leading) color of the sweep gradient.
         */
        get colorHead() {
            return this._colorHead;
        }
        set colorHead(color) {
            if (color === undefined) {
                return;
            }
            this._colorHead = color;
            this.applyColorUniforms();
        }
        /**
         * Vertical glow falloff exponent: 0 lights the quad uniformly (thin line
         * variant); anything above 0 hugs the bottom edge and bleeds upward (pill
         * comet).
         */
        get glowShape() {
            return this._glowShape;
        }
        set glowShape(value) {
            if (value === undefined || value === this._glowShape) {
                return;
            }
            this._glowShape = value;
            this.applyLookUniforms();
        }
        /**
         * Leading-edge bloom, as a fraction of the CURRENT lit span: how far ahead
         * of the head the light ramps in. 0 is a hard vertical cut; the comet's
         * soft head is the reason this exists. Being span-relative means a
         * squashed streak stays proportionally soft.
         */
        get headSoftness() {
            return this._headSoftness;
        }
        set headSoftness(value) {
            if (value === undefined || value === this._headSoftness) {
                return;
            }
            this._headSoftness = value;
            this.applyLookUniforms();
        }
        /**
         * Determinate mode: the lit span becomes a flat fill instead of a
         * tail→head gradient, and the shader pins the trail's start at the bar's
         * left edge so `headPos` reads as the fill level.
         */
        get solid() {
            return this._solid;
        }
        set solid(value) {
            if (value === undefined || value === this._solid) {
                return;
            }
            this._solid = value;
            if (this._material) {
                this._material.mainPass.solid = value ? 1 : 0;
            }
        }
        /**
         * Parks the streak, for the mode switch and for pre-initialize writes:
         * `head` is 0..1 along the bar and `lag` is how far the trail hangs back
         * behind it. While a sweep or fill is running, Motion owns these uniforms.
         */
        setSpan(head, lag) {
            this._headPos = head;
            this._lagSpan = lag;
            if (this._material) {
                this._material.mainPass.headPos = head;
                this._material.mainPass.lagSpan = lag;
            }
        }
        /**
         * Whole-bar opacity multiplier (0..1) — the component's show/hide fade
         * target (an OpacityWriter, so Motion's alpha channel binds directly).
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
                this._material.mainPass.barOpacity = this._opacity;
            }
        }
        configureMesh() {
            this._rmv.mesh = LoadingBarVisual.quadMesh();
            this.applyColorUniforms();
            this.applyLookUniforms();
            if (this._material) {
                this._material.mainPass.barOpacity = this._opacity;
                this._material.mainPass.solid = this._solid ? 1 : 0;
                this._material.mainPass.headPos = this._headPos;
                this._material.mainPass.lagSpan = this._lagSpan;
            }
            // Geometry uniforms are applied by updateSize(), which Shape.initialize()
            // calls right after configureMesh().
        }
        /**
         * The mesh is sized entirely in the vertex shader, so size feeds uniforms
         * (and the culling AABB) instead of the transform's scale.
         */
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
            pass.barSize = this._barSizeScratch;
            pass.aaPad = AA_PAD_CM;
            pass.edgeSoftness = EDGE_SOFTNESS_CM;
            // The quad's raw vertices are a unit square; without a user AABB the
            // engine would cull against that, not the shader-inflated bar.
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
        applyColorUniforms() {
            if (!this._material) {
                return;
            }
            const pass = this._material.mainPass;
            this._colorTailScratch.x = this._colorTail.x;
            this._colorTailScratch.y = this._colorTail.y;
            this._colorTailScratch.z = this._colorTail.z;
            this._colorTailScratch.w = this._colorTail.w;
            pass.colorTail = this._colorTailScratch;
            this._colorHeadScratch.x = this._colorHead.x;
            this._colorHeadScratch.y = this._colorHead.y;
            this._colorHeadScratch.z = this._colorHead.z;
            this._colorHeadScratch.w = this._colorHead.w;
            pass.colorHead = this._colorHeadScratch;
        }
        applyLookUniforms() {
            if (!this._material) {
                return;
            }
            const pass = this._material.mainPass;
            pass.glowShape = this._glowShape;
            pass.headSoftness = this._headSoftness;
        }
        /**
         * Unit quad (positions ±0.5 in XY), shared by every LoadingBarVisual —
         * the vertex stage inflates it to the padded bar rect from uniforms.
         */
        static quadMesh() {
            if (LoadingBarVisual._quadMesh !== null) {
                return LoadingBarVisual._quadMesh;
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
            LoadingBarVisual._quadMesh = builder.getMesh();
            return LoadingBarVisual._quadMesh;
        }
    };
    __setFunctionName(_classThis, "LoadingBarVisual");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        LoadingBarVisual = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    _classThis._materialAsset = requireAsset("../../../Materials/LoadingBar.mat");
    _classThis._quadMesh = null;
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return LoadingBarVisual = _classThis;
})();
exports.LoadingBarVisual = LoadingBarVisual;
//# sourceMappingURL=LoadingBarVisual.js.map