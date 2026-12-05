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
exports.Link = void 0;
var __selfType = requireType("./Link");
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
const RoundedRectangleVisual_1 = require("../../Visuals/RoundedRectangle/RoundedRectangleVisual");
const ElementContent_1 = require("../Content/ElementContent");
const ElementContentFactory_1 = require("../Content/ElementContentFactory");
const BaseButton_1 = require("./../Button/BaseButton");
/**
 * `Link` — interactable text that restyles per interaction state (default /
 * hovered / triggered / inactive), like a web hyperlink, with an
 * always-visible underline.
 *
 * It reuses the full button interaction stack (Interactable + state machine +
 * theme resolution) by extending `BaseButton`, but its background visual is
 * created and then disabled so nothing draws — zero draw calls, not a
 * transparent quad. The label and underline are an `ElementContent` companion
 * (auto-created here). Per-state colors resolve from the theme's
 * `ContentColors["Link"]` palette: the class name `Link` is the lookup key
 * (`typeString`), so no extra wiring is needed.
 *
 * @extends BaseButton
 */
let Link = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseButton_1.BaseButton;
    var Link = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._text = this._text;
            this._textSize = this._textSize;
            this._content = null;
        }
        __initialize() {
            super.__initialize();
            this._text = this._text;
            this._textSize = this._textSize;
            this._content = null;
        }
        initialize() {
            if (!super.initialize()) {
                return false;
            }
            // The background never draws — it exists only to satisfy VisualElement's
            // interaction/state plumbing.
            this.hideBackgroundMesh();
            this.ensureContent();
            return true;
        }
        createDefaultVisual() {
            if (this._visual) {
                return;
            }
            const visual = new RoundedRectangleVisual_1.RoundedRectangleVisual({ sceneObject: this.sceneObject, transparent: true });
            visual.cornerRadius = 0;
            this._visual = visual;
        }
        // VisualElement re-enables the visual on every enable cycle; re-disable the
        // background mesh afterwards so the Link stays draw-free.
        enableVisuals() {
            super.enableVisuals();
            this.hideBackgroundMesh();
        }
        hideBackgroundMesh() {
            const rmv = this._visual?.renderMeshVisual;
            if (rmv && !isNull(rmv)) {
                rmv.enabled = false;
            }
        }
        ensureContent() {
            // Respect an ElementContent authored alongside the Link in a prefab; only
            // create one when none is present.
            const existing = this.sceneObject.getComponent(ElementContent_1.ElementContent.getTypeName());
            if (existing && !isNull(existing)) {
                this._content = existing;
                existing.underline = true;
                return;
            }
            this._content = (0, ElementContentFactory_1.addContentToElement)(this.sceneObject, {
                text: this._text,
                textSize: this._textSize,
                // Links are always center-aligned.
                textAlignment: ElementContent_1.TextAlignment.Center,
                // Fit: the label renders at its natural width so it never truncates, and
                // the underline (also natural width) lines up exactly. autoResize then
                // hugs the invisible hit-area to the text.
                textSizing: ElementContent_1.TextSizing.Fit,
                autoResize: true,
                underline: true
            });
        }
        /**
         * The link's label text.
         */
        get text() {
            return this._content && !isNull(this._content) ? this._content.text : this._text;
        }
        set text(value) {
            this._text = value;
            if (this._content && !isNull(this._content)) {
                this._content.text = value;
            }
        }
    };
    __setFunctionName(_classThis, "Link");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Link = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Link = _classThis;
})();
exports.Link = Link;
//# sourceMappingURL=Link.js.map