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
exports.BeveledPrism = void 0;
var __selfType = requireType("./BeveledPrism");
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
const PrismPalette_1 = require("../../Themes/System-3.0/Gradients/PrismPalette");
const Shape_1 = require("../Shape");
let BeveledPrism = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Shape_1.Shape;
    var BeveledPrism = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._size = this._size;
            this._depth = this._depth;
            this._cornerRadius = this._cornerRadius;
            this._bevelRadius = this._bevelRadius;
            // Worst-case forward extrusion across all per-state values, used only
            // to widen the +Z frustum-cull AABB so the popped form doesn't get
            // clipped during a hover transition. Live extrusion is pushed via
            // `setFrontExtrusion`; this field is updated once on theme load (and
            // again if any per-state value changes at runtime).
            this._maxFrontExtrusion = 0;
            this._opacity = 1;
            // BeveledPrism.mat defaults to 0.8; configureMesh overwrites this when
            // Lens Studio exposes a numeric uniform readback on the cloned material.
            this._baseMaterialOpacity = 0.8;
        }
        __initialize() {
            super.__initialize();
            this._size = this._size;
            this._depth = this._depth;
            this._cornerRadius = this._cornerRadius;
            this._bevelRadius = this._bevelRadius;
            // Worst-case forward extrusion across all per-state values, used only
            // to widen the +Z frustum-cull AABB so the popped form doesn't get
            // clipped during a hover transition. Live extrusion is pushed via
            // `setFrontExtrusion`; this field is updated once on theme load (and
            // again if any per-state value changes at runtime).
            this._maxFrontExtrusion = 0;
            this._opacity = 1;
            // BeveledPrism.mat defaults to 0.8; configureMesh overwrites this when
            // Lens Studio exposes a numeric uniform readback on the cloned material.
            this._baseMaterialOpacity = 0.8;
        }
        get materialSource() {
            return BeveledPrism._materialAsset;
        }
        configureMesh() {
            this._rmv.mesh = BeveledPrism._mesh;
            this._rmv.mainPass.frustumCullMode = FrustumCullMode.UserDefinedAABB;
            this._baseMaterialOpacity =
                typeof this._material.mainPass.opacity === "number" ? this._material.mainPass.opacity : this._baseMaterialOpacity;
            this._material.mainPass.targetSize = new vec3(this._size.x, this._size.y, this._depth);
            this._material.mainPass.cornerRadius = new vec4(this._cornerRadius, this._cornerRadius, this._cornerRadius, this._cornerRadius);
            this._material.mainPass.bevelRadius = this._bevelRadius;
            this._material.mainPass.frontExtrusion = 0;
            this._material.mainPass.faceBreathRotation = 0;
            // Ray center (face space); doubles as the on/off gate (ray strength is
            // hardcoded in the shader). Default far off-face so a bare/idle prism
            // shows no ray; BeveledPrismVisual pushes the cursor position while
            // hovered. See BeveledPrismShader.
            this._material.mainPass.cursorOffset = new vec2(100, 100);
            // Beam axis default = the authored -20 deg tilt (cos/sin). While a hand
            // hovers, BeveledPrismVisual overwrites this per frame with the wrist's
            // projected knuckle line. See setRayAxis.
            this._material.mainPass.rayAxis = new vec2(0.93969, -0.34202);
            // Push the shared idle palette so a bare BeveledPrism gets the same
            // dark-glass look as a BeveledPrismVisual-wrapped button.
            this._material.mainPass.master0 = PrismPalette_1.PRISM_IDLE_COLORS.master0;
            this._material.mainPass.master1 = PrismPalette_1.PRISM_IDLE_COLORS.master1;
            this._material.mainPass.master2 = PrismPalette_1.PRISM_IDLE_COLORS.master2;
            this._material.mainPass.accent0 = PrismPalette_1.PRISM_IDLE_COLORS.accent0;
            this._material.mainPass.accent1 = PrismPalette_1.PRISM_IDLE_COLORS.accent1;
            this._material.mainPass.accent2 = PrismPalette_1.PRISM_IDLE_COLORS.accent2;
            this._material.mainPass.accent3 = PrismPalette_1.PRISM_IDLE_COLORS.accent3;
            // Demote the matcap to a subtle highlight on top of the fixed master
            // dome (see PRISM_REFLECTION_INTENSITY). Static, like the reference —
            // the reflection layer doesn't vary by state; the body palette does.
            // Overrides the .mat's "Intensity" so the look is guaranteed without a
            // Material Editor step.
            this._material.mainPass.reflIntensity = PrismPalette_1.PRISM_REFLECTION_INTENSITY;
            this.applyOpacity();
        }
        updateSize() {
            if (!this.renderMeshVisual?.mainPass) {
                return;
            }
            this._material.mainPass.targetSize = new vec3(this._size.x, this._size.y, this._depth);
            const halfX = this._size.x * 0.5 + this._bevelRadius;
            const halfY = this._size.y * 0.5 + this._bevelRadius;
            const halfZ = this._depth * 0.5 + this._bevelRadius;
            // Front-only padding: extrusion shifts +Z verts forward but anchors
            // -Z, so the AABB grows asymmetrically. -Z bound is unchanged.
            const frontPad = Math.max(0, this._maxFrontExtrusion);
            this.renderMeshVisual.mainPass.frustumCullMode = FrustumCullMode.UserDefinedAABB;
            this.renderMeshVisual.mainPass.frustumCullMin = new vec3(-halfX, -halfY, -halfZ);
            this.renderMeshVisual.mainPass.frustumCullMax = new vec3(halfX, halfY, halfZ + frontPad);
        }
        get cornerRadius() {
            return this._cornerRadius;
        }
        set cornerRadius(value) {
            if (value === undefined) {
                return;
            }
            this._cornerRadius = value;
            if (this._initialized) {
                this._material.mainPass.cornerRadius = new vec4(value, value, value, value);
            }
        }
        get bevelRadius() {
            return this._bevelRadius;
        }
        set bevelRadius(value) {
            if (value === undefined) {
                return;
            }
            this._bevelRadius = value;
            if (this._initialized) {
                this._material.mainPass.bevelRadius = value;
                this.updateSize();
            }
        }
        // Hot-path: called every frame during a per-state extrusion tween from
        // BeveledPrismVisual. Accepts negative values so the visual layer can
        // pull the front face back toward the anchored back face (PrismGhost
        // collapses to flat at idle). Visual-side clamps to [-depth, +inf) so
        // the front can never cross the back — this layer trusts the caller.
        setFrontExtrusion(value) {
            if (value === undefined) {
                return;
            }
            if (this._initialized) {
                this._material.mainPass.frontExtrusion = value;
            }
        }
        // Hot-path: called every frame during a per-state matcap-rotation tween.
        // Value is in degrees, rotates the matcap UV around (0.5, 0.5). Wraps
        // naturally — no clamp.
        setMatcapRotation(value) {
            if (value === undefined) {
                return;
            }
            if (this._initialized) {
                this._material.mainPass.rotation = value;
            }
        }
        // Hot-path: called every frame while a BeveledPrismVisual is tracking
        // the cursor. Vec2 in face space ([-0.5, 0.5] per axis); positions the
        // cursor-following ray's center. (0,0) = face center. No clamp — values
        // can briefly exceed the natural range during smoothing lerps.
        setRayCenter(value) {
            if (value === undefined) {
                return;
            }
            if (this._initialized) {
                this._material.mainPass.cursorOffset = value;
            }
        }
        // Hot-path: called every frame while a hand hovers. Direction of the
        // cursor ray in face space (cm); need not be unit — the shader
        // normalizes (and falls back to the authored -20 deg axis on degenerate
        // input). Sign irrelevant: the beam is symmetric around the cursor.
        setRayAxis(value) {
            if (value === undefined) {
                return;
            }
            if (this._initialized) {
                this._material.mainPass.rayAxis = value;
            }
        }
        // Hot-path: called every frame by BeveledPrismVisual's toggled-idle
        // breathing loop. Degrees; rotates the matcap on the flat Z faces only
        // (the shader masks by faceRegion). 0 = authored matcap position.
        setFaceBreathRotation(value) {
            if (value === undefined) {
                return;
            }
            if (this._initialized) {
                this._material.mainPass.faceBreathRotation = value;
            }
        }
        // Spinning bevel-edge highlight. Angle is in degrees (the band's rotating
        // position); strength gates it (0 = off). Wire both as material parameters in
        // the BeveledPrism graph (custom-code inputs edgeHighlightAngle / Strength).
        setEdgeHighlightAngle(value) {
            if (value === undefined) {
                return;
            }
            if (this._initialized) {
                this._material.mainPass.edgeHighlightAngle = value;
            }
        }
        setEdgeHighlightStrength(value) {
            if (value === undefined) {
                return;
            }
            if (this._initialized) {
                this._material.mainPass.edgeHighlightStrength = value;
            }
        }
        get opacity() {
            return this._opacity;
        }
        set opacity(value) {
            if (value === undefined) {
                return;
            }
            this._opacity = value;
            if (this._initialized) {
                this.applyOpacity();
            }
        }
        // Cold-path: called once when theme/inputs settle. Recomputes the
        // frustum-cull AABB so the popped form doesn't get culled mid-tween.
        get maxFrontExtrusion() {
            return this._maxFrontExtrusion;
        }
        set maxFrontExtrusion(value) {
            if (value === undefined) {
                return;
            }
            this._maxFrontExtrusion = Math.max(0, value);
            if (this._initialized) {
                this.updateSize();
            }
        }
        applyOpacity() {
            if (!this._material?.mainPass) {
                return;
            }
            this._material.mainPass.opacity = this._baseMaterialOpacity * this._opacity;
        }
    };
    __setFunctionName(_classThis, "BeveledPrism");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        BeveledPrism = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    _classThis._mesh = requireAsset("../../../Meshes/BeveledPrism.mesh");
    _classThis._materialAsset = requireAsset("../../../Materials/BeveledPrism.mat");
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return BeveledPrism = _classThis;
})();
exports.BeveledPrism = BeveledPrism;
//# sourceMappingURL=BeveledPrism.js.map