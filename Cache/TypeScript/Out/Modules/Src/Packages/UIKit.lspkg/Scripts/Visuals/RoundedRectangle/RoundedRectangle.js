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
exports.RoundedRectangle = exports.RoundedRectBlendMode = exports.GradientParameters = void 0;
var __selfType = requireType("./RoundedRectangle");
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
const UIKitUtilities_1 = require("../../Utility/UIKitUtilities");
const Shape_1 = require("../Shape");
const BaseRoundedRectangle_1 = require("./BaseRoundedRectangle");
const log = new NativeLogger_1.default("RoundedRectangle");
var RoundedRectangleTypes_1 = require("./RoundedRectangleTypes");
Object.defineProperty(exports, "GradientParameters", { enumerable: true, get: function () { return RoundedRectangleTypes_1.GradientParameters; } });
Object.defineProperty(exports, "RoundedRectBlendMode", { enumerable: true, get: function () { return RoundedRectangleTypes_1.RoundedRectBlendMode; } });
/**
 * Rounded Rectangle Component
 * Gives a Rounded Rectangle at a given size
 * Provides Background Color, Gradient or Texture
 * And an Optional Inset Border, with Color or Gradient
 */
let RoundedRectangle = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Shape_1.Shape;
    var RoundedRectangle = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._cornerRadius = this._cornerRadius;
            this._blendMode = this._blendMode;
            this._opacity = this._opacity;
            this._gradient = this._gradient;
            this._backgroundColor = this._backgroundColor;
            this._useTexture = this._useTexture;
            this._texture = this._texture;
            this._textureMode = this._textureMode;
            this._textureWrap = this._textureWrap;
            this._gradientType = this._gradientType;
            this._gradientStartPosition = this._gradientStartPosition;
            this._gradientEndPosition = this._gradientEndPosition;
            this._gradientColor0 = this._gradientColor0;
            this._gradientPercent0 = this._gradientPercent0;
            this._gradientColor1 = this._gradientColor1;
            this._gradientPercent1 = this._gradientPercent1;
            this._gradientStop2 = this._gradientStop2;
            this._gradientColor2 = this._gradientColor2;
            this._gradientPercent2 = this._gradientPercent2;
            this._gradientStop3 = this._gradientStop3;
            this._gradientColor3 = this._gradientColor3;
            this._gradientPercent3 = this._gradientPercent3;
            this._gradientStop4 = this._gradientStop4;
            this._gradientColor4 = this._gradientColor4;
            this._gradientPercent4 = this._gradientPercent4;
            this._gradientStop5 = this._gradientStop5;
            this._gradientColor5 = this._gradientColor5;
            this._gradientPercent5 = this._gradientPercent5;
            this._gradientStop6 = this._gradientStop6;
            this._gradientColor6 = this._gradientColor6;
            this._gradientPercent6 = this._gradientPercent6;
            this._border = this._border;
            this._borderSize = this._borderSize;
            // Width (local-space units, like borderSize) of the soft fade on the inner
            // edge of the border. Driven by style/code; 0.005 ≈ the prior hairline AA.
            this._borderSoftness = 0.005;
            this._borderType = this._borderType;
            this._borderColor = this._borderColor;
            this._borderGradientType = this._borderGradientType;
            this._borderGradientStartPosition = this._borderGradientStartPosition;
            this._borderGradientEndPosition = this._borderGradientEndPosition;
            this._borderGradientColor0 = this._borderGradientColor0;
            this._borderGradientPercent0 = this._borderGradientPercent0;
            this._borderGradientColor1 = this._borderGradientColor1;
            this._borderGradientPercent1 = this._borderGradientPercent1;
            this._borderGradientStop2 = this._borderGradientStop2;
            this._borderGradientColor2 = this._borderGradientColor2;
            this._borderGradientPercent2 = this._borderGradientPercent2;
            this._borderGradientStop3 = this._borderGradientStop3;
            this._borderGradientColor3 = this._borderGradientColor3;
            this._borderGradientPercent3 = this._borderGradientPercent3;
            this._borderGradientStop4 = this._borderGradientStop4;
            this._borderGradientColor4 = this._borderGradientColor4;
            this._borderGradientPercent4 = this._borderGradientPercent4;
            this._borderGradientStop5 = this._borderGradientStop5;
            this._borderGradientColor5 = this._borderGradientColor5;
            this._borderGradientPercent5 = this._borderGradientPercent5;
            this._borderGradientStop6 = this._borderGradientStop6;
            this._borderGradientColor6 = this._borderGradientColor6;
            this._borderGradientPercent6 = this._borderGradientPercent6;
            this._baseRoundedRectangle = null;
            // Pre-initialize buffers for the pass-through toggles below — like every
            // other property, writes before configureMesh() must survive to it.
            this._borderVisible = true;
            this._materialVariantsEnabled = true;
            this._cullWhenTransparent = false;
            this._cullIncludesOpacity = false;
        }
        __initialize() {
            super.__initialize();
            this._cornerRadius = this._cornerRadius;
            this._blendMode = this._blendMode;
            this._opacity = this._opacity;
            this._gradient = this._gradient;
            this._backgroundColor = this._backgroundColor;
            this._useTexture = this._useTexture;
            this._texture = this._texture;
            this._textureMode = this._textureMode;
            this._textureWrap = this._textureWrap;
            this._gradientType = this._gradientType;
            this._gradientStartPosition = this._gradientStartPosition;
            this._gradientEndPosition = this._gradientEndPosition;
            this._gradientColor0 = this._gradientColor0;
            this._gradientPercent0 = this._gradientPercent0;
            this._gradientColor1 = this._gradientColor1;
            this._gradientPercent1 = this._gradientPercent1;
            this._gradientStop2 = this._gradientStop2;
            this._gradientColor2 = this._gradientColor2;
            this._gradientPercent2 = this._gradientPercent2;
            this._gradientStop3 = this._gradientStop3;
            this._gradientColor3 = this._gradientColor3;
            this._gradientPercent3 = this._gradientPercent3;
            this._gradientStop4 = this._gradientStop4;
            this._gradientColor4 = this._gradientColor4;
            this._gradientPercent4 = this._gradientPercent4;
            this._gradientStop5 = this._gradientStop5;
            this._gradientColor5 = this._gradientColor5;
            this._gradientPercent5 = this._gradientPercent5;
            this._gradientStop6 = this._gradientStop6;
            this._gradientColor6 = this._gradientColor6;
            this._gradientPercent6 = this._gradientPercent6;
            this._border = this._border;
            this._borderSize = this._borderSize;
            // Width (local-space units, like borderSize) of the soft fade on the inner
            // edge of the border. Driven by style/code; 0.005 ≈ the prior hairline AA.
            this._borderSoftness = 0.005;
            this._borderType = this._borderType;
            this._borderColor = this._borderColor;
            this._borderGradientType = this._borderGradientType;
            this._borderGradientStartPosition = this._borderGradientStartPosition;
            this._borderGradientEndPosition = this._borderGradientEndPosition;
            this._borderGradientColor0 = this._borderGradientColor0;
            this._borderGradientPercent0 = this._borderGradientPercent0;
            this._borderGradientColor1 = this._borderGradientColor1;
            this._borderGradientPercent1 = this._borderGradientPercent1;
            this._borderGradientStop2 = this._borderGradientStop2;
            this._borderGradientColor2 = this._borderGradientColor2;
            this._borderGradientPercent2 = this._borderGradientPercent2;
            this._borderGradientStop3 = this._borderGradientStop3;
            this._borderGradientColor3 = this._borderGradientColor3;
            this._borderGradientPercent3 = this._borderGradientPercent3;
            this._borderGradientStop4 = this._borderGradientStop4;
            this._borderGradientColor4 = this._borderGradientColor4;
            this._borderGradientPercent4 = this._borderGradientPercent4;
            this._borderGradientStop5 = this._borderGradientStop5;
            this._borderGradientColor5 = this._borderGradientColor5;
            this._borderGradientPercent5 = this._borderGradientPercent5;
            this._borderGradientStop6 = this._borderGradientStop6;
            this._borderGradientColor6 = this._borderGradientColor6;
            this._borderGradientPercent6 = this._borderGradientPercent6;
            this._baseRoundedRectangle = null;
            // Pre-initialize buffers for the pass-through toggles below — like every
            // other property, writes before configureMesh() must survive to it.
            this._borderVisible = true;
            this._materialVariantsEnabled = true;
            this._cullWhenTransparent = false;
            this._cullIncludesOpacity = false;
        }
        get materialSource() {
            return BaseRoundedRectangle_1.BaseRoundedRectangle.getMaterialAsset();
        }
        get depth() {
            return 1;
        }
        set depth(_) {
            log.w("RoundedRectangle is 2D and has no depth");
        }
        onAwake() {
            this.createEvent("OnDestroyEvent").bind(() => {
                this._baseRoundedRectangle?.dispose();
                this._baseRoundedRectangle = null;
            });
            super.onAwake();
        }
        set blendMode(blendMode) {
            this._blendMode = blendMode;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.blendMode = blendMode;
            }
        }
        get blendMode() {
            return this._baseRoundedRectangle?.blendMode ?? this._blendMode;
        }
        /**
         * Controls the opacity of this rounded rectangle.
         *
         * @param opacity - The opacity factor to apply to the material (range [0, 1]).
         */
        set opacity(opacity) {
            this._opacity = opacity;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.opacity = opacity;
            }
        }
        /**
         * Gets the current opacity of this rounded rectangle.
         */
        get opacity() {
            return this._baseRoundedRectangle?.opacity ?? this._opacity;
        }
        configureMesh() {
            this._baseRoundedRectangle?.dispose();
            this._baseRoundedRectangle = new BaseRoundedRectangle_1.BaseRoundedRectangle(this._rmv, this._material, this.createBaseConfig());
            if (this._usesCustomMaterial || !this._materialVariantsEnabled) {
                // Bespoke compose materials (Frame body/panel) render their own
                // features in-shader — the variant ladder must never swap them away.
                this._baseRoundedRectangle.materialVariantsEnabled = false;
            }
            this._baseRoundedRectangle.borderVisible = this._borderVisible;
            this._baseRoundedRectangle.cullWhenTransparent = this._cullWhenTransparent;
            this._baseRoundedRectangle.cullIncludesOpacity = this._cullIncludesOpacity;
            this._baseRoundedRectangle.initialize();
        }
        /**
         * Skips the draw while every fill and border color is fully transparent instead of shading an
         * invisible quad every frame. Off by default for this component. Only applies to the stock
         * materials on a blended pass; opacity is not considered.
         */
        get cullWhenTransparent() {
            return this._baseRoundedRectangle?.cullWhenTransparent ?? this._cullWhenTransparent;
        }
        set cullWhenTransparent(value) {
            if (value === undefined) {
                return;
            }
            this._cullWhenTransparent = value;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.cullWhenTransparent = value;
            }
        }
        /**
         * Also skips the draw at opacity 0. Only for owners that drive this shape's opacity
         * themselves; a layer that writes the pass opacity directly would not be seen.
         */
        get cullIncludesOpacity() {
            return this._baseRoundedRectangle?.cullIncludesOpacity ?? this._cullIncludesOpacity;
        }
        set cullIncludesOpacity(value) {
            if (value === undefined) {
                return;
            }
            this._cullIncludesOpacity = value;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.cullIncludesOpacity = value;
            }
        }
        /**
         * Shows/hides an enabled border without touching the authored border state
         * (unlike `border = false`, which zeroes borderSize). The toggle for
         * hover-style borders.
         */
        get borderVisible() {
            return this._baseRoundedRectangle?.borderVisible ?? this._borderVisible;
        }
        set borderVisible(visible) {
            if (visible === undefined) {
                return;
            }
            this._borderVisible = visible;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.borderVisible = visible;
            }
        }
        /**
         * Whether the material variant ladder may swap this shape's material.
         * Disable BEFORE overriding the bound material with a bespoke shader.
         */
        get materialVariantsEnabled() {
            return this._baseRoundedRectangle?.materialVariantsEnabled ?? this._materialVariantsEnabled;
        }
        set materialVariantsEnabled(enabled) {
            if (enabled === undefined) {
                return;
            }
            this._materialVariantsEnabled = enabled;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.materialVariantsEnabled = enabled;
            }
        }
        updateSize() {
            this._baseRoundedRectangle?.updateSize(this._size);
        }
        /**
         * @returns current corner radius in centimeters in local space.
         */
        get cornerRadius() {
            return this._baseRoundedRectangle?.cornerRadius ?? this._cornerRadius;
        }
        /**
         * @param cornerRadius set corner radius in centimeters in local space.
         */
        set cornerRadius(cornerRadius) {
            if (cornerRadius === undefined) {
                return;
            }
            this._cornerRadius = cornerRadius;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.cornerRadius = cornerRadius;
            }
        }
        /**
         * @returns vec4 of current background color. for solid color, not gradient.
         */
        get backgroundColor() {
            return this._baseRoundedRectangle?.backgroundColor ?? this._backgroundColor;
        }
        /**
         * @param color set current solid background color.
         */
        set backgroundColor(color) {
            if (color === undefined) {
                return;
            }
            this._backgroundColor = color;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.backgroundColor = color;
            }
        }
        /**
         * Controls the background fill mode.
         */
        get baseType() {
            return this._baseRoundedRectangle?.baseType ?? this.getBackingBaseType();
        }
        /**
         * Controls the background fill mode.
         */
        set baseType(baseType) {
            if (baseType === undefined || baseType === this.baseType) {
                return;
            }
            this.applyBaseMaterialState(baseType);
        }
        /**
         * @returns boolean of whether this uses a background texture.
         */
        get useTexture() {
            return this._baseRoundedRectangle?.useTexture ?? this._useTexture;
        }
        /**
         * @param use boolean of whether to use a background texture.
         */
        set useTexture(use) {
            if (use === undefined || use === this._useTexture) {
                return;
            }
            this._useTexture = use;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.useTexture = use;
            }
        }
        /**
         * @returns current background texture asset.
         */
        get texture() {
            return this._baseRoundedRectangle?.texture ?? this._texture;
        }
        /**
         * @param texture set asset for background texture.
         */
        set texture(texture) {
            if (texture === undefined) {
                return;
            }
            this._texture = texture;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.texture = texture;
            }
        }
        /**
         * @returns current texture mode of background texture: Stretch, Fill Height or Fill Width.
         */
        get textureMode() {
            return this._baseRoundedRectangle?.textureMode ?? this._textureMode;
        }
        /**
         * @param mode set texture mode of background texture: Stretch: Fill Height or Fill Width.
         */
        set textureMode(mode) {
            if (mode === undefined || mode === this._textureMode) {
                return;
            }
            this._textureMode = mode;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.textureMode = mode;
            }
        }
        /**
         * @returns current texture wrap method: None, Repeat or Clamp.
         */
        get textureWrap() {
            return this._baseRoundedRectangle?.textureWrap ?? this._textureWrap;
        }
        /**
         * @param wrap sets current texture wrap method: None, Repeat or Clamp.
         */
        set textureWrap(wrap) {
            if (wrap === undefined) {
                return;
            }
            this._textureWrap = wrap;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.textureWrap = wrap;
            }
        }
        /**
         * @returns boolean of whether or not the background uses a gradient.
         */
        get gradient() {
            return this._baseRoundedRectangle?.gradient ?? this._gradient;
        }
        /**
         * @param enabled boolean to enable or disable background gradient.
         */
        set gradient(enabled) {
            if (enabled === undefined || enabled === this._gradient) {
                return;
            }
            this._gradient = enabled;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.gradient = enabled;
            }
        }
        /**
         * @returns type of the background gradient: Linear, or Radial.
         */
        get gradientType() {
            return this._baseRoundedRectangle?.gradientType ?? this._gradientType;
        }
        /**
         * @param type set type of the background gradient: Linear or Radial.
         */
        set gradientType(type) {
            if (type === undefined || type === this._gradientType) {
                return;
            }
            this._gradientType = type;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.gradientType = type;
            }
        }
        /**
         * @returns vec2 of the background starting position.
         * The start position defines the range for the stops.
         */
        get gradientStartPosition() {
            return this._baseRoundedRectangle?.gradientStartPosition ?? this._gradientStartPosition;
        }
        /**
         * @param position set vec2 of the background starting position.
         * The start position defines the range for the stops.
         */
        set gradientStartPosition(position) {
            if (position === undefined) {
                return;
            }
            this._gradientStartPosition = position;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.gradientStartPosition = position;
            }
        }
        /**
         * @returns vec2 of the background ending position.
         * The end position defines the range for the stops.
         */
        get gradientEndPosition() {
            return this._baseRoundedRectangle?.gradientEndPosition ?? this._gradientEndPosition;
        }
        /**
         * @param position set vec2 of the background ending position.
         * The end position defines the range for the stops.
         */
        set gradientEndPosition(position) {
            if (position === undefined) {
                return;
            }
            this._gradientEndPosition = position;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.gradientEndPosition = position;
            }
        }
        /**
         * @returns boolean whether or not the border is enabled.
         */
        get border() {
            return this._baseRoundedRectangle?.border ?? this._border;
        }
        /**
         * @param enabled boolean to show or hide the border.
         */
        set border(enabled) {
            if (enabled === undefined || enabled === this._border) {
                return;
            }
            this._border = enabled;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.border = enabled;
            }
            if (!enabled && this._baseRoundedRectangle) {
                this._borderSize = this._baseRoundedRectangle.borderSize;
            }
        }
        /**
         * @returns current border thickness in centimeters in local space.
         */
        get borderSize() {
            return this._baseRoundedRectangle?.borderSize ?? this._borderSize;
        }
        /**
         * @param borderSize set border thickness in centimeters in local space.
         */
        set borderSize(borderSize) {
            if (borderSize === undefined) {
                return;
            }
            // Skip the native write when unchanged — some callers re-assert the
            // size every frame (e.g. VoiceInputButton's listening border light).
            if (borderSize === this.borderSize) {
                return;
            }
            this._borderSize = borderSize;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.borderSize = borderSize;
            }
        }
        /**
         * @returns width of the inner-edge border fade in local-space units.
         */
        get borderSoftness() {
            return this._baseRoundedRectangle?.borderSoftness ?? this._borderSoftness;
        }
        /**
         * @param borderSoftness width of the soft fade on the inner edge of the
         * border, in local-space units (same as borderSize). Guarded so it is a
         * no-op until the material exposes the `borderSoftness` uniform.
         */
        set borderSoftness(borderSoftness) {
            if (borderSoftness === undefined) {
                return;
            }
            this._borderSoftness = borderSoftness;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.borderSoftness = borderSoftness;
            }
        }
        /**
         * @returns vec4 of the solid border color (not gradient).
         */
        get borderColor() {
            return this._baseRoundedRectangle?.borderColor ?? this._borderColor;
        }
        /**
         * @param color set vec4 of the solid border color (not gradient).
         */
        set borderColor(color) {
            if (color === undefined) {
                return;
            }
            this._borderColor = color;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.borderColor = color;
            }
        }
        /**
         * @returns which type of border: either Color or Gradient.
         */
        get borderType() {
            return this._baseRoundedRectangle?.borderType ?? this._borderType;
        }
        /**
         * @param type set border type: either Color or Gradient.
         */
        set borderType(type) {
            if (type === undefined || type === this._borderType) {
                return;
            }
            this._borderType = type;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.borderType = type;
            }
        }
        /**
         * @returns type of gradient for the border gradient: Linear or Radial.
         */
        get borderGradientType() {
            return this._baseRoundedRectangle?.borderGradientType ?? this._borderGradientType;
        }
        /**
         * @param type set type of gradient for the border gradient: Linear or Radial.
         */
        set borderGradientType(type) {
            if (type === undefined || type === this._borderGradientType) {
                return;
            }
            this._borderGradientType = type;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.borderGradientType = type;
            }
        }
        /**
         * @returns vec2 of current border gradient start position.
         * The start position defines the range for the stops.
         */
        get borderGradientStartPosition() {
            return this._baseRoundedRectangle?.borderGradientStartPosition ?? this._borderGradientStartPosition;
        }
        /**
         * @param position set vec2 of the border gradient start position.
         * The start position defines the range for the stops.
         */
        set borderGradientStartPosition(position) {
            if (position === undefined) {
                return;
            }
            this._borderGradientStartPosition = position;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.borderGradientStartPosition = position;
            }
        }
        /**
         * @returns vec2 of current border gradient end position.
         * The end position defines the range for the stops.
         */
        get borderGradientEndPosition() {
            return this._baseRoundedRectangle?.borderGradientEndPosition ?? this._borderGradientEndPosition;
        }
        /**
         * @param position set vec2 of the border gradient end position.
         * The end position defines the range for the stops.
         */
        set borderGradientEndPosition(position) {
            if (position === undefined) {
                return;
            }
            this._borderGradientEndPosition = position;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.borderGradientEndPosition = position;
            }
        }
        /**
         * Sets both background gradient positions and updates material uniforms once.
         */
        setBackgroundGradientPositions(gradientStartPosition, gradientEndPosition) {
            if (gradientStartPosition !== undefined) {
                this._gradientStartPosition = gradientStartPosition;
            }
            if (gradientEndPosition !== undefined) {
                this._gradientEndPosition = gradientEndPosition;
            }
            this._baseRoundedRectangle?.setBackgroundGradientPositions(gradientStartPosition, gradientEndPosition);
        }
        /**
         * Sets both border gradient positions and updates material uniforms once.
         */
        setBorderGradientPositions(gradientStartPosition, gradientEndPosition) {
            if (gradientStartPosition !== undefined) {
                this._borderGradientStartPosition = gradientStartPosition;
            }
            if (gradientEndPosition !== undefined) {
                this._borderGradientEndPosition = gradientEndPosition;
            }
            this._baseRoundedRectangle?.setBorderGradientPositions(gradientStartPosition, gradientEndPosition);
        }
        /**
         * Applies the background fill mode (Color / Gradient / Texture) in one update,
         * setting the mode flags and (when texturing) the texture-detail uniforms. Used by
         * `set baseType`.
         */
        applyBaseMaterialState(baseType) {
            this._gradient = baseType === "Gradient";
            this._useTexture = baseType === "Texture";
            this._baseRoundedRectangle?.applyBaseMaterialState(baseType);
        }
        /**
         * get a stop from the background gradient at index
         * @param index: number
         * @returns GradientStop
         */
        getBackgroundGradientStop(index) {
            if (this._baseRoundedRectangle) {
                return this._baseRoundedRectangle.getBackgroundGradientStop(index);
            }
            switch (index) {
                case 0:
                    return { color: this._gradientColor0, percent: this._gradientPercent0 };
                case 1:
                    return { color: this._gradientColor1, percent: this._gradientPercent1 };
                case 2:
                    return { color: this._gradientColor2, percent: this._gradientPercent2, enabled: this._gradientStop2 };
                case 3:
                    return { color: this._gradientColor3, percent: this._gradientPercent3, enabled: this._gradientStop3 };
                case 4:
                    return { color: this._gradientColor4, percent: this._gradientPercent4, enabled: this._gradientStop4 };
                case 5:
                    return { color: this._gradientColor5, percent: this._gradientPercent5, enabled: this._gradientStop5 };
                case 6:
                    return { color: this._gradientColor6, percent: this._gradientPercent6, enabled: this._gradientStop6 };
                default:
                    return {};
            }
        }
        /**
         * set a stop in the background gradient
         * at given index, with parameters defined by GradientStop
         * @param index: number
         * @param stop: GradientStop
         */
        setBackgroundGradientStop(index, stop, needsUpdate = true) {
            // Static-key writes (switch) instead of `this["_gradientColor"+index]=`. _gradientStop0/1 are
            // intentionally NOT written: they're undeclared and never read (stops 0,1 are hardcoded enabled).
            this.setBackgroundGradientStopBacking(index, stop);
            this._baseRoundedRectangle?.setBackgroundGradientStop(index, stop, needsUpdate);
        }
        setBackgroundGradientStopBacking(index, stop) {
            const color = stop.color;
            const percent = stop.percent;
            const enabled = stop.enabled !== undefined ? stop.enabled : true;
            switch (index) {
                case 0:
                    if (color !== undefined) {
                        this._gradientColor0 = color;
                    }
                    if (percent !== undefined) {
                        this._gradientPercent0 = percent;
                    }
                    break;
                case 1:
                    if (color !== undefined) {
                        this._gradientColor1 = color;
                    }
                    if (percent !== undefined) {
                        this._gradientPercent1 = percent;
                    }
                    break;
                case 2:
                    if (color !== undefined) {
                        this._gradientColor2 = color;
                    }
                    if (percent !== undefined) {
                        this._gradientPercent2 = percent;
                    }
                    this._gradientStop2 = enabled;
                    break;
                case 3:
                    if (color !== undefined) {
                        this._gradientColor3 = color;
                    }
                    if (percent !== undefined) {
                        this._gradientPercent3 = percent;
                    }
                    this._gradientStop3 = enabled;
                    break;
                case 4:
                    if (color !== undefined) {
                        this._gradientColor4 = color;
                    }
                    if (percent !== undefined) {
                        this._gradientPercent4 = percent;
                    }
                    this._gradientStop4 = enabled;
                    break;
                case 5:
                    if (color !== undefined) {
                        this._gradientColor5 = color;
                    }
                    if (percent !== undefined) {
                        this._gradientPercent5 = percent;
                    }
                    this._gradientStop5 = enabled;
                    break;
                case 6:
                    if (color !== undefined) {
                        this._gradientColor6 = color;
                    }
                    if (percent !== undefined) {
                        this._gradientPercent6 = percent;
                    }
                    this._gradientStop6 = enabled;
                    break;
            }
        }
        applyBackgroundGradientParameters(gradientParameters) {
            if (gradientParameters.enabled !== undefined && gradientParameters.enabled !== this._gradient) {
                this._gradient = gradientParameters.enabled;
            }
            if (gradientParameters.type !== undefined)
                this._gradientType = gradientParameters.type;
            if (gradientParameters.stop0)
                this.setBackgroundGradientStopBacking(0, gradientParameters.stop0);
            if (gradientParameters.stop1)
                this.setBackgroundGradientStopBacking(1, gradientParameters.stop1);
            if (gradientParameters.stop2)
                this.setBackgroundGradientStopBacking(2, gradientParameters.stop2);
            else if (this._gradientStop2) {
                this._gradientStop2 = false;
            }
            if (gradientParameters.stop3)
                this.setBackgroundGradientStopBacking(3, gradientParameters.stop3);
            else if (this._gradientStop3) {
                this._gradientStop3 = false;
            }
            if (gradientParameters.stop4)
                this.setBackgroundGradientStopBacking(4, gradientParameters.stop4);
            else if (this._gradientStop4) {
                this._gradientStop4 = false;
            }
            if (gradientParameters.stop5)
                this.setBackgroundGradientStopBacking(5, gradientParameters.stop5);
            else if (this._gradientStop5) {
                this._gradientStop5 = false;
            }
            if (gradientParameters.stop6)
                this.setBackgroundGradientStopBacking(6, gradientParameters.stop6);
            else if (this._gradientStop6) {
                this._gradientStop6 = false;
            }
            if (gradientParameters.start !== undefined) {
                this._gradientStartPosition = gradientParameters.start;
            }
            if (gradientParameters.end !== undefined)
                this._gradientEndPosition = gradientParameters.end;
        }
        /**
         * set background gradient using a GradientParameters input
         * @param gradientParameters: GradientParameters
         */
        setBackgroundGradient(gradientParameters) {
            this.applyBackgroundGradientParameters(gradientParameters);
            this._baseRoundedRectangle?.setBackgroundGradient(gradientParameters);
        }
        /**
         * get a stop from the border gradient at index
         * @param index: number
         * @returns GradientStop
         */
        getBorderGradientStop(index) {
            if (this._baseRoundedRectangle) {
                return this._baseRoundedRectangle.getBorderGradientStop(index);
            }
            switch (index) {
                case 0:
                    return { color: this._borderGradientColor0, percent: this._borderGradientPercent0 };
                case 1:
                    return { color: this._borderGradientColor1, percent: this._borderGradientPercent1 };
                case 2:
                    return {
                        color: this._borderGradientColor2,
                        percent: this._borderGradientPercent2,
                        enabled: this._borderGradientStop2
                    };
                case 3:
                    return {
                        color: this._borderGradientColor3,
                        percent: this._borderGradientPercent3,
                        enabled: this._borderGradientStop3
                    };
                case 4:
                    return {
                        color: this._borderGradientColor4,
                        percent: this._borderGradientPercent4,
                        enabled: this._borderGradientStop4
                    };
                case 5:
                    return {
                        color: this._borderGradientColor5,
                        percent: this._borderGradientPercent5,
                        enabled: this._borderGradientStop5
                    };
                case 6:
                    return {
                        color: this._borderGradientColor6,
                        percent: this._borderGradientPercent6,
                        enabled: this._borderGradientStop6
                    };
                default:
                    return {};
            }
        }
        /**
         * set a stop in the border gradient
         * at given index, with parameters defined by GradientStop
         * @param index: number
         * @param stop: GradientStop
         */
        setBorderGradientStop(index, stop, needsUpdate = true) {
            // Static-key writes (see setBackgroundGradientStop). _borderGradientStop0/1 are undeclared + never
            // read (stops 0,1 hardcoded enabled), so their original writes were dead.
            this.setBorderGradientStopBacking(index, stop);
            this._baseRoundedRectangle?.setBorderGradientStop(index, stop, needsUpdate);
        }
        setBorderGradientStopBacking(index, stop) {
            const color = stop.color;
            const percent = stop.percent;
            const enabled = stop.enabled !== undefined ? stop.enabled : true;
            switch (index) {
                case 0:
                    if (color !== undefined) {
                        this._borderGradientColor0 = color;
                    }
                    if (percent !== undefined) {
                        this._borderGradientPercent0 = percent;
                    }
                    break;
                case 1:
                    if (color !== undefined) {
                        this._borderGradientColor1 = color;
                    }
                    if (percent !== undefined) {
                        this._borderGradientPercent1 = percent;
                    }
                    break;
                case 2:
                    if (color !== undefined) {
                        this._borderGradientColor2 = color;
                    }
                    if (percent !== undefined) {
                        this._borderGradientPercent2 = percent;
                    }
                    this._borderGradientStop2 = enabled;
                    break;
                case 3:
                    if (color !== undefined) {
                        this._borderGradientColor3 = color;
                    }
                    if (percent !== undefined) {
                        this._borderGradientPercent3 = percent;
                    }
                    this._borderGradientStop3 = enabled;
                    break;
                case 4:
                    if (color !== undefined) {
                        this._borderGradientColor4 = color;
                    }
                    if (percent !== undefined) {
                        this._borderGradientPercent4 = percent;
                    }
                    this._borderGradientStop4 = enabled;
                    break;
                case 5:
                    if (color !== undefined) {
                        this._borderGradientColor5 = color;
                    }
                    if (percent !== undefined) {
                        this._borderGradientPercent5 = percent;
                    }
                    this._borderGradientStop5 = enabled;
                    break;
                case 6:
                    if (color !== undefined) {
                        this._borderGradientColor6 = color;
                    }
                    if (percent !== undefined) {
                        this._borderGradientPercent6 = percent;
                    }
                    this._borderGradientStop6 = enabled;
                    break;
            }
        }
        applyBorderGradientParameters(gradientParameters) {
            if (gradientParameters.enabled !== undefined) {
                const borderType = gradientParameters.enabled ? "Gradient" : "Color";
                if (borderType !== this._borderType) {
                    this._borderType = borderType;
                }
            }
            if (gradientParameters.type !== undefined)
                this._borderGradientType = gradientParameters.type;
            if (gradientParameters.stop0)
                this.setBorderGradientStopBacking(0, gradientParameters.stop0);
            if (gradientParameters.stop1)
                this.setBorderGradientStopBacking(1, gradientParameters.stop1);
            if (gradientParameters.stop2)
                this.setBorderGradientStopBacking(2, gradientParameters.stop2);
            else if (this._borderGradientStop2) {
                this._borderGradientStop2 = false;
            }
            if (gradientParameters.stop3)
                this.setBorderGradientStopBacking(3, gradientParameters.stop3);
            else if (this._borderGradientStop3) {
                this._borderGradientStop3 = false;
            }
            if (gradientParameters.stop4)
                this.setBorderGradientStopBacking(4, gradientParameters.stop4);
            else if (this._borderGradientStop4) {
                this._borderGradientStop4 = false;
            }
            if (gradientParameters.stop5)
                this.setBorderGradientStopBacking(5, gradientParameters.stop5);
            else if (this._borderGradientStop5) {
                this._borderGradientStop5 = false;
            }
            if (gradientParameters.stop6)
                this.setBorderGradientStopBacking(6, gradientParameters.stop6);
            else if (this._borderGradientStop6) {
                this._borderGradientStop6 = false;
            }
            if (gradientParameters.start !== undefined) {
                this._borderGradientStartPosition = gradientParameters.start;
            }
            if (gradientParameters.end !== undefined)
                this._borderGradientEndPosition = gradientParameters.end;
        }
        /**
         * set border gradient using a GradientParameters input
         * @param gradientParameters: GradientParameters
         */
        setBorderGradient(gradientParameters) {
            this.applyBorderGradientParameters(gradientParameters);
            this._baseRoundedRectangle?.setBorderGradient(gradientParameters);
        }
        /**
         * Set Material asset that is cloned on initialize
         */
        set material(material) {
            if (material === undefined) {
                return;
            }
            this._material = material;
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.material = material;
            }
        }
        /**
         * Get Material asset that is cloned on initialize
         */
        get material() {
            return this._baseRoundedRectangle?.material ?? this._material;
        }
        /**
         * Prints the current configuration of the RoundedRectangle
         * to the console in a readable format.
         * Useful for debugging and understanding the current state.
         */
        printConfig() {
            if (this._baseRoundedRectangle) {
                this._baseRoundedRectangle.printConfig();
                return;
            }
            const configOutput = {};
            configOutput.size = this.size;
            configOutput.cornerRadius = this.cornerRadius;
            configOutput.background = {};
            if (this.gradient) {
                configOutput.backgroundGradient = {};
                configOutput.backgroundGradient.type = this.gradientType;
                configOutput.backgroundGradient.start = this.gradientStartPosition;
                configOutput.backgroundGradient.end = this.gradientEndPosition;
                configOutput.backgroundGradient.stop0 = this.getBackgroundGradientStop(0);
                configOutput.backgroundGradient.stop1 = this.getBackgroundGradientStop(1);
                configOutput.backgroundGradient.stop2 = this.getBackgroundGradientStop(2);
                configOutput.backgroundGradient.stop3 = this.getBackgroundGradientStop(3);
                configOutput.backgroundGradient.stop4 = this.getBackgroundGradientStop(4);
                configOutput.backgroundGradient.stop5 = this.getBackgroundGradientStop(5);
                configOutput.backgroundGradient.stop6 = this.getBackgroundGradientStop(6);
            }
            else if (this.useTexture) {
                configOutput.texture = this.texture;
                configOutput.textureMode = this.textureMode;
                configOutput.textureWrap = this.textureWrap;
            }
            else {
                configOutput.backgroundColor = this.backgroundColor;
            }
            if (this.border) {
                configOutput.border = {};
                configOutput.border.borderSize = this.borderSize;
                if (this.borderType === "Gradient") {
                    configOutput.borderGradient = {};
                    configOutput.borderGradient.type = this.borderGradientType;
                    configOutput.borderGradient.start = this.borderGradientStartPosition;
                    configOutput.borderGradient.end = this.borderGradientEndPosition;
                    configOutput.borderGradient.stop0 = this.getBorderGradientStop(0);
                    configOutput.borderGradient.stop1 = this.getBorderGradientStop(1);
                    configOutput.borderGradient.stop2 = this.getBorderGradientStop(2);
                    configOutput.borderGradient.stop3 = this.getBorderGradientStop(3);
                    configOutput.borderGradient.stop4 = this.getBorderGradientStop(4);
                    configOutput.borderGradient.stop5 = this.getBorderGradientStop(5);
                    configOutput.borderGradient.stop6 = this.getBorderGradientStop(6);
                }
                else {
                    configOutput.border.color = this.borderColor;
                }
            }
            log.d("RoundedRectangle Configuration:");
            log.d((0, UIKitUtilities_1.formatLensValue)(configOutput));
        }
        getBackingBaseType() {
            if (this._useTexture) {
                return "Texture";
            }
            if (this._gradient) {
                return "Gradient";
            }
            return "Color";
        }
        createBaseConfig() {
            return {
                size: this._size,
                cornerRadius: this._cornerRadius,
                blendMode: this._blendMode,
                opacity: this._opacity,
                background: {
                    color: this._backgroundColor,
                    gradient: this._gradient,
                    useTexture: this._useTexture,
                    texture: this._texture,
                    textureMode: this._textureMode,
                    textureWrap: this._textureWrap,
                    gradientConfig: this.createBackgroundGradientConfig()
                },
                border: {
                    enabled: this._border,
                    size: this._borderSize,
                    softness: this._borderSoftness,
                    color: this._borderColor,
                    type: this._borderType,
                    gradientConfig: this.createBorderGradientConfig()
                }
            };
        }
        createBackgroundGradientConfig() {
            return {
                type: this._gradientType,
                start: this._gradientStartPosition,
                end: this._gradientEndPosition,
                stop0: { color: this._gradientColor0, percent: this._gradientPercent0, enabled: true },
                stop1: { color: this._gradientColor1, percent: this._gradientPercent1, enabled: true },
                stop2: { color: this._gradientColor2, percent: this._gradientPercent2, enabled: this._gradientStop2 },
                stop3: { color: this._gradientColor3, percent: this._gradientPercent3, enabled: this._gradientStop3 },
                stop4: { color: this._gradientColor4, percent: this._gradientPercent4, enabled: this._gradientStop4 },
                stop5: { color: this._gradientColor5, percent: this._gradientPercent5, enabled: this._gradientStop5 },
                stop6: { color: this._gradientColor6, percent: this._gradientPercent6, enabled: this._gradientStop6 }
            };
        }
        createBorderGradientConfig() {
            return {
                type: this._borderGradientType,
                start: this._borderGradientStartPosition,
                end: this._borderGradientEndPosition,
                stop0: { color: this._borderGradientColor0, percent: this._borderGradientPercent0, enabled: true },
                stop1: { color: this._borderGradientColor1, percent: this._borderGradientPercent1, enabled: true },
                stop2: {
                    color: this._borderGradientColor2,
                    percent: this._borderGradientPercent2,
                    enabled: this._borderGradientStop2
                },
                stop3: {
                    color: this._borderGradientColor3,
                    percent: this._borderGradientPercent3,
                    enabled: this._borderGradientStop3
                },
                stop4: {
                    color: this._borderGradientColor4,
                    percent: this._borderGradientPercent4,
                    enabled: this._borderGradientStop4
                },
                stop5: {
                    color: this._borderGradientColor5,
                    percent: this._borderGradientPercent5,
                    enabled: this._borderGradientStop5
                },
                stop6: {
                    color: this._borderGradientColor6,
                    percent: this._borderGradientPercent6,
                    enabled: this._borderGradientStop6
                }
            };
        }
    };
    __setFunctionName(_classThis, "RoundedRectangle");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        RoundedRectangle = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return RoundedRectangle = _classThis;
})();
exports.RoundedRectangle = RoundedRectangle;
//# sourceMappingURL=RoundedRectangle.js.map