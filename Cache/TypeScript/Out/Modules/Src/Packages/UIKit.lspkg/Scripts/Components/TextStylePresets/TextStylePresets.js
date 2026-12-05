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
exports.TextStylePresets = exports.FontWeight = exports.Ranking = void 0;
var __selfType = requireType("./TextStylePresets");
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
var Ranking;
(function (Ranking) {
    Ranking["Title1"] = "Title1";
    Ranking["Title2"] = "Title2";
    Ranking["HeadlineXL"] = "HeadlineXL";
    Ranking["Headline1"] = "Headline1";
    Ranking["Headline2"] = "Headline2";
    Ranking["Subheadline"] = "Subheadline";
    Ranking["Button"] = "Button";
    Ranking["Callout"] = "Callout";
    Ranking["Body"] = "Body";
    Ranking["Caption"] = "Caption";
})(Ranking || (exports.Ranking = Ranking = {}));
var FontWeight;
(function (FontWeight) {
    FontWeight[FontWeight["Thin"] = 100] = "Thin";
    FontWeight[FontWeight["ExtraLight"] = 200] = "ExtraLight";
    FontWeight[FontWeight["Light"] = 300] = "Light";
    FontWeight[FontWeight["Normal"] = 400] = "Normal";
    FontWeight[FontWeight["Medium"] = 500] = "Medium";
    FontWeight[FontWeight["SemiBold"] = 600] = "SemiBold";
    FontWeight[FontWeight["Bold"] = 700] = "Bold";
    FontWeight[FontWeight["ExtraBold"] = 800] = "ExtraBold";
    FontWeight[FontWeight["Black"] = 900] = "Black";
})(FontWeight || (exports.FontWeight = FontWeight = {}));
// Far-distance (110cm) sizes, by design.
const RankingToSettings = {
    [Ranking.Title1]: { size: 109, weight: FontWeight.Bold },
    [Ranking.Title2]: { size: 88, weight: FontWeight.Bold },
    [Ranking.HeadlineXL]: { size: 64, weight: FontWeight.Bold },
    [Ranking.Headline1]: { size: 56, weight: FontWeight.Bold },
    [Ranking.Headline2]: { size: 50, weight: FontWeight.Bold },
    [Ranking.Subheadline]: { size: 46, weight: FontWeight.Bold },
    [Ranking.Button]: { size: 45, weight: FontWeight.Medium },
    [Ranking.Callout]: { size: 43, weight: FontWeight.Bold },
    [Ranking.Body]: { size: 42, weight: FontWeight.Medium },
    [Ranking.Caption]: { size: 37, weight: FontWeight.Medium }
};
/**
 * TextStylePresets is a utility component designed to standardize and easily apply consistent text styles
 * (including font size and optionally font weight) to a Text component based on a selected "ranking" (such as Title1, Headline, Body, etc.).
 *
 * The component uses a predefined mapping from ranking to font settings,
 * ensuring design consistency throughout the UI.
 *
 * Intended usage: Attach to a SceneObject that already contains a Text component, or alongside
 * ElementContent, which binds its generated Text component after content creation. Select the
 * desired ranking using the inspector property to update styling to match design guidelines.
 */
let TextStylePresets = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var TextStylePresets = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._ranking = this._ranking;
            this.textComponent = null;
        }
        __initialize() {
            super.__initialize();
            this._ranking = this._ranking;
            this.textComponent = null;
        }
        /**
         * get current text ranking
         */
        get ranking() {
            return this._ranking;
        }
        /**
         * set current text ranking
         */
        set ranking(value) {
            if (value === undefined || value === this._ranking)
                return;
            this._ranking = value;
            if (this.textComponent) {
                this.updateTextStyle();
            }
        }
        /** Bind a generated Text component, or null to release the current target. */
        bindTextComponent(textComponent) {
            if (textComponent === this.textComponent)
                return;
            this.textComponent = textComponent;
            if (this.textComponent) {
                this.updateTextStyle();
            }
        }
        onAwake() {
            const textComponent = this.sceneObject.getComponent("Text");
            if (textComponent) {
                this.bindTextComponent(textComponent);
            }
        }
        updateTextStyle() {
            if (!this.textComponent)
                return;
            const settings = RankingToSettings[this._ranking];
            this.textComponent.size = settings.size;
            if (settings.weight !== undefined) {
                ;
                this.textComponent.weight = settings.weight;
            }
        }
    };
    __setFunctionName(_classThis, "TextStylePresets");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        TextStylePresets = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return TextStylePresets = _classThis;
})();
exports.TextStylePresets = TextStylePresets;
//# sourceMappingURL=TextStylePresets.js.map