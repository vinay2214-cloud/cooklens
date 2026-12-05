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
exports.FlexLayout = void 0;
var __selfType = requireType("./FlexLayout");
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
// FlexLayout.ts — Thin orchestrator component.
//
// Attach to a container SceneObject. Discovers child FlexItems, calls the
// pure Flexbox2D engine, and applies results back to children.
//
// Layout is batched: property changes mark dirty → LateUpdateEvent runs
// the layout pass once per frame.
// ═══════════════════════════════════════════════════════════════════════════
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const ReplayEvent_1 = require("InteractionKit.lspkg/Utils/ReplayEvent");
const DebugDraw_1 = require("../../../Utility/DebugDraw");
const LayoutItem2D_1 = require("../LayoutItem2D");
const LayoutPresentation_1 = require("../LayoutPresentation");
const LayoutTypes_1 = require("../LayoutTypes");
const TextMeasurement_1 = require("../TextMeasurement");
const UIKitBrands_1 = require("../UIKitBrands");
const Flexbox2D_1 = require("./Flexbox2D");
const FlexItem_1 = require("./FlexItem");
const FlexTypes_1 = require("./FlexTypes");
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const log = new NativeLogger_1.default("FlexLayout");
// Note: Enum values are used as string literals in @widget decorators (Lens Studio requirement)
// but the engine still uses the enum types internally via casts.
/**
 * CSS Flexbox layout container for the Layout2D system.
 *
 * Attach to a SceneObject and add {@link FlexItem} components to its direct children.
 * The container discovers children automatically, runs the pure {@link computeFlexLayout}
 * engine, and applies positions/sizes back to each child via its resolved handler.
 *
 * Layout is batched: property changes call {@link markDirty} and the layout pass runs
 * once per frame in LateUpdate.
 */
let FlexLayout = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var FlexLayout = _classThis = class extends _classSuper {
        constructor() {
            super();
            /**
             * Type brand consumed by the Layout2D `LayoutContainerHandler` finder.
             * Shared with GridLayout. See `Layout2D/UIKitBrands.ts`.
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.LayoutContainer;
            // ─── Container Size ──────────────────────────────────────────────────
            this._width = this._width;
            this._height = this._height;
            // ─── Flex Properties ─────────────────────────────────────────────────
            this._direction = this._direction;
            this._wrap = this._wrap;
            this._justifyContent = this._justifyContent;
            this._alignItems = this._alignItems;
            this._alignContent = this._alignContent;
            // ─── Gap ─────────────────────────────────────────────────────────────
            this._rowGap = this._rowGap;
            this._columnGap = this._columnGap;
            // ─── Padding ─────────────────────────────────────────────────────────
            this._paddingTop = this._paddingTop;
            this._paddingRight = this._paddingRight;
            this._paddingBottom = this._paddingBottom;
            this._paddingLeft = this._paddingLeft;
            // ─── Content Alignment ──────────────────────────────────────────────
            this._horizontalAlignment = this._horizontalAlignment;
            this._verticalAlignment = this._verticalAlignment;
            this._autoDiscoverItemsOnStart = this._autoDiscoverItemsOnStart;
            this._items = this._items;
            this._debug = this._debug;
            // ─── Internal State ──────────────────────────────────────────────────
            this._dirty = true;
            this._isPerformingLayout = false;
            this._initialized = false;
            this._computedWidth = 0;
            this._computedHeight = 0;
            // Charge pending work once per host frame. Only external markDirty() resets the budget.
            this._fitContentPending = false;
            this._notifyingLayout = false;
            this.presentation = new LayoutPresentation_1.LayoutPresentation(() => this._siblingFlexItem?.parentLayout?.presentation ?? null, () => this._isPerformingLayout || this._notifyingLayout, () => {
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
            /** Cached sibling FlexItem (for dirty propagation to parent layout) */
            this._siblingFlexItem = null;
            /** Pre-allocated input buffer — avoids per-pass allocations in performLayout(). */
            this._inputBuffer = [];
            /** Engine memoization — skip computeFlexLayout when inputs are unchanged. */
            this._lastResult = null;
            this._lastInputSnapshot = [];
            this._lastContainerSnapshot = null;
            // Content-size memo, keyed by a markDirty-bumped generation: computeContentSize
            // is a pure function of config + children's intrinsics (both change only via
            // markDirty), so cache per mode and skip the engine on repeat same-gen calls.
            this._measureGen = 0;
            this._contentSizeCache = { gen: -1, sizes: {} };
            // ─── Events ──────────────────────────────────────────────────────────
            this.onInitializedEvent = new ReplayEvent_1.default();
            /** Fires once after the first child discovery and layout pass. Replays for late subscribers. */
            this.onInitialized = this.onInitializedEvent.publicApi();
            this.onLayoutCompleteEvent = new Event_1.default();
            /** Fires after every layout pass with the full {@link FlexLayoutResult}. */
            this.onLayoutComplete = this.onLayoutCompleteEvent.publicApi();
        }
        __initialize() {
            super.__initialize();
            /**
             * Type brand consumed by the Layout2D `LayoutContainerHandler` finder.
             * Shared with GridLayout. See `Layout2D/UIKitBrands.ts`.
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.LayoutContainer;
            // ─── Container Size ──────────────────────────────────────────────────
            this._width = this._width;
            this._height = this._height;
            // ─── Flex Properties ─────────────────────────────────────────────────
            this._direction = this._direction;
            this._wrap = this._wrap;
            this._justifyContent = this._justifyContent;
            this._alignItems = this._alignItems;
            this._alignContent = this._alignContent;
            // ─── Gap ─────────────────────────────────────────────────────────────
            this._rowGap = this._rowGap;
            this._columnGap = this._columnGap;
            // ─── Padding ─────────────────────────────────────────────────────────
            this._paddingTop = this._paddingTop;
            this._paddingRight = this._paddingRight;
            this._paddingBottom = this._paddingBottom;
            this._paddingLeft = this._paddingLeft;
            // ─── Content Alignment ──────────────────────────────────────────────
            this._horizontalAlignment = this._horizontalAlignment;
            this._verticalAlignment = this._verticalAlignment;
            this._autoDiscoverItemsOnStart = this._autoDiscoverItemsOnStart;
            this._items = this._items;
            this._debug = this._debug;
            // ─── Internal State ──────────────────────────────────────────────────
            this._dirty = true;
            this._isPerformingLayout = false;
            this._initialized = false;
            this._computedWidth = 0;
            this._computedHeight = 0;
            // Charge pending work once per host frame. Only external markDirty() resets the budget.
            this._fitContentPending = false;
            this._notifyingLayout = false;
            this.presentation = new LayoutPresentation_1.LayoutPresentation(() => this._siblingFlexItem?.parentLayout?.presentation ?? null, () => this._isPerformingLayout || this._notifyingLayout, () => {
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
            /** Cached sibling FlexItem (for dirty propagation to parent layout) */
            this._siblingFlexItem = null;
            /** Pre-allocated input buffer — avoids per-pass allocations in performLayout(). */
            this._inputBuffer = [];
            /** Engine memoization — skip computeFlexLayout when inputs are unchanged. */
            this._lastResult = null;
            this._lastInputSnapshot = [];
            this._lastContainerSnapshot = null;
            // Content-size memo, keyed by a markDirty-bumped generation: computeContentSize
            // is a pure function of config + children's intrinsics (both change only via
            // markDirty), so cache per mode and skip the engine on repeat same-gen calls.
            this._measureGen = 0;
            this._contentSizeCache = { gen: -1, sizes: {} };
            // ─── Events ──────────────────────────────────────────────────────────
            this.onInitializedEvent = new ReplayEvent_1.default();
            /** Fires once after the first child discovery and layout pass. Replays for late subscribers. */
            this.onInitialized = this.onInitializedEvent.publicApi();
            this.onLayoutCompleteEvent = new Event_1.default();
            /** Fires after every layout pass with the full {@link FlexLayoutResult}. */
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
        /** Main axis direction for laying out items. */
        get direction() {
            return this._direction;
        }
        set direction(value) {
            if (this._direction === value)
                return;
            this._direction = value;
            this.markDirty();
        }
        /** Whether items wrap onto multiple lines when they overflow the main axis. */
        get wrap() {
            return this._wrap;
        }
        set wrap(value) {
            if (this._wrap === value)
                return;
            this._wrap = value;
            this.markDirty();
        }
        /** Distribution of items along the main axis. */
        get justifyContent() {
            return this._justifyContent;
        }
        set justifyContent(value) {
            if (this._justifyContent === value)
                return;
            this._justifyContent = value;
            this.markDirty();
        }
        /** Default cross-axis alignment for all items. */
        get alignItems() {
            return this._alignItems;
        }
        set alignItems(value) {
            if (this._alignItems === value)
                return;
            this._alignItems = value;
            this.markDirty();
        }
        /** Distribution of wrapped lines along the cross axis. Only applies when wrapping is enabled. */
        get alignContent() {
            return this._alignContent;
        }
        set alignContent(value) {
            if (this._alignContent === value)
                return;
            this._alignContent = value;
            this.markDirty();
        }
        /** Gap between rows in cm. Cross-axis gap when direction=Row, main-axis gap when direction=Column. */
        get rowGap() {
            return this._rowGap;
        }
        set rowGap(value) {
            if (this._rowGap === value)
                return;
            this._rowGap = Math.max(0, value);
            this.markDirty();
        }
        /** Gap between columns in cm. Main-axis gap when direction=Row, cross-axis gap when direction=Column. */
        get columnGap() {
            return this._columnGap;
        }
        set columnGap(value) {
            if (this._columnGap === value)
                return;
            this._columnGap = Math.max(0, value);
            this.markDirty();
        }
        /** Sets both rowGap and columnGap to the same value (in cm). */
        set gap(value) {
            this._rowGap = Math.max(0, value);
            this._columnGap = Math.max(0, value);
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
        /** Horizontal alignment of the layout content relative to the SceneObject center. */
        get horizontalAlignment() {
            return this._horizontalAlignment;
        }
        set horizontalAlignment(value) {
            if (this._horizontalAlignment === value)
                return;
            this._horizontalAlignment = value;
            this.markDirty();
        }
        /** Vertical alignment of the layout content relative to the SceneObject center. */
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
        /** Whether the layout discovers direct-child FlexItems automatically during startup. */
        get autoDiscoverItemsOnStart() {
            return this._autoDiscoverItemsOnStart;
        }
        set autoDiscoverItemsOnStart(value) {
            this._autoDiscoverItemsOnStart = value;
        }
        /** Number of FlexItems currently managed by this layout. */
        get itemCount() {
            return this._items.length;
        }
        /** The FlexItems currently managed by this layout. */
        get items() {
            return this._items;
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
                // Cache sibling FlexItem for dirty propagation to parent layout.
                // `instanceof FlexItem` so a FlexItem subclass (composite widget)
                // on the wrapping SceneObject is still picked up.
                const scripts = this.sceneObject.getComponents("ScriptComponent");
                for (const c of scripts) {
                    // Any Layout2D item type: this container may be nested inside the
                    // OTHER container kind (a FlexLayout inside a GridLayout is wrapped by
                    // a GridItem), and its parent still needs the dirty bubble.
                    if (c instanceof LayoutItem2D_1.LayoutItem2D) {
                        this._siblingFlexItem = c;
                        break;
                    }
                }
                if (this._autoDiscoverItemsOnStart) {
                    this._items = [];
                    this.refreshChildren();
                }
                else {
                    for (const item of this._items) {
                        item.setParentLayout(this);
                    }
                }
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
            // notify the parent via the sibling FlexItem on the same SceneObject.
            if (this._siblingFlexItem) {
                this._siblingFlexItem["_parentLayout"]?.markDirty();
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
         * Compute the intrinsic size of this layout container.
         *
         * `mode` selects which content axis drives sizing:
         * - `"preferred"` (default) — natural / max-content size needed to fit
         *   children at their preferred sizes
         * - `"min"` — shrink-fit minimum: each child contributes its `min` content
         *   size, so the container reports the smallest it can be without
         *   violating any child's content-min
         * - `"max"` — grow-fit maximum: each child contributes its `max` content
         *   size (often Infinity for flexible content)
         *
         * Used by LayoutContainerHandler so nested layouts can report all three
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
        /** Natural content probe with an optional pinned item, without changing live item properties. */
        computeContentSizeWithItem(item, size, configuration) {
            const inputs = this._items.map((entry) => {
                if (entry !== item)
                    return entry.toInput();
                const input = entry.toInput("preferred", {
                    min: { width: 0, height: 0 },
                    preferred: size,
                    max: { width: Infinity, height: Infinity }
                });
                input.flexGrow = 0;
                input.flexBasis = FlexTypes_1.FLEX_BASIS_AUTO;
                input.heightForWidth = undefined;
                return input;
            });
            const result = (0, Flexbox2D_1.computeFlexLayout)({ ...this.buildContentSizeInput(-1), ...configuration }, inputs);
            return { width: result.containerWidth, height: result.containerHeight };
        }
        /**
         * All three intrinsic modes in one call, sharing the per-mode memo — used by
         * LayoutContainerHandler so a nested layout reports min/preferred/max without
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
                return LayoutPresentation_1.LayoutPreparation.current.visit(this, () => (0, Flexbox2D_1.computeFlexLayout)(this.buildContentSizeInput(width), this._items.map((item) => item.toInput("preferred"))).containerHeight, 0);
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
            const itemInputs = this._items.map((item) => item.toInput("preferred"));
            const result = (0, Flexbox2D_1.computeFlexLayout)(containerInput, itemInputs);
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
            const itemInputs = this._items.map((item) => item.toInput(mode));
            const result = (0, Flexbox2D_1.computeFlexLayout)(containerInput, itemInputs);
            return { width: result.containerWidth, height: result.containerHeight };
        }
        /** Engine input for an intrinsic-size probe: auto height, `width` (or -1 = auto) wide. */
        buildContentSizeInput(width) {
            return {
                width,
                height: -1,
                direction: this._direction,
                wrap: this._wrap,
                justifyContent: this._justifyContent,
                alignItems: this._alignItems,
                alignContent: this._alignContent,
                padding: {
                    top: this._paddingTop,
                    right: this._paddingRight,
                    bottom: this._paddingBottom,
                    left: this._paddingLeft
                },
                rowGap: this._rowGap,
                columnGap: this._columnGap
            };
        }
        /**
         * Programmatically adds FlexItem children to this layout.
         * Duplicates are ignored. Triggers a layout recalculation.
         * Note: If adding items before component is initialized,
         * make sure {@link autoDiscoverItemsOnStart} is disabled.
         * @throws Error if {@link autoDiscoverItemsOnStart} is enabled and the layout is not initialized.
         * @param items - FlexItem components to add.
         */
        addItems(items) {
            if (this._autoDiscoverItemsOnStart && !this._initialized) {
                throw new Error("Cannot add items while autoDiscoverItemsOnStart is enabled and the layout is not initialized");
            }
            if (items == this._items) {
                return;
            }
            for (const item of items) {
                if (this._items.indexOf(item) === -1) {
                    this._items.push(item);
                    item.setParentLayout(this);
                }
            }
            this.markDirty();
        }
        /**
         * Programmatically removes FlexItem children from this layout.
         * Items not currently managed are ignored. Triggers a layout recalculation.
         * Note: If removing items before component is initialized,
         * make sure {@link autoDiscoverItemsOnStart} is disabled.
         * @throws Error if {@link autoDiscoverItemsOnStart} is enabled and the layout is not initialized.
         * @param items - FlexItem components to remove.
         */
        removeItems(items) {
            if (this._autoDiscoverItemsOnStart && !this._initialized) {
                throw new Error("Cannot remove items while autoDiscoverItemsOnStart is enabled and the layout is not initialized");
            }
            if (this._items == items) {
                this.clearItems();
                return;
            }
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
         * Rebuilds the managed item list from direct-child {@link FlexItem}s.
         *
         * This is intended for layouts that use startup child discovery as their
         * ownership model and need an explicit rescan later in runtime.
         */
        refreshChildren() {
            this.discoverChildren();
            this.markDirty();
        }
        /**
         * Reorders the existing managed items to match the given sequence. The set
         * of items must be exactly the currently managed set — no additions or
         * removals — only a permutation.
         */
        reorderItems(orderedItems) {
            if (orderedItems.length !== this._items.length) {
                log.e(`reorderItems: length mismatch (got ${orderedItems.length}, expected ${this._items.length})`);
                return;
            }
            const seen = new Set();
            for (const item of orderedItems) {
                if (this._items.indexOf(item) === -1) {
                    log.e("reorderItems: item not in managed set");
                    return;
                }
                if (seen.has(item)) {
                    log.e("reorderItems: duplicate item in order");
                    return;
                }
                seen.add(item);
            }
            this._items = orderedItems.slice();
            this.markDirty();
        }
        /**
         * Programmatically removes all FlexItem children from this layout.
         * Detaches each managed item from this layout and triggers a layout recalculation.
         * Note: If clearing items before component is initialized,
         * make sure {@link autoDiscoverItemsOnStart} is disabled.
         * @throws Error if {@link autoDiscoverItemsOnStart} is enabled and the layout is not initialized.
         */
        clearItems() {
            if (this._autoDiscoverItemsOnStart && !this._initialized) {
                throw new Error("Cannot clear items while autoDiscoverItemsOnStart is enabled and the layout is not initialized");
            }
            const itemsToClear = this._items;
            this._items = [];
            for (const item of itemsToClear) {
                item.setParentLayout(null);
            }
            this.markDirty();
        }
        // ─── Child Discovery ─────────────────────────────────────────────────
        discoverChildren() {
            const parent = this.sceneObject;
            const childCount = parent.getChildrenCount();
            const discoveredItems = [];
            // Scan for FlexItem components on direct children. `instanceof FlexItem`
            // (not `getComponent(FlexItem.getTypeName())`) so we catch FlexItem
            // subclasses too — composite widgets like `LabeledBadge` extend FlexItem
            // and need to be auto-discovered the same way.
            for (let i = 0; i < childCount; i++) {
                const child = parent.getChild(i);
                if (!child.enabled)
                    continue;
                const scripts = child.getComponents("ScriptComponent");
                for (const c of scripts) {
                    if (c instanceof FlexItem_1.FlexItem) {
                        discoveredItems.push(c);
                        break;
                    }
                }
            }
            this.setManagedItems(discoveredItems);
        }
        /**
         * Replaces the currently managed items, updating parent-layout links to match.
         * @param items - New managed items in layout order.
         */
        setManagedItems(items) {
            for (const item of this._items) {
                if (items.indexOf(item) === -1) {
                    item.setParentLayout(null);
                }
            }
            this._items = items.slice();
            for (const item of this._items) {
                item.setParentLayout(this);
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
                const result = (0, Flexbox2D_1.computeFlexLayout)(input, this._items.map((item) => item.toInput("preferred")));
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
                    direction: this._direction,
                    wrap: this._wrap,
                    justifyContent: this._justifyContent,
                    alignItems: this._alignItems,
                    alignContent: this._alignContent,
                    padding: {
                        top: this._paddingTop,
                        right: this._paddingRight,
                        bottom: this._paddingBottom,
                        left: this._paddingLeft
                    },
                    rowGap: this._rowGap,
                    columnGap: this._columnGap
                };
                // Fill pre-allocated input buffer (avoids N allocations per pass)
                while (this._inputBuffer.length < this._items.length) {
                    this._inputBuffer.push({});
                }
                this._inputBuffer.length = this._items.length;
                for (let i = 0; i < this._items.length; i++) {
                    this._items[i].fillInput(this._inputBuffer[i]);
                }
                // Run pure layout engine — or return cached result if inputs are unchanged
                if (this._lastResult && this.inputsMatch(containerInput)) {
                    result = this._lastResult;
                    this._fitContentPending = false;
                }
                else {
                    result = (0, Flexbox2D_1.computeFlexLayout)(containerInput, this._inputBuffer);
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
                // Horizontal: left = left edge at origin, center = centered, right = right edge at origin
                // Vertical: top = top edge at origin, center = centered, bottom = bottom edge at origin
                const hAlign = this._horizontalAlignment;
                const hOffset = hAlign === FlexTypes_1.FlexContentHorizontalAlignment.Left
                    ? 0
                    : hAlign === FlexTypes_1.FlexContentHorizontalAlignment.Right
                        ? -result.containerWidth
                        : -result.containerWidth * 0.5;
                const vAlign = this._verticalAlignment;
                const vOffset = vAlign === FlexTypes_1.FlexContentVerticalAlignment.Top
                    ? 0
                    : vAlign === FlexTypes_1.FlexContentVerticalAlignment.Bottom
                        ? result.containerHeight
                        : result.containerHeight * 0.5;
                // Apply results
                for (let i = 0; i < this._items.length; i++) {
                    const output = result.items[i];
                    if (output) {
                        // Convert from top-left origin to center-based coordinates
                        // Engine outputs x,y as top-left positions.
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
                container.direction !== c.direction ||
                container.wrap !== c.wrap ||
                container.justifyContent !== c.justifyContent ||
                container.alignItems !== c.alignItems ||
                container.alignContent !== c.alignContent ||
                container.rowGap !== c.rowGap ||
                container.columnGap !== c.columnGap ||
                container.padding.top !== c.padding.top ||
                container.padding.right !== c.padding.right ||
                container.padding.bottom !== c.padding.bottom ||
                container.padding.left !== c.padding.left) {
                return false;
            }
            for (let i = 0; i < this._inputBuffer.length; i++) {
                const a = this._inputBuffer[i];
                const b = this._lastInputSnapshot[i];
                if (a.intrinsicWidth !== b.intrinsicWidth ||
                    a.intrinsicHeight !== b.intrinsicHeight ||
                    a.contentMinWidth !== b.contentMinWidth ||
                    a.contentMinHeight !== b.contentMinHeight ||
                    a.contentMaxWidth !== b.contentMaxWidth ||
                    a.contentMaxHeight !== b.contentMaxHeight ||
                    a.flexGrow !== b.flexGrow ||
                    a.flexShrink !== b.flexShrink ||
                    a.flexBasis !== b.flexBasis ||
                    a.order !== b.order ||
                    a.alignSelf !== b.alignSelf ||
                    a.minWidth !== b.minWidth ||
                    a.maxWidth !== b.maxWidth ||
                    a.minHeight !== b.minHeight ||
                    a.maxHeight !== b.maxHeight ||
                    a.marginTop !== b.marginTop ||
                    a.marginRight !== b.marginRight ||
                    a.marginBottom !== b.marginBottom ||
                    a.marginLeft !== b.marginLeft ||
                    a.aspectRatio !== b.aspectRatio ||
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
                direction: container.direction,
                wrap: container.wrap,
                justifyContent: container.justifyContent,
                alignItems: container.alignItems,
                alignContent: container.alignContent,
                padding: {
                    top: container.padding.top,
                    right: container.padding.right,
                    bottom: container.padding.bottom,
                    left: container.padding.left
                },
                rowGap: container.rowGap,
                columnGap: container.columnGap
            };
            // Grow snapshot array if needed, then deep-copy each item
            while (this._lastInputSnapshot.length < this._inputBuffer.length) {
                this._lastInputSnapshot.push({});
            }
            this._lastInputSnapshot.length = this._inputBuffer.length;
            for (let i = 0; i < this._inputBuffer.length; i++) {
                const src = this._inputBuffer[i];
                const dst = this._lastInputSnapshot[i];
                dst.intrinsicWidth = src.intrinsicWidth;
                dst.intrinsicHeight = src.intrinsicHeight;
                dst.contentMinWidth = src.contentMinWidth;
                dst.contentMinHeight = src.contentMinHeight;
                dst.contentMaxWidth = src.contentMaxWidth;
                dst.contentMaxHeight = src.contentMaxHeight;
                dst.flexGrow = src.flexGrow;
                dst.flexShrink = src.flexShrink;
                dst.flexBasis = src.flexBasis;
                dst.order = src.order;
                dst.alignSelf = src.alignSelf;
                dst.minWidth = src.minWidth;
                dst.maxWidth = src.maxWidth;
                dst.minHeight = src.minHeight;
                dst.maxHeight = src.maxHeight;
                dst.marginTop = src.marginTop;
                dst.marginRight = src.marginRight;
                dst.marginBottom = src.marginBottom;
                dst.marginLeft = src.marginLeft;
                dst.aspectRatio = src.aspectRatio;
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
            // Compute container center offset based on content alignment
            const hAlign = this._horizontalAlignment;
            const localCenterX = hAlign === FlexTypes_1.FlexContentHorizontalAlignment.Left
                ? containerW * 0.5
                : hAlign === FlexTypes_1.FlexContentHorizontalAlignment.Right
                    ? -containerW * 0.5
                    : 0;
            const vAlign = this._verticalAlignment;
            const localCenterY = vAlign === FlexTypes_1.FlexContentVerticalAlignment.Top
                ? -containerH * 0.5
                : vAlign === FlexTypes_1.FlexContentVerticalAlignment.Bottom
                    ? containerH * 0.5
                    : 0;
            const containerCenter = worldPos.add(worldRot.multiplyVec3(new vec3(localCenterX * worldScale.x, localCenterY * worldScale.y, 0)));
            // Container bounds (yellow box) at alignment-adjusted position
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
            // Item bounds (cyan) — use allocated size from layout, not intrinsic measure
            // Sizes are in the container's local coordinate space, so use container's world transform
            const iColor = new vec4(0, 1, 1, 1);
            for (const item of this._items) {
                const itemPos = item.sceneObject.getTransform().getWorldPosition();
                const size = item.allocatedSize();
                (0, DebugDraw_1.drawWorldBox)(itemPos, size.width, size.height, worldRot, worldScale, iColor);
            }
        }
    };
    __setFunctionName(_classThis, "FlexLayout");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        FlexLayout = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return FlexLayout = _classThis;
})();
exports.FlexLayout = FlexLayout;
//# sourceMappingURL=FlexLayout.js.map