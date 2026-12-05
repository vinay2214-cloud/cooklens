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
exports.GridItem = void 0;
var __selfType = requireType("./GridItem");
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
// ═══════════════════════════════════════════════════════════════════════════
// GridItem.ts — Per-item component exposing grid placement properties.
//
// Attach this to each child SceneObject of a GridLayout container.
// Extends LayoutItem2D for shared handler resolution and measure/apply.
// ═══════════════════════════════════════════════════════════════════════════
const LayoutItem2D_1 = require("../LayoutItem2D");
/**
 * Per-item grid layout component. Attach to each child SceneObject of a
 * {@link GridLayout} container to control its grid placement (row, column,
 * span, named area) and per-cell alignment overrides.
 */
let GridItem = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = LayoutItem2D_1.LayoutItem2D;
    var GridItem = _classThis = class extends _classSuper {
        constructor() {
            super();
            // ─── Placement ────────────────────────────────────────────────────────
            this._autoPlacement = this._autoPlacement;
            this._gridRow = this._gridRow;
            this._gridColumn = this._gridColumn;
            this._gridRowSpan = this._gridRowSpan;
            this._gridColumnSpan = this._gridColumnSpan;
            this._gridArea = this._gridArea;
            // ─── Alignment ────────────────────────────────────────────────────────
            this._justifySelf = this._justifySelf;
            this._alignSelf = this._alignSelf;
            // ─── Size Override ──────────────────────────────────────────────────
            this._overrideWidth = this._overrideWidth;
            this._overrideHeight = this._overrideHeight;
            // Programmatic override flags — see LayoutItem2D.hasOverrideWidth/Height.
            this._hasOverrideWidth = false;
            this._hasOverrideHeight = false;
            // Aspect ratio is consumed only by the Flex engine; declared here to satisfy
            // the LayoutItem2D contract. Grid sizes its tracks per-axis and ignores it.
            this._aspectRatio = 0;
            // ─── Size Constraints ──────────────────────────────────────────────
            this._minWidth = this._minWidth;
            this._maxWidth = this._maxWidth;
            this._minHeight = this._minHeight;
            this._maxHeight = this._maxHeight;
        }
        __initialize() {
            super.__initialize();
            // ─── Placement ────────────────────────────────────────────────────────
            this._autoPlacement = this._autoPlacement;
            this._gridRow = this._gridRow;
            this._gridColumn = this._gridColumn;
            this._gridRowSpan = this._gridRowSpan;
            this._gridColumnSpan = this._gridColumnSpan;
            this._gridArea = this._gridArea;
            // ─── Alignment ────────────────────────────────────────────────────────
            this._justifySelf = this._justifySelf;
            this._alignSelf = this._alignSelf;
            // ─── Size Override ──────────────────────────────────────────────────
            this._overrideWidth = this._overrideWidth;
            this._overrideHeight = this._overrideHeight;
            // Programmatic override flags — see LayoutItem2D.hasOverrideWidth/Height.
            this._hasOverrideWidth = false;
            this._hasOverrideHeight = false;
            // Aspect ratio is consumed only by the Flex engine; declared here to satisfy
            // the LayoutItem2D contract. Grid sizes its tracks per-axis and ignores it.
            this._aspectRatio = 0;
            // ─── Size Constraints ──────────────────────────────────────────────
            this._minWidth = this._minWidth;
            this._maxWidth = this._maxWidth;
            this._minHeight = this._minHeight;
            this._maxHeight = this._maxHeight;
        }
        // ─── Public Getters / Setters ────────────────────────────────────────
        /** Whether the grid auto-places this item. Set to false to use explicit gridRow/gridColumn. */
        get autoPlacement() {
            return this._autoPlacement;
        }
        set autoPlacement(value) {
            if (this._autoPlacement === value)
                return;
            this._autoPlacement = value;
            this._parentLayout?.markDirty();
        }
        /** 0-based row index for explicit placement (clamped >= 0). */
        get gridRow() {
            return this._gridRow;
        }
        set gridRow(value) {
            if (this._gridRow === value)
                return;
            this._gridRow = Math.max(0, value);
            this._parentLayout?.markDirty();
        }
        /** 0-based column index for explicit placement (clamped >= 0). */
        get gridColumn() {
            return this._gridColumn;
        }
        set gridColumn(value) {
            if (this._gridColumn === value)
                return;
            this._gridColumn = Math.max(0, value);
            this._parentLayout?.markDirty();
        }
        /** Number of rows this item spans (clamped >= 1). */
        get gridRowSpan() {
            return this._gridRowSpan;
        }
        set gridRowSpan(value) {
            if (this._gridRowSpan === value)
                return;
            this._gridRowSpan = Math.max(1, value);
            this._parentLayout?.markDirty();
        }
        /** Number of columns this item spans (clamped >= 1). */
        get gridColumnSpan() {
            return this._gridColumnSpan;
        }
        set gridColumnSpan(value) {
            if (this._gridColumnSpan === value)
                return;
            this._gridColumnSpan = Math.max(1, value);
            this._parentLayout?.markDirty();
        }
        /** Named grid area (from templateAreas). Empty string means no area assignment. */
        get gridArea() {
            return this._gridArea;
        }
        set gridArea(value) {
            if (this._gridArea === value)
                return;
            this._gridArea = value;
            this._parentLayout?.markDirty();
        }
        /** Horizontal alignment of this item within its grid cell. `Auto` inherits from the container. */
        get justifySelf() {
            return this._justifySelf;
        }
        set justifySelf(value) {
            if (this._justifySelf === value)
                return;
            this._justifySelf = value;
            this._parentLayout?.markDirty();
        }
        /** Vertical alignment of this item within its grid cell. `Auto` inherits from the container. */
        get alignSelf() {
            return this._alignSelf;
        }
        set alignSelf(value) {
            if (this._alignSelf === value)
                return;
            this._alignSelf = value;
            this._parentLayout?.markDirty();
        }
        // ─── Methods Called by GridLayout ────────────────────────────────────
        /**
         * Builds a {@link GridItemInput} snapshot for the pure layout engine.
         * Measures intrinsic size via the resolved handler and combines it with
         * all placement, alignment, and size constraint properties.
         * @param index - The item's index within the parent GridLayout's item list.
         */
        toInput(index, intrinsicMode = "preferred") {
            const out = {};
            this.fillInput(out, index, intrinsicMode);
            return out;
        }
        /**
         * Writes all layout-relevant properties into an existing {@link GridItemInput}
         * object, avoiding allocation. Used by the orchestrator's pre-allocated
         * input buffer for zero-allocation layout passes.
         *
         * `intrinsicMode` (defaults to `"preferred"`) selects which axis of the
         * three-value measurement becomes the engine's `intrinsicWidth/Height`.
         * Used by `GridLayout.computeContentSize({mode})` for nested-layout
         * shrink-fit / grow-fit reporting.
         *
         * @param out - The object to write into.
         * @param index - The item's index within the parent GridLayout's item list.
         */
        fillInput(out, index, intrinsicMode = "preferred") {
            this.resetFitContentPending();
            const intrinsic = this.measureIntrinsic();
            const chosen = intrinsicMode === "min" ? intrinsic.min : intrinsicMode === "max" ? intrinsic.max : intrinsic.preferred;
            out.index = index;
            out.intrinsicWidth = chosen.width;
            out.intrinsicHeight = chosen.height;
            out.contentMinWidth = intrinsic.min.width;
            out.contentMinHeight = intrinsic.min.height;
            out.contentMaxWidth = intrinsic.max.width;
            out.contentMaxHeight = intrinsic.max.height;
            out.minWidth = this._minWidth;
            out.maxWidth = this._maxWidth;
            out.minHeight = this._minHeight;
            out.maxHeight = this._maxHeight;
            out.autoPlacement = this._autoPlacement;
            out.gridRow = this._gridRow;
            out.gridColumn = this._gridColumn;
            out.rowSpan = this._gridRowSpan;
            out.columnSpan = this._gridColumnSpan;
            out.gridArea = this._gridArea;
            out.justifySelf = this._justifySelf;
            out.alignSelf = this._alignSelf;
            // Only the preferred probe lays the item out at a real width; the min/max
            // probes would measure text at longest-word / natural width for nothing.
            out.heightForWidth = intrinsicMode === "preferred" ? this.heightForWidthProvider() : undefined;
        }
    };
    __setFunctionName(_classThis, "GridItem");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        GridItem = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return GridItem = _classThis;
})();
exports.GridItem = GridItem;
//# sourceMappingURL=GridItem.js.map