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
exports.GridLayout = void 0;
var __selfType = requireType("./GridLayout");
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
// GridLayout.ts — Thin orchestrator component for CSS Grid layout.
//
// Attach to a container SceneObject. Discovers child GridItems, calls the
// pure Grid2D engine, and applies results back to children.
//
// Layout is batched: property changes mark dirty → LateUpdateEvent runs
// the layout pass once per frame.
// ═══════════════════════════════════════════════════════════════════════════
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const ReplayEvent_1 = require("InteractionKit.lspkg/Utils/ReplayEvent");
const DebugDraw_1 = require("../../../Utility/DebugDraw");
const LayoutItem2D_1 = require("../LayoutItem2D");
const LayoutPresentation_1 = require("../LayoutPresentation");
const LayoutTypes_1 = require("../LayoutTypes");
const TextMeasurement_1 = require("../TextMeasurement");
const UIKitBrands_1 = require("../UIKitBrands");
const Grid2D_1 = require("./Grid2D");
const GridItem_1 = require("./GridItem");
/**
 * CSS Grid layout container for the Layout2D system.
 *
 * Attach to a SceneObject and add {@link GridItem} components to its direct children.
 * The container discovers children automatically, runs the pure {@link computeGridLayout}
 * engine, and applies positions/sizes back to each child via its resolved handler.
 *
 * Supports explicit column/row templates, named areas, auto-flow placement,
 * fr/cm/auto/minmax track sizing, and per-item alignment overrides.
 *
 * Layout is batched: property changes call {@link markDirty} and the layout pass runs
 * once per frame in LateUpdate.
 */
let GridLayout = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var GridLayout = _classThis = class extends _classSuper {
        constructor() {
            super();
            /**
             * Type brand consumed by the Layout2D `LayoutContainerHandler` finder.
             * Shared with FlexLayout. See `Layout2D/UIKitBrands.ts`.
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.LayoutContainer;
            // ─── Container Size ──────────────────────────────────────────────────
            this._width = this._width;
            this._height = this._height;
            // ─── Template ────────────────────────────────────────────────────────
            this._templateColumns = this._templateColumns;
            this._templateRows = this._templateRows;
            this._autoRows = this._autoRows;
            this._autoColumns = this._autoColumns;
            this._templateAreas = this._templateAreas;
            // ─── Flow ────────────────────────────────────────────────────────────
            this._autoFlow = this._autoFlow;
            // ─── Gap ─────────────────────────────────────────────────────────────
            this._columnGap = this._columnGap;
            this._rowGap = this._rowGap;
            // ─── Padding ─────────────────────────────────────────────────────────
            this._paddingTop = this._paddingTop;
            this._paddingRight = this._paddingRight;
            this._paddingBottom = this._paddingBottom;
            this._paddingLeft = this._paddingLeft;
            // ─── Alignment ───────────────────────────────────────────────────────
            this._justifyItems = this._justifyItems;
            this._alignItems = this._alignItems;
            // ─── Content Alignment ──────────────────────────────────────────────
            this._horizontalAlignment = this._horizontalAlignment;
            this._verticalAlignment = this._verticalAlignment;
            // ─── Debug ───────────────────────────────────────────────────────────
            this._debug = this._debug;
            // ─── Internal State ──────────────────────────────────────────────────
            this._items = [];
            this._dirty = true;
            this._isPerformingLayout = false;
            this._initialized = false;
            // Content-size memo, keyed by a markDirty-bumped generation: computeContentSize
            // is a pure function of config + children's intrinsics (both change only via
            // markDirty), so cache per mode and skip the engine on repeat same-gen calls.
            this._measureGen = 0;
            this._contentSizeCache = { gen: -1, sizes: {} };
            this._computedWidth = 0;
            this._computedHeight = 0;
            // Charge pending work once per host frame. Only external markDirty() resets the budget.
            this._fitContentPending = false;
            this._notifyingLayout = false;
            this.presentation = new LayoutPresentation_1.LayoutPresentation(() => this._siblingGridItem?.parentLayout?.presentation ?? null, () => this._isPerformingLayout || this._notifyingLayout, () => {
                if (this._dirty)
                    this.performLayout();
            }, () => this.requestContinuation(), () => this.prepareLayout());
            // Status of the most recent content-size PROBE (computeContentSize /
            // computeContentHeightForWidth), kept apart from the layout pass's flag: a
            // cache hit for one width must not inherit the pending status of an earlier
            // probe at another width.
            this._probePending = false;
            this._fitContentExhausted = false;
            this._pendingFrames = 0;
            this._lastPendingFrame = -1;
            /** Cached sibling GridItem (for dirty propagation to parent layout) */
            this._siblingGridItem = null;
            /** Pre-allocated input buffer — avoids per-pass allocations in performLayout(). */
            this._inputBuffer = [];
            /** Engine memoization — skip computeGridLayout when inputs are unchanged. */
            this._lastResult = null;
            this._lastInputSnapshot = [];
            this._lastContainerSnapshot = null;
            // ─── Events ──────────────────────────────────────────────────────────
            this.onInitializedEvent = new ReplayEvent_1.default();
            /** Fires once after the first child discovery and layout pass. Replays for late subscribers. */
            this.onInitialized = this.onInitializedEvent.publicApi();
            this.onLayoutCompleteEvent = new Event_1.default();
            /** Fires after every layout pass with the full {@link GridLayoutResult}. */
            this.onLayoutComplete = this.onLayoutCompleteEvent.publicApi();
        }
        __initialize() {
            super.__initialize();
            /**
             * Type brand consumed by the Layout2D `LayoutContainerHandler` finder.
             * Shared with FlexLayout. See `Layout2D/UIKitBrands.ts`.
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.LayoutContainer;
            // ─── Container Size ──────────────────────────────────────────────────
            this._width = this._width;
            this._height = this._height;
            // ─── Template ────────────────────────────────────────────────────────
            this._templateColumns = this._templateColumns;
            this._templateRows = this._templateRows;
            this._autoRows = this._autoRows;
            this._autoColumns = this._autoColumns;
            this._templateAreas = this._templateAreas;
            // ─── Flow ────────────────────────────────────────────────────────────
            this._autoFlow = this._autoFlow;
            // ─── Gap ─────────────────────────────────────────────────────────────
            this._columnGap = this._columnGap;
            this._rowGap = this._rowGap;
            // ─── Padding ─────────────────────────────────────────────────────────
            this._paddingTop = this._paddingTop;
            this._paddingRight = this._paddingRight;
            this._paddingBottom = this._paddingBottom;
            this._paddingLeft = this._paddingLeft;
            // ─── Alignment ───────────────────────────────────────────────────────
            this._justifyItems = this._justifyItems;
            this._alignItems = this._alignItems;
            // ─── Content Alignment ──────────────────────────────────────────────
            this._horizontalAlignment = this._horizontalAlignment;
            this._verticalAlignment = this._verticalAlignment;
            // ─── Debug ───────────────────────────────────────────────────────────
            this._debug = this._debug;
            // ─── Internal State ──────────────────────────────────────────────────
            this._items = [];
            this._dirty = true;
            this._isPerformingLayout = false;
            this._initialized = false;
            // Content-size memo, keyed by a markDirty-bumped generation: computeContentSize
            // is a pure function of config + children's intrinsics (both change only via
            // markDirty), so cache per mode and skip the engine on repeat same-gen calls.
            this._measureGen = 0;
            this._contentSizeCache = { gen: -1, sizes: {} };
            this._computedWidth = 0;
            this._computedHeight = 0;
            // Charge pending work once per host frame. Only external markDirty() resets the budget.
            this._fitContentPending = false;
            this._notifyingLayout = false;
            this.presentation = new LayoutPresentation_1.LayoutPresentation(() => this._siblingGridItem?.parentLayout?.presentation ?? null, () => this._isPerformingLayout || this._notifyingLayout, () => {
                if (this._dirty)
                    this.performLayout();
            }, () => this.requestContinuation(), () => this.prepareLayout());
            // Status of the most recent content-size PROBE (computeContentSize /
            // computeContentHeightForWidth), kept apart from the layout pass's flag: a
            // cache hit for one width must not inherit the pending status of an earlier
            // probe at another width.
            this._probePending = false;
            this._fitContentExhausted = false;
            this._pendingFrames = 0;
            this._lastPendingFrame = -1;
            /** Cached sibling GridItem (for dirty propagation to parent layout) */
            this._siblingGridItem = null;
            /** Pre-allocated input buffer — avoids per-pass allocations in performLayout(). */
            this._inputBuffer = [];
            /** Engine memoization — skip computeGridLayout when inputs are unchanged. */
            this._lastResult = null;
            this._lastInputSnapshot = [];
            this._lastContainerSnapshot = null;
            // ─── Events ──────────────────────────────────────────────────────────
            this.onInitializedEvent = new ReplayEvent_1.default();
            /** Fires once after the first child discovery and layout pass. Replays for late subscribers. */
            this.onInitialized = this.onInitializedEvent.publicApi();
            this.onLayoutCompleteEvent = new Event_1.default();
            /** Fires after every layout pass with the full {@link GridLayoutResult}. */
            this.onLayoutComplete = this.onLayoutCompleteEvent.publicApi();
        }
        // ─── Public Getters / Setters ────────────────────────────────────────
        /** Container width in cm. Set to -1 for auto (shrink-to-fit content). */
        get width() {
            return this._width;
        }
        set width(value) {
            if (this._width === value)
                return;
            this._width = value;
            this.markDirty();
        }
        /** Container height in cm. Set to -1 for auto (shrink-to-fit content). */
        get height() {
            return this._height;
        }
        set height(value) {
            if (this._height === value)
                return;
            this._height = value;
            this.markDirty();
        }
        /**
         * Column track definitions as a string.
         * Supports `Ncm`, `Nfr`, `auto`, `minmax(min, max)`, and `repeat(N, pattern)`.
         * @example "1fr 1fr" // two equal columns
         * @example "3cm 1fr 2fr auto" // mixed fixed, fractional, and auto
         * @example "repeat(3, 1fr)" // three equal columns
         */
        get templateColumns() {
            return this._templateColumns;
        }
        set templateColumns(value) {
            if (this._templateColumns === value)
                return;
            this._templateColumns = value;
            this.markDirty();
        }
        /**
         * Row track definitions as a string.
         * Same syntax as {@link templateColumns}.
         * @example "1fr" // single flexible row
         * @example "2cm auto 1fr" // mixed track types
         */
        get templateRows() {
            return this._templateRows;
        }
        set templateRows(value) {
            if (this._templateRows === value)
                return;
            this._templateRows = value;
            this.markDirty();
        }
        /** Sizing for implicitly created row tracks (e.g. `"1fr"`, `"auto"`, `"2cm"`). */
        get autoRows() {
            return this._autoRows;
        }
        set autoRows(value) {
            if (this._autoRows === value)
                return;
            this._autoRows = value;
            this.markDirty();
        }
        /** Sizing for implicitly created column tracks (e.g. `"1fr"`, `"auto"`, `"2cm"`). */
        get autoColumns() {
            return this._autoColumns;
        }
        set autoColumns(value) {
            if (this._autoColumns === value)
                return;
            this._autoColumns = value;
            this.markDirty();
        }
        /**
         * Named grid areas. Rows separated by `"/"`, columns by spaces within each row.
         * Use `"."` for empty cells.
         * @example "header header / sidebar content / footer footer"
         */
        get templateAreas() {
            return this._templateAreas;
        }
        set templateAreas(value) {
            if (this._templateAreas === value)
                return;
            this._templateAreas = value;
            this.markDirty();
        }
        /** How auto-placed items fill the grid (row, column, or dense variants). */
        get autoFlow() {
            return this._autoFlow;
        }
        set autoFlow(value) {
            if (this._autoFlow === value)
                return;
            this._autoFlow = value;
            this.markDirty();
        }
        /** Gap between columns in cm. */
        get columnGap() {
            return this._columnGap;
        }
        set columnGap(value) {
            if (this._columnGap === value)
                return;
            this._columnGap = Math.max(0, value);
            this.markDirty();
        }
        /** Gap between rows in cm. */
        get rowGap() {
            return this._rowGap;
        }
        set rowGap(value) {
            if (this._rowGap === value)
                return;
            this._rowGap = Math.max(0, value);
            this.markDirty();
        }
        /** Sets both columnGap and rowGap to the same value (in cm). */
        set gap(value) {
            this._columnGap = Math.max(0, value);
            this._rowGap = Math.max(0, value);
            this.markDirty();
        }
        /** Top padding in cm. */
        get paddingTop() {
            return this._paddingTop;
        }
        set paddingTop(value) {
            if (this._paddingTop === value)
                return;
            this._paddingTop = value;
            this.markDirty();
        }
        /** Right padding in cm. */
        get paddingRight() {
            return this._paddingRight;
        }
        set paddingRight(value) {
            if (this._paddingRight === value)
                return;
            this._paddingRight = value;
            this.markDirty();
        }
        /** Bottom padding in cm. */
        get paddingBottom() {
            return this._paddingBottom;
        }
        set paddingBottom(value) {
            if (this._paddingBottom === value)
                return;
            this._paddingBottom = value;
            this.markDirty();
        }
        /** Left padding in cm. */
        get paddingLeft() {
            return this._paddingLeft;
        }
        set paddingLeft(value) {
            if (this._paddingLeft === value)
                return;
            this._paddingLeft = value;
            this.markDirty();
        }
        /** Default horizontal alignment for all items in their grid cells. */
        get justifyItems() {
            return this._justifyItems;
        }
        set justifyItems(value) {
            if (this._justifyItems === value)
                return;
            this._justifyItems = value;
            this.markDirty();
        }
        /** Default vertical alignment for all items in their grid cells. */
        get alignItems() {
            return this._alignItems;
        }
        set alignItems(value) {
            if (this._alignItems === value)
                return;
            this._alignItems = value;
            this.markDirty();
        }
        /** Horizontal alignment of the grid content relative to the SceneObject center. */
        get horizontalAlignment() {
            return this._horizontalAlignment;
        }
        set horizontalAlignment(value) {
            if (this._horizontalAlignment === value)
                return;
            this._horizontalAlignment = value;
            this.markDirty();
        }
        /** Vertical alignment of the grid content relative to the SceneObject center. */
        get verticalAlignment() {
            return this._verticalAlignment;
        }
        set verticalAlignment(value) {
            if (this._verticalAlignment === value)
                return;
            this._verticalAlignment = value;
            this.markDirty();
        }
        /** Enables debug visualization (container and item bounds drawn each frame). */
        get debug() {
            return this._debug;
        }
        set debug(value) {
            if (this._debug === value)
                return;
            this._debug = value;
            if (this.debugUpdateEvent) {
                this.debugUpdateEvent.enabled = value;
            }
        }
        /** Number of discovered GridItem children currently managed by this layout. */
        get itemCount() {
            return this._items.length;
        }
        // ─── Lifecycle ───────────────────────────────────────────────────────
        onAwake() {
            // LateUpdate for deferred layout — starts disabled
            this.lateUpdateEvent = this.createEvent("LateUpdateEvent");
            this.lateUpdateEvent.enabled = false;
            this.lateUpdateEvent.bind(() => {
                // Consume this dispatch BEFORE laying out. Anything the pass schedules —
                // a pending fit-content probe requesting another frame, or an
                // onLayoutComplete listener calling markDirty() — re-enables the event
                // and must survive; disabling afterwards used to drop those requests.
                this.lateUpdateEvent.enabled = false;
                if (this._dirty) {
                    this.performLayout();
                }
            });
            // UpdateEvent for settle-frame child detection and re-layout.
            // After settle, rely on addItems()/removeItems() for mutations —
            // Debug visualization event — starts disabled
            this.debugUpdateEvent = this.createEvent("UpdateEvent");
            this.debugUpdateEvent.enabled = this._debug;
            this.debugUpdateEvent.bind(() => {
                this.renderDebug();
            });
            this.createEvent("OnDestroyEvent").bind(() => {
                this.presentation.dispose();
                for (const item of this._items) {
                    if (!isNull(item) && item.parentLayout === this)
                        item.setParentLayout(null);
                }
            });
            // OnStart: discover children and run first layout
            this.createEvent("OnStartEvent").bind(() => {
                // Cache sibling GridItem for dirty propagation to parent layout.
                // `instanceof GridItem` so a GridItem subclass (composite widget)
                // on the wrapping SceneObject is still picked up.
                const scripts = this.sceneObject.getComponents("ScriptComponent");
                for (const c of scripts) {
                    // Any Layout2D item type: this container may be nested inside the
                    // OTHER container kind (a FlexLayout inside a GridLayout is wrapped by
                    // a GridItem), and its parent still needs the dirty bubble.
                    if (c instanceof LayoutItem2D_1.LayoutItem2D) {
                        this._siblingGridItem = c;
                        break;
                    }
                }
                this.discoverChildren();
                this._initialized = true;
                this.onInitializedEvent.invoke();
                this.markDirty();
            });
        }
        // ─── Public Methods ──────────────────────────────────────────────────
        /**
         * Marks the layout as dirty so it will be recalculated on the next LateUpdate.
         * Automatically bubbles upward when this layout is nested inside another layout.
         * No-op if a layout pass is currently in progress.
         */
        markDirty() {
            if (this._isPerformingLayout)
                return;
            this._dirty = true;
            // New external state: the memoized engine result and the nested
            // content-size caches are no longer known to be valid (a stable
            // heightForWidth callback can change its answer with every compared input
            // equal), and pending fit-content work starts a fresh retry budget.
            this._measureGen++;
            this._lastResult = null;
            this._fitContentExhausted = false;
            this._pendingFrames = 0;
            this._lastPendingFrame = -1;
            if (this.lateUpdateEvent) {
                this.lateUpdateEvent.enabled = true;
            }
            // Bubble dirty upward: if this layout is nested inside another layout,
            // notify the parent via the sibling GridItem on the same SceneObject.
            if (this._siblingGridItem) {
                this._siblingGridItem["_parentLayout"]?.markDirty();
            }
        }
        /**
         * Schedules another pass for the SAME measurement generation: a fit-content
         * probe was rate-limited and wants the next frame. Unlike {@link markDirty}
         * this does not advance the generation, drop caches, reset the retry budget,
         * or notify the parent — the parent learns about it through its own probe of
         * this container returning pending.
         */
        requestContinuation() {
            this._dirty = true;
            if (this.lateUpdateEvent) {
                this.lateUpdateEvent.enabled = true;
            }
        }
        /** Commits the label and settles all participating owners in one bounded transaction. */
        presentSynchronously(request) {
            return this.presentation.present(request);
        }
        /**
         * Immediately runs the layout pass synchronously, bypassing the LateUpdate batch.
         * Useful when you need layout results within the same frame.
         */
        forceLayout() {
            if (this._isPerformingLayout)
                return;
            this._dirty = true;
            this.performLayout();
        }
        /**
         * Compute the intrinsic size of this grid container.
         *
         * `mode` selects which content axis drives sizing:
         * - `"preferred"` (default) — natural / max-content size to fit children
         * - `"min"` — shrink-fit minimum from each child's `min` content size
         * - `"max"` — grow-fit maximum from each child's `max` content size
         *
         * Used by LayoutContainerHandler so nested grids can report all three
         * intrinsic axes to a parent layout's CSS intrinsic-sizing pass.
         */
        computeContentSize(opts) {
            const mode = opts?.mode ?? "preferred";
            if (LayoutPresentation_1.LayoutPreparation.current) {
                return LayoutPresentation_1.LayoutPreparation.current.visit(this, () => this.computeContentSizeUncached(mode), { width: 0, height: 0 });
            }
            if (this._contentSizeCache.gen !== this._measureGen) {
                this._contentSizeCache = { gen: this._measureGen, sizes: {} };
            }
            const cached = this._contentSizeCache.sizes[mode];
            if (cached) {
                this._probePending = false;
                return cached;
            }
            const result = this.computeContentSizeUncached(mode);
            // A probe whose items could not measure this frame is provisional: cache
            // it and the parent would keep reading stale intrinsics for the rest of
            // the generation (retries never advance the generation). Leave it uncached,
            // request this container's own next frame, and report pending.
            this.resolveFitContentState();
            this._probePending = this._fitContentPending;
            if (this._probePending) {
                this.requestContinuation();
            }
            else {
                this._contentSizeCache.sizes[mode] = result;
            }
            return result;
        }
        /**
         * All three intrinsic modes in one call, sharing the per-mode memo — used by
         * LayoutContainerHandler so a nested grid reports min/preferred/max without
         * three separate engine runs.
         */
        computeContentSizeAllModes() {
            const preferred = this.computeContentSize();
            const preferredPending = this._probePending;
            const min = this.computeContentSize({ mode: "min" });
            const minPending = this._probePending;
            const max = this.computeContentSize({ mode: "max" });
            // The caller reads one status for the triple: provisional if any probe was.
            if (!LayoutPresentation_1.LayoutPreparation.current)
                this._probePending = this._probePending || preferredPending || minPending;
            return { preferred, min, max };
        }
        /**
         * Fit-content height of this container when its width is pinned to `width`
         * cm and its height is auto — the nested-layout answer to
         * `ItemHandler.measureHeightForWidth`. Children's own `heightForWidth`
         * callbacks run inside, so wrapped text several layers down still drives
         * the outermost row. Memoized per width alongside the intrinsic modes.
         */
        computeContentHeightForWidth(width) {
            if (LayoutPresentation_1.LayoutPreparation.current) {
                return LayoutPresentation_1.LayoutPreparation.current.visit(this, () => (0, Grid2D_1.computeGridLayout)(this.buildContentSizeInput(width), this._items.map((item, index) => item.toInput(index, "preferred"))).containerHeight, 0);
            }
            if (this._items.length === 0)
                return 0;
            if (this._contentSizeCache.gen !== this._measureGen) {
                this._contentSizeCache = { gen: this._measureGen, sizes: {} };
            }
            const cacheKey = `w:${width}`;
            const cached = this._contentSizeCache.sizes[cacheKey];
            if (cached) {
                this._probePending = false;
                return cached.height;
            }
            const containerInput = this.buildContentSizeInput(width);
            const itemInputs = this._items.map((item, i) => item.toInput(i, "preferred"));
            const result = (0, Grid2D_1.computeGridLayout)(containerInput, itemInputs);
            const size = { width: result.containerWidth, height: result.containerHeight };
            this.resolveFitContentState();
            this._probePending = this._fitContentPending;
            if (this._probePending) {
                // The parent sees pending through LayoutContainerHandler; this container
                // also needs its own next frame so its budget advances and its own
                // items get another measurement opportunity.
                this.requestContinuation();
            }
            else {
                this._contentSizeCache.sizes[cacheKey] = size;
            }
            return size.height;
        }
        /**
         * Whether the most recent content-size probe (`computeContentSize` or
         * `computeContentHeightForWidth`) was provisional. Read by
         * LayoutContainerHandler right after the probe; a cache hit reports false
         * regardless of what an earlier probe at another width reported.
         */
        get fitContentProbePending() {
            return LayoutPresentation_1.LayoutPreparation.current?.pending ?? this._probePending;
        }
        computeContentSizeUncached(mode) {
            if (this._items.length === 0) {
                return { width: 0, height: 0 };
            }
            const containerInput = this.buildContentSizeInput(-1);
            const itemInputs = this._items.map((item, i) => item.toInput(i, mode));
            const result = (0, Grid2D_1.computeGridLayout)(containerInput, itemInputs);
            return { width: result.containerWidth, height: result.containerHeight };
        }
        /** Engine input for an intrinsic-size probe: auto height, `width` (or -1 = auto) wide. */
        buildContentSizeInput(width) {
            return {
                width,
                height: -1,
                templateColumns: this._templateColumns,
                templateRows: this._templateRows,
                templateAreas: this._templateAreas,
                autoRows: this._autoRows,
                autoColumns: this._autoColumns,
                autoFlow: this._autoFlow,
                columnGap: this._columnGap,
                rowGap: this._rowGap,
                padding: {
                    top: this._paddingTop,
                    right: this._paddingRight,
                    bottom: this._paddingBottom,
                    left: this._paddingLeft
                },
                justifyItems: this._justifyItems,
                alignItems: this._alignItems
            };
        }
        /**
         * Programmatically adds GridItem children to this layout.
         * Duplicates are ignored. Triggers a layout recalculation.
         * @param items - GridItem components to add.
         */
        addItems(items) {
            for (const item of items) {
                if (this._items.indexOf(item) === -1) {
                    this._items.push(item);
                    item.setParentLayout(this);
                }
            }
            this.markDirty();
        }
        /**
         * Programmatically removes GridItem children from this layout.
         * Items not currently managed are ignored. Triggers a layout recalculation.
         * @param items - GridItem components to remove.
         */
        removeItems(items) {
            for (const item of items) {
                const idx = this._items.indexOf(item);
                if (idx !== -1) {
                    this._items.splice(idx, 1);
                    item.setParentLayout(null);
                }
            }
            this.markDirty();
        }
        /**
         * Sets explicit placement for a GridItem, disabling auto-placement.
         * Only provided fields are updated; others remain unchanged.
         * @param item - The GridItem to place.
         * @param placement - Placement options (row, col, rowSpan, colSpan). All fields are optional.
         */
        setItemPlacement(item, placement) {
            item.autoPlacement = false;
            if (placement.row !== undefined)
                item.gridRow = placement.row;
            if (placement.col !== undefined)
                item.gridColumn = placement.col;
            if (placement.rowSpan !== undefined)
                item.gridRowSpan = placement.rowSpan;
            if (placement.colSpan !== undefined)
                item.gridColumnSpan = placement.colSpan;
        }
        /**
         * Clears explicit placement for a GridItem, reverting it to auto-placement
         * with default span of 1x1 and no named area.
         * @param item - The GridItem to reset.
         */
        clearItemPlacement(item) {
            item.autoPlacement = true;
            item.gridRow = 0;
            item.gridColumn = 0;
            item.gridRowSpan = 1;
            item.gridColumnSpan = 1;
            item.gridArea = "";
        }
        // ─── Child Discovery ─────────────────────────────────────────────────
        discoverChildren() {
            const parent = this.sceneObject;
            const childCount = parent.getChildrenCount();
            // Unregister old items
            for (const item of this._items) {
                item.setParentLayout(null);
            }
            this._items = [];
            // Scan for GridItem components on direct children. `instanceof GridItem`
            // (not `getComponent(GridItem.getTypeName())`) so we catch GridItem
            // subclasses too — composite widgets that extend GridItem are still
            // auto-discovered.
            for (let i = 0; i < childCount; i++) {
                const child = parent.getChild(i);
                if (!child.enabled)
                    continue;
                const scripts = child.getComponents("ScriptComponent");
                for (const c of scripts) {
                    if (c instanceof GridItem_1.GridItem) {
                        this._items.push(c);
                        c.setParentLayout(this);
                        break;
                    }
                }
            }
        }
        // ─── Layout Pass ─────────────────────────────────────────────────────
        /** Measure this subtree at its proposed size without applying geometry or emitting events. */
        prepareLayout(width = this._width, height = this._height) {
            const preparation = LayoutPresentation_1.LayoutPreparation.current;
            if (!preparation)
                return;
            preparation.visit(this, () => {
                preparation.owners.add(this.presentation);
                const input = { ...this.buildContentSizeInput(width), height };
                const result = (0, Grid2D_1.computeGridLayout)(input, this._items.map((item, index) => item.toInput(index, "preferred")));
                for (let i = 0; i < this._items.length; i++) {
                    const output = result.items[i];
                    if (output)
                        this._items[i].prepareLayout(output.width, output.height);
                }
            }, undefined);
        }
        performLayout() {
            if (this._items.length === 0) {
                this._dirty = false;
                this._fitContentPending = false;
                this.presentation.drain();
                return;
            }
            this._isPerformingLayout = true;
            let result;
            try {
                // Build engine inputs
                const containerInput = {
                    width: this._width,
                    height: this._height,
                    templateColumns: this._templateColumns,
                    templateRows: this._templateRows,
                    templateAreas: this._templateAreas,
                    autoRows: this._autoRows,
                    autoColumns: this._autoColumns,
                    autoFlow: this._autoFlow,
                    columnGap: this._columnGap,
                    rowGap: this._rowGap,
                    padding: {
                        top: this._paddingTop,
                        right: this._paddingRight,
                        bottom: this._paddingBottom,
                        left: this._paddingLeft
                    },
                    justifyItems: this._justifyItems,
                    alignItems: this._alignItems
                };
                // Fill pre-allocated input buffer (avoids N allocations per pass)
                while (this._inputBuffer.length < this._items.length) {
                    this._inputBuffer.push({});
                }
                this._inputBuffer.length = this._items.length;
                for (let i = 0; i < this._items.length; i++) {
                    this._items[i].fillInput(this._inputBuffer[i], i);
                }
                // Run pure layout engine — or return cached result if inputs are unchanged
                if (this._lastResult && this.inputsMatch(containerInput)) {
                    result = this._lastResult;
                    this._fitContentPending = false;
                }
                else {
                    result = (0, Grid2D_1.computeGridLayout)(containerInput, this._inputBuffer);
                    this.resolveFitContentState();
                    if (this._fitContentPending) {
                        // A wrapped Text (or nested layout) could not measure this frame; the
                        // result carries its authored height for that item. Don't memoize it —
                        // the inputs would compare equal next frame and the stale answer would
                        // stick. (On budget exhaustion `resolveFitContentState` clears pending
                        // and the result IS memoized as the accepted fallback.)
                        this._lastResult = null;
                    }
                    else {
                        this._lastResult = result;
                        this.snapshotInputs(containerInput);
                    }
                }
                // Compute content alignment offsets
                // Engine outputs top-left positions; we convert to Lens Studio center-based coords.
                const hAlign = this._horizontalAlignment;
                const hOffset = hAlign === LayoutTypes_1.ContentHorizontalAlignment.Left
                    ? 0
                    : hAlign === LayoutTypes_1.ContentHorizontalAlignment.Right
                        ? -result.containerWidth
                        : -result.containerWidth * 0.5;
                const vAlign = this._verticalAlignment;
                const vOffset = vAlign === LayoutTypes_1.ContentVerticalAlignment.Top
                    ? 0
                    : vAlign === LayoutTypes_1.ContentVerticalAlignment.Bottom
                        ? result.containerHeight
                        : result.containerHeight * 0.5;
                // Apply results
                for (let i = 0; i < this._items.length; i++) {
                    const output = result.items[i];
                    if (output) {
                        // Convert from top-left origin to center-based coordinates
                        // In Lens Studio, Y+ is up and objects are positioned by center.
                        const centerX = output.x + output.width * 0.5 + hOffset;
                        const centerY = vOffset - (output.y + output.height * 0.5);
                        this._items[i].applyLayout(centerX, centerY, output.width, output.height);
                    }
                }
                this._computedWidth = result.containerWidth;
                this._computedHeight = result.containerHeight;
                this._dirty = false;
            }
            finally {
                this._isPerformingLayout = false;
            }
            // Continue next frame while a fit-content probe is outstanding and the
            // budget allows (the handlers cache what they did measure, so each retry
            // needs fewer host calls). Not markDirty(): this is the same generation.
            if (this._fitContentPending)
                this.requestContinuation();
            this._notifyingLayout = true;
            try {
                this.onLayoutCompleteEvent.invoke(result);
            }
            finally {
                this._notifyingLayout = false;
            }
            // Presentations that arrived during this pass (from listeners, or from a
            // component whose owner was busy) land now, still under isCurrent().
            this.presentation.drain();
        }
        /**
         * True while a fit-content probe used by the current result is outstanding
         * and this generation still has retry budget. False once the budget is
         * exhausted, so ancestors stop treating this container as retryable (see
         * {@link fitContentExhausted}).
         */
        get fitContentPending() {
            return this._fitContentPending;
        }
        /**
         * True when this generation gave up waiting: the memoized result carries the
         * intrinsic fallback for whichever probes never answered. Cleared by the next
         * external {@link markDirty}. Diagnostic; "accepted fallback" is not
         * "measured".
         */
        get fitContentExhausted() {
            return this._fitContentExhausted;
        }
        /**
         * After an engine run: aggregate the items' pending flags for the result just
         * produced, charge the retry budget once per distinct frame, and decide
         * whether the container is still pending. Shared by the layout pass and the
         * width-pinned content probe so nested and top-level work draw on one budget.
         */
        resolveFitContentState() {
            if (!this.anyFitContentPending() || this._fitContentExhausted) {
                this._fitContentPending = false;
                return;
            }
            const frame = (0, TextMeasurement_1.getFrameToken)();
            if (this._lastPendingFrame !== frame) {
                this._lastPendingFrame = frame;
                this._pendingFrames++;
            }
            // The first pending frame is the initial attempt; FIT_CONTENT_RETRY_FRAMES
            // more frames may follow before the fallback is accepted.
            if (this._pendingFrames > LayoutTypes_1.FIT_CONTENT_RETRY_FRAMES) {
                this._fitContentExhausted = true;
                this._fitContentPending = false;
                return;
            }
            this._fitContentPending = true;
        }
        anyFitContentPending() {
            for (const item of this._items) {
                if (item.fitContentPending)
                    return true;
            }
            return false;
        }
        // ─── Engine Memoization ──────────────────────────────────────────────
        inputsMatch(container) {
            const c = this._lastContainerSnapshot;
            if (!c)
                return false;
            if (this._inputBuffer.length !== this._lastInputSnapshot.length)
                return false;
            if (container.width !== c.width ||
                container.height !== c.height ||
                container.templateColumns !== c.templateColumns ||
                container.templateRows !== c.templateRows ||
                container.templateAreas !== c.templateAreas ||
                container.autoRows !== c.autoRows ||
                container.autoColumns !== c.autoColumns ||
                container.autoFlow !== c.autoFlow ||
                container.columnGap !== c.columnGap ||
                container.rowGap !== c.rowGap ||
                container.padding.top !== c.padding.top ||
                container.padding.right !== c.padding.right ||
                container.padding.bottom !== c.padding.bottom ||
                container.padding.left !== c.padding.left ||
                container.justifyItems !== c.justifyItems ||
                container.alignItems !== c.alignItems) {
                return false;
            }
            for (let i = 0; i < this._inputBuffer.length; i++) {
                const a = this._inputBuffer[i];
                const b = this._lastInputSnapshot[i];
                if (a.index !== b.index ||
                    a.intrinsicWidth !== b.intrinsicWidth ||
                    a.intrinsicHeight !== b.intrinsicHeight ||
                    a.contentMinWidth !== b.contentMinWidth ||
                    a.contentMinHeight !== b.contentMinHeight ||
                    a.contentMaxWidth !== b.contentMaxWidth ||
                    a.contentMaxHeight !== b.contentMaxHeight ||
                    a.minWidth !== b.minWidth ||
                    a.maxWidth !== b.maxWidth ||
                    a.minHeight !== b.minHeight ||
                    a.maxHeight !== b.maxHeight ||
                    a.autoPlacement !== b.autoPlacement ||
                    a.gridRow !== b.gridRow ||
                    a.gridColumn !== b.gridColumn ||
                    a.rowSpan !== b.rowSpan ||
                    a.columnSpan !== b.columnSpan ||
                    a.gridArea !== b.gridArea ||
                    a.justifySelf !== b.justifySelf ||
                    a.alignSelf !== b.alignSelf ||
                    a.heightForWidth !== b.heightForWidth) {
                    return false;
                }
            }
            return true;
        }
        snapshotInputs(container) {
            this._lastContainerSnapshot = {
                width: container.width,
                height: container.height,
                templateColumns: container.templateColumns,
                templateRows: container.templateRows,
                templateAreas: container.templateAreas,
                autoRows: container.autoRows,
                autoColumns: container.autoColumns,
                autoFlow: container.autoFlow,
                columnGap: container.columnGap,
                rowGap: container.rowGap,
                padding: {
                    top: container.padding.top,
                    right: container.padding.right,
                    bottom: container.padding.bottom,
                    left: container.padding.left
                },
                justifyItems: container.justifyItems,
                alignItems: container.alignItems
            };
            while (this._lastInputSnapshot.length < this._inputBuffer.length) {
                this._lastInputSnapshot.push({});
            }
            this._lastInputSnapshot.length = this._inputBuffer.length;
            for (let i = 0; i < this._inputBuffer.length; i++) {
                const src = this._inputBuffer[i];
                const dst = this._lastInputSnapshot[i];
                dst.index = src.index;
                dst.intrinsicWidth = src.intrinsicWidth;
                dst.intrinsicHeight = src.intrinsicHeight;
                dst.contentMinWidth = src.contentMinWidth;
                dst.contentMinHeight = src.contentMinHeight;
                dst.contentMaxWidth = src.contentMaxWidth;
                dst.contentMaxHeight = src.contentMaxHeight;
                dst.minWidth = src.minWidth;
                dst.maxWidth = src.maxWidth;
                dst.minHeight = src.minHeight;
                dst.maxHeight = src.maxHeight;
                dst.autoPlacement = src.autoPlacement;
                dst.gridRow = src.gridRow;
                dst.gridColumn = src.gridColumn;
                dst.rowSpan = src.rowSpan;
                dst.columnSpan = src.columnSpan;
                dst.gridArea = src.gridArea;
                dst.justifySelf = src.justifySelf;
                dst.alignSelf = src.alignSelf;
                dst.heightForWidth = src.heightForWidth;
            }
        }
        // ─── Debug Visualization ─────────────────────────────────────────────
        renderDebug() {
            if (!this._debug || !this._initialized)
                return;
            const containerW = this._width < 0 ? this._computedWidth : this._width;
            const containerH = this._height < 0 ? this._computedHeight : this._height;
            const transform = this.sceneObject.getTransform();
            const worldPos = transform.getWorldPosition();
            const worldRot = transform.getWorldRotation();
            const worldScale = transform.getWorldScale();
            const hAlign = this._horizontalAlignment;
            const localCenterX = hAlign === LayoutTypes_1.ContentHorizontalAlignment.Left
                ? containerW * 0.5
                : hAlign === LayoutTypes_1.ContentHorizontalAlignment.Right
                    ? -containerW * 0.5
                    : 0;
            const vAlign = this._verticalAlignment;
            const localCenterY = vAlign === LayoutTypes_1.ContentVerticalAlignment.Top
                ? -containerH * 0.5
                : vAlign === LayoutTypes_1.ContentVerticalAlignment.Bottom
                    ? containerH * 0.5
                    : 0;
            const containerCenter = worldPos.add(worldRot.multiplyVec3(new vec3(localCenterX * worldScale.x, localCenterY * worldScale.y, 0)));
            // Container bounds (yellow box)
            const cColor = new vec4(1, 1, 0, 1);
            (0, DebugDraw_1.drawWorldBox)(containerCenter, containerW, containerH, worldRot, worldScale, cColor);
            // Origin marker (red diamond)
            const dSize = 0.3;
            const dTop = worldPos.add(worldRot.multiplyVec3(new vec3(0, dSize, 0)));
            const dRight = worldPos.add(worldRot.multiplyVec3(new vec3(dSize, 0, 0)));
            const dBottom = worldPos.add(worldRot.multiplyVec3(new vec3(0, -dSize, 0)));
            const dLeft = worldPos.add(worldRot.multiplyVec3(new vec3(-dSize, 0, 0)));
            const dColor = new vec4(1, 0.2, 0.2, 1);
            global.debugRenderSystem.drawSolidTriangle(dTop, dLeft, dBottom, dColor);
            global.debugRenderSystem.drawSolidTriangle(dTop, dBottom, dRight, dColor);
            // Item bounds (green)
            // Sizes are in the container's local coordinate space, so use container's world transform
            const iColor = new vec4(0, 1, 0.5, 1);
            for (const item of this._items) {
                const itemPos = item.sceneObject.getTransform().getWorldPosition();
                const size = item.allocatedSize();
                (0, DebugDraw_1.drawWorldBox)(itemPos, size.width, size.height, worldRot, worldScale, iColor);
            }
        }
    };
    __setFunctionName(_classThis, "GridLayout");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        GridLayout = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return GridLayout = _classThis;
})();
exports.GridLayout = GridLayout;
//# sourceMappingURL=GridLayout.js.map