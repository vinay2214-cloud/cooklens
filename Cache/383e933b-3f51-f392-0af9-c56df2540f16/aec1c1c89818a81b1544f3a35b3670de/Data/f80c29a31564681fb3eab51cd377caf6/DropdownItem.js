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
exports.DropdownItem = void 0;
var __selfType = requireType("./DropdownItem");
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
const FlexItem_1 = require("../Layout2D/Flex/FlexItem");
const FlexTypes_1 = require("../Layout2D/Flex/FlexTypes");
const VisualElement_1 = require("../VisualElement");
/**
 * Item wrapper for Dropdown. Defines cell size and delegates interaction
 * to a child UIKit component (Button, Toggle, Checkbox, etc.).
 *
 * **Scene-based discovery:** Add this component to any direct child SceneObject
 * under the Dropdown. The Dropdown collects items, sorts by `order`, and adds them.
 *
 * **Auto-detection:** On init, scans for a VisualElement subclass on this SceneObject
 * (or its descendants) and delegates interaction, collider, toggle, and opacity to it.
 * If no VisualElement is found, the item acts as a non-interactive spacer/separator.
 *
 * Extends {@link FlexItem} so the cell participates in the Dropdown's
 * internal FlexLayout. Override width / height via `width` / `height`
 * (mapped to `overrideWidth` / `overrideHeight` underneath), `stretchToFill`
 * controls `flexGrow`, and `alignment` maps to `alignSelf`.
 */
let DropdownItem = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = FlexItem_1.FlexItem;
    var DropdownItem = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._stretchToFill = this._stretchToFill;
            this._alignment = this._alignment;
            this.resolvedElement = null;
            this.resolvedToggleable = null;
            this._resolved = false;
        }
        __initialize() {
            super.__initialize();
            this._stretchToFill = this._stretchToFill;
            this._alignment = this._alignment;
            this.resolvedElement = null;
            this.resolvedToggleable = null;
            this._resolved = false;
        }
        // ─── Wrapper-specific accessors ──────────────────────────────────────
        /** The resolved child VisualElement, or null. */
        get element() {
            if (!this._resolved)
                this.resolve();
            return this.resolvedElement;
        }
        /** The child as Toggleable (e.g. Button, Switch), or null. */
        get toggleable() {
            if (!this._resolved)
                this.resolve();
            return this.resolvedToggleable;
        }
        /** The child element's collider, or null. */
        get collider() {
            if (!this._resolved)
                this.resolve();
            return this.resolvedElement ? this.resolvedElement.collider : null;
        }
        /** The child element's onTriggerUp event, or null if no element. */
        get onTriggerUp() {
            if (!this._resolved)
                this.resolve();
            return this.resolvedElement ? this.resolvedElement.onTriggerUp : null;
        }
        /**
         * Set opacity on the child element's visual background.
         * Directly sets the `opacity` property — same as `button.opacity = alpha`.
         * Elements without an opacity setter silently ignore the assignment.
         * Descendant Text/Image alpha is handled separately by Dropdown.
         */
        setOpacity(alpha) {
            if (!this._resolved)
                this.resolve();
            if (this.resolvedElement) {
                ;
                this.resolvedElement.opacity = alpha;
            }
        }
        // ─── Backward-compat: cell size / stretch / alignment ────────────────
        /**
         * Cell width in cm. `> 0` pins the override; `0` (or unset) falls back to
         * the resolved child element's natural width. Setting writes through to
         * {@link FlexItem.overrideWidth}.
         */
        get width() {
            if (this.hasOverrideWidth && this.overrideWidth > 0)
                return this.overrideWidth;
            if (!this._resolved)
                this.resolve();
            return this.resolvedElement ? this.resolvedElement.width : 0;
        }
        set width(value) {
            if (value <= 0)
                this.clearOverrideWidth();
            else
                this.overrideWidth = value;
        }
        /** Cell height in cm — symmetric to {@link width}. */
        get height() {
            if (this.hasOverrideHeight && this.overrideHeight > 0)
                return this.overrideHeight;
            if (!this._resolved)
                this.resolve();
            return this.resolvedElement ? this.resolvedElement.height : 0;
        }
        set height(value) {
            if (value <= 0)
                this.clearOverrideHeight();
            else
                this.overrideHeight = value;
        }
        /**
         * Whether the wrapper should stretch the element to fill the cell. Mapped
         * to `flexGrow`: `true` → `flexGrow = 1`, `false` → `flexGrow = 0`.
         */
        get stretchToFill() {
            return this._stretchToFill;
        }
        set stretchToFill(value) {
            this._stretchToFill = value;
            this.flexGrow = value ? 1 : 0;
        }
        /** Inspector alignment string. Mirrored into `alignSelf` on set. */
        get alignment() {
            return this._alignment;
        }
        set alignment(value) {
            this._alignment = value;
            this.alignSelf = this.flexAlignSelf;
        }
        /** Maps the inspector `alignment` string to a {@link FlexAlignSelf} enum. */
        get flexAlignSelf() {
            switch (this._alignment) {
                case "Left":
                    return FlexTypes_1.FlexAlignSelf.Start;
                case "Center":
                    return FlexTypes_1.FlexAlignSelf.Center;
                case "Right":
                    return FlexTypes_1.FlexAlignSelf.End;
                default:
                    return FlexTypes_1.FlexAlignSelf.Start;
            }
        }
        // ─── Resolution ──────────────────────────────────────────────────────
        /**
         * Resolves the child VisualElement and duck-types the Toggleable interface.
         * Uses instanceof since VisualElement is abstract (no @component decorator).
         */
        resolve() {
            this._resolved = true;
            const el = findVisualElement(this.sceneObject);
            if (!el)
                return;
            this.resolvedElement = el;
            // Duck-type Toggleable: Button/Switch etc. satisfy it structurally.
            const candidate = el;
            if ("isOn" in candidate &&
                typeof candidate.toggle === "function" &&
                candidate.onFinished &&
                candidate.onValueChange) {
                this.resolvedToggleable = candidate;
            }
        }
    };
    __setFunctionName(_classThis, "DropdownItem");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        DropdownItem = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return DropdownItem = _classThis;
})();
exports.DropdownItem = DropdownItem;
/** Recursive find: first VisualElement on `root` or its descendants. */
function findVisualElement(root) {
    const components = root.getComponents("ScriptComponent");
    for (let i = 0; i < components.length; i++) {
        if (components[i] instanceof VisualElement_1.VisualElement)
            return components[i];
    }
    for (let i = 0; i < root.getChildrenCount(); i++) {
        const found = findVisualElement(root.getChild(i));
        if (found)
            return found;
    }
    return null;
}
//# sourceMappingURL=DropdownItem.js.map