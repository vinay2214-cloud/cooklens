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
exports.Dropdown = exports.DropdownOption = exports.DEFAULT_TRIGGER_WIDTH = void 0;
var __selfType = requireType("./Dropdown");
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
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const FunctionTimingUtils_1 = require("InteractionKit.lspkg/Utils/FunctionTimingUtils");
const ReplayEvent_1 = require("InteractionKit.lspkg/Utils/ReplayEvent");
const MotionChannels = require("Motion.lspkg/Channels");
const MotionValueMath_1 = require("Motion.lspkg/MotionValueMath");
const SpecIntents_1 = require("../../Motion/SpecIntents");
const Colors_1 = require("../../Themes/System-3.0/Colors");
const CanvasController_1 = require("../../Utility/CanvasController");
const DrawOrderLayering_1 = require("../../Utility/DrawOrderLayering");
const FlexContainer_1 = require("../../Utility/FlexContainer");
const SceneUtilities_1 = require("../../Utility/SceneUtilities");
const RoundedRectangle_1 = require("../../Visuals/RoundedRectangle/RoundedRectangle");
const Button_1 = require("../Button/Button");
const ElementContent_1 = require("../Content/ElementContent");
const ElementContentFactory_1 = require("../Content/ElementContentFactory");
const FlexItem_1 = require("../Layout2D/Flex/FlexItem");
const FlexTypes_1 = require("../Layout2D/Flex/FlexTypes");
const UIKitBrands_1 = require("../Layout2D/UIKitBrands");
const ScrollWindow_1 = require("../ScrollWindow/ScrollWindow");
const DropdownItem_1 = require("./DropdownItem");
const CHEVRON_DOWN = requireAsset("Icons.lspkg/Iconography/Arrows/chevron-down.png");
const CHEVRON_UP = requireAsset("Icons.lspkg/Iconography/Arrows/chevron-up.png");
/** Default trailing icon size at textSize=60. Icon scales proportionally. */
const CHEVRON_BASE_SIZE = 1.5;
const CHEVRON_BASE_TEXT_SIZE = 60;
const CORNER_RADIUS = 0.5;
/** Z offset to push backgrounds behind interactive content in the scene hierarchy. */
const BACKGROUND_Z_OFFSET = -0.2;
// Trigger background, in front of the drawer background. Both are opaque,
// depth-writing squircles that overlap where the drawer meets the trigger, so
// the depth test — not draw order — separates them, and the gap has to clear
// the kit's depth-resolution floor. Was 0.02, below that floor. Kit rule: a gap
// whose job is depth separation between opaque depth-writing quads is at least
// Z_LAYER_STEP; a gap that is a geometric anchor (Slider's prism knob) is exempt
// and says so where it is declared.
const TRIGGER_BG_Z_OFFSET = BACKGROUND_Z_OFFSET + DrawOrderLayering_1.Z_LAYER_STEP;
const BACKGROUND_COLOR = Colors_1.DropdownDrawerGray;
const TRIGGER_BACKGROUND_COLOR = Colors_1.DropdownBackgroundGray;
/** Multiplier of average item height that defines the top/bottom fade-out zone. */
const FADE_ZONE_FACTOR = 1.2;
const SCROLL_TWEEN_DURATION_MS = 300;
const ALPHA_EPSILON = 0.001;
exports.DEFAULT_TRIGGER_WIDTH = 9.5;
/** Stores data for a single dropdown option. Text-only for now, extensible for icons/metadata later. */
class DropdownOption {
    constructor(text, data) {
        this.text = text;
        this.data = data;
    }
}
exports.DropdownOption = DropdownOption;
/**
 * Dropdown — a scrollable, animated drawer attached to a trigger button.
 *
 * **Unpool mode** — caller creates and owns the Button objects.
 * Best for small, fixed lists (< ~20 items). Each button can be customized separately.
 * Item API: `setItems()`, `appendItem()`, `insertItem()`, `removeItemAt()`
 * Selection API: `selectItem()`, `deselectItem()`, `clearSelection()`, `getSelectedItems()`
 *
 * **Pool mode** — caller provides data, the Dropdown manages buttons internally
 * via virtual scrolling. Efficient for large or dynamic lists. All buttons share the same style.
 * Item API: `setData()`, `appendData()`, `insertData()`, `removeDataAt()`
 * Selection API: `selectDataAt()`, `deselectDataAt()`, `clearSelection()`, `getSelectedIndices()`
 *
 * Both modes share events (`onItemTapped`, `onSelectionChanged`),
 * selection behavior, and expand/collapse animation (`expand()`, `collapse()`, `toggle()`).
 *
 * **Spacing/padding** is configurable via `itemSpacing`, `triggerPadding`, and `dropdownPadding`
 * — editable in the Lens Studio inspector or settable from code.
 *
 * **Scene-based item discovery (unpool mode only):** Add a `DropdownItem` marker
 * component to any direct child SceneObject. On start the Dropdown collects them,
 * sorts by `order`, and auto-appends their Buttons — no code needed.
 */
let Dropdown = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = FlexContainer_1.FlexContainer;
    var Dropdown = _classThis = class extends _classSuper {
        constructor() {
            super();
            /**
             * Type brand consumed by the Layout2D `LayoutContainerHandler`. Lets
             * Dropdown participate as an atomic item in a parent FlexLayout /
             * GridLayout / ElementGroup. The parent reads the trigger row's bounds
             * via {@link computeContentSize}; drawer expansion is treated as an
             * overlay rather than reserving sibling space (matching how
             * ElementGroup handles dropdown drawers via margins on its own).
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.LayoutContainer;
            // --- Trigger Button ---
            this._customTrigger = this._customTrigger;
            this._topButton = this._topButton;
            this._triggerButtonSize = this._triggerButtonSize;
            this._drawerTopOffset = 0;
            this._topButtonStyle = this._topButtonStyle;
            this._triggerLabel = this._triggerLabel;
            this._triggerTextSize = this._triggerTextSize;
            this._triggerContentPadding = this._triggerContentPadding;
            this._triggerContentAlignment = this._triggerContentAlignment;
            this._triggerAutoResize = this._triggerAutoResize;
            this._hideTrigger = this._hideTrigger;
            this._hasTriggerBackground = this._hasTriggerBackground;
            this._showTriggerBackground = this._showTriggerBackground;
            this._triggerPadding = this._triggerPadding;
            this._selectionMode = this._selectionMode;
            this._allowEmptySelection = this._allowEmptySelection;
            this._collapseOnSelect = this._collapseOnSelect;
            this._maxVisibleItems = this._maxVisibleItems;
            this._overrideWidth = this._overrideWidth;
            this._width = this._width;
            this._expandUp = this._expandUp;
            this._expandAnchor = this._expandAnchor;
            this._startExpanded = this._startExpanded;
            this._itemSpacing = this._itemSpacing;
            this._dropdownPadding = this._dropdownPadding;
            this._scrollFade = this._scrollFade;
            this._optionHeight = this._optionHeight;
            this._optionStyle = this._optionStyle;
            this._optionTextAlignment = this._optionTextAlignment;
            this._optionTextSize = this._optionTextSize;
            // Whether pool-mode item labels may wrap when the drawer is narrower than
            // the text. Programmatic-only (no @input): hosts that size their own
            // option text (ColorPicker) set it pre-start through the accessor.
            this._optionWrapText = true;
            // --- Draw order: Canvas + hierarchy sorting ---
            //
            // The Dropdown mints one Hierarchy Canvas on its own object (or inherits an
            // authored ancestor's), so every renderable it owns — trigger, drawer
            // background, items, pool buttons, the ScrollWindow's edge fade — sits flat at
            // one order and tree order decides: trigger objects are created before the
            // drawer objects, the background before the scroll wrapper. Descendant Buttons
            // inherit this Canvas instead of minting their own (one per pool button before).
            //
            // What hierarchy sorting cannot do is lift the open drawer over the Dropdown's
            // LATER SIBLINGS: the whole subtree sorts at the Dropdown's own position, and
            // under a Flex/Grid parent child order is layout order, so it cannot simply be
            // moved last. Only renderOrder does that, and renderOrder outranks every
            // Canvas. `drawerRenderOrder` stays as that documented escape hatch. The Lens
            // Studio Canvas exposes no order of its own, so a band is written per
            // renderable, never on the Canvas.
            this.canvasController = null;
            this.canvasBindingDirty = false;
            this._renderOrder = 0;
            this._triggerRenderOrder = 0;
            this._drawerRenderOrder = 0;
            // --- Public state ---
            this._isExpanded = true;
            /** True while an animated close is in flight; cleared on completion, snap, or re-expand. */
            this._collapsePending = false;
            this._parentHandlesAnchor = false;
            this.selfAnchorOffset = 0;
            this._hideDrawerBackground = false;
            this._drawerBackgroundExtension = 0;
            // --- Events ---
            this.onExpandedChangedEvent = new ReplayEvent_1.default();
            this.onCollapsedEvent = new Event_1.default();
            this.onItemTappedEvent = new Event_1.default();
            /** Optional callback invoked when a pool button is rebound to new data during rebalance. */
            this.onBindItem = null;
            /** Optional callback invoked when a pool button is about to be rebound away from its current data. */
            this.onUnbindItem = null;
            /** Optional callback invoked when an item's fade alpha changes during scroll.
             *  Use this to fade custom visual content not handled automatically (e.g. custom materials, particle effects). */
            this.onFadeItem = null;
            this.onSelectionChangedEvent = new Event_1.default();
            // --- Unpool mode state ---
            this.items = [];
            this.itemUnsubscribes = [];
            this.selectedSet = new Set();
            this.toggleUnsubscribes = [];
            this._externalToggleGroup = null;
            this.externalToggleGroupUnsub = null;
            this.unsubscribes = [];
            this.poolUnsubscribes = [];
            /**
             * The drawer's Motion timeline: built once per drawer geometry via the
             * "expand" intent (spec slide 15 timing), then played forward to expand and
             * in reverse to collapse. Interruption is a direction change from the
             * current playhead — never a restart, nothing to unwind.
             */
            this.drawerTimeline = null;
            /** Geometry fingerprint the timeline was built against; change → rebuild. */
            this.drawerGeometryKey = "";
            /** Growth channels contributed by a parent container (see setExternalGrowth). */
            this.externalGrowth = [];
            this.pendingItems = [];
            // Trigger references
            this.triggerButton = null;
            this.triggerWidth = exports.DEFAULT_TRIGGER_WIDTH;
            // Scene objects
            this.generatedTriggerObject = null;
            this.triggerBgObject = null;
            this.flexLayoutInitialized = false;
            // Layout metrics (computed from onLayoutComplete)
            this.layoutReady = false;
            this.displayReady = false;
            this.bgFullHeight = 0;
            this.bgVisualHeight = 0;
            this.bgOriginY = 0;
            this.scrollOriginY = 0;
            this.windowHeight = 0;
            this.contentHeight = 0;
            this.fadeZone = 0;
            this.itemContentPositions = [];
            this.itemHeights = [];
            this.itemAlphaCache = [];
            this.pendingScrollAnchor = null;
            // --- Pool mode state ---
            // Pool mode creates `maxVisibleItems * 2` recycled buttons and rebinds them
            // as the user scrolls (virtual scrolling via padding). Selection is tracked
            // by data index since pool buttons are reused across different items.
            this.poolMode = false;
            this.poolButtons = [];
            this.poolFlexItems = [];
            this.poolActiveCount = 0;
            this.dataItems = [];
            this.poolVisibleStart = -1;
            this.poolItemStep = 0;
            this.poolTotalHeight = 0;
            this.poolVisibleCount = 0;
            this.pendingDataItems = null;
            this.selectedIndices = new Set();
            this.poolAlphaCache = [];
            /** Cached Text and Image components per button SceneObject for fast alpha updates during scroll. */
            this.fadeTargetCache = new Map();
            this.triggerContent = null;
            this.poolContents = [];
            // Scroll-interaction deferral: prevents layout updates from conflicting
            // with the ScrollWindow's active drag tracking (same pattern as DeviceListPage).
            this.userScrolling = false;
            this.scrollIdleCounter = 0;
            this.poolMetricsDirty = false;
            this.scrollVisibilityDirty = false;
            /** Slots the in-flight drawer timeline owns; scroll fade must not touch them. */
            this.stagerOwnedSlots = [];
            this.itemFadeTargetCounts = [];
            this.contentComponentCache = new Map();
        }
        __initialize() {
            super.__initialize();
            /**
             * Type brand consumed by the Layout2D `LayoutContainerHandler`. Lets
             * Dropdown participate as an atomic item in a parent FlexLayout /
             * GridLayout / ElementGroup. The parent reads the trigger row's bounds
             * via {@link computeContentSize}; drawer expansion is treated as an
             * overlay rather than reserving sibling space (matching how
             * ElementGroup handles dropdown drawers via margins on its own).
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.LayoutContainer;
            // --- Trigger Button ---
            this._customTrigger = this._customTrigger;
            this._topButton = this._topButton;
            this._triggerButtonSize = this._triggerButtonSize;
            this._drawerTopOffset = 0;
            this._topButtonStyle = this._topButtonStyle;
            this._triggerLabel = this._triggerLabel;
            this._triggerTextSize = this._triggerTextSize;
            this._triggerContentPadding = this._triggerContentPadding;
            this._triggerContentAlignment = this._triggerContentAlignment;
            this._triggerAutoResize = this._triggerAutoResize;
            this._hideTrigger = this._hideTrigger;
            this._hasTriggerBackground = this._hasTriggerBackground;
            this._showTriggerBackground = this._showTriggerBackground;
            this._triggerPadding = this._triggerPadding;
            this._selectionMode = this._selectionMode;
            this._allowEmptySelection = this._allowEmptySelection;
            this._collapseOnSelect = this._collapseOnSelect;
            this._maxVisibleItems = this._maxVisibleItems;
            this._overrideWidth = this._overrideWidth;
            this._width = this._width;
            this._expandUp = this._expandUp;
            this._expandAnchor = this._expandAnchor;
            this._startExpanded = this._startExpanded;
            this._itemSpacing = this._itemSpacing;
            this._dropdownPadding = this._dropdownPadding;
            this._scrollFade = this._scrollFade;
            this._optionHeight = this._optionHeight;
            this._optionStyle = this._optionStyle;
            this._optionTextAlignment = this._optionTextAlignment;
            this._optionTextSize = this._optionTextSize;
            // Whether pool-mode item labels may wrap when the drawer is narrower than
            // the text. Programmatic-only (no @input): hosts that size their own
            // option text (ColorPicker) set it pre-start through the accessor.
            this._optionWrapText = true;
            // --- Draw order: Canvas + hierarchy sorting ---
            //
            // The Dropdown mints one Hierarchy Canvas on its own object (or inherits an
            // authored ancestor's), so every renderable it owns — trigger, drawer
            // background, items, pool buttons, the ScrollWindow's edge fade — sits flat at
            // one order and tree order decides: trigger objects are created before the
            // drawer objects, the background before the scroll wrapper. Descendant Buttons
            // inherit this Canvas instead of minting their own (one per pool button before).
            //
            // What hierarchy sorting cannot do is lift the open drawer over the Dropdown's
            // LATER SIBLINGS: the whole subtree sorts at the Dropdown's own position, and
            // under a Flex/Grid parent child order is layout order, so it cannot simply be
            // moved last. Only renderOrder does that, and renderOrder outranks every
            // Canvas. `drawerRenderOrder` stays as that documented escape hatch. The Lens
            // Studio Canvas exposes no order of its own, so a band is written per
            // renderable, never on the Canvas.
            this.canvasController = null;
            this.canvasBindingDirty = false;
            this._renderOrder = 0;
            this._triggerRenderOrder = 0;
            this._drawerRenderOrder = 0;
            // --- Public state ---
            this._isExpanded = true;
            /** True while an animated close is in flight; cleared on completion, snap, or re-expand. */
            this._collapsePending = false;
            this._parentHandlesAnchor = false;
            this.selfAnchorOffset = 0;
            this._hideDrawerBackground = false;
            this._drawerBackgroundExtension = 0;
            // --- Events ---
            this.onExpandedChangedEvent = new ReplayEvent_1.default();
            this.onCollapsedEvent = new Event_1.default();
            this.onItemTappedEvent = new Event_1.default();
            /** Optional callback invoked when a pool button is rebound to new data during rebalance. */
            this.onBindItem = null;
            /** Optional callback invoked when a pool button is about to be rebound away from its current data. */
            this.onUnbindItem = null;
            /** Optional callback invoked when an item's fade alpha changes during scroll.
             *  Use this to fade custom visual content not handled automatically (e.g. custom materials, particle effects). */
            this.onFadeItem = null;
            this.onSelectionChangedEvent = new Event_1.default();
            // --- Unpool mode state ---
            this.items = [];
            this.itemUnsubscribes = [];
            this.selectedSet = new Set();
            this.toggleUnsubscribes = [];
            this._externalToggleGroup = null;
            this.externalToggleGroupUnsub = null;
            this.unsubscribes = [];
            this.poolUnsubscribes = [];
            /**
             * The drawer's Motion timeline: built once per drawer geometry via the
             * "expand" intent (spec slide 15 timing), then played forward to expand and
             * in reverse to collapse. Interruption is a direction change from the
             * current playhead — never a restart, nothing to unwind.
             */
            this.drawerTimeline = null;
            /** Geometry fingerprint the timeline was built against; change → rebuild. */
            this.drawerGeometryKey = "";
            /** Growth channels contributed by a parent container (see setExternalGrowth). */
            this.externalGrowth = [];
            this.pendingItems = [];
            // Trigger references
            this.triggerButton = null;
            this.triggerWidth = exports.DEFAULT_TRIGGER_WIDTH;
            // Scene objects
            this.generatedTriggerObject = null;
            this.triggerBgObject = null;
            this.flexLayoutInitialized = false;
            // Layout metrics (computed from onLayoutComplete)
            this.layoutReady = false;
            this.displayReady = false;
            this.bgFullHeight = 0;
            this.bgVisualHeight = 0;
            this.bgOriginY = 0;
            this.scrollOriginY = 0;
            this.windowHeight = 0;
            this.contentHeight = 0;
            this.fadeZone = 0;
            this.itemContentPositions = [];
            this.itemHeights = [];
            this.itemAlphaCache = [];
            this.pendingScrollAnchor = null;
            // --- Pool mode state ---
            // Pool mode creates `maxVisibleItems * 2` recycled buttons and rebinds them
            // as the user scrolls (virtual scrolling via padding). Selection is tracked
            // by data index since pool buttons are reused across different items.
            this.poolMode = false;
            this.poolButtons = [];
            this.poolFlexItems = [];
            this.poolActiveCount = 0;
            this.dataItems = [];
            this.poolVisibleStart = -1;
            this.poolItemStep = 0;
            this.poolTotalHeight = 0;
            this.poolVisibleCount = 0;
            this.pendingDataItems = null;
            this.selectedIndices = new Set();
            this.poolAlphaCache = [];
            /** Cached Text and Image components per button SceneObject for fast alpha updates during scroll. */
            this.fadeTargetCache = new Map();
            this.triggerContent = null;
            this.poolContents = [];
            // Scroll-interaction deferral: prevents layout updates from conflicting
            // with the ScrollWindow's active drag tracking (same pattern as DeviceListPage).
            this.userScrolling = false;
            this.scrollIdleCounter = 0;
            this.poolMetricsDirty = false;
            this.scrollVisibilityDirty = false;
            /** Slots the in-flight drawer timeline owns; scroll fade must not touch them. */
            this.stagerOwnedSlots = [];
            this.itemFadeTargetCounts = [];
            this.contentComponentCache = new Map();
        }
        // --- Public accessors for @input properties ---
        get customTrigger() {
            return this._customTrigger;
        }
        /** Init-only. Set before OnStartEvent. */
        set customTrigger(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: customTrigger is init-only and cannot be changed after start");
                return;
            }
            this._customTrigger = value;
        }
        get topButton() {
            return this._topButton ?? this.triggerButton;
        }
        /** Init-only. Set before OnStartEvent. */
        set topButton(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: topButton is init-only and cannot be changed after start");
                return;
            }
            this._topButton = value;
        }
        get triggerButtonSize() {
            return this._triggerButtonSize;
        }
        /**
         * Set before OnStartEvent for initial sizing. After start, use
         * {@link resizeTriggerButton} to resize the trigger at runtime.
         */
        set triggerButtonSize(value) {
            if (this.layoutReady) {
                this.resizeTriggerButton(value.x, value.y);
                return;
            }
            this._triggerButtonSize = value;
        }
        /**
         * Distance in cm from the dropdown origin (the trigger's center) to the
         * drawer's top edge, along the expand direction. 0 — the default,
         * preserving the classic behavior — keeps the drawer attached: its top
         * edge sits at the origin, with the background extending up over the
         * trigger by half the trigger height. A non-zero value DETACHES the
         * drawer: the trigger overlap is dropped and the drawer's top edge (also
         * the edge the expand/collapse animation grows from) sits exactly this
         * far from the origin — e.g. a host aligning the drawer with its own row
         * plate's edge rather than the trigger.
         */
        get drawerTopOffset() {
            return this._drawerTopOffset;
        }
        set drawerTopOffset(value) {
            if (value === undefined || value === this._drawerTopOffset)
                return;
            this._drawerTopOffset = value;
            if (!this.layoutReady)
                return;
            if (this.poolMode) {
                this.updateDrawerGeometry();
                // updateDrawerGeometry leaves bgRect.size to its caller; an open
                // drawer must re-sync it, or the repositioned background keeps the
                // old height and its top edge misses the target by half the delta
                // (toggling to/from 0 changes bgVisualHeight via the trigger-overlap
                // flip). Mirrors the pairing in updatePoolMetrics.
                if (this._isExpanded) {
                    this.bgRect.size = new vec2(this.bgRect.size.x, this.bgVisualHeight);
                }
            }
            else {
                this.recalculateDrawerLayout();
            }
        }
        get topButtonStyle() {
            return this._topButtonStyle;
        }
        /** Init-only. Set before OnStartEvent. */
        set topButtonStyle(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: topButtonStyle is init-only and cannot be changed after start");
                return;
            }
            this._topButtonStyle = value;
        }
        get triggerLabel() {
            return this._triggerLabel;
        }
        set triggerLabel(value) {
            this._triggerLabel = value;
            if (this.triggerContent) {
                this.triggerContent.text = value;
            }
        }
        get hideTrigger() {
            return this._hideTrigger;
        }
        /** Init-only. Set before OnStartEvent. */
        set hideTrigger(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: hideTrigger is init-only and cannot be changed after start");
                return;
            }
            this._hideTrigger = value;
        }
        get hasTriggerBackground() {
            return this._hasTriggerBackground;
        }
        /**
         * Whether a trigger background exists. After start, toggling creates or destroys
         * the background SceneObject and recomputes drawer geometry (trigger gap and width
         * both depend on this flag). For cheap show/hide, prefer `showTriggerBackground`.
         */
        set hasTriggerBackground(value) {
            if (this._hasTriggerBackground === value)
                return;
            this._hasTriggerBackground = value;
            if (!this.layoutReady)
                return;
            if (value) {
                this.createTriggerBackground();
            }
            else if (this.triggerBgObject && !isNull(this.triggerBgObject)) {
                this.triggerBgObject.destroy();
                this.triggerBgObject = null;
            }
            if (this.poolMode) {
                this.applyPoolData();
            }
            else {
                this.recalculateDrawerLayout();
            }
            this.updateDrawerWidth();
        }
        get showTriggerBackground() {
            return this._showTriggerBackground;
        }
        /** Init-only for creation/removal. After start, toggles visibility if bg exists. */
        set showTriggerBackground(value) {
            this._showTriggerBackground = value;
            if (!this.layoutReady)
                return;
            // Lazy-create: if the bg was never built (e.g. showTriggerBackground was
            // false at init or when hasTriggerBackground was last toggled on),
            // make it now. createTriggerBackground re-checks all four preconditions.
            if (value && (!this.triggerBgObject || isNull(this.triggerBgObject))) {
                this.createTriggerBackground();
            }
            if (this.triggerBgObject && !isNull(this.triggerBgObject)) {
                this.triggerBgObject.enabled = this._hasTriggerBackground && value;
            }
        }
        get selectionMode() {
            return this._selectionMode;
        }
        /** Init-only. Set before OnStartEvent. */
        set selectionMode(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: selectionMode is init-only and cannot be changed after start");
                return;
            }
            this._selectionMode = value;
        }
        get allowEmptySelection() {
            return this._allowEmptySelection;
        }
        set allowEmptySelection(value) {
            this._allowEmptySelection = value;
        }
        get collapseOnSelect() {
            return this._collapseOnSelect;
        }
        set collapseOnSelect(value) {
            this._collapseOnSelect = value;
        }
        /**
         * The drawer SceneObjects (background + scroll wrapper) a parent container can
         * reparent into a floating overlay while the dropdown is expanded. Read-only;
         * skips objects that have not been created yet.
         * The Dropdown keeps driving these objects' LOCAL transforms while expanded (layout
         * passes and the expand/collapse animation), so a host that reparents them into an
         * overlay must keep the overlay's world transform identical to this component's
         * sceneObject or the drawer lands offset on the next layout pass. destroy() already
         * handles reparented drawer objects.
         */
        get drawerObjects() {
            const out = [];
            if (!isNull(this.bgObject))
                out.push(this.bgObject);
            if (!isNull(this.scrollWindowWrapper))
                out.push(this.scrollWindowWrapper);
            return out;
        }
        get maxVisibleItems() {
            return this._maxVisibleItems;
        }
        /** Init-only. Pool size is fixed at creation time. */
        set maxVisibleItems(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: maxVisibleItems is init-only and cannot be changed after start");
                return;
            }
            const clamped = Math.max(1, value);
            if (this._maxVisibleItems === clamped)
                return;
            this._maxVisibleItems = clamped;
        }
        get overrideWidth() {
            return this._overrideWidth;
        }
        set overrideWidth(value) {
            if (this._overrideWidth === value)
                return;
            this._overrideWidth = value;
            if (this.layoutReady)
                this.updateDrawerWidth();
        }
        get width() {
            return this._width;
        }
        /**
         * No-op (mirrors {@link height}). The drawer width is self-driven, not set by
         * parent allocations — this absorbs `LayoutContainerHandler.apply`'s write so
         * a parent layout can't shrink the drawer under flex pressure. Configure it
         * via the inspector (`_width` + Override Width) or, at runtime, via
         * {@link configureWidth}.
         */
        set width(_value) {
            // intentional no-op — see configureWidth() for the runtime config path
        }
        /**
         * Sets the override/drawer width used when `overrideWidth` is true. This is
         * the runtime config path (used by ElementGroup); the plain `width` setter is
         * a no-op so a parent layout can't overwrite it under flex pressure.
         */
        configureWidth(value) {
            if (this._width === value)
                return;
            this._width = value;
            if (this.layoutReady && this._overrideWidth)
                this.updateDrawerWidth();
        }
        /**
         * Trigger-row height in cm. Reports `triggerButtonSize.y` for the getter
         * (the resting height a parent layout sees). The setter is a no-op:
         * Dropdown's vertical extent is driven by its own trigger + drawer
         * lifecycle, not by parent allocations. Exists so
         * `LayoutContainerHandler.apply` can write through without throwing
         * when a parent Layout2D container places this Dropdown.
         */
        get height() {
            return this._triggerButtonSize.y;
        }
        set height(_value) {
            // intentional no-op — see getter comment
        }
        /**
         * Reports the Dropdown's resting (collapsed) intrinsic size to a parent
         * Layout2D container. Drawer expansion is treated as overlay — the parent
         * reserves space for the trigger row only.
         */
        computeContentSize(_opts) {
            return {
                width: this.effectiveWidth,
                height: this._triggerButtonSize.y
            };
        }
        /** All three modes — the collapsed size is mode-independent. */
        computeContentSizeAllModes() {
            const s = this.computeContentSize();
            return { preferred: { ...s }, min: { ...s }, max: { ...s } };
        }
        /**
         * Re-runs the internal layout pass synchronously. Called by
         * `LayoutContainerHandler.apply` after the parent allocates a cell.
         */
        forceLayout() {
            if (this.flexLayout) {
                this.flexLayout.forceLayout();
            }
        }
        /** True after current data has completed an enabled LateUpdate layout pass. */
        get isReadyForDisplay() {
            return this.layoutReady && this.displayReady;
        }
        get expandUp() {
            return this._expandUp;
        }
        set expandUp(value) {
            if (this._expandUp === value)
                return;
            this._expandUp = value;
            if (this.layoutReady)
                this.recalculateDrawerLayout();
        }
        get expandAnchor() {
            return this._expandAnchor;
        }
        set expandAnchor(value) {
            this._expandAnchor = value;
        }
        get startExpanded() {
            return this._startExpanded;
        }
        /** Init-only. Controls initial expand/collapse state. Use expand()/collapse() at runtime. */
        set startExpanded(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: startExpanded is init-only — use expand()/collapse() at runtime");
                return;
            }
            this._startExpanded = value;
            // onAwake already initialized _isExpanded from the field default; keep it in sync
            // when the setter is called before layout completes.
            this._isExpanded = value;
        }
        get itemHeight() {
            return this._optionHeight;
        }
        /** Init-only. Pool button height is fixed at pool creation time. */
        set itemHeight(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: itemHeight is init-only and cannot be changed after start");
                return;
            }
            this._optionHeight = value;
        }
        get itemStyle() {
            return this._optionStyle;
        }
        /** Init-only. Pool button style is fixed at pool creation time. */
        set itemStyle(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: itemStyle is init-only and cannot be changed after start");
                return;
            }
            this._optionStyle = value;
        }
        get optionTextAlignment() {
            return this._optionTextAlignment;
        }
        /** Init-only. Pool button label alignment is fixed at pool creation time. */
        set optionTextAlignment(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: optionTextAlignment is init-only and cannot be changed after start");
                return;
            }
            this._optionTextAlignment = value;
        }
        get optionWrapText() {
            return this._optionWrapText;
        }
        /** Init-only. Pool button label wrapping is fixed at pool creation time. */
        set optionWrapText(value) {
            if (this.layoutReady) {
                print("[Dropdown] Warning: optionWrapText is init-only and cannot be changed after start");
                return;
            }
            this._optionWrapText = value;
        }
        get optionTextSize() {
            return this._optionTextSize;
        }
        /**
         * Pool-mode option label size. Live: a post-start write restyles the pool
         * labels in place, with 0 falling back to the trigger text size exactly as
         * at pool creation. Unpool-mode items own their labels and are unaffected.
         */
        set optionTextSize(value) {
            if (value === undefined || value === this._optionTextSize)
                return;
            this._optionTextSize = value;
            const textSize = this._optionTextSize > 0 ? this._optionTextSize : this._triggerTextSize;
            for (const content of this.poolContents) {
                content.textSize = textSize;
            }
        }
        get itemSpacing() {
            return this._itemSpacing;
        }
        set itemSpacing(value) {
            if (this._itemSpacing === value)
                return;
            this._itemSpacing = value;
            if (!this.layoutReady)
                return;
            this.flexLayout.rowGap = value;
            if (this.poolMode) {
                this.poolItemStep = this._optionHeight + value;
                this.applyPoolData();
            }
            // Unpool mode: FlexLayout auto-relayouts on rowGap change
        }
        get triggerPadding() {
            return this._triggerPadding;
        }
        /** Padding around the trigger button background. Applied live via `updateDrawerWidth`. */
        set triggerPadding(value) {
            this._triggerPadding = value;
            if (this.layoutReady)
                this.updateDrawerWidth();
        }
        get dropdownPadding() {
            return this._dropdownPadding;
        }
        set dropdownPadding(value) {
            this._dropdownPadding = value;
            if (!this.layoutReady)
                return;
            this.flexLayout.paddingLeft = value.x;
            this.flexLayout.paddingRight = value.x;
            if (this.poolMode) {
                this.applyPoolData();
            }
            else {
                this.recalculateDrawerLayout();
            }
        }
        get scrollFade() {
            return this._scrollFade;
        }
        set scrollFade(value) {
            const wasEnabled = this._scrollFade;
            this._scrollFade = value;
            // Restore full opacity on all items when fade is turned off mid-scroll
            if (wasEnabled && !value) {
                if (this.poolMode) {
                    for (let i = 0; i < this.poolButtons.length; i++) {
                        if (this.poolAlphaCache[i] !== undefined && this.poolAlphaCache[i] < 1) {
                            this.poolAlphaCache[i] = 1;
                            this.setPoolButtonAlpha(this.poolButtons[i], 1);
                        }
                    }
                }
                else {
                    for (let i = 0; i < this.items.length; i++) {
                        if (this.itemAlphaCache[i] !== undefined && this.itemAlphaCache[i] < 1) {
                            this.itemAlphaCache[i] = 1;
                            this.setUnpoolItemAlpha(this.items[i], 1);
                        }
                    }
                }
            }
        }
        /**
         * Base render order for every renderable the Dropdown owns, applied flat — the
         * same `renderOrder` every other kit component exposes. A non-zero
         * `triggerRenderOrder` / `drawerRenderOrder` overrides it for that half.
         */
        get renderOrder() {
            return this._renderOrder;
        }
        set renderOrder(value) {
            if (value === undefined)
                return;
            this._renderOrder = value;
            this.applyTriggerRenderOrder();
            this.applyDrawerRenderOrder();
        }
        get triggerRenderOrder() {
            return this._triggerRenderOrder;
        }
        /**
         * Render order for the trigger half only: button, its content, and the trigger
         * background. Zero (default) follows `renderOrder`.
         * @deprecated Use `renderOrder`. Kept for source compatibility; a non-zero value
         * still applies exactly as before.
         */
        set triggerRenderOrder(value) {
            if (value === undefined)
                return;
            this._triggerRenderOrder = value;
            this.applyTriggerRenderOrder();
        }
        get drawerRenderOrder() {
            return this._drawerRenderOrder;
        }
        /**
         * Render order for the drawer half: background, item elements and their
         * ElementContent labels, pool buttons and their content, and the ScrollWindow's
         * edge fade. Zero (default) follows
         * `renderOrder`, so the drawer sorts by hierarchy with the rest of the widget.
         *
         * A non-zero value is the popup escape hatch: it lifts the drawer out of the
         * governing Canvas bucket so it draws over the Dropdown's later siblings — and
         * over anything else at a lower order, including an ancestor Frame's chrome and
         * edge fades. Set it only when the open drawer must cover siblings.
         */
        set drawerRenderOrder(value) {
            if (value === undefined)
                return;
            this._drawerRenderOrder = value;
            this.applyDrawerRenderOrder();
        }
        get effectiveTriggerRenderOrder() {
            return this._triggerRenderOrder !== 0 ? this._triggerRenderOrder : this._renderOrder;
        }
        get effectiveDrawerRenderOrder() {
            return this._drawerRenderOrder !== 0 ? this._drawerRenderOrder : this._renderOrder;
        }
        applyTriggerRenderOrder() {
            const order = this.effectiveTriggerRenderOrder;
            if (this.triggerButton && !isNull(this.triggerButton)) {
                this.triggerButton.renderOrder = order;
                // triggerContent is only ever assigned by generateTriggerButton; a CUSTOM trigger's label is a
                // developer-owned ElementContent on the button's object that nothing here points at. Look it up on
                // the object, as for items — for the generated trigger this finds the component triggerContent
                // already holds, so the write is redundant, not wrong.
                this.applyContentRenderOrder(this.triggerButton.sceneObject, order);
            }
            if (this.triggerBgObject && !isNull(this.triggerBgObject)) {
                const rect = this.triggerBgObject.getComponent(RoundedRectangle_1.RoundedRectangle.getTypeName());
                if (rect)
                    rect.renderOrder = order;
            }
        }
        applyDrawerRenderOrder() {
            const order = this.effectiveDrawerRenderOrder;
            if (this.bgRect && !isNull(this.bgRect))
                this.bgRect.renderOrder = order;
            for (const item of this.items) {
                this.applyItemRenderOrder(item, order);
            }
            for (let i = 0; i < this.poolButtons.length; i++) {
                this.poolButtons[i].renderOrder = order;
                this.poolContents[i].renderOrder = order;
            }
            // The edge fade travels with the drawer. ScrollWindow pins its fade to 0
            // under a governing Canvas, which a banded drawer would otherwise draw over;
            // zero hands the decision back to ScrollWindow.
            if (this.scrollWindow && !isNull(this.scrollWindow))
                this.scrollWindow.renderOrder = order;
        }
        // An unpool item is a developer-owned VisualElement, usually a Button with an
        // ElementContent label on the same SceneObject. VisualElement.renderOrder does
        // not reach a companion content — every host in the kit bands its content by
        // hand — and the pool path already bands poolContents. Without this, a band
        // lifts the item body over its own label and the body draws across the text.
        // Same category of write as item.element.renderOrder: an order, not ownership.
        applyItemRenderOrder(item, order) {
            const element = item.element;
            if (!element || isNull(element))
                return;
            element.renderOrder = order;
            this.applyContentRenderOrder(element.sceneObject, order);
        }
        // Bands the ElementContent mounted on `sceneObject`, if there is one. Shared by the custom trigger and
        // the unpool items: both are developer-owned VisualElements whose labels the Dropdown never created, and
        // VisualElement.renderOrder does not reach a companion content.
        applyContentRenderOrder(sceneObject, order) {
            const content = sceneObject.getComponent(ElementContent_1.ElementContent.getTypeName());
            if (content && !isNull(content))
                content.renderOrder = order;
        }
        /**
         * Re-resolves the governing Canvas after a reparent or an ancestor Canvas change
         * (the same protocol as VisualElement; ScrollWindow calls it for subtrees added
         * through addObject). No-op before start.
         *
         * Reconciles on the spot; the UpdateEvent retry in reconcileCanvasBinding() is
         * only the backstop for a binding that failed. The timing matters because of who
         * runs next: the walker, invalidateCanvasBindingsIn() in CanvasController.ts, calls
         * this on the Dropdown first and then descends into the subtree, where every
         * consumer settles synchronously — each Button's CanvasController reconciles, an
         * ElementContent re-caches its content bump, ScrollWindow re-applies its fade
         * order. A Dropdown that INHERITED an ancestor Canvas and was just moved out from
         * under it has none at that moment, so deferring the reconcile to the next frame
         * let the descent run against a Canvas-less hierarchy: every Button minted its own
         * Canvas (for good — a created Canvas stays authoritative), an offset label landed
         * at +1, the fade at 2, and the local Canvas minted a frame later governed none of
         * them. Minting it here, before the descent, keeps the subtree on one Canvas.
         *
         * Still does not forward to descendants: the walker reaches them itself, and an
         * enable cycle reaches them through their own OnEnable handlers. That second path
         * keeps one Canvas only because Lens Studio dispatches this component's OnEnable
         * before its descendants' — measured on LS 5.24 by ComponentCanvasSortingTest's
         * move-out (enable) case, not derivable from the code here; a Button whose handler
         * ran first would mint a permanent Canvas, the walker failure over again. Subtrees
         * that arrive from outside — appended items — are re-resolved at their reparent
         * site.
         */
        invalidateCanvasBinding() {
            if (!this.canvasController)
                return;
            this.canvasController.invalidate();
            this.canvasBindingDirty = true;
            // Contained, not rethrown: this may be running inside the walker's descent or
            // an OnEnable dispatch, and one failed binding must not abort either.
            this.reconcileCanvasBinding(false);
        }
        /**
         * Settles an armed binding. The UpdateEvent calls it with `rethrow` on, so a
         * failure surfaces in the LS log; invalidateCanvasBinding() calls it with
         * `rethrow` off. Either way the flag stays armed on failure and the next frame
         * retries.
         */
        reconcileCanvasBinding(rethrow = true) {
            if (!this.canvasBindingDirty)
                return;
            // The flag is cleared only after a successful call: CanvasController.reconcile()
            // re-arms its own dirty bit when the binding fails, so keeping ours armed lets
            // the next frame retry instead of stranding a dirty controller until the next
            // invalidate(). Nothing in reconcile() calls back into this component, so no
            // re-entrant invalidation can be lost by clearing late. Calendar/NumberPicker
            // instead clear first and re-arm in their own catch, because their batched
            // flush runs other work between the clear and the reconcile.
            try {
                this.canvasController?.reconcile();
            }
            catch (error) {
                if (rethrow)
                    throw error;
                return;
            }
            this.canvasBindingDirty = false;
        }
        /**
         * Hygiene rect for the sorting-only Canvas: the trigger footprint plus the
         * drawer's full extent. Hierarchy sorting never reads it (no ScreenTransform
         * lays out under a UIKit component), so it tracks the discrete relayout points,
         * not the drawer animation.
         */
        get canvasSize() {
            const triggerSize = this.triggerButton && !isNull(this.triggerButton) ? this.triggerButton.size : this._triggerButtonSize;
            const triggerWidth = this._hideTrigger ? 0 : triggerSize.x + this._triggerPadding.x * 2;
            const triggerHeight = this._hideTrigger ? 0 : triggerSize.y + this._triggerPadding.y * 2;
            return new vec2(Math.max(this.effectiveWidth, triggerWidth), triggerHeight + this.bgVisualHeight);
        }
        syncCanvasSize() {
            this.canvasController?.setSize(this.canvasSize);
        }
        get isExpanded() {
            return this._isExpanded;
        }
        /**
         * Y offset a parent should apply when the dropdown is expanded.
         */
        get contentOffset() {
            return this.dirSign * (this.bgFullHeight / 2);
        }
        /**
         * Full height the drawer occupies beyond the trigger button edge when expanded.
         * Use this to reserve space below the trigger in a parent layout.
         */
        get expandedHeight() {
            // A detached drawer starts drawerTopOffset below the origin instead of
            // hanging from the trigger edge (triggerOverlap below the origin).
            const detachExtra = this._drawerTopOffset !== 0 ? this._drawerTopOffset - this.triggerOverlap : 0;
            return detachExtra + this.triggerDropdownGap + this.bgFullHeight;
        }
        /**
         * When true, the Dropdown does not apply self-anchor offset during expansion.
         * Set by parent containers (e.g. ElementGroup) that handle anchor compensation externally.
         */
        get parentHandlesAnchor() {
            return this._parentHandlesAnchor;
        }
        set parentHandlesAnchor(value) {
            if (this._parentHandlesAnchor === value)
                return;
            this._parentHandlesAnchor = value;
            if (!this.layoutReady || !this._isExpanded)
                return;
            // Reconcile selfAnchorOffset so it doesn't stack with (or get stranded vs.)
            // the parent's offset. Pause any in-flight drawer timeline — it was built
            // against the old flag and would otherwise re-write the offset on the next
            // tick — and invalidate its geometry so the next open rebuilds it; snap
            // the drawer to its expanded state to compensate.
            this.drawerTimeline?.pause();
            this.drawerGeometryKey = "";
            if (!this._hideDrawerBackground) {
                this.bgObject.enabled = true;
                this.bgRect.size = new vec2(this.bgRect.size.x, this.bgVisualHeight);
                this.bgObject.getTransform().setLocalPosition(new vec3(0, this.bgOriginY, BACKGROUND_Z_OFFSET));
            }
            this.scrollWindowWrapper.enabled = true;
            this.scrollVisibilityDirty = true;
            const targetOffset = value ? 0 : this.computeSelfAnchorOffset(this.expandedHeight);
            const delta = targetOffset - this.selfAnchorOffset;
            if (delta === 0)
                return;
            this.selfAnchorOffset = targetOffset;
            const pos = this.sceneObject.getTransform().getLocalPosition();
            this.sceneObject.getTransform().setLocalPosition(new vec3(pos.x, pos.y + delta, pos.z));
        }
        /**
         * When true, the drawer background is never shown.
         * Used by parent containers (e.g. ElementGroup) that manage backgrounds externally.
         */
        set hideDrawerBackground(value) {
            this._hideDrawerBackground = value;
            if (value && this.bgObject)
                this.bgObject.enabled = false;
        }
        get hideDrawerBackground() {
            return this._hideDrawerBackground;
        }
        /**
         * Extra height added to the drawer background on the side AWAY from the trigger
         * (i.e. below the drawer when expanding down, above when expanding up). Used by
         * parent containers (e.g. ElementGroup) to bridge the drawer background visually
         * into a sibling row. Default 0.
         */
        get drawerBackgroundExtension() {
            return this._drawerBackgroundExtension;
        }
        set drawerBackgroundExtension(value) {
            if (this._drawerBackgroundExtension === value)
                return;
            this._drawerBackgroundExtension = value;
            if (this.layoutReady)
                this.recalculateDrawerLayout();
        }
        /**
         * Resizes the trigger button at runtime.
         * Unlike `triggerButtonSize` (init-only), this works after the Dropdown has started.
         * Disables autoResize on the trigger content to prevent the size from being
         * overridden when content changes (e.g. chevron icon swap on expand/collapse).
         */
        resizeTriggerButton(width, height) {
            if (this.triggerButton) {
                this.triggerButton.size = new vec3(width, height, 1);
            }
            if (this.triggerContent) {
                this.triggerContent.autoResize = false;
            }
            this._triggerButtonSize = new vec2(width, height);
        }
        /**
         * The actual rendered drawer width. When `overrideWidth` is true, this is
         * `width`; otherwise it follows the trigger button width. Exposed so a
         * surrounding container (e.g. ElementGroup) can size its own drawer
         * background to match.
         */
        get effectiveWidth() {
            return this._overrideWidth ? this._width : this.triggerWidth;
        }
        get triggerDropdownGap() {
            if (this._hideTrigger)
                return 0;
            return this._hasTriggerBackground ? this._itemSpacing : 0;
        }
        /** Half-trigger height used to extend the background up over the trigger. Zero when hidden. */
        get triggerOverlap() {
            if (this._hideTrigger)
                return 0;
            return (this.triggerButton?.size.y ?? this._triggerButtonSize.y) / 2;
        }
        /**
         * Overlap actually applied to drawer geometry: a detached drawer
         * (drawerTopOffset != 0) drops it — extending the background up over the
         * trigger only makes sense while the drawer hangs from the trigger.
         */
        get effectiveTriggerOverlap() {
            return this._drawerTopOffset !== 0 ? 0 : this.triggerOverlap;
        }
        /** Returns 1 for expand-up, -1 for expand-down. */
        get dirSign() {
            return this._expandUp ? 1 : -1;
        }
        /**
         * Computes the SceneObject Y offset needed to keep the anchor edge fixed
         * when the drawer is fully expanded to `height`.
         */
        computeSelfAnchorOffset(height) {
            const anchor = this._expandAnchor;
            if (anchor === "Top")
                return -Math.max(0, this.dirSign) * height;
            if (anchor === "Bottom")
                return Math.max(0, -this.dirSign) * height;
            if (anchor === "Center")
                return (-this.dirSign * height) / 2;
            return 0;
        }
        get onExpandedChanged() {
            return (this._onExpandedChanged ??= this.onExpandedChangedEvent.publicApi());
        }
        /**
         * Fires when the drawer has fully collapsed — end of the close animation, or immediately for an
         * instant collapse. A parent hosting the drawer should release/reparent it here (not on the
         * synchronous `onExpandedChanged(false)`) so the close plays while the drawer is still hosted.
         */
        get onCollapsed() {
            return (this._onCollapsed ??= this.onCollapsedEvent.publicApi());
        }
        get onItemTapped() {
            return (this._onItemTapped ??= this.onItemTappedEvent.publicApi());
        }
        get onSelectionChanged() {
            return (this._onSelectionChanged ??= this.onSelectionChangedEvent.publicApi());
        }
        onAwake() {
            this._isExpanded = this._startExpanded;
            this.createEvent("OnStartEvent").bind(() => {
                this.initialize();
            });
            this.createEvent("OnDestroyEvent").bind(() => this.destroy());
            // Canvas binding: OnEnable is where a reparented Dropdown re-resolves its
            // governing Canvas (reparenting fires no event of its own). The resolve runs
            // inside invalidateCanvasBinding() itself; the UpdateEvent only retries a
            // binding that failed.
            this.createEvent("OnEnableEvent").bind(() => this.invalidateCanvasBinding());
            this.createEvent("UpdateEvent").bind(() => this.reconcileCanvasBinding());
            // Re-apply collider clipping when dirty (scroll, expand, or ScrollWindow hover re-enabling colliders)
            this.createEvent("LateUpdateEvent").bind(() => {
                if (this.layoutReady && !this.displayReady) {
                    this.flexLayout.forceLayout();
                    this.displayReady = true;
                }
                // While the drawer timeline runs, item labels created late (see
                // itemFadeTargetsGrew) must adopt the in-flight alpha rather than pop in
                // at their authored value.
                if (this.drawerTimeline !== null && this.drawerTimeline.isPlaying) {
                    let grew = false;
                    for (let i = 0; i < this.stagerOwnedSlots.length; i++) {
                        if (this.itemFadeTargetsGrew(this.stagerOwnedSlots[i]))
                            grew = true;
                    }
                    if (grew)
                        this.drawerTimeline.reapply();
                }
                if (this.scrollVisibilityDirty && this._isExpanded && this.layoutReady) {
                    this.scrollVisibilityDirty = false;
                    if (this.poolMode) {
                        this.updatePoolFadeAlphas();
                    }
                    else {
                        this.updateScrollVisibility();
                    }
                }
            });
        }
        initialize() {
            // Invariant 1: the draw-order Canvas exists before any owned renderable, so
            // the trigger Button, the pool Buttons and every item element resolve it as
            // their governing Canvas and mint none of their own.
            this.canvasController ??= new CanvasController_1.CanvasController(this.sceneObject);
            this.canvasController.ensure(this.canvasSize);
            if (!this._hideTrigger) {
                if (this._customTrigger) {
                    this.triggerButton = this._topButton ?? null;
                }
                else {
                    this.generateTriggerButton();
                }
                if (this.triggerButton) {
                    this.triggerWidth = this.triggerButton.size.x;
                    this.unsubscribes.push(this.triggerButton.onTriggerUp.add(() => {
                        if (this.getItemCount() === 0) {
                            // Nothing to show — undo the IK toggle so the button doesn't stay pressed
                            this.triggerButton.isOn = false;
                            return;
                        }
                        this.toggle();
                    }));
                    this.unsubscribes.push(this.triggerButton.onSizeChanged.add((newSize) => {
                        if (newSize.x !== this.triggerWidth) {
                            this.triggerWidth = newSize.x;
                            this.updateDrawerWidth();
                        }
                    }));
                }
                // Swap chevron icon and toggle state on expand/collapse (default trigger only)
                if (this.triggerContent) {
                    this.unsubscribes.push(this.onExpandedChanged.add((expanded) => {
                        this.triggerContent.trailingIcon = expanded ? CHEVRON_UP : CHEVRON_DOWN;
                        if (this.triggerButton)
                            this.triggerButton.isOn = expanded;
                    }));
                }
            }
            this.createTriggerBackground();
            this.createDrawer();
            this.collectDropdownItems();
            // The two creation sites above read the effective order as they build, which covers the
            // generated trigger and the trigger background. A CUSTOM trigger is only adopted by
            // reference, so nothing has applied the order to it: the renderOrder setter ran before
            // start, while triggerButton was still null. Guarded so the "never write 0 at init" rule
            // holds — a developer-owned trigger keeps its own order unless a band is actually set.
            if (this.effectiveTriggerRenderOrder !== 0) {
                this.applyTriggerRenderOrder();
            }
        }
        /**
         * Creates the trigger background SceneObject + RoundedRectangle when the
         * relevant flags allow it. No-op if any precondition is missing or if the
         * background already exists. Called from `initialize()` and from the
         * `hasTriggerBackground` setter when toggled true post-start.
         */
        createTriggerBackground() {
            if (this.triggerBgObject && !isNull(this.triggerBgObject))
                return;
            if (this._hideTrigger || !this._hasTriggerBackground || !this._showTriggerBackground || !this.triggerButton)
                return;
            this.triggerBgObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)("DropdownTriggerBackground", this.sceneObject);
            const triggerBgRect = this.triggerBgObject.createComponent(RoundedRectangle_1.RoundedRectangle.getTypeName());
            triggerBgRect.size = new vec2(this.triggerButton.size.x + this._triggerPadding.x * 2, this.triggerButton.size.y + this._triggerPadding.y * 2);
            triggerBgRect.cornerRadius = CORNER_RADIUS;
            triggerBgRect.backgroundColor = TRIGGER_BACKGROUND_COLOR;
            const triggerOrder = this.effectiveTriggerRenderOrder;
            if (triggerOrder !== 0)
                triggerBgRect.renderOrder = triggerOrder;
            this.triggerBgObject.getTransform().setLocalPosition(new vec3(0, 0, TRIGGER_BG_Z_OFFSET));
        }
        generateTriggerButton() {
            const buttonObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)("DropdownTriggerButton", this.sceneObject);
            // Create Button component and set System3 style before initialization.
            const button = buttonObject.createComponent(Button_1.Button.getTypeName());
            button.setTheme("System 3.0", this._topButtonStyle);
            button._size = new vec3(this._triggerButtonSize.x, this._triggerButtonSize.y, 1);
            // Use ElementContent for label display (text + chevron icon)
            // Scale chevron icon proportionally to text size
            const chevronSize = CHEVRON_BASE_SIZE * (this._triggerTextSize / CHEVRON_BASE_TEXT_SIZE);
            this.triggerContent = (0, ElementContentFactory_1.addContentToElement)(buttonObject, {
                text: this._triggerLabel,
                textAlignment: this._triggerContentAlignment,
                trailingIcon: this._isExpanded ? CHEVRON_UP : CHEVRON_DOWN,
                autoResize: this._triggerAutoResize,
                textSize: this._triggerTextSize
            });
            this.triggerContent._trailingIconSize = chevronSize;
            this.triggerContent.paddingLeft = this._triggerContentPadding.x;
            this.triggerContent.paddingRight = this._triggerContentPadding.x;
            this.triggerContent.paddingTop = this._triggerContentPadding.y;
            this.triggerContent.paddingBottom = this._triggerContentPadding.y;
            button.setIsToggleable(true);
            button.initialize();
            button.isOn = this._isExpanded;
            const triggerOrder = this.effectiveTriggerRenderOrder;
            if (triggerOrder !== 0) {
                button.renderOrder = triggerOrder;
                this.triggerContent.renderOrder = triggerOrder;
            }
            this.triggerButton = button;
            this.generatedTriggerObject = buttonObject;
        }
        /** Scans direct children for DropdownItem markers and auto-appends them sorted by order. */
        collectDropdownItems() {
            const found = [];
            const childCount = this.sceneObject.getChildrenCount();
            for (let i = 0; i < childCount; i++) {
                const child = this.sceneObject.getChild(i);
                const item = child.getComponent(DropdownItem_1.DropdownItem.getTypeName());
                if (item) {
                    found.push({ order: item.order, item });
                }
            }
            found.sort((a, b) => a.order - b.order);
            for (const entry of found) {
                entry.item.sceneObject.getTransform().setLocalPosition(vec3.zero());
                entry.item.sceneObject.getTransform().setLocalScale(vec3.one());
                this.appendItem(entry.item);
            }
        }
        createDrawer() {
            const drawerWidth = this.effectiveWidth - (this._hasTriggerBackground ? 0 : this._dropdownPadding.x); // If no background, shrink width to hide overflow outside trigger bounds
            // Background (starts disabled — collapsed). Created before the scroll wrapper
            // so hierarchy sorting draws it under the items. It is the panel's own base
            // surface, not an intermediate fill: it owns occlusion for the drawer and the
            // items sit 0.2 in front of it, so it keeps writing depth (CollapsedSquircle:
            // opaque, depth write on) even though every item is developer-supplied. The
            // one thing that rejects is item content extruding backward past the panel
            // plane, which nothing in the kit does.
            this.bgObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)("DropdownBackground", this.sceneObject);
            this.bgRect = this.bgObject.createComponent(RoundedRectangle_1.RoundedRectangle.getTypeName());
            this.bgRect.size = new vec2(drawerWidth, 0);
            this.bgRect.cornerRadius = CORNER_RADIUS;
            this.bgRect.backgroundColor = BACKGROUND_COLOR;
            this.bgRect.renderOrder = this.effectiveDrawerRenderOrder;
            this.bgObject.enabled = false;
            // ScrollWindow wrapper (for enable/disable during animation)
            // Starts enabled so ScrollWindow and FlexLayout can initialize;
            // collapsed state is set after FlexLayout.onInitialized fires
            this.scrollWindowWrapper = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)("DropdownScrollWrapper", this.sceneObject);
            // ScrollWindow
            this.scrollWindowObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)("DropdownScroll", this.scrollWindowWrapper);
            this.scrollWindow = this.scrollWindowObject.createComponent(ScrollWindow_1.ScrollWindow.getTypeName());
            this.scrollWindow.vertical = true;
            this.scrollWindow.horizontal = false;
            // A pre-set drawer band reaches the edge fade too (see applyDrawerRenderOrder).
            const drawerOrder = this.effectiveDrawerRenderOrder;
            if (drawerOrder !== 0)
                this.scrollWindow.renderOrder = drawerOrder;
            // ScrollWindow content root — ScrollWindow manages this object's position for scrolling.
            // layoutObject is a child we translate independently for pool-mode virtual positioning.
            this.scrollContentRoot = global.scene.createSceneObject("DropdownScrollContent");
            // addObject() reparents it under the ScrollWindow; copy the host layer first —
            // a created object lands on the default layer regardless of parent.
            this.scrollContentRoot.layer = this.sceneObject.layer;
            this.scrollWindow.addObject(this.scrollContentRoot);
            this.createFlexContainer(this.scrollContentRoot, {
                direction: FlexTypes_1.FlexDirection.Column,
                alignItems: FlexTypes_1.FlexAlign.Stretch,
                width: drawerWidth,
                height: -1,
                rowGap: this._itemSpacing,
                paddingLeft: this._dropdownPadding.x,
                paddingRight: this._dropdownPadding.x,
                autoDiscoverItems: true
            });
            this.layoutObject.layer = this.sceneObject.layer;
            // Top-align the content block (default is Center): its top packs at the
            // layout origin so it can be pinned to the window top independent of
            // content size — the top-left scroll frame's re-anchor. Appends then
            // extend past the end without moving existing items.
            this.flexLayout.verticalAlignment = FlexTypes_1.FlexContentVerticalAlignment.Top;
            this.flexLayout.onInitialized.add(() => {
                this.flexLayoutInitialized = true;
                if (this.pendingDataItems !== null) {
                    const pending = this.pendingDataItems;
                    this.pendingDataItems = null;
                    this.dataItems = pending;
                    this.applyPoolData();
                }
                else if (this.pendingItems.length > 0) {
                    const pending = this.pendingItems;
                    this.pendingItems = [];
                    for (const pendingItem of pending) {
                        this.addItemInternal(pendingItem);
                    }
                }
                else {
                    // No items at all — disable scroll wrapper to prevent its interactable
                    // from overlapping the trigger button and causing hover flicker
                    this.scrollWindowWrapper.enabled = false;
                }
            });
            // Subscribe to scroll position for fade / pool rebalance
            this.unsubscribes.push(this.scrollWindow.onScrollPositionUpdated.add(() => {
                if (this.poolMode) {
                    this.rebalancePool();
                }
                this.scrollVisibilityDirty = true;
            }));
            // Track active scroll drag to defer pool mutations (prevents jumps)
            this.unsubscribes.push(this.scrollWindow.onScrollDrag.add(() => {
                this.userScrolling = true;
                this.scheduleScrollIdle();
            }));
        }
        scheduleScrollIdle() {
            this.scrollIdleCounter++;
            const myCounter = this.scrollIdleCounter;
            (0, FunctionTimingUtils_1.setTimeout)(() => {
                if (myCounter === this.scrollIdleCounter) {
                    this.scrollIdleCounter = 0;
                    this.userScrolling = false;
                    if (this.poolMetricsDirty) {
                        this.poolMetricsDirty = false;
                        this.updatePoolMetrics();
                    }
                }
            }, 500);
        }
        updateDrawerWidth() {
            const drawerWidth = this.effectiveWidth - (this._hasTriggerBackground ? 0 : this._dropdownPadding.x);
            this.bgRect.size = new vec2(drawerWidth, this.bgRect.size.y);
            this.flexLayout.width = drawerWidth;
            this.scrollWindow.windowSize = new vec2(this.effectiveWidth, this.scrollWindow.windowSize.y);
            this.scrollWindow.scrollDimensions = new vec2(this.effectiveWidth, this.scrollWindow.scrollDimensions.y);
            if (this.triggerBgObject && this.triggerButton) {
                const triggerBgRect = this.triggerBgObject.getComponent(RoundedRectangle_1.RoundedRectangle.getTypeName());
                if (triggerBgRect) {
                    triggerBgRect.size = new vec2(this.triggerButton.size.x + this._triggerPadding.x * 2, this.triggerButton.size.y + this._triggerPadding.y * 2);
                }
            }
            this.syncCanvasSize();
        }
        /**
         * Recalculates background and scroll wrapper positions from current metrics.
         * Called after properties like expandUp, dropdownPadding, or maxVisibleItems change at runtime.
         */
        recalculateDrawerLayout() {
            this.bgFullHeight = this.windowHeight + this._dropdownPadding.y * 2;
            const overlap = this.effectiveTriggerOverlap;
            this.scrollOriginY =
                this.dirSign * (this._drawerTopOffset + overlap + this.triggerDropdownGap + this.bgFullHeight / 2);
            this.scrollWindowWrapper.getTransform().setLocalPosition(new vec3(0, this.scrollOriginY, 0));
            this.bgVisualHeight = overlap + this.triggerDropdownGap + this.bgFullHeight + this._drawerBackgroundExtension;
            this.bgOriginY = this.dirSign * (this._drawerTopOffset + this.bgVisualHeight / 2);
            this.bgObject.getTransform().setLocalPosition(new vec3(0, this.bgOriginY, BACKGROUND_Z_OFFSET));
            if (this._isExpanded) {
                this.bgRect.size = new vec2(this.bgRect.size.x, this.bgVisualHeight);
            }
            this.syncCanvasSize();
        }
        onFlexLayoutComplete(result) {
            if (this.poolMode)
                return; // Pool mode manages its own layout metrics
            if (result.items.length === 0) {
                // No items — hide the drawer background and scroll content
                this.bgObject.enabled = false;
                this.scrollWindowWrapper.enabled = false;
                if (this._isExpanded)
                    this.collapse();
                return;
            }
            const n = Math.min(this._maxVisibleItems, result.items.length);
            const lastVisible = result.items[n - 1];
            this.windowHeight = lastVisible.y + lastVisible.height - result.items[0].y;
            this.contentHeight = result.containerHeight;
            // Compute background dimensions
            this.bgFullHeight = this.windowHeight + this._dropdownPadding.y * 2;
            const overlap = this.effectiveTriggerOverlap;
            // Scroll window: below trigger (down) or above trigger (up)
            this.scrollOriginY =
                this.dirSign * (this._drawerTopOffset + overlap + this.triggerDropdownGap + this.bgFullHeight / 2);
            this.scrollWindowWrapper.getTransform().setLocalPosition(new vec3(0, this.scrollOriginY, 0));
            this.scrollWindowObject.getTransform().setLocalPosition(new vec3(0, 0, 0));
            // Background: extends from trigger center in the expand direction (or from origin when hidden)
            this.bgVisualHeight = overlap + this.triggerDropdownGap + this.bgFullHeight + this._drawerBackgroundExtension;
            this.bgOriginY = this.dirSign * (this._drawerTopOffset + this.bgVisualHeight / 2);
            this.bgObject.getTransform().setLocalPosition(new vec3(0, this.bgOriginY, BACKGROUND_Z_OFFSET));
            // Update scroll window dimensions
            this.scrollWindow.windowSize = new vec2(this.effectiveWidth, this.windowHeight);
            this.scrollWindow.scrollDimensions = new vec2(this.effectiveWidth, this.contentHeight);
            this.syncCanvasSize();
            // Pin the Top-aligned content block's top to the window top: the
            // top-left-anchored scroller shows the ±windowHeight/2 band at P = 0.
            // Re-applied here because windowHeight changes with the item count.
            this.scrollContentRoot.getTransform().setLocalPosition(new vec3(0, this.windowHeight / 2, 0));
            // Disable scrolling when all items fit within the visible window
            const scrollable = result.items.length > this._maxVisibleItems;
            this.scrollWindow.vertical = scrollable;
            this.scrollWindow.horizontal = false;
            // Item center positions as unsigned distances from the content TOP
            // (downward-positive) for scroll fade — append-stable, and paired with
            // the identity viewportY = windowHeight/2 - dist + scrollY everywhere.
            const itemCount = result.items.length;
            if (this.itemContentPositions.length !== itemCount) {
                this.itemContentPositions.length = itemCount;
                this.itemHeights.length = itemCount;
            }
            for (let i = 0; i < itemCount; i++) {
                this.itemContentPositions[i] = result.items[i].y + result.items[i].height / 2;
                this.itemHeights[i] = result.items[i].height;
            }
            // Compute fade zone from average item height
            const avgItemHeight = this.contentHeight / result.items.length;
            this.fadeZone = avgItemHeight * FADE_ZONE_FACTOR;
            if (!this.layoutReady) {
                // First layout — scroll to top and set initial expand/collapse state.
                // Content top IS position 0 in the top-left-anchored frame.
                this.layoutReady = true;
                this.scrollWindow.scrollPosition = new vec2(0, 0);
                if (this._isExpanded) {
                    // Fire event so parent containers (e.g. ElementGroup) can sync in parallel with the drawer animation.
                    this.onExpandedChangedEvent.invoke(true);
                    this.animateDrawer(true);
                }
                else {
                    this.scrollWindowWrapper.enabled = false;
                }
            }
            else {
                // Subsequent layout (items added/removed) — restore scroll anchor and update background
                const maxScroll = Math.max(0, this.contentHeight - this.windowHeight);
                if (this.pendingScrollAnchor) {
                    const anchor = this.pendingScrollAnchor;
                    this.pendingScrollAnchor = null;
                    const newIndex = this.items.indexOf(anchor.item);
                    if (newIndex >= 0 && newIndex < this.itemContentPositions.length) {
                        // viewportY = windowHeight/2 - dist + scrollY, solved for scrollY.
                        const newScrollY = this.itemContentPositions[newIndex] + anchor.viewportY - this.windowHeight / 2;
                        this.scrollWindow.scrollPosition = new vec2(0, Math.max(0, Math.min(maxScroll, newScrollY)));
                    }
                }
                else {
                    // No anchor — just clamp scroll if content shrunk past current position
                    // (the [0, maxScroll] range is one-sided in the top-left frame).
                    const currentY = this.scrollWindow.scrollPosition.y;
                    if (currentY < 0 || currentY > maxScroll) {
                        this.scrollWindow.scrollPosition = new vec2(0, Math.max(0, Math.min(maxScroll, currentY)));
                    }
                }
                if (this._isExpanded) {
                    this.bgObject.enabled = true;
                    this.scrollWindowWrapper.enabled = true;
                    this.bgRect.size = new vec2(this.bgRect.size.x, this.bgVisualHeight);
                }
                else {
                    this.scrollWindowWrapper.enabled = false;
                }
                this.scrollVisibilityDirty = true;
            }
        }
        // --- Toggle Group Management ---
        /**
         * Set an external ToggleGroup to delegate selection management.
         * When set, the Dropdown auto-registers/deregisters item buttons.
         * Takes priority over selectionMode.
         */
        set toggleGroup(tg) {
            // External toggle group is not supported in pool mode — use selectionMode instead
            if (this.poolMode)
                return;
            // Deregister all items from old toggle group
            if (this._externalToggleGroup) {
                for (const item of this.items) {
                    const toggleable = item.toggleable;
                    if (toggleable)
                        this._externalToggleGroup.deregisterToggleable(toggleable);
                }
                if (this.externalToggleGroupUnsub) {
                    this.externalToggleGroupUnsub();
                    this.externalToggleGroupUnsub = null;
                }
            }
            this._externalToggleGroup = tg;
            // Register all existing items with new toggle group
            if (tg) {
                for (const item of this.items) {
                    const toggleable = item.toggleable;
                    if (!toggleable)
                        continue;
                    if (toggleable.setIsToggleable)
                        toggleable.setIsToggleable(true);
                    toggleable.initialize();
                    tg.registerToggleable(toggleable);
                }
                // Bridge onToggleSelected → onSelectionChanged
                this.externalToggleGroupUnsub = tg.onToggleSelected.add(() => {
                    this.selectedSet.clear();
                    for (const item of this.items) {
                        if (item.toggleable && item.toggleable.isOn) {
                            this.selectedSet.add(item);
                        }
                    }
                    this.onSelectionChangedEvent.invoke(this.getSelectedItems());
                });
            }
        }
        get toggleGroup() {
            return this._externalToggleGroup;
        }
        get hasSelectionManagement() {
            return this._externalToggleGroup !== null || this._selectionMode !== "none";
        }
        get usesInternalSelection() {
            return this._externalToggleGroup === null && this._selectionMode !== "none";
        }
        handleToggleFinished(item) {
            if (this._selectionMode === "none")
                return;
            const toggleable = item.toggleable;
            if (!toggleable)
                return;
            if (toggleable.isOn) {
                if (this._selectionMode === "single") {
                    for (const selected of this.selectedSet) {
                        if (selected !== item && selected.toggleable) {
                            selected.toggleable.isOn = false;
                        }
                    }
                    this.selectedSet.clear();
                }
                this.selectedSet.add(item);
            }
            else {
                if (!this._allowEmptySelection && this.selectedSet.size <= 1 && this.selectedSet.has(item)) {
                    toggleable.isOn = true;
                    return;
                }
                this.selectedSet.delete(item);
            }
            this.onSelectionChangedEvent.invoke(this.getSelectedItems());
        }
        /**
         * Returns the currently selected DropdownItems (unpool mode only).
         *
         * **Pool mode:** Always returns an empty array — use `getSelectedIndices()` instead.
         */
        getSelectedItems() {
            if (this.poolMode)
                return [];
            return Array.from(this.selectedSet);
        }
        selectItem(item) {
            if (!this.hasSelectionManagement)
                return;
            if (this.items.indexOf(item) < 0)
                return;
            const toggleable = item.toggleable;
            if (!toggleable || toggleable.isOn)
                return;
            toggleable.toggle(true);
        }
        deselectItem(item) {
            if (!this.hasSelectionManagement)
                return;
            if (this.items.indexOf(item) < 0)
                return;
            const toggleable = item.toggleable;
            if (!toggleable || !toggleable.isOn)
                return;
            toggleable.toggle(false);
        }
        clearSelection() {
            if (!this.hasSelectionManagement)
                return;
            if (!this._allowEmptySelection)
                return;
            if (this.poolMode) {
                for (let i = 0; i < this.poolButtons.length; i++) {
                    const dataIdx = this.poolVisibleStart + i;
                    if (this.selectedIndices.has(dataIdx)) {
                        this.poolButtons[i].isOn = false;
                    }
                }
                this.selectedIndices.clear();
            }
            else {
                for (const selected of this.selectedSet) {
                    if (selected.toggleable)
                        selected.toggleable.isOn = false;
                }
                this.selectedSet.clear();
            }
            this.onSelectionChangedEvent.invoke([]);
        }
        // --- Item Management ---
        /**
         * Saves a scroll anchor before a mutation so onLayoutUpdated can restore
         * the visible items to their current visual position after layout recalculates.
         */
        saveScrollAnchor(excludeIndex = -1) {
            if (!this.layoutReady || this.items.length === 0 || this.itemContentPositions.length === 0)
                return;
            const scrollY = this.scrollWindow.scrollPosition.y;
            for (let i = 0; i < this.items.length; i++) {
                if (i === excludeIndex)
                    continue;
                const contentY = this.itemContentPositions[i];
                if (contentY === undefined)
                    continue;
                // contentY is a top-distance: viewportY = windowHeight/2 - dist + scrollY.
                const viewportY = this.windowHeight / 2 - contentY + scrollY;
                if (viewportY >= -this.windowHeight / 2 && viewportY <= this.windowHeight / 2) {
                    this.pendingScrollAnchor = { item: this.items[i], viewportY };
                    return;
                }
            }
        }
        /** Replace all items with the given DropdownItems. Switches to unpool mode if needed. */
        setItems(items) {
            // A queued setItems() supersedes any pre-init setData() call.
            this.pendingDataItems = null;
            this.displayReady = false;
            // Clear pool state if switching from pool mode
            if (this.poolMode) {
                // Remove pool FlexItems from layout and destroy pool button SceneObjects
                if (this.poolFlexItems.length > 0)
                    this.flexLayout.removeItems(this.poolFlexItems.slice(0, this.poolActiveCount));
                for (const unsub of this.poolUnsubscribes)
                    unsub();
                this.poolUnsubscribes = [];
                for (const btn of this.poolButtons)
                    btn.sceneObject.destroy();
                this.poolButtons = [];
                this.poolFlexItems = [];
                this.poolContents = [];
                this.poolActiveCount = 0;
                this.poolAlphaCache = [];
                this.dataItems = [];
                this.selectedIndices.clear();
                this.poolMode = false;
                this.layoutObject.getTransform().setLocalPosition(vec3.zero());
                this.flexLayout.height = -1; // Restore auto height for unpool mode
            }
            // Intentionally replaces any queued pending items — a second setItems() before
            // FlexLayout init semantically supersedes the first batch.
            this.pendingItems = [];
            this.clearAllItems();
            for (const item of items) {
                if (!this.flexLayoutInitialized) {
                    this.pendingItems.push(item);
                }
                else {
                    this.addItemInternal(item);
                }
            }
        }
        /** Append a single DropdownItem to the end. */
        appendItem(item) {
            this.saveScrollAnchor();
            if (!this.flexLayoutInitialized) {
                this.pendingItems.push(item);
            }
            else {
                this.addItemInternal(item);
            }
        }
        /** Insert a DropdownItem at the given index. */
        insertItem(item, index) {
            this.saveScrollAnchor();
            if (!this.flexLayoutInitialized) {
                const clamped = Math.max(0, Math.min(this.pendingItems.length, index));
                this.pendingItems.splice(clamped, 0, item);
            }
            else {
                const clamped = Math.max(0, Math.min(this.items.length, index));
                this.insertItemInternal(item, clamped);
            }
        }
        /** Remove the item at the given index. The item's SceneObject is destroyed. */
        removeItemAt(index) {
            if (!this.flexLayoutInitialized) {
                if (index < 0 || index >= this.pendingItems.length)
                    return;
                this.pendingItems.splice(index, 1);
                return;
            }
            if (index < 0 || index >= this.items.length)
                return;
            this.saveScrollAnchor(index);
            this.removeItemAtInternal(index);
        }
        getItemCount() {
            if (this.poolMode)
                return this.dataItems.length;
            return this.flexLayoutInitialized ? this.items.length : this.pendingItems.length;
        }
        addItemInternal(item) {
            const obj = item.sceneObject;
            obj.setParent(this.layoutObject);
            // The item is a developer-owned subtree that may have been built outside any Canvas and cached that
            // (ElementContent's content bump, a nested ScrollWindow's fade order…). It now sits under the Dropdown's
            // Canvas, so re-resolve the whole subtree — the same walk ScrollWindow.addObject does for content it
            // adopts; items never pass through addObject, they land on the layout object directly.
            (0, CanvasController_1.invalidateCanvasBindingsIn)(obj);
            // DropdownItem extends FlexItem, so it IS the layout item — no need to
            // synthesize a sibling plain FlexItem (that double-componented the SO
            // pre-refactor and now collides with auto-discovery).
            if (item.stretchToFill) {
                item.overrideWidth = item.width;
                item.overrideHeight = item.height;
            }
            else {
                this.applyNonStretchLayout(item, item);
            }
            this.flexLayout.addItems([item]);
            this.items.push(item);
            const drawerOrder = this.effectiveDrawerRenderOrder;
            if (drawerOrder !== 0)
                this.applyItemRenderOrder(item, drawerOrder);
            this.wireItemEvents(item);
            this.ensureLayoutCanProcess();
        }
        /**
         * When the dropdown is collapsed, scrollWindowWrapper is disabled, which prevents
         * FlexLayout's LateUpdateEvent from firing on the disabled subtree. Re-enable it
         * so the layout pass can run asynchronously. onFlexLayoutComplete will disable it
         * again once metrics are computed (if still collapsed).
         */
        ensureLayoutCanProcess() {
            if (this.scrollWindowWrapper && !this.scrollWindowWrapper.enabled) {
                this.scrollWindowWrapper.enabled = true;
            }
        }
        insertItemInternal(item, index) {
            const obj = item.sceneObject;
            obj.setParent(this.layoutObject);
            // The item is a developer-owned subtree that may have been built outside any Canvas and cached that
            // (ElementContent's content bump, a nested ScrollWindow's fade order…). It now sits under the Dropdown's
            // Canvas, so re-resolve the whole subtree — the same walk ScrollWindow.addObject does for content it
            // adopts; items never pass through addObject, they land on the layout object directly.
            (0, CanvasController_1.invalidateCanvasBindingsIn)(obj);
            // DropdownItem IS the layout item — no synthetic FlexItem needed.
            if (item.stretchToFill) {
                item.overrideWidth = item.width;
                item.overrideHeight = item.height;
            }
            else {
                this.applyNonStretchLayout(item, item);
            }
            // FlexLayout has no insertItems API — remove all, splice, re-add in order (O(n))
            this.flexLayout.removeItems(this.items);
            this.items.splice(index, 0, item);
            const drawerOrder = this.effectiveDrawerRenderOrder;
            if (drawerOrder !== 0)
                this.applyItemRenderOrder(item, drawerOrder);
            this.wireItemEvents(item, index);
            this.flexLayout.addItems(this.items);
            this.ensureLayoutCanProcess();
        }
        wireItemEvents(item, insertIndex) {
            // Tap event — skip for items without interaction (decorative separators, etc.)
            let unsub = () => { };
            const triggerUp = item.onTriggerUp;
            if (triggerUp) {
                unsub = triggerUp.add(() => {
                    const index = this.items.indexOf(item);
                    this.onItemTappedEvent.invoke({ index, item });
                    if (this._collapseOnSelect)
                        this.collapse();
                });
            }
            // Toggle management
            let toggleUnsub = () => { };
            const toggleable = item.toggleable;
            if (toggleable) {
                if (this._externalToggleGroup) {
                    if (toggleable.setIsToggleable)
                        toggleable.setIsToggleable(true);
                    toggleable.initialize();
                    this._externalToggleGroup.registerToggleable(toggleable);
                }
                else if (this._selectionMode !== "none") {
                    if (toggleable.setIsToggleable)
                        toggleable.setIsToggleable(true);
                    toggleable.initialize();
                    toggleUnsub = toggleable.onFinished.add((explicit) => {
                        if (!explicit)
                            return;
                        this.handleToggleFinished(item);
                    });
                }
            }
            if (insertIndex !== undefined) {
                this.itemUnsubscribes.splice(insertIndex, 0, unsub);
                this.toggleUnsubscribes.splice(insertIndex, 0, toggleUnsub);
                this.itemAlphaCache.splice(insertIndex, 0, 1.0);
            }
            else {
                this.itemUnsubscribes.push(unsub);
                this.toggleUnsubscribes.push(toggleUnsub);
                this.itemAlphaCache.push(1.0);
            }
        }
        removeItemAtInternal(index) {
            const item = this.items[index];
            // Unsubscribe selection listener
            this.itemUnsubscribes[index]();
            this.itemUnsubscribes.splice(index, 1);
            // Toggle cleanup
            this.toggleUnsubscribes[index]();
            this.toggleUnsubscribes.splice(index, 1);
            this.itemAlphaCache.splice(index, 1);
            if (this._externalToggleGroup && item.toggleable) {
                this._externalToggleGroup.deregisterToggleable(item.toggleable);
            }
            const wasSelected = this.selectedSet.has(item);
            this.selectedSet.delete(item);
            // Determine fallback before splicing (indices are still valid).
            // Mixed-content dropdowns may contain non-toggleable items (separators, labels),
            // so find the first toggleable item rather than trusting index 0/1.
            let fallbackItem = null;
            if (wasSelected &&
                this.usesInternalSelection &&
                !this._allowEmptySelection &&
                this.selectedSet.size === 0 &&
                this.items.length > 1) {
                fallbackItem = this.items.find((item, idx) => idx !== index && item.toggleable) ?? null;
            }
            // Splice before firing event so listeners see consistent item count
            this.items.splice(index, 1);
            if (fallbackItem && fallbackItem.toggleable) {
                fallbackItem.toggleable.isOn = true;
                this.selectedSet.add(fallbackItem);
            }
            if (wasSelected && this.hasSelectionManagement) {
                this.onSelectionChangedEvent.invoke(this.getSelectedItems());
            }
            this.fadeTargetCache.delete(item.sceneObject);
            // DropdownItem IS the FlexItem — remove from layout then destroy the SO
            // (which cleans up the DropdownItem along with everything else).
            this.flexLayout.removeItems([item]);
            item.sceneObject.destroy();
        }
        clearAllItems() {
            for (let i = this.items.length - 1; i >= 0; i--) {
                this.removeItemAtInternal(i);
            }
        }
        // --- Pool Mode ---
        /**
         * Replace all items with the given data (pool mode). The Dropdown manages
         * buttons internally via virtual scrolling. Switches from unpool mode if needed.
         * Use `appendData()`, `insertData()`, `removeDataAt()` for incremental updates.
         */
        setData(items) {
            // A queued setData() supersedes any pre-init setItems() call.
            this.pendingItems = [];
            // Clear unpool state if switching modes
            if (!this.poolMode && this.items.length > 0) {
                this.clearAllItems();
            }
            this.poolMode = true;
            this.dataItems = items;
            this.selectedIndices.clear();
            this.displayReady = false;
            if (!this.flexLayoutInitialized) {
                this.pendingDataItems = items;
                return;
            }
            this.applyPoolData();
        }
        /** Append a single data item to the end (pool mode). Preserves scroll position. */
        appendData(item) {
            if (!this.poolMode)
                return;
            this.dataItems.push(item);
            if (!this.flexLayoutInitialized)
                return;
            this.updatePoolMetrics();
        }
        /** Insert a data item at the given index (pool mode). Preserves scroll position. */
        insertData(item, index) {
            if (!this.poolMode)
                return;
            const clamped = Math.max(0, Math.min(this.dataItems.length, index));
            this.dataItems.splice(clamped, 0, item);
            // Shift selected indices at or above the inserted index
            const updated = new Set();
            for (const idx of this.selectedIndices) {
                updated.add(idx >= clamped ? idx + 1 : idx);
            }
            this.selectedIndices = updated;
            if (!this.flexLayoutInitialized)
                return;
            this.updatePoolMetrics();
        }
        /** Remove the data item at the given index (pool mode). Preserves scroll position. */
        removeDataAt(index) {
            if (!this.poolMode)
                return;
            if (index < 0 || index >= this.dataItems.length)
                return;
            this.dataItems.splice(index, 1);
            // Shift selected indices above the removed index
            const updated = new Set();
            for (const idx of this.selectedIndices) {
                if (idx === index)
                    continue;
                updated.add(idx > index ? idx - 1 : idx);
            }
            if (this._selectionMode !== "none" &&
                !this._allowEmptySelection &&
                updated.size === 0 &&
                this.dataItems.length > 0) {
                updated.add(Math.min(index, this.dataItems.length - 1));
            }
            const prevSelected = this.selectedIndices;
            let selectionChanged = prevSelected.size !== updated.size;
            if (!selectionChanged) {
                for (const idx of prevSelected) {
                    if (!updated.has(idx)) {
                        selectionChanged = true;
                        break;
                    }
                }
            }
            this.selectedIndices = updated;
            if (!this.flexLayoutInitialized) {
                if (selectionChanged) {
                    this.onSelectionChangedEvent.invoke(this.getSelectedItems());
                }
                return;
            }
            this.updatePoolMetrics();
            if (selectionChanged) {
                this.onSelectionChangedEvent.invoke(this.getSelectedItems());
            }
        }
        /** Initializes layout metrics for pool mode (equivalent of onLayoutUpdated for unpool). */
        applyPoolData() {
            // Create pool on first call
            if (this.poolButtons.length === 0) {
                this.createPool();
            }
            this.poolItemStep = this._optionHeight + this._itemSpacing;
            // Compute layout metrics for background/scroll positioning
            this.updateDrawerGeometry();
            this.contentHeight = this.poolTotalHeight;
            // Compute fade zone
            this.fadeZone = this._optionHeight * FADE_ZONE_FACTOR;
            const isFirstLayout = !this.layoutReady;
            if (!this.layoutReady) {
                this.layoutReady = true;
                if (this._isExpanded && this.dataItems.length > 0) {
                    // Fire event so parent containers (e.g. ElementGroup) can sync in parallel with the drawer animation.
                    this.onExpandedChangedEvent.invoke(true);
                    this.animateDrawer(true);
                }
                else {
                    this.scrollWindowWrapper.enabled = false;
                }
            }
            else if (this._isExpanded) {
                this.bgRect.size = new vec2(this.bgRect.size.x, this.bgVisualHeight);
            }
            // On first layout, pre-set poolTotalHeight and scroll position so that
            // updatePoolMetrics sees zero height delta and rebalances with the
            // correct scroll position in a single pass.
            if (isFirstLayout) {
                this.poolTotalHeight =
                    this.dataItems.length > 0 ? this.dataItems.length * this.poolItemStep - this._itemSpacing : 0;
                // Content top IS position 0 in the top-left-anchored frame.
                this.scrollWindow.scrollPosition = new vec2(0, 0);
            }
            this.updatePoolMetrics();
        }
        /**
         * Recomputes drawer/window geometry from the current visible item count.
         * Updates windowHeight, bgFullHeight, bgVisualHeight, bgOriginY, scrollOriginY,
         * and scrollWindow.windowSize. Does NOT touch bgRect.size — callers handle that
         * based on expand/animation state.
         */
        updateDrawerGeometry() {
            const visibleCount = Math.min(this._maxVisibleItems, this.dataItems.length);
            this.poolVisibleCount = visibleCount;
            this.windowHeight = visibleCount > 0 ? visibleCount * this.poolItemStep - this._itemSpacing : 0;
            this.bgFullHeight = this.windowHeight + this._dropdownPadding.y * 2;
            const overlap = this.effectiveTriggerOverlap;
            this.scrollOriginY =
                this.dirSign * (this._drawerTopOffset + overlap + this.triggerDropdownGap + this.bgFullHeight / 2);
            this.scrollWindowWrapper.getTransform().setLocalPosition(new vec3(0, this.scrollOriginY, 0));
            this.bgVisualHeight = overlap + this.triggerDropdownGap + this.bgFullHeight + this._drawerBackgroundExtension;
            this.bgOriginY = this.dirSign * (this._drawerTopOffset + this.bgVisualHeight / 2);
            this.bgObject.getTransform().setLocalPosition(new vec3(0, this.bgOriginY, BACKGROUND_Z_OFFSET));
            this.scrollWindow.windowSize = new vec2(this.effectiveWidth, this.windowHeight);
            // Pin the content top to the window top (top-left scroll frame re-anchor);
            // windowHeight changes with the visible item count.
            this.scrollContentRoot.getTransform().setLocalPosition(new vec3(0, this.windowHeight / 2, 0));
            this.syncCanvasSize();
        }
        /** Recalculates pool scroll dimensions after a data mutation. Preserves scroll position. */
        updatePoolMetrics() {
            // Defer the entire layout update during active scroll drag — it batches
            // FlexLayout item churn (rebalance/forceLayout) away from an in-flight
            // hand-tracked gesture. Full update is flushed by scheduleScrollIdle()
            // on release.
            if (this.userScrolling) {
                this.poolMetricsDirty = true;
                return;
            }
            this.poolTotalHeight = this.dataItems.length > 0 ? this.dataItems.length * this.poolItemStep - this._itemSpacing : 0;
            // Auto-collapse when all data items are removed
            const visibleCount = Math.min(this._maxVisibleItems, this.dataItems.length);
            if (this.dataItems.length === 0 && this._isExpanded) {
                this.collapse();
            }
            // Recompute drawer geometry when the effective visible count changes
            if (visibleCount !== this.poolVisibleCount) {
                this.updateDrawerGeometry();
                if (this._isExpanded) {
                    this.bgRect.size = new vec2(this.bgRect.size.x, this.bgVisualHeight);
                }
            }
            this.contentHeight = this.poolTotalHeight;
            this.scrollWindow.scrollDimensions = new vec2(this.effectiveWidth, this.poolTotalHeight);
            this.scrollWindow.vertical = this.dataItems.length > this._maxVisibleItems;
            this.scrollWindow.horizontal = false;
            // The top-left-anchored frame is size-invariant: growth appends below
            // without moving item 0, so no center-shift compensation is needed — only
            // the clamp back into the new [0, maxScroll] range. (The clamp write also
            // lands while vertical is false now; the old frame dropped locked-axis
            // writes, leaving a stale out-of-range position.)
            const maxScroll = Math.max(0, this.poolTotalHeight - this.windowHeight);
            const currentY = this.scrollWindow.scrollPosition.y;
            if (currentY < 0 || currentY > maxScroll) {
                this.scrollWindow.scrollPosition = new vec2(0, Math.max(0, Math.min(maxScroll, currentY)));
            }
            // Prune stale selected indices
            for (const idx of this.selectedIndices) {
                if (idx >= this.dataItems.length)
                    this.selectedIndices.delete(idx);
            }
            // Force full rebalance to recompute the parent offset for the new poolTotalHeight.
            this.poolVisibleStart = -1;
            this.rebalancePool();
            this.scrollVisibilityDirty = true;
        }
        /**
         * Gets the width of a pool-mode option plate — the room an option label's
         * content lays out in — or 0 before the pool exists.
         *
         * Computed live rather than cached from pool creation, because the plates
         * really do follow later width changes: the drawer stacks its items in a
         * Column with `alignItems: Stretch`, and the flex engine resolves a
         * stretched item's cross size from the line extent without consulting the
         * item's own declared size, so the `overrideWidth` pinned in createPool
         * does not hold once `updateDrawerWidth` moves `flexLayout.width`.
         */
        get optionPlateWidth() {
            if (!this.poolMode || this.poolButtons.length === 0)
                return 0;
            return this.flexLayout.width - this.flexLayout.paddingLeft - this.flexLayout.paddingRight;
        }
        /** Creates the fixed-size button pool. Called once on first setData(). */
        createPool() {
            const poolSize = this._maxVisibleItems * 2;
            const contentWidth = this.flexLayout.width - this.flexLayout.paddingLeft - this.flexLayout.paddingRight;
            const flexItems = [];
            for (let i = 0; i < poolSize; i++) {
                const btnObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(`PoolBtn_${i}`, this.layoutObject);
                const button = btnObject.createComponent(Button_1.Button.getTypeName());
                button.setTheme("System 3.0", this._optionStyle);
                button._size = new vec3(contentWidth, this._optionHeight, 1);
                // Use ElementContent for label display — default to trigger text size if not overridden
                const content = (0, ElementContentFactory_1.addContentToElement)(btnObject, {
                    text: "",
                    textAlignment: this._optionTextAlignment,
                    textSize: this._optionTextSize > 0 ? this._optionTextSize : this._triggerTextSize
                });
                content.wrapText = this._optionWrapText;
                const flexItem = btnObject.createComponent(FlexItem_1.FlexItem.getTypeName());
                flexItem.overrideWidth = contentWidth;
                flexItem.overrideHeight = this._optionHeight;
                flexItems.push(flexItem);
                // Wire tap event — pool button index i maps to data[poolVisibleStart + i]
                const poolIndex = i;
                if (this._selectionMode !== "none") {
                    button.setIsToggleable(true);
                }
                // Initialize once, after all configuration (theme, style, size, toggleable)
                button.initialize();
                const drawerOrder = this.effectiveDrawerRenderOrder;
                if (drawerOrder !== 0) {
                    button.renderOrder = drawerOrder;
                    content.renderOrder = drawerOrder;
                }
                this.poolUnsubscribes.push(button.onTriggerUp.add(() => {
                    const dataIdx = this.poolVisibleStart + poolIndex;
                    if (dataIdx >= 0 && dataIdx < this.dataItems.length) {
                        this.onItemTappedEvent.invoke({ index: dataIdx, item: null });
                        if (this._collapseOnSelect)
                            this.collapse();
                    }
                }));
                if (this._selectionMode !== "none") {
                    this.poolUnsubscribes.push(button.onFinished.add((explicit) => {
                        if (!explicit)
                            return;
                        const dataIdx = this.poolVisibleStart + poolIndex;
                        if (dataIdx >= 0)
                            this.handlePoolToggleFinished(button, dataIdx);
                    }));
                }
                this.poolButtons.push(button);
                this.poolFlexItems.push(flexItem);
                this.poolAlphaCache.push(-1);
                this.poolContents.push(content);
            }
            // Add all pool buttons to FlexLayout — active set is managed by rebalancePool
            this.flexLayout.addItems(flexItems);
            this.poolActiveCount = poolSize;
        }
        /**
         * Rebalances pool buttons on scroll: computes which data slice the pool
         * represents, translates layoutObject to position them, and rebinds labels/selection.
         *
         * Instead of changing FlexLayout padding (which invalidates engine memoization every tick),
         * we translate the layoutObject within scrollContentRoot. This keeps FlexLayout inputs
         * stable so the engine is skipped entirely during scroll.
         */
        rebalancePool() {
            if (this.dataItems.length === 0) {
                if (this.poolActiveCount > 0) {
                    this.flexLayout.removeItems(this.poolFlexItems.slice(0, this.poolActiveCount));
                    for (let i = 0; i < this.poolActiveCount; i++)
                        this.poolButtons[i].sceneObject.enabled = false;
                    this.poolActiveCount = 0;
                }
                this.layoutObject.getTransform().setLocalPosition(vec3.zero());
                // Hide drawer when empty
                if (this.layoutReady) {
                    this.bgObject.enabled = false;
                    this.scrollWindowWrapper.enabled = false;
                }
                return;
            }
            // Re-show drawer if it was hidden due to empty data
            if (this.layoutReady && this._isExpanded && !this.bgObject.enabled) {
                this.bgObject.enabled = true;
                this.scrollWindowWrapper.enabled = true;
            }
            const N = this.dataItems.length;
            const poolSize = this.poolButtons.length;
            // scrollY IS the distance scrolled from the content top in the
            // top-left-anchored frame.
            const scrollY = this.scrollWindow.scrollPosition.y;
            // Compute startIdx: first data index the pool should represent
            let startIdx = Math.floor(scrollY / this.poolItemStep);
            startIdx = Math.max(0, Math.min(N - poolSize, startIdx));
            if (N <= poolSize)
                startIdx = 0;
            if (startIdx === this.poolVisibleStart && this.poolVisibleStart !== -1) {
                // Pool window didn't shift — fade/collider update deferred to LateUpdate via dirty flag.
                return;
            }
            const prevStart = this.poolVisibleStart;
            this.poolVisibleStart = startIdx;
            // Invalidate alpha cache — buttons are rebound to new data indices
            for (let i = 0; i < this.poolAlphaCache.length; i++)
                this.poolAlphaCache[i] = -1;
            const activeCount = Math.min(poolSize, N);
            // Adjust the active FlexItem set when the number of used buttons changes
            if (activeCount !== this.poolActiveCount) {
                if (activeCount < this.poolActiveCount) {
                    this.flexLayout.removeItems(this.poolFlexItems.slice(activeCount, this.poolActiveCount));
                }
                else {
                    this.flexLayout.addItems(this.poolFlexItems.slice(this.poolActiveCount, activeCount));
                }
                for (let i = activeCount; i < poolSize; i++)
                    this.poolButtons[i].sceneObject.enabled = false;
                for (let i = 0; i < activeCount; i++)
                    this.poolButtons[i].sceneObject.enabled = true;
                this.poolActiveCount = activeCount;
                // activeCount changed — layout inputs changed, run one layout pass
                this.flexLayout.forceLayout();
            }
            // Translate layoutObject to position the active button block at the correct
            // virtual position within the scroll content space. The Top-aligned flex
            // block packs downward from the layoutObject origin, and scrollContentRoot's
            // origin is the content top — so the block's top sits startIdx * step below
            // it, independent of poolTotalHeight (append-stable).
            const offsetY = -startIdx * this.poolItemStep;
            this.layoutObject.getTransform().setLocalPosition(new vec3(0, offsetY, 0));
            // Unbind previous data from pool buttons before rebinding
            if (this.onUnbindItem && prevStart >= 0) {
                const prevActive = Math.min(poolSize, N);
                for (let i = 0; i < prevActive; i++) {
                    const prevDataIdx = prevStart + i;
                    if (prevDataIdx < this.dataItems.length) {
                        this.onUnbindItem(this.poolButtons[i], this.dataItems[prevDataIdx], prevDataIdx);
                    }
                }
            }
            // Update each pool button's text and selection state
            for (let i = 0; i < activeCount; i++) {
                const dataIdx = startIdx + i;
                if (dataIdx >= this.dataItems.length)
                    break; // Safety: data may have shrunk while metrics are deferred
                const button = this.poolButtons[i];
                this.setPoolButtonLabel(i, this.dataItems[dataIdx].text);
                if (this.onBindItem) {
                    this.onBindItem(button, this.dataItems[dataIdx], dataIdx);
                }
                if (this._selectionMode !== "none") {
                    button.isOn = this.selectedIndices.has(dataIdx);
                }
            }
            this.scrollVisibilityDirty = true;
        }
        setPoolButtonLabel(poolIdx, text) {
            if (poolIdx >= 0 && poolIdx < this.poolContents.length) {
                this.poolContents[poolIdx].text = text;
            }
        }
        // --- Pool Mode Selection ---
        handlePoolToggleFinished(button, dataIdx) {
            if (this._selectionMode === "none")
                return;
            if (dataIdx >= this.dataItems.length)
                return;
            if (button.isOn) {
                if (this._selectionMode === "single") {
                    // Deselect all others — update visible pool buttons that were selected
                    for (let i = 0; i < this.poolButtons.length; i++) {
                        const otherDataIdx = this.poolVisibleStart + i;
                        if (otherDataIdx !== dataIdx && this.selectedIndices.has(otherDataIdx)) {
                            this.poolButtons[i].isOn = false;
                        }
                    }
                    this.selectedIndices.clear();
                }
                this.selectedIndices.add(dataIdx);
            }
            else {
                if (!this._allowEmptySelection && this.selectedIndices.size <= 1 && this.selectedIndices.has(dataIdx)) {
                    button.isOn = true;
                    return;
                }
                this.selectedIndices.delete(dataIdx);
            }
            this.onSelectionChangedEvent.invoke([]);
        }
        getSelectedIndices() {
            return Array.from(this.selectedIndices);
        }
        /** Select a pool item by data index. Only works in pool mode with selection enabled. */
        selectDataAt(index) {
            if (!this.poolMode || this._selectionMode === "none")
                return;
            if (index < 0 || index >= this.dataItems.length)
                return;
            if (this.selectedIndices.has(index))
                return;
            if (this._selectionMode === "single") {
                for (let i = 0; i < this.poolButtons.length; i++) {
                    const dataIdx = this.poolVisibleStart + i;
                    if (this.selectedIndices.has(dataIdx)) {
                        this.poolButtons[i].isOn = false;
                    }
                }
                this.selectedIndices.clear();
            }
            this.selectedIndices.add(index);
            const poolIdx = index - this.poolVisibleStart;
            if (poolIdx >= 0 && poolIdx < this.poolButtons.length) {
                this.poolButtons[poolIdx].isOn = true;
            }
            this.onSelectionChangedEvent.invoke(this.getSelectedItems());
        }
        /** Deselect a pool item by data index. Only works in pool mode with selection enabled. */
        deselectDataAt(index) {
            if (!this.poolMode || this._selectionMode === "none")
                return;
            if (!this.selectedIndices.has(index))
                return;
            if (!this._allowEmptySelection && this.selectedIndices.size <= 1)
                return;
            this.selectedIndices.delete(index);
            const poolIdx = index - this.poolVisibleStart;
            if (poolIdx >= 0 && poolIdx < this.poolButtons.length) {
                this.poolButtons[poolIdx].isOn = false;
            }
            this.onSelectionChangedEvent.invoke(this.getSelectedItems());
        }
        // --- Pool Mode Fade ---
        updatePoolFadeAlphas() {
            if (!this.scrollWindow || this.poolButtons.length === 0)
                return;
            const scrollY = this.scrollWindow.scrollPosition.y;
            const halfWindow = this.windowHeight / 2;
            const applyFade = this._scrollFade;
            // Full scrollable range in the top-left-anchored frame; scrollY = 0 at the
            // content top and maxScroll at the bottom.
            const maxScroll = applyFade ? Math.max(0, this.poolTotalHeight - this.windowHeight) : 0;
            const isAtTop = applyFade && scrollY <= 0.001;
            const isAtBottom = applyFade && scrollY >= maxScroll - 0.001;
            const lastDataIdx = this.dataItems.length - 1;
            const halfItem = this._optionHeight / 2;
            for (let i = 0; i < this.poolButtons.length; i++) {
                const dataIdx = this.poolVisibleStart + i;
                const button = this.poolButtons[i];
                if (dataIdx >= this.dataItems.length) {
                    continue;
                }
                // viewportY = halfWindow - dist + scrollY (dist = top-distance to the
                // item center) — numerically identical to the old centered-frame value.
                const dist = dataIdx * this.poolItemStep + this._optionHeight / 2;
                const viewportY = halfWindow - dist + scrollY;
                // Collider clipping — always active
                const inViewport = viewportY + halfItem >= -halfWindow && viewportY - halfItem <= halfWindow;
                const collider = button.collider;
                if (collider) {
                    collider.enabled = inViewport;
                }
                // Fade — only when scrollFade is enabled
                if (applyFade) {
                    let alpha;
                    if ((dataIdx === 0 && isAtTop) || (dataIdx === lastDataIdx && isAtBottom)) {
                        alpha = 1.0;
                    }
                    else {
                        alpha = 1.0;
                        if (viewportY > halfWindow - this.fadeZone) {
                            alpha = Math.min(alpha, (halfWindow - viewportY) / this.fadeZone);
                        }
                        if (viewportY < -halfWindow + this.fadeZone) {
                            alpha = Math.min(alpha, (viewportY + halfWindow) / this.fadeZone);
                        }
                        alpha = Math.max(0, Math.min(1, alpha));
                    }
                    // The drawer timeline owns the alpha of the rows it is staggering —
                    // scroll fade must not stomp them mid-animation (both write the same
                    // channel; last writer per frame would otherwise win).
                    if (this.isStaggerOwned(i))
                        continue;
                    if (Math.abs(alpha - this.poolAlphaCache[i]) < ALPHA_EPSILON)
                        continue;
                    this.poolAlphaCache[i] = alpha;
                    this.setPoolButtonAlpha(button, alpha);
                }
            }
        }
        // --- Expand / Collapse ---
        toggle() {
            this.setExpanded(!this._isExpanded);
        }
        expand() {
            this.setExpanded(true);
        }
        collapse(instant = false) {
            this.setExpanded(false, instant);
        }
        setExpanded(expanded, instant = false) {
            if (this._isExpanded === expanded) {
                // Instant collapse during an in-flight close must still finish teardown so the
                // drawer can't float; no-op once fully collapsed.
                if (instant && !expanded && this._collapsePending)
                    this.snapCollapsed();
                return;
            }
            this._isExpanded = expanded;
            this.onExpandedChangedEvent.invoke(expanded);
            if (instant && !expanded)
                this.snapCollapsed();
            else
                this.animateDrawer(expanded);
        }
        /** Collapse the drawer immediately, skipping the close animation. */
        snapCollapsed() {
            if (!this.layoutReady)
                return;
            if (this.drawerTimeline !== null) {
                // Snap every channel (growth, contributed margins, item fades) to the
                // collapsed endpoint in ONE synchronous write, then drop the timeline.
                // Merely pausing left the playhead mid-flight — the next expand resumed
                // from the midpoint and the drawer visibly jumped — and left contributed
                // margins at partial values.
                this.drawerTimeline.scrub(this.drawerTimeline.isForward ? 0 : 1).kill();
                this.drawerTimeline = null;
                this.drawerGeometryKey = "";
                // The stagger's row ownership ends with the timeline (its onComplete
                // does this on a normal collapse; scrub-and-kill never fires it).
                this.stagerOwnedSlots = [];
            }
            this.scrollWindowWrapper.enabled = false;
            if (!this._hideDrawerBackground)
                this.bgObject.enabled = false;
            // Restore the self-anchor shift the (possibly cancelled mid-tween) expand applied,
            // mirroring the reconcile in the parentHandlesAnchor setter. Unwind regardless of
            // the current parentHandlesAnchor value: a policy flip mid-close can leave this
            // offset applied even though the flag now says the parent owns it.
            if (this.selfAnchorOffset !== 0) {
                const transform = this.sceneObject.getTransform();
                const pos = transform.getLocalPosition();
                transform.setLocalPosition(new vec3(pos.x, pos.y - this.selfAnchorOffset, pos.z));
                this.selfAnchorOffset = 0;
            }
            this._collapsePending = false;
            this.onCollapsedEvent.invoke();
        }
        /**
         * Lets a parent container contribute growth channels to the drawer's
         * "expand" timeline (e.g. ElementGroup's make-room margin), so the drawer
         * and the room it opens ride ONE clock and cannot drift. Value-compared:
         * setting an equivalent list is a no-op; a real change rebuilds the
         * timeline on the next expand/collapse. Call BEFORE expand()/collapse()
         * (onExpandedChanged fires before the drawer animates, so a handler there
         * is early enough).
         */
        setExternalGrowth(refs) {
            const current = this.externalGrowth;
            let unchanged = current.length === refs.length;
            if (unchanged) {
                for (let i = 0; i < refs.length; i++) {
                    if (current[i].target !== refs[i].target ||
                        current[i].channel !== refs[i].channel ||
                        !(0, MotionValueMath_1.valuesApproxEqual)(current[i].from, refs[i].from) ||
                        !(0, MotionValueMath_1.valuesApproxEqual)(current[i].to, refs[i].to)) {
                        unchanged = false;
                        break;
                    }
                }
            }
            if (unchanged)
                return;
            this.externalGrowth = refs;
            this.drawerGeometryKey = "";
            // Stop the retained timeline NOW, not at the next play: a running
            // timeline keeps driving the OLD growth channels every frame — a removed
            // item's margins, a stale height — until it finishes on its own.
            this.drawerTimeline?.kill();
            this.drawerTimeline = null;
        }
        /**
         * Slot indices the entry/exit stagger currently owns: the rows in the
         * VIEWPORT, top-to-bottom — resolved at play time, never at build time.
         *
         * Addressing these by data index 0..maxVisibleItems-1 was wrong once the
         * drawer had been scrolled: the staggered rows were the first N items rather
         * than the N on screen, so after scrolling the visible rows never faded (and
         * in pool mode the index was a recycled SLOT, unrelated to what was showing).
         *
         * Returned indices address `items` (unpool) or `poolButtons` slots (pool),
         * matching makeItemFadeWriter.
         */
        resolveFadeSlots() {
            const slots = [];
            const halfWindow = this.windowHeight / 2;
            if (this.poolMode) {
                if (this.poolButtons.length === 0)
                    return slots;
                const scrollY = this.scrollWindow?.scrollPosition.y ?? 0;
                const halfItem = this._optionHeight / 2;
                for (let i = 0; i < this.poolButtons.length; i++) {
                    const dataIdx = this.poolVisibleStart + i;
                    if (dataIdx >= this.dataItems.length)
                        continue;
                    const dist = dataIdx * this.poolItemStep + this._optionHeight / 2;
                    const viewportY = halfWindow - dist + scrollY;
                    if (viewportY + halfItem >= -halfWindow && viewportY - halfItem <= halfWindow) {
                        slots.push(i);
                    }
                }
                return slots;
            }
            if (this.itemContentPositions.length === 0) {
                // Pre-layout (first expand): fall back to the leading window.
                const count = Math.min(this.getItemCount(), this._maxVisibleItems);
                for (let i = 0; i < count; i++)
                    slots.push(i);
                return slots;
            }
            const scrollY = this.scrollWindow?.scrollPosition.y ?? 0;
            for (let i = 0; i < this.items.length; i++) {
                const contentY = this.itemContentPositions[i];
                if (contentY === undefined)
                    continue;
                const viewportY = halfWindow - contentY + scrollY;
                const halfItem = (this.itemHeights[i] ?? this._optionHeight) / 2;
                if (viewportY + halfItem >= -halfWindow && viewportY - halfItem <= halfWindow) {
                    slots.push(i);
                }
            }
            return slots;
        }
        /** True while the drawer timeline owns `slot`'s alpha (see resolveFadeSlots). */
        isStaggerOwned(slot) {
            if (this.drawerTimeline === null || !this.drawerTimeline.isPlaying)
                return false;
            return this.stagerOwnedSlots.indexOf(slot) >= 0;
        }
        /**
         * Entry-stagger writer for the item at visual index `i`, routed through the
         * SAME per-item alpha path scroll fade uses (Elements manage their own
         * opacity — the VisibilityGroup doctrine), with the fade caches kept
         * coherent so the two writers hand off instead of fighting.
         */
        /**
         * True when item `index` has fade targets (Text/Image descendants) that the
         * last write could not have reached. ElementContent builds its Text on
         * OnStartEvent, a frame after the item is created, so the first expand's
         * writes land before the label exists — it would then appear at its authored
         * alpha (a pop) instead of fading. Cheap: getFadeTargets caches non-empty
         * results, so this is a Map hit once content exists.
         */
        itemFadeTargetsGrew(index) {
            const sceneObject = this.poolMode ? this.poolButtons[index]?.sceneObject : this.items[index]?.sceneObject;
            if (sceneObject === undefined)
                return false;
            const targets = this.getFadeTargets(sceneObject);
            const count = targets.texts.length + targets.images.length;
            const previous = this.itemFadeTargetCounts[index] ?? -1;
            if (count === previous)
                return false;
            this.itemFadeTargetCounts[index] = count;
            return true;
        }
        makeItemFadeWriter(index) {
            // eslint-disable-next-line @typescript-eslint/no-this-alias
            const dropdown = this;
            return {
                get opacity() {
                    const cached = dropdown.poolMode ? dropdown.poolAlphaCache[index] : dropdown.itemAlphaCache[index];
                    return cached === undefined || cached < 0 ? 1 : cached;
                },
                set opacity(value) {
                    if (dropdown.poolMode) {
                        const button = dropdown.poolButtons[index];
                        if (button === undefined)
                            return;
                        dropdown.poolAlphaCache[index] = value;
                        dropdown.setPoolButtonAlpha(button, value);
                    }
                    else {
                        const item = dropdown.items[index];
                        if (item === undefined)
                            return;
                        dropdown.itemAlphaCache[index] = value;
                        dropdown.setUnpoolItemAlpha(item, value);
                    }
                }
            };
        }
        animateDrawer(expanding) {
            if (!this.layoutReady)
                return;
            if (expanding && this.getItemCount() === 0)
                return;
            // A parentHandlesAnchor flip mid-animation can leave a self-applied offset the
            // rebuilt timeline won't manage — unwind it first.
            if (this._parentHandlesAnchor && this.selfAnchorOffset !== 0) {
                const transform = this.sceneObject.getTransform();
                const pos = transform.getLocalPosition();
                transform.setLocalPosition(new vec3(pos.x, pos.y - this.selfAnchorOffset, pos.z));
                this.selfAnchorOffset = 0;
            }
            this._collapsePending = !expanding;
            const showBg = !this._hideDrawerBackground;
            if (expanding) {
                if (showBg)
                    this.bgObject.enabled = true;
                // Items must be VISIBLE while their entry stagger plays — the timeline's
                // frame-zero pre-roll writes them to alpha 0 this same frame, so enabling
                // here never flashes. (The old tween enabled this at completion, which
                // swallowed the whole cascade.) Collapse keeps it enabled so the fade-out
                // is visible too; it is disabled in onComplete.
                this.scrollWindowWrapper.enabled = true;
            }
            // Build the drawer timeline once per geometry (the "expand" intent — spec
            // slide 15: Enter 667 ms / Exit 500 ms beziers), then play forward to
            // expand and in reverse to collapse. A direction change mid-flight
            // continues from the current playhead. The timeline's frame-zero pre-roll
            // writes the collapsed pose on play, so there is no manual reset here.
            const applySelfAnchor = !this._parentHandlesAnchor;
            // Which rows the stagger owns is resolved HERE, per play — scrolling
            // changes it, so it joins the geometry key and rebuilds the timeline.
            // The intent reveals items in ARRAY order and collapses in reverse, so
            // the slots go in the drawer's opening direction: a drop-down reveals
            // top→bottom, a drop-up bottom→top (and each collapses back the way it
            // came, toward the trigger).
            this.stagerOwnedSlots = this.resolveFadeSlots();
            if (this._expandUp) {
                this.stagerOwnedSlots.reverse();
            }
            const geometryKey = `${this.bgVisualHeight}|${this.bgOriginY}|${this.dirSign}|${applySelfAnchor}|${showBg}|${this.stagerOwnedSlots.join(",")}`;
            if (this.drawerTimeline === null || geometryKey !== this.drawerGeometryKey) {
                this.drawerTimeline?.kill();
                this.drawerGeometryKey = geometryKey;
                this.drawerTimeline = SpecIntents_1.Intents.expand(this.buildDrawerRefs(applySelfAnchor, showBg), {
                    direction: expanding ? "forward" : "reverse"
                });
            }
            else {
                this.drawerTimeline.play(expanding);
            }
        }
        /**
         * Growth refs for the "expand" intent. Explicit from/to values keep the
         * timeline deterministic and reusable regardless of live state:
         *  - drawer height: 0 → full, written as bg rect SIZE plus a position shift
         *    so the trigger edge stays fixed (corner-safe; the spec's "scale" open
         *    question is tracked in research brief 09 §6).
         *  - self anchor: 0 → computed offset, written as a position delta so it
         *    stays correct if layout moves the dropdown between opens.
         */
        buildDrawerRefs(applySelfAnchor, showBg) {
            const growth = [];
            if (showBg) {
                const fullH = this.bgVisualHeight;
                const origY = this.bgOriginY;
                const sign = this.dirSign;
                const bgTransform = this.bgObject.getTransform();
                growth.push({
                    target: this.bgObject,
                    channel: MotionChannels.custom("dropdown.drawerHeight", () => ({
                        read: () => this.bgRect.size.y,
                        write: (h) => {
                            this.bgRect.size = new vec2(this.bgRect.size.x, h);
                            bgTransform.setLocalPosition(new vec3(0, origY - (sign * (fullH - h)) / 2, BACKGROUND_Z_OFFSET));
                        }
                    })),
                    from: 0,
                    to: fullH
                });
            }
            if (applySelfAnchor) {
                growth.push({
                    target: this.sceneObject,
                    channel: MotionChannels.custom("dropdown.selfAnchor", () => ({
                        read: () => this.selfAnchorOffset,
                        write: (value) => {
                            const transform = this.sceneObject.getTransform();
                            const pos = transform.getLocalPosition();
                            transform.setLocalPosition(new vec3(pos.x, pos.y - this.selfAnchorOffset + value, pos.z));
                            this.selfAnchorOffset = value;
                        }
                    })),
                    from: 0,
                    to: this.computeSelfAnchorOffset(this.expandedHeight)
                });
            }
            for (let i = 0; i < this.externalGrowth.length; i++) {
                growth.push(this.externalGrowth[i]);
            }
            const items = [];
            for (let i = 0; i < this.stagerOwnedSlots.length; i++) {
                items.push(this.makeItemFadeWriter(this.stagerOwnedSlots[i]));
            }
            return {
                growth,
                items,
                onComplete: (forward) => {
                    // Ownership ends here: release the staggered rows so the scroll fade
                    // reconciles them to their viewport alpha on the next flush.
                    this.stagerOwnedSlots = [];
                    if (forward) {
                        this.scrollVisibilityDirty = true;
                    }
                    else {
                        this.scrollWindowWrapper.enabled = false;
                        if (showBg)
                            this.bgObject.enabled = false;
                        this._collapsePending = false;
                        this.onCollapsedEvent.invoke();
                    }
                }
            };
        }
        // --- Scroll Fade & Collider Clipping ---
        /**
         * Updates item visibility based on scroll position:
         * - Fades items at viewport edges (when scrollFade is enabled)
         * - Disables colliders of items outside the viewport so they don't
         *   intercept interactions with elements above/below the drawer
         */
        updateScrollVisibility() {
            if (!this.scrollWindow)
                return;
            if (this.items.length === 0 || this.itemContentPositions.length === 0)
                return;
            const scrollY = this.scrollWindow.scrollPosition.y;
            const halfWindow = this.windowHeight / 2;
            const applyFade = this._scrollFade;
            // Full scrollable range in the top-left-anchored frame; scrollY = 0 at the
            // content top and maxScroll at the bottom.
            const maxScroll = applyFade ? Math.max(0, this.contentHeight - this.windowHeight) : 0;
            const isAtTop = applyFade && scrollY <= 0.001;
            const isAtBottom = applyFade && scrollY >= maxScroll - 0.001;
            const lastIndex = this.items.length - 1;
            for (let index = 0; index < this.items.length; index++) {
                const itemContentY = this.itemContentPositions[index];
                if (itemContentY === undefined)
                    continue;
                // itemContentY is a top-distance: viewportY = halfWindow - dist + scrollY.
                const viewportY = halfWindow - itemContentY + scrollY;
                const halfItem = (this.itemHeights[index] ?? this._optionHeight) / 2;
                const inViewport = viewportY + halfItem >= -halfWindow && viewportY - halfItem <= halfWindow;
                const collider = this.items[index].collider;
                if (collider) {
                    collider.enabled = inViewport;
                }
                // Fade — only when scrollFade is enabled
                if (applyFade) {
                    let alpha;
                    if ((index === 0 && isAtTop) || (index === lastIndex && isAtBottom)) {
                        alpha = 1.0;
                    }
                    else {
                        alpha = 1.0;
                        if (viewportY > halfWindow - this.fadeZone) {
                            alpha = Math.min(alpha, (halfWindow - viewportY) / this.fadeZone);
                        }
                        if (viewportY < -halfWindow + this.fadeZone) {
                            alpha = Math.min(alpha, (viewportY + halfWindow) / this.fadeZone);
                        }
                        alpha = Math.max(0, Math.min(1, alpha));
                    }
                    if (this.isStaggerOwned(index))
                        continue;
                    if (Math.abs(alpha - this.itemAlphaCache[index]) < ALPHA_EPSILON)
                        continue;
                    this.itemAlphaCache[index] = alpha;
                    this.setUnpoolItemAlpha(this.items[index], alpha);
                }
            }
        }
        /** Sets opacity on an unpool-mode DropdownItem and its descendants. */
        setUnpoolItemAlpha(item, alpha) {
            item.setOpacity(alpha);
            this.setContentOpacity(item.sceneObject, alpha);
            this.setDescendantAlpha(item.sceneObject, alpha);
        }
        /** Sets opacity on a pool-mode Button and its descendants. */
        setPoolButtonAlpha(button, alpha) {
            button.opacity = alpha;
            // Fade Text, Image, and other descendants with the button visual.
            this.setContentOpacity(button.sceneObject, alpha);
            this.setDescendantAlpha(button.sceneObject, alpha);
            if (this.onFadeItem) {
                this.onFadeItem(button, alpha);
            }
        }
        /**
         * Drives the OPACITY FACTOR of any ElementContent in the subtree.
         *
         * ElementContent composes its state colors as `stateColor.a * opacityFactor`
         * (ElementContent.applyResolvedColors) — alpha is already a scalar there.
         * Writing `textFill.color` directly (setDescendantAlpha) bypasses that
         * composition, so the next state-driven recompute — hovering a row while the
         * drawer closes — rewrites the color from `opacityFactor`, which was still 1,
         * and the text snaps back to full opacity. Neither `Button.opacity` nor
         * `DropdownItem.setOpacity` reaches the content (both stop at the visual's
         * material), so the factor has to be set here.
         *
         * The descendant walk stays as the fallback for content that isn't backed by
         * an ElementContent.
         */
        setContentOpacity(root, alpha) {
            const contents = this.getContentComponents(root);
            for (let i = 0; i < contents.length; i++) {
                contents[i].opacity = alpha;
            }
        }
        /** ElementContent components in a subtree, cached (empty results uncached). */
        getContentComponents(root) {
            const cached = this.contentComponentCache.get(root);
            if (cached)
                return cached;
            const found = [];
            const collect = (object) => {
                const content = object.getComponent(ElementContent_1.ElementContent.getTypeName());
                if (content)
                    found.push(content);
                for (let i = 0; i < object.getChildrenCount(); i++) {
                    collect(object.getChild(i));
                }
            };
            collect(root);
            // Same rule as getFadeTargets: content may not exist yet (ElementContent
            // builds on OnStartEvent), so don't cache an empty answer.
            if (found.length > 0) {
                this.contentComponentCache.set(root, found);
            }
            return found;
        }
        /**
         * Collects all descendant Text and Image components for a SceneObject, caching the result.
         * Empty results are not cached — this handles code-created items where Text/Image
         * components are created asynchronously (e.g. ElementContent builds on OnStartEvent).
         */
        getFadeTargets(obj) {
            let targets = this.fadeTargetCache.get(obj);
            if (targets)
                return targets;
            const texts = [];
            const images = [];
            const collect = (o) => {
                for (let i = 0; i < o.getChildrenCount(); i++) {
                    const child = o.getChild(i);
                    const text = child.getComponent("Component.Text");
                    if (text)
                        texts.push(text);
                    const image = child.getComponent("Component.Image");
                    if (image)
                        images.push(image);
                    collect(child);
                }
            };
            collect(obj);
            targets = { texts, images };
            // Only cache non-empty results — empty means children may not be created yet
            if (texts.length > 0 || images.length > 0) {
                this.fadeTargetCache.set(obj, targets);
            }
            return targets;
        }
        /** Sets alpha on all descendant Text and Image components using cached references. */
        setDescendantAlpha(obj, alpha) {
            const { texts, images } = this.getFadeTargets(obj);
            for (const text of texts) {
                const c = text.textFill.color;
                if (c.a !== alpha) {
                    text.textFill.color = new vec4(c.r, c.g, c.b, alpha);
                }
            }
            for (const image of images) {
                const c = image.mainPass.baseColor;
                if (c.a !== alpha) {
                    image.mainPass.baseColor = new vec4(c.r, c.g, c.b, alpha);
                }
            }
        }
        // --- Scroll ---
        /** Scrolls to the item at the given index. No-op when the dropdown is collapsed. */
        scrollToItem(index, durationMs = SCROLL_TWEEN_DURATION_MS) {
            if (!this._isExpanded)
                return;
            if (!this.scrollWindow)
                return;
            // Centers the item: viewportY = windowHeight/2 - dist + P = 0 solves to
            // P = dist - windowHeight/2, clamped into the top-left frame's [0, max].
            if (this.poolMode) {
                if (index < 0 || index >= this.dataItems.length)
                    return;
                const dist = index * this.poolItemStep + this._optionHeight / 2;
                const maxScroll = Math.max(0, this.poolTotalHeight - this.windowHeight);
                const targetY = Math.max(0, Math.min(maxScroll, dist - this.windowHeight / 2));
                this.scrollWindow.tweenTo(new vec2(0, targetY), durationMs);
            }
            else {
                if (index < 0 || index >= this.items.length)
                    return;
                if (this.itemContentPositions.length === 0)
                    return;
                const dist = this.itemContentPositions[index];
                const maxScroll = Math.max(0, this.contentHeight - this.windowHeight);
                const targetY = Math.max(0, Math.min(maxScroll, dist - this.windowHeight / 2));
                this.scrollWindow.tweenTo(new vec2(0, targetY), durationMs);
                this.scrollVisibilityDirty = true;
            }
        }
        // --- Cleanup ---
        destroy() {
            this.drawerTimeline?.kill();
            this.drawerTimeline = null;
            for (const unsub of this.unsubscribes)
                unsub();
            this.unsubscribes = [];
            for (const unsub of this.itemUnsubscribes)
                unsub();
            this.itemUnsubscribes = [];
            for (const unsub of this.toggleUnsubscribes)
                unsub();
            this.toggleUnsubscribes = [];
            this.itemAlphaCache = [];
            if (this.externalToggleGroupUnsub) {
                this.externalToggleGroupUnsub();
                this.externalToggleGroupUnsub = null;
            }
            this.selectedSet.clear();
            this.selectedIndices.clear();
            this._externalToggleGroup = null;
            // Pool cleanup — pool buttons are children of layoutObject, destroyed with scrollWindowWrapper
            for (const unsub of this.poolUnsubscribes)
                unsub();
            this.poolUnsubscribes = [];
            this.poolButtons = [];
            this.poolFlexItems = [];
            this.poolContents = [];
            this.poolActiveCount = 0;
            this.poolAlphaCache = [];
            this.triggerContent = null;
            this.fadeTargetCache.clear();
            if (!isNull(this.generatedTriggerObject))
                this.generatedTriggerObject.destroy();
            if (!isNull(this.triggerBgObject))
                this.triggerBgObject.destroy();
            if (!isNull(this.bgObject))
                this.bgObject.destroy();
            if (!isNull(this.scrollWindowWrapper))
                this.scrollWindowWrapper.destroy();
            this.selfAnchorOffset = 0;
            this.destroyFlexContainer();
            // Last, so the Canvas outlives the renderables it governed.
            const canvasController = this.canvasController;
            this.canvasController = null;
            this.canvasBindingDirty = false;
            canvasController?.release();
        }
    };
    __setFunctionName(_classThis, "Dropdown");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Dropdown = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Dropdown = _classThis;
})();
exports.Dropdown = Dropdown;
//# sourceMappingURL=Dropdown.js.map