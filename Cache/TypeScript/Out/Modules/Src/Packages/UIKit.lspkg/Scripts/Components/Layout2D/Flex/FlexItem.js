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
exports.FlexItem = void 0;
var __selfType = requireType("./FlexItem");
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
const LayoutItem2D_1 = require("../LayoutItem2D");
const FlexTypes_1 = require("./FlexTypes");
/**
 * Normalizes a public-facing {@link FlexBasis} value (CSS-style number or
 * intrinsic keyword) into the engine sentinel range.
 *
 * Accepts:
 * - a number `>= 0` — passed through as an explicit cm value
 * - `"auto"` → {@link FLEX_BASIS_AUTO}
 * - `"min-content"` → {@link FLEX_BASIS_MIN_CONTENT}
 * - `"max-content"` → {@link FLEX_BASIS_MAX_CONTENT}
 * - legacy `-1` → `"auto"` (with a deprecation warning)
 */
function normalizeFlexBasis(value) {
    if (typeof value === "number") {
        if (value === -1) {
            print('[FlexItem] flexBasis = -1 is deprecated; use "auto" instead.');
            return FlexTypes_1.FLEX_BASIS_AUTO;
        }
        return value;
    }
    if (value === "auto")
        return FlexTypes_1.FLEX_BASIS_AUTO;
    if (value === "min-content")
        return FlexTypes_1.FLEX_BASIS_MIN_CONTENT;
    if (value === "max-content")
        return FlexTypes_1.FLEX_BASIS_MAX_CONTENT;
    return FlexTypes_1.FLEX_BASIS_AUTO;
}
/**
 * Per-item flex layout component. Attach to each child SceneObject of a
 * {@link FlexLayout} container to control its flex behavior (grow, shrink,
 * basis, order, alignment, and margins).
 */
let FlexItem = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = LayoutItem2D_1.LayoutItem2D;
    var FlexItem = _classThis = class extends _classSuper {
        constructor() {
            super();
            // ─── Inspector Inputs ────────────────────────────────────────────────
            this._order = this._order;
            this._flexGrow = this._flexGrow;
            this._flexShrink = this._flexShrink;
            this._flexBasis = this._flexBasis;
            this._alignSelf = this._alignSelf;
            this._marginTop = this._marginTop;
            this._marginRight = this._marginRight;
            this._marginBottom = this._marginBottom;
            this._marginLeft = this._marginLeft;
            // ─── Size Override ──────────────────────────────────────────────────
            this._overrideWidth = this._overrideWidth;
            this._overrideHeight = this._overrideHeight;
            // Programmatic override flags — set by the `overrideWidth`/`overrideHeight`
            // setters so callers can distinguish "explicit 0" from "unset". Inspector
            // users follow the legacy `> 0` fallback baked into `hasOverrideWidth/Height`.
            this._hasOverrideWidth = false;
            this._hasOverrideHeight = false;
            // ─── Size Constraints ──────────────────────────────────────────────
            this._minWidth = this._minWidth;
            this._maxWidth = this._maxWidth;
            this._minHeight = this._minHeight;
            this._maxHeight = this._maxHeight;
            // ─── Aspect Ratio ───────────────────────────────────────────────────
            this._aspectRatio = this._aspectRatio;
        }
        __initialize() {
            super.__initialize();
            // ─── Inspector Inputs ────────────────────────────────────────────────
            this._order = this._order;
            this._flexGrow = this._flexGrow;
            this._flexShrink = this._flexShrink;
            this._flexBasis = this._flexBasis;
            this._alignSelf = this._alignSelf;
            this._marginTop = this._marginTop;
            this._marginRight = this._marginRight;
            this._marginBottom = this._marginBottom;
            this._marginLeft = this._marginLeft;
            // ─── Size Override ──────────────────────────────────────────────────
            this._overrideWidth = this._overrideWidth;
            this._overrideHeight = this._overrideHeight;
            // Programmatic override flags — set by the `overrideWidth`/`overrideHeight`
            // setters so callers can distinguish "explicit 0" from "unset". Inspector
            // users follow the legacy `> 0` fallback baked into `hasOverrideWidth/Height`.
            this._hasOverrideWidth = false;
            this._hasOverrideHeight = false;
            // ─── Size Constraints ──────────────────────────────────────────────
            this._minWidth = this._minWidth;
            this._maxWidth = this._maxWidth;
            this._minHeight = this._minHeight;
            this._maxHeight = this._maxHeight;
            // ─── Aspect Ratio ───────────────────────────────────────────────────
            this._aspectRatio = this._aspectRatio;
        }
        // ─── Public Getters / Setters ────────────────────────────────────────
        /** Visual ordering index. Lower values appear first in the layout. */
        get order() {
            return this._order;
        }
        set order(value) {
            if (this._order === value)
                return;
            this._order = value;
            this._parentLayout?.markDirty();
        }
        /** Flex grow factor. Controls how much this item grows to fill available space (0 = don't grow). */
        get flexGrow() {
            return this._flexGrow;
        }
        set flexGrow(value) {
            if (this._flexGrow === value)
                return;
            this._flexGrow = Math.max(0, value);
            this._parentLayout?.markDirty();
        }
        /** Flex shrink factor. Controls how much this item shrinks when space is insufficient (0 = don't shrink). */
        get flexShrink() {
            return this._flexShrink;
        }
        set flexShrink(value) {
            if (this._flexShrink === value)
                return;
            this._flexShrink = Math.max(0, value);
            this._parentLayout?.markDirty();
        }
        /**
         * Initial main-axis size before grow/shrink, mirroring CSS `flex-basis`.
         *
         * Accepts a number (cm), `"auto"` (use intrinsic preferred size),
         * `"min-content"`, or `"max-content"`. Internally normalized to an
         * engine sentinel (-1 / -2 / -3).
         */
        get flexBasis() {
            if (this._flexBasis === FlexTypes_1.FLEX_BASIS_AUTO)
                return "auto";
            if (this._flexBasis === FlexTypes_1.FLEX_BASIS_MIN_CONTENT)
                return "min-content";
            if (this._flexBasis === FlexTypes_1.FLEX_BASIS_MAX_CONTENT)
                return "max-content";
            return this._flexBasis;
        }
        set flexBasis(value) {
            const normalized = normalizeFlexBasis(value);
            if (this._flexBasis === normalized)
                return;
            this._flexBasis = normalized;
            this._parentLayout?.markDirty();
        }
        /** Per-item cross-axis alignment override. `Auto` inherits from the container's `alignItems`. */
        get alignSelf() {
            return this._alignSelf;
        }
        set alignSelf(value) {
            if (this._alignSelf === value)
                return;
            this._alignSelf = value;
            this._parentLayout?.markDirty();
        }
        /** Top margin in cm (clamped >= 0). */
        get marginTop() {
            return this._marginTop;
        }
        set marginTop(value) {
            const clamped = Math.max(0, value);
            if (this._marginTop === clamped)
                return;
            this._marginTop = clamped;
            this._parentLayout?.markDirty();
        }
        /** Right margin in cm (clamped >= 0). */
        get marginRight() {
            return this._marginRight;
        }
        set marginRight(value) {
            const clamped = Math.max(0, value);
            if (this._marginRight === clamped)
                return;
            this._marginRight = clamped;
            this._parentLayout?.markDirty();
        }
        /** Bottom margin in cm (clamped >= 0). */
        get marginBottom() {
            return this._marginBottom;
        }
        set marginBottom(value) {
            const clamped = Math.max(0, value);
            if (this._marginBottom === clamped)
                return;
            this._marginBottom = clamped;
            this._parentLayout?.markDirty();
        }
        /** Left margin in cm (clamped >= 0). */
        get marginLeft() {
            return this._marginLeft;
        }
        set marginLeft(value) {
            const clamped = Math.max(0, value);
            if (this._marginLeft === clamped)
                return;
            this._marginLeft = clamped;
            this._parentLayout?.markDirty();
        }
        /** Sets all four margins to the same value (in cm, clamped >= 0). */
        set margin(value) {
            const clamped = Math.max(0, value);
            this._marginTop = clamped;
            this._marginRight = clamped;
            this._marginBottom = clamped;
            this._marginLeft = clamped;
            this._parentLayout?.markDirty();
        }
        // ─── Public Methods ─────────────────────────────────────────────────
        /**
         * CSS `flex` shorthand.
         * - setFlex(1)       → grow:1, shrink:1, basis:0    (fill space equally)
         * - setFlex(0)       → grow:0, shrink:1, basis:-1   (natural size, can shrink)
         * - setFlex(1, 0)    → grow:1, shrink:0, basis:0    (grow, never shrink)
         * - setFlex(0, 0)    → grow:0, shrink:0, basis:-1   (rigid)
         * - setFlex(1, 1, 5) → explicit grow/shrink/basis
         */
        setFlex(grow, shrink, basis) {
            this._flexGrow = Math.max(0, grow);
            this._flexShrink = Math.max(0, shrink ?? 1);
            this._flexBasis = basis ?? (grow > 0 ? 0 : -1);
            this._parentLayout?.markDirty();
        }
        // ─── Methods Called by FlexLayout ────────────────────────────────────
        /**
         * Builds a {@link FlexItemInput} snapshot for the pure layout engine.
         * Measures intrinsic size via the resolved handler and combines it with
         * all flex properties, margins, and size constraints.
         *
         * `intrinsicMode` selects which axis of the three-value measurement
         * becomes the FlexItemInput's `intrinsicWidth/Height` — `"preferred"`
         * (default) for normal layout, `"min"` for shrink-fit content measure,
         * `"max"` for grow-fit content measure. Used by
         * `FlexLayout.computeContentSize({mode})` so nested layouts can report
         * their true min/max-content to a parent layout's intrinsic-sizing pass.
         */
        toInput(intrinsicMode = "preferred", measurement) {
            const out = {};
            this.fillInput(out, intrinsicMode, measurement);
            return out;
        }
        /**
         * Writes all layout-relevant properties into an existing {@link FlexItemInput}
         * object, avoiding allocation. Used by the orchestrator's pre-allocated
         * input buffer for zero-allocation layout passes.
         */
        fillInput(out, intrinsicMode = "preferred", measurement) {
            this.resetFitContentPending();
            const intrinsic = measurement ?? this.measureIntrinsic();
            const chosen = intrinsicMode === "min" ? intrinsic.min : intrinsicMode === "max" ? intrinsic.max : intrinsic.preferred;
            out.intrinsicWidth = chosen.width;
            out.intrinsicHeight = chosen.height;
            out.contentMinWidth = intrinsic.min.width;
            out.contentMinHeight = intrinsic.min.height;
            out.contentMaxWidth = intrinsic.max.width;
            out.contentMaxHeight = intrinsic.max.height;
            out.flexGrow = this._flexGrow;
            out.flexShrink = this._flexShrink;
            out.flexBasis = this._flexBasis;
            out.order = this._order;
            out.alignSelf = this._alignSelf;
            out.minWidth = this._minWidth;
            out.maxWidth = this._maxWidth;
            out.minHeight = this._minHeight;
            out.maxHeight = this._maxHeight;
            out.marginTop = this._marginTop;
            out.marginRight = this._marginRight;
            out.marginBottom = this._marginBottom;
            out.marginLeft = this._marginLeft;
            out.aspectRatio = intrinsic.aspectRatio;
            // Only the preferred probe lays the item out at a real width; the min/max
            // probes would measure text at longest-word / natural width for nothing.
            out.heightForWidth = intrinsicMode === "preferred" ? this.heightForWidthProvider() : undefined;
        }
    };
    __setFunctionName(_classThis, "FlexItem");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        FlexItem = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return FlexItem = _classThis;
})();
exports.FlexItem = FlexItem;
//# sourceMappingURL=FlexItem.js.map