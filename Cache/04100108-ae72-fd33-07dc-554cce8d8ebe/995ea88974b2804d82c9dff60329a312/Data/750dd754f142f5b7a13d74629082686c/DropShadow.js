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
exports.DropShadow = void 0;
var __selfType = requireType("./DropShadow");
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
const SHADOW_MESH = requireAsset("../Meshes/CollapsedSquircle.mesh");
const SHADOW_MATERIAL = requireAsset("../Materials/DropShadow.mat");
/**
 * Renders a rounded-rectangle drop shadow with a dedicated minimal material
 * (DropShadow.mat). The CollapsedSquircle mesh provides the falloff for free:
 * its vertex alpha ramps 0 -> 1 across the corner-radius band and the fragment
 * fades the shadow out over the outer `spread` fraction of that band — no
 * gradient loops, no texture, no per-pixel vertex-code re-evaluation.
 *
 * Sizing follows CSS box-shadow semantics when `blur`/`spreadRadius` are used:
 * the shadow silhouette is the element rect grown by `spreadRadius`, with a
 * soft band `blur` wide centered on the silhouette edge, translated by
 * `offset`. The legacy `spread` fraction (0-1 of the corner-radius band) is
 * still honored when `blur` is unset.
 */
let DropShadow = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var DropShadow = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._renderOrder = this._renderOrder;
            this._size = this._size;
            this._cornerRadius = this._cornerRadius;
            // 5% gray (hsv 0,0,5) — the kit's standard shadow tint.
            this._color = this._color;
            // Legacy 0-1 fraction of the corner-radius band. Still an @input so
            // serialized values on existing assets keep loading (and rendering through
            // the legacy model), but hidden from the inspector via ScriptInputsHidden —
            // `blur` (cm) is the authoring control. See the `spread` accessors.
            this._spread = this._spread;
            this._offset = this._offset;
            // Default 0 so pre-CSS serialized assets (which carry no _blur) resolve to
            // the legacy model and render exactly as before. A fresh component also
            // starts on the legacy default (spread 0.5 — the same soft look as ever);
            // setting any nonzero blur or spreadRadius opts into the CSS model. The
            // decorator-arg default is required: LS's importer does not reliably pick
            // up TS initializers for the serialized inspector default.
            this._blur = this._blur;
            this._spreadRadius = this._spreadRadius;
            this.useCssModel = false;
            this._opacity = 1;
            this.initialized = false;
        }
        __initialize() {
            super.__initialize();
            this._renderOrder = this._renderOrder;
            this._size = this._size;
            this._cornerRadius = this._cornerRadius;
            // 5% gray (hsv 0,0,5) — the kit's standard shadow tint.
            this._color = this._color;
            // Legacy 0-1 fraction of the corner-radius band. Still an @input so
            // serialized values on existing assets keep loading (and rendering through
            // the legacy model), but hidden from the inspector via ScriptInputsHidden —
            // `blur` (cm) is the authoring control. See the `spread` accessors.
            this._spread = this._spread;
            this._offset = this._offset;
            // Default 0 so pre-CSS serialized assets (which carry no _blur) resolve to
            // the legacy model and render exactly as before. A fresh component also
            // starts on the legacy default (spread 0.5 — the same soft look as ever);
            // setting any nonzero blur or spreadRadius opts into the CSS model. The
            // decorator-arg default is required: LS's importer does not reliably pick
            // up TS initializers for the serialized inspector default.
            this._blur = this._blur;
            this._spreadRadius = this._spreadRadius;
            this.useCssModel = false;
            this._opacity = 1;
            this.initialized = false;
        }
        /**
         * The size of the element casting the shadow.
         * @type {vec2}
         */
        get size() {
            return this._size;
        }
        /**
         * The size of the element casting the shadow.
         * @param {vec2} value - The new size of the drop shadow.
         */
        set size(value) {
            if (value === undefined) {
                return;
            }
            this._size = value;
            this.applyShapeUniforms();
        }
        /**
         * The corner radius of the drop shadow silhouette.
         * @type {number}
         */
        get cornerRadius() {
            return this._cornerRadius;
        }
        /**
         * The corner radius of the drop shadow silhouette.
         * @param {number} value - The new corner radius of the drop shadow.
         */
        set cornerRadius(value) {
            if (value === undefined) {
                return;
            }
            this._cornerRadius = value;
            this.applyShapeUniforms();
        }
        /**
         * The color of the drop shadow.
         * @type {vec4}
         */
        get color() {
            return this._color;
        }
        /**
         * The color of the drop shadow.
         * @param {vec4} value - The new color of the drop shadow.
         */
        set color(value) {
            this._color = value;
            if (this.initialized) {
                this.rmv.mainPass.shadowColor = value;
            }
        }
        /**
         * The translation of the shadow relative to its owner, in world units (cm).
         * Mirrors CSS box-shadow offset-x / offset-y (y is up).
         * @type {vec2}
         */
        get offset() {
            return this._offset;
        }
        /**
         * The translation of the shadow relative to its owner, in world units (cm).
         * @param {vec2} value - The new shadow offset.
         */
        set offset(value) {
            if (value === undefined) {
                return;
            }
            this._offset = value;
            if (this.initialized) {
                const transform = this.meshObject.getTransform();
                const z = transform.getLocalPosition().z;
                transform.setLocalPosition(new vec3(value.x, value.y, z));
            }
        }
        /**
         * CSS-style blur: the width of the soft falloff band in world units (cm),
         * centered on the shadow silhouette edge. Setting this switches the shadow
         * to the CSS sizing model; the legacy `spread` fraction is ignored while a
         * blur is active.
         * @type {number}
         */
        get blur() {
            return this._blur;
        }
        /**
         * CSS-style blur in world units (cm).
         * @param {number} value - The new blur band width.
         */
        set blur(value) {
            if (value === undefined) {
                return;
            }
            this._blur = value;
            this.useCssModel = true;
            this.applyShapeUniforms();
        }
        /**
         * CSS-style spread radius in world units (cm): grows (positive) or shrinks
         * (negative) the shadow silhouette relative to `size`. Only applied in the
         * CSS sizing model (once `blur` or `spreadRadius` has been set).
         * @type {number}
         */
        get spreadRadius() {
            return this._spreadRadius;
        }
        /**
         * CSS-style spread radius in world units (cm).
         * @param {number} value - The new spread radius.
         */
        set spreadRadius(value) {
            if (value === undefined) {
                return;
            }
            this._spreadRadius = value;
            this.useCssModel = true;
            this.applyShapeUniforms();
        }
        /**
         * The spread amount of the drop shadow as a 0-1 fraction of the
         * corner-radius band.
         * @deprecated Prefer the CSS-style `blur` / `spreadRadius` properties.
         * @type {number}
         */
        get spread() {
            return this._spread;
        }
        /**
         * The spread amount of the drop shadow as a 0-1 fraction of the
         * corner-radius band. Setting this switches back to the legacy sizing model.
         * @deprecated Prefer the CSS-style `blur` / `spreadRadius` properties.
         * @param {number} spread - The new spread amount of the drop shadow.
         */
        set spread(spread) {
            if (spread === undefined) {
                return;
            }
            this._spread = spread;
            this.useCssModel = false;
            this.applyShapeUniforms();
        }
        /**
         * A 0-1 multiplier on the shadow's outgoing alpha (the material's
         * `opacityFactor` uniform).
         * @type {number}
         */
        get opacity() {
            return this._opacity;
        }
        /**
         * A 0-1 multiplier on the shadow's outgoing alpha.
         * @param {number} value - The new opacity multiplier.
         */
        set opacity(value) {
            if (value === undefined) {
                return;
            }
            this._opacity = value;
            if (this.initialized) {
                this.rmv.mainPass.opacityFactor = value;
            }
        }
        /**
         * The render order of the shadow.
         */
        get renderOrder() {
            return this._renderOrder;
        }
        /**
         * The render order of the shadow.
         */
        set renderOrder(value) {
            if (value === undefined) {
                return;
            }
            this._renderOrder = value;
            if (this.initialized) {
                this.rmv.renderOrder = value;
            }
        }
        get renderMeshVisual() {
            return this.rmv;
        }
        onAwake() {
            this.initialize();
            this.createEvent("OnEnableEvent").bind(() => {
                if (!isNull(this.rmv) && this.rmv) {
                    this.rmv.enabled = true;
                }
            });
            this.createEvent("OnDisableEvent").bind(() => {
                if (!isNull(this.rmv) && this.rmv) {
                    this.rmv.enabled = false;
                }
            });
            this.createEvent("OnDestroyEvent").bind(() => {
                if (!isNull(this.meshObject) && this.meshObject) {
                    this.meshObject.destroy();
                }
                this.meshObject = null;
                this.rmv = null;
            });
        }
        /**
         * Initializes the drop shadow component: creates a child SceneObject holding
         * a RenderMeshVisual with the CollapsedSquircle mesh and a per-instance
         * clone of the dedicated DropShadow material.
         */
        initialize() {
            if (this.initialized) {
                return;
            }
            // Model selection is value-driven — a serialized flag can't distinguish
            // pre-CSS assets (a missing key deserializes to the default). Rule:
            // nonzero blur or spreadRadius = CSS model; otherwise the legacy spread
            // fraction applies, so old assets and untouched fresh components render
            // identically to the pre-CSS component.
            this.useCssModel = this._blur > 0 || this._spreadRadius !== 0;
            this.meshObject = global.scene.createSceneObject(this.sceneObject.name + " Mesh");
            this.meshObject.layer = this.sceneObject.layer;
            this.meshObject.setParent(this.sceneObject);
            this.meshObject.getTransform().setLocalPosition(new vec3(this._offset.x, this._offset.y, 0));
            this.rmv = this.meshObject.createComponent("RenderMeshVisual");
            this.rmv.mesh = SHADOW_MESH;
            this.material = SHADOW_MATERIAL.clone();
            this.rmv.mainMaterial = this.material;
            const pass = this.rmv.mainPass;
            pass.blendMode = BlendMode.PremultipliedAlphaAuto;
            pass.frustumCullMode = FrustumCullMode.UserDefinedAABB;
            pass.colorMask = new vec4b(true, true, true, true);
            pass.depthTest = true;
            pass.depthWrite = true;
            pass.shadowColor = this._color;
            pass.opacityFactor = this._opacity;
            this.rmv.renderOrder = this._renderOrder;
            this.initialized = true;
            this.applyShapeUniforms();
        }
        /**
         * Resolves the mesh `size` / `cornerRadius` / `spread` uniforms (and the
         * matching frustum-cull bounds) from either the CSS model (blur/spread
         * radius in cm) or the legacy spread fraction.
         */
        applyShapeUniforms() {
            if (!this.initialized) {
                return;
            }
            let meshWidth;
            let meshHeight;
            let meshRadius;
            let spreadFraction;
            if (this.useCssModel) {
                meshWidth = Math.max(this._size.x + 2 * this._spreadRadius + this._blur, 0);
                meshHeight = Math.max(this._size.y + 2 * this._spreadRadius + this._blur, 0);
                meshRadius = Math.max(this._cornerRadius + this._spreadRadius + this._blur * 0.5, this._blur);
                // The CollapsedSquircle vertex clamps the radius to the FULL smallest
                // dimension, not half of it, so radii past half-height self-overlap the
                // corner arcs. Clamp to the geometrically valid pill radius here.
                meshRadius = Math.min(meshRadius, Math.min(meshWidth, meshHeight) * 0.5);
                spreadFraction = meshRadius > 0 ? Math.min(this._blur / meshRadius, 1) : 0;
            }
            else {
                meshWidth = this._size.x;
                meshHeight = this._size.y;
                meshRadius = this._cornerRadius;
                spreadFraction = this._spread;
            }
            // Floor keeps the shader's smoothstep edges distinct — edge0 == edge1 is
            // undefined behavior in GLSL (division by zero on some GPUs). A 1e-4
            // fraction of the corner-radius band is far below a pixel.
            spreadFraction = Math.min(Math.max(spreadFraction, 0.0001), 1);
            const pass = this.rmv.mainPass;
            pass.size = new vec2(meshWidth, meshHeight);
            pass.cornerRadius = meshRadius;
            pass.spread = spreadFraction;
            pass.frustumCullMin = new vec3(meshWidth * -0.5, meshHeight * -0.5, 0);
            pass.frustumCullMax = new vec3(meshWidth * 0.5, meshHeight * 0.5, 0);
        }
    };
    __setFunctionName(_classThis, "DropShadow");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        DropShadow = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return DropShadow = _classThis;
})();
exports.DropShadow = DropShadow;
//# sourceMappingURL=DropShadow.js.map