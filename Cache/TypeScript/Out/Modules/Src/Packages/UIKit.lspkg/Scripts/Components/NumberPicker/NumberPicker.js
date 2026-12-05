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
exports.NumberPicker = exports.NumberPickerFieldInput = void 0;
var __selfType = requireType("./NumberPicker");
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
const animate_1 = require("InteractionKit.lspkg/Utils/animate");
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const mathUtils_1 = require("InteractionKit.lspkg/Utils/mathUtils");
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const SceneUtilities_1 = require("../../../Scripts/Utility/SceneUtilities");
const UIKitUtilities_1 = require("../../../Scripts/Utility/UIKitUtilities");
const Colors_1 = require("../../Themes/System-3.0/Colors");
const CanvasController_1 = require("../../Utility/CanvasController");
const EdgeFadeMesh_1 = require("../../Utility/EdgeFadeMesh");
const RoundedRectangle_1 = require("../../Visuals/RoundedRectangle/RoundedRectangle");
const RoundedRectangleVisual_1 = require("../../Visuals/RoundedRectangle/RoundedRectangleVisual");
const Element_1 = require("../Element");
const FlexItem_1 = require("../Layout2D/Flex/FlexItem");
const FlexLayout_1 = require("../Layout2D/Flex/FlexLayout");
const FlexTypes_1 = require("../Layout2D/Flex/FlexTypes");
const VisualElement_1 = require("../VisualElement");
const NumberPickerFieldScroller_1 = require("./NumberPickerFieldScroller");
const log = new NativeLogger_1.default("NumberPicker");
const CONTAINER_OBJECT_NAME = "NumberPickerContainer";
const BACKGROUND_OBJECT_NAME = "NumberPickerBackground";
const FIELD_LAYOUT_OBJECT_NAME = "NumberPickerFieldLayout";
const FIELD_OBJECT_NAME_PREFIX = "NumberPickerField_";
const FIELD_CONTENT_OBJECT_NAME_PREFIX = "NumberPickerFieldContent_";
const OPTION_OBJECT_NAME_PREFIX = "NumberPickerFieldOption_";
const EDGE_FADE_OBJECT_NAME = "NumberPickerEdgeFade";
const SELECTION_BAND_OBJECT_NAME = "NumberPickerSelectionBand";
const SELECTED_FIELD_VISUAL_OBJECT_NAME = "NumberPickerSelectedFieldVisual";
const BACKGROUND_CORNER_RADIUS = 0.5;
const SELECTION_BAND_CORNER_RADIUS = 0.5;
const SELECTION_BAND_HORIZONTAL_PADDING = 0.25;
const SELECTED_FIELD_VISUAL_SIZE_RATIO = 0.88;
const OPTION_TEXT_SIZE_SCALE = 11;
const OPTION_POOL_BUFFER_ROWS = 1;
const WRAP_AROUND_EXTRA_BUFFER_ROWS = OPTION_POOL_BUFFER_ROWS;
const OPTION_TEXT_OPACITY_STEP = 1 / 16;
const OPTION_TEXT_FADE_OUT_INSET_RATIO = 0.15;
const FORM_ANIMATION_DURATION = 0.2;
const SELECTED_FIELD_OPACITY_EPSILON = 0.001;
const SELECTED_FIELD_MOVE_ANIMATION_DURATION = 0.05;
const SELECTION_BAND_Z_OFFSET = 0.1;
const SELECTED_FIELD_VISUAL_Z_OFFSET = 0.2;
const OPTION_TEXT_Z_OFFSET = 0.3;
const EDGE_FADE_Z_OFFSET = 0.05;
const SELECTION_BAND_STYLE = {
    default: {
        baseType: "Color",
        baseColor: Colors_1.NumberPickerSelectionBandDefaultColor,
        hasBorder: false
    },
    hovered: {
        baseType: "Color",
        baseColor: Colors_1.NumberPickerSelectionBandHoveredColor,
        hasBorder: false
    },
    triggered: {
        baseType: "Color",
        baseColor: Colors_1.NumberPickerSelectionBandPressedColor,
        hasBorder: false
    },
    toggledDefault: {
        baseType: "Color",
        baseColor: Colors_1.NumberPickerSelectionBandDefaultColor,
        hasBorder: false
    },
    toggledHovered: {
        baseType: "Color",
        baseColor: Colors_1.NumberPickerSelectionBandDefaultColor,
        hasBorder: false
    },
    toggledTriggered: {
        baseType: "Color",
        baseColor: Colors_1.NumberPickerSelectionBandDefaultColor,
        hasBorder: false
    }
};
const ALWAYS_EXPANDED_SELECTION_BAND_STYLE = {
    default: SELECTION_BAND_STYLE.toggledDefault,
    hovered: SELECTION_BAND_STYLE.toggledHovered,
    triggered: SELECTION_BAND_STYLE.toggledTriggered
};
const SELECTED_FIELD_STYLE = {
    default: {
        baseType: "Color",
        baseColor: Colors_1.NumberPickerSelectionBandHoveredColor,
        hasBorder: false
    },
    triggered: {
        baseType: "Color",
        baseColor: Colors_1.NumberPickerSelectionBandPressedColor,
        hasBorder: false
    }
};
class NumberPickerFieldInput {
    constructor() {
        this.fieldType = "range";
        this.minRange = 0;
        this.maxRange = 9;
        this.step = 1;
        this.minNumberDigits = 1;
        this.customValues = [];
        this.wrapAround = false;
        this.defaultNumber = 0;
        this.defaultValue = "";
    }
}
exports.NumberPickerFieldInput = NumberPickerFieldInput;
/**
 * Multi-field wheel picker for choosing range or custom string values.
 *
 * NumberPicker owns one scrollable column per field and exposes runtime APIs
 * for reading, setting, resetting, and changing field data.
 * Selection getters expose the last committed wheel selection. Non-animated
 * programmatic changes commit synchronously; animated and dragged changes commit
 * after every field settles. Selection-change events remain batched.
 */
let NumberPicker = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = VisualElement_1.VisualElement;
    var NumberPicker = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.optionTextDisplayColor = vec4.zero();
            // ─── Layout ──────────────────────────────────────────────────────────
            this._numberOfRowsShown = this._numberOfRowsShown;
            this._alwaysExpanded = this._alwaysExpanded;
            // ─── Fields ──────────────────────────────────────────────────────────
            this._fields = this._fields;
            // ─── Internal State ──────────────────────────────────────────────────
            this.state = {
                container: {
                    object: null,
                    transform: null,
                    edgeFadeObject: null,
                    edgeFadeTransform: null,
                    edgeFadeVisual: null,
                    edgeFadeMesh: null,
                    edgeFadeMaterial: requireAsset("../../../Materials/NumberPickerFadeMask.mat").clone(),
                    edgeFadePosition: new vec3(0, 0, EDGE_FADE_Z_OFFSET),
                    edgeFadeScale: vec3.one(),
                    position: vec3.zero(),
                    size: vec2.zero()
                },
                background: {
                    object: null,
                    transform: null,
                    roundedRectangle: null,
                    size: vec2.zero(),
                    visualSize: vec2.zero()
                },
                fields: {
                    layoutObject: null,
                    layout: null,
                    items: [],
                    optionPosition: new vec3(0, 0, OPTION_TEXT_Z_OFFSET),
                    pendingDataOperations: []
                },
                selection: {
                    bandObject: null,
                    bandVisual: null,
                    bandPosition: new vec3(0, 0, SELECTION_BAND_Z_OFFSET),
                    bandSize: vec3.one(),
                    selectedObject: null,
                    selectedTransform: null,
                    selectedVisual: null,
                    hoveredInteractor: null,
                    activeField: null,
                    isExpanded: false,
                    selectedField: -1,
                    targetField: null,
                    opacity: 0,
                    fadeTargetOpacity: 0,
                    position: vec3.zero(),
                    moveStartPosition: vec3.zero(),
                    moveTargetPosition: vec3.zero(),
                    animatedPosition: vec3.zero(),
                    size: vec3.one()
                },
                animation: {
                    formCancelSet: new animate_1.CancelSet(),
                    selectedFieldFadeCancelSet: new animate_1.CancelSet(),
                    selectedFieldMoveCancelSet: new animate_1.CancelSet()
                },
                batch: {
                    updateEvent: null,
                    canvasBindingDirty: false,
                    geometryDirty: false,
                    visualSizeDirty: false,
                    fieldLayoutDirty: false,
                    renderOrderDirty: false,
                    colliderDirty: false,
                    selectedFieldVisualDirty: false,
                    selectedValuesDirty: false,
                    selectedValuesSnapshot: []
                }
            };
            this.isReleasing = false;
            this.canvasController = null;
            this.pendingAuthoredChildren = null;
            this.requestedIntermediateFillDepthWrite = true;
            // ─── Events ──────────────────────────────────────────────────────────
            this.events = {
                selectedFieldChange: new Event_1.default(),
                selectedValuesChange: new Event_1.default()
            };
            /** Event fired when the selected field index changes. */
            this.onSelectedFieldChange = this.events.selectedFieldChange.publicApi();
            /**
             * Event fired after every field settles and one or more committed field values change.
             * Public selected-value getters are updated before listeners are invoked.
             * A field without a value is emitted as an empty string; use getFieldOptionValue
             * to distinguish it from an option whose value is an empty string.
             */
            this.onSelectedValuesChange = this.events.selectedValuesChange.publicApi();
        }
        __initialize() {
            super.__initialize();
            this.optionTextDisplayColor = vec4.zero();
            // ─── Layout ──────────────────────────────────────────────────────────
            this._numberOfRowsShown = this._numberOfRowsShown;
            this._alwaysExpanded = this._alwaysExpanded;
            // ─── Fields ──────────────────────────────────────────────────────────
            this._fields = this._fields;
            // ─── Internal State ──────────────────────────────────────────────────
            this.state = {
                container: {
                    object: null,
                    transform: null,
                    edgeFadeObject: null,
                    edgeFadeTransform: null,
                    edgeFadeVisual: null,
                    edgeFadeMesh: null,
                    edgeFadeMaterial: requireAsset("../../../Materials/NumberPickerFadeMask.mat").clone(),
                    edgeFadePosition: new vec3(0, 0, EDGE_FADE_Z_OFFSET),
                    edgeFadeScale: vec3.one(),
                    position: vec3.zero(),
                    size: vec2.zero()
                },
                background: {
                    object: null,
                    transform: null,
                    roundedRectangle: null,
                    size: vec2.zero(),
                    visualSize: vec2.zero()
                },
                fields: {
                    layoutObject: null,
                    layout: null,
                    items: [],
                    optionPosition: new vec3(0, 0, OPTION_TEXT_Z_OFFSET),
                    pendingDataOperations: []
                },
                selection: {
                    bandObject: null,
                    bandVisual: null,
                    bandPosition: new vec3(0, 0, SELECTION_BAND_Z_OFFSET),
                    bandSize: vec3.one(),
                    selectedObject: null,
                    selectedTransform: null,
                    selectedVisual: null,
                    hoveredInteractor: null,
                    activeField: null,
                    isExpanded: false,
                    selectedField: -1,
                    targetField: null,
                    opacity: 0,
                    fadeTargetOpacity: 0,
                    position: vec3.zero(),
                    moveStartPosition: vec3.zero(),
                    moveTargetPosition: vec3.zero(),
                    animatedPosition: vec3.zero(),
                    size: vec3.one()
                },
                animation: {
                    formCancelSet: new animate_1.CancelSet(),
                    selectedFieldFadeCancelSet: new animate_1.CancelSet(),
                    selectedFieldMoveCancelSet: new animate_1.CancelSet()
                },
                batch: {
                    updateEvent: null,
                    canvasBindingDirty: false,
                    geometryDirty: false,
                    visualSizeDirty: false,
                    fieldLayoutDirty: false,
                    renderOrderDirty: false,
                    colliderDirty: false,
                    selectedFieldVisualDirty: false,
                    selectedValuesDirty: false,
                    selectedValuesSnapshot: []
                }
            };
            this.isReleasing = false;
            this.canvasController = null;
            this.pendingAuthoredChildren = null;
            this.requestedIntermediateFillDepthWrite = true;
            // ─── Events ──────────────────────────────────────────────────────────
            this.events = {
                selectedFieldChange: new Event_1.default(),
                selectedValuesChange: new Event_1.default()
            };
            /** Event fired when the selected field index changes. */
            this.onSelectedFieldChange = this.events.selectedFieldChange.publicApi();
            /**
             * Event fired after every field settles and one or more committed field values change.
             * Public selected-value getters are updated before listeners are invoked.
             * A field without a value is emitted as an empty string; use getFieldOptionValue
             * to distinguish it from an option whose value is an empty string.
             */
            this.onSelectedValuesChange = this.events.selectedValuesChange.publicApi();
        }
        // ─── Public Getters / Setters ────────────────────────────────────────
        get isDraggable() {
            return this._alwaysExpanded || this.state.selection.isExpanded;
        }
        /**
         * Gets whether the picker stays expanded and draggable instead of toggling.
         * @returns Whether the picker is always expanded.
         */
        get alwaysExpanded() {
            return this._alwaysExpanded;
        }
        /**
         * Sets whether the picker stays expanded and draggable instead of toggling.
         * @param value - Whether the picker should always stay expanded.
         */
        set alwaysExpanded(value) {
            if (value === undefined)
                return;
            if (value === this._alwaysExpanded)
                return;
            this._alwaysExpanded = value;
            if (this.initialized) {
                this.setExpanded(value);
                this.recreateSelectionBandVisual();
                this.syncAlwaysExpandedInteractionMode();
            }
        }
        /**
         * Gets the depth-write state currently applied to the selection-band visual.
         * Setting this property also updates requestedDepthWrite. Foreground children can
         * force the applied value to remain false while present.
         */
        get depthWrite() {
            return super.depthWrite;
        }
        /**
         * @see depthWrite
         */
        set depthWrite(depthWrite) {
            this.requestedDepthWrite = depthWrite;
        }
        /**
         * Controls the depth-write state to restore when no foreground children are present.
         * Defaults to true for compatibility. Developer-owned foreground children force the
         * applied depthWrite value to false while present so children at z=0 remain visible.
         * Children managed through addChild and removeChild are tracked automatically; call
         * refreshChildren after changing the child hierarchy through raw Lens APIs.
         */
        get requestedDepthWrite() {
            return this.requestedIntermediateFillDepthWrite;
        }
        /**
         * @see requestedDepthWrite
         */
        set requestedDepthWrite(depthWrite) {
            if (depthWrite === undefined)
                return;
            this.requestedIntermediateFillDepthWrite = depthWrite;
            this.applyIntermediateFillDepthWritePolicy();
        }
        /**
         * Gets the base render order used by picker visuals.
         * @returns The base render order.
         */
        get renderOrder() {
            return super.renderOrder;
        }
        /**
         * Sets the base render order used by picker visuals.
         * @param value - The new integer render order.
         */
        set renderOrder(value) {
            if (value === undefined)
                return;
            if (!Number.isInteger(value)) {
                log.w(`renderOrder: ${value} is not an integer`);
                return;
            }
            if (value === this.renderOrder)
                return;
            super.renderOrder = value;
            this.markRenderOrderDirty();
        }
        /**
         * Gets the picker size.
         * @returns The picker size.
         */
        get size() {
            return super.size;
        }
        /**
         * Sets the picker size.
         * @param size - The new picker size.
         */
        set size(size) {
            if (size === undefined || (0, UIKitUtilities_1.isEqual)(size, this.size))
                return;
            this.state.animation.formCancelSet.cancel();
            super.size = size;
            this.markGeometryDirty();
            this.markVisualSizeDirty();
            this.markColliderDirty();
        }
        /**
         * Gets the number of rows shown while expanded.
         * @returns The expanded visible row count.
         */
        get numberOfRowsShown() {
            return this._numberOfRowsShown;
        }
        /**
         * Sets the number of rows shown while expanded.
         * @param value - Integer row count in the inclusive range [1, 10].
         */
        set numberOfRowsShown(value) {
            if (value === undefined)
                return;
            if (value < 1 || value > 10) {
                log.w(`numberOfRowsShown: ${value} is out of range [1, 10]`);
                return;
            }
            if (!Number.isInteger(value)) {
                log.w(`numberOfRowsShown: ${value} is not an integer`);
                return;
            }
            if (value === this.numberOfRowsShown)
                return;
            this.state.animation.formCancelSet.cancel();
            this._numberOfRowsShown = value;
            this.markGeometryDirty();
            this.markVisualSizeDirty();
            this.markColliderDirty();
        }
        /**
         * Gets the developer-managed children of this picker.
         */
        get children() {
            return this.contentChildren;
        }
        /**
         * Gets a developer-managed child by index.
         * @param index - Zero-based child index.
         * @returns The child, or null when the index is invalid.
         */
        getChild(index) {
            if (!Number.isInteger(index) || index < 0) {
                return null;
            }
            const children = this.children;
            return index < children.length ? children[index] : null;
        }
        /**
         * Gets the number of developer-managed children.
         * @returns The child count.
         */
        getChildrenCount() {
            return this.children.length;
        }
        /**
         * Reconciles developer-owned foreground children after raw Lens API hierarchy changes.
         * Current direct children are moved after picker-owned visuals in hierarchy order and
         * the effective depth-write policy is refreshed. Prefer addChild and removeChild when possible.
         */
        refreshChildren() {
            if (this.isReleasing) {
                return;
            }
            if (this.initialized) {
                this.moveChildrenToForeground(this.getRootContentChildren());
            }
            this.applyIntermediateFillDepthWritePolicy();
        }
        /**
         * Schedules the inherited Canvas binding to be re-evaluated before rendering.
         * Call this after reparenting the picker or changing ancestor Canvas topology
         * or configuration through raw Lens APIs. A live locally managed Canvas remains
         * authoritative and is not replaced by an ancestor Canvas.
         */
        invalidateCanvasBinding() {
            if (!this.canvasController) {
                return;
            }
            this.canvasController.invalidate();
            if (!this.initialized) {
                return;
            }
            this.state.batch.canvasBindingDirty = true;
            this.batchUpdate();
        }
        /**
         * Adds a developer-owned SceneObject as a foreground child.
         * Before initialization, root children are moved to the foreground during
         * initialization.
         * Non-ScreenTransform children retain their world position, rotation, and scale.
         * @param sceneObject - The SceneObject to add.
         */
        addChild(sceneObject) {
            const parent = this.getChildrenParent();
            if (!parent ||
                isNull(sceneObject) ||
                this.managedSceneObjects.has(sceneObject) ||
                (0, SceneUtilities_1.isSceneObjectAncestorOf)(sceneObject, parent)) {
                return;
            }
            if (sceneObject.getParent() !== parent) {
                (0, SceneUtilities_1.reparentExternalChild)(sceneObject, parent);
            }
            this.applyIntermediateFillDepthWritePolicy();
        }
        /**
         * Removes a direct developer-managed child without destroying it. Non-ScreenTransform
         * children retain their world position, rotation, and scale.
         * @param sceneObject - The SceneObject to remove.
         */
        removeChild(sceneObject) {
            const parent = this.getChildrenParent();
            if (!parent ||
                isNull(sceneObject) ||
                this.managedSceneObjects.has(sceneObject) ||
                sceneObject.getParent() !== parent) {
                return;
            }
            (0, SceneUtilities_1.unparentExternalChild)(sceneObject);
            this.applyIntermediateFillDepthWritePolicy();
        }
        /**
         * Gets the number of configured picker fields, including queued pre-initialization changes.
         * @returns The field count.
         */
        get fieldCount() {
            if (this.initialized) {
                return this.state.fields.items.length;
            }
            return (0, UIKitUtilities_1.applyNumberPickerFieldDataOperations)(this.fields, this.state.fields.pendingDataOperations).length;
        }
        /**
         * Gets the selected field index, or -1 when the picker has no fields.
         * @returns The selected field index.
         */
        get selectedField() {
            return this.fieldCount > 0 ? this.state.selection.selectedField : -1;
        }
        /**
         * Sets the selected field index.
         * @param fieldIndex - Field index, or -1 to clear the selected-field visual.
         */
        set selectedField(fieldIndex) {
            if (!this.initialized)
                return;
            if (fieldIndex === undefined)
                return;
            if (!(0, UIKitUtilities_1.isValidNumberPickerFieldIndex)(fieldIndex, this.fieldCount) && fieldIndex !== -1) {
                log.w(`selectedField: ${fieldIndex} is out of range [-1, ${this.fieldCount - 1}]`);
                return;
            }
            this.setSelectedFieldIndex(fieldIndex, true);
        }
        /**
         * Gets the committed selected option index for a field.
         * @param fieldIndex - Field index to query.
         * @returns The selected option index, or -1 when the field is invalid.
         */
        getFieldOptionIndex(fieldIndex) {
            return this.state.fields.items[fieldIndex]?.committedSelection.optionIndex ?? -1;
        }
        /**
         * Gets the committed selected option value for a field.
         * @param fieldIndex - Field index to query.
         * @returns The selected value, or null when the field has no value.
         */
        getFieldOptionValue(fieldIndex) {
            return this.state.fields.items[fieldIndex]?.committedSelection.optionValue ?? null;
        }
        /**
         * Sets the selected option index for a field.
         * @param fieldIndex - Field index to update.
         * @param index - Option index to select.
         * @param animate - Whether to animate to the selected option.
         */
        setFieldOptionIndex(fieldIndex, index, animate = false) {
            if (!this.initialized)
                return;
            if (this.setFieldOptionIndexInternal(fieldIndex, index, animate)) {
                this.markSelectedValuesDirty();
            }
        }
        /**
         * Sets the selected option value for a field.
         * @param fieldIndex - Field index to update.
         * @param value - Option value to select.
         * @param animate - Whether to animate to the selected option.
         */
        setFieldOptionValue(fieldIndex, value, animate = false) {
            if (!this.initialized)
                return;
            if (this.setFieldOptionValueInternal(fieldIndex, value, animate)) {
                this.markSelectedValuesDirty();
            }
        }
        /**
         * Resets every field to its configured default value.
         */
        reset() {
            if (!this.initialized)
                return;
            let didChange = false;
            const fieldData = this.fields;
            for (let i = 0; i < this.state.fields.items.length; i++) {
                const field = this.state.fields.items[i];
                didChange =
                    this.setFieldOptionIndexInternal(i, (0, UIKitUtilities_1.getNumberPickerFieldInitialIndex)(fieldData[i], field.optionValues), false) || didChange;
            }
            if (didChange) {
                this.markSelectedValuesDirty();
            }
        }
        /**
         * Gets the committed selected option indices in field order.
         * @returns The selected option indices.
         */
        getSelectedValuesIndices() {
            return this.state.fields.items.map((field) => field.committedSelection.optionIndex);
        }
        /**
         * Gets the committed selected option values in field order.
         * @returns The selected values.
         */
        getSelectedValues() {
            return this.state.fields.items.map((field) => field.committedSelection.optionValue ?? "");
        }
        /**
         * Sets the selected option values in field order.
         * @param values - Values to select.
         * @param animate - Whether to animate fields to their selected options.
         */
        setSelectedValues(values, animate = false) {
            if (!this.initialized)
                return;
            if (values === undefined)
                return;
            if (values.length !== this.fieldCount) {
                log.w(`setSelectedValues: expected ${this.fieldCount} values, got ${values.length}`);
                return;
            }
            const indices = [];
            for (let i = 0; i < values.length; i++) {
                const field = this.state.fields.items[i];
                const optionIndex = field.optionValues.indexOf(values[i]);
                if (optionIndex < 0) {
                    log.w(`setSelectedValues: value "${values[i]}" was not found in field ${i}`);
                    return;
                }
                indices.push(optionIndex);
            }
            let didChange = false;
            for (let i = 0; i < indices.length; i++) {
                didChange = this.setFieldOptionIndexInternal(i, indices[i], animate) || didChange;
            }
            if (didChange) {
                this.markSelectedValuesDirty();
            }
        }
        /**
         * Appends field data, or replaces the field data at the given index.
         * @param data - Field data to apply.
         * @param fieldIndex - Field index to replace, or -1 to append a new field.
         */
        setFieldData(data, fieldIndex = -1) {
            if (data === undefined)
                return;
            if (!this.initialized) {
                this.queuePendingSetFieldData(data, fieldIndex);
                return;
            }
            const fieldData = this.fields;
            if (fieldIndex === -1) {
                fieldData.push(data);
                this.appendRuntimeField(data);
                this.markSelectedValuesDirty();
                return;
            }
            if (!(0, UIKitUtilities_1.isValidNumberPickerFieldIndex)(fieldIndex, this.fieldCount)) {
                log.w(`setFieldData: fieldIndex ${fieldIndex} is out of range [0, ${fieldData.length - 1}]`);
                return;
            }
            fieldData[fieldIndex] = data;
            this.replaceRuntimeField(fieldIndex, data);
            this.markSelectedValuesDirty();
        }
        /**
         * Removes field data at the given index.
         * @param fieldIndex - Field index to remove.
         */
        removeFieldData(fieldIndex) {
            if (!this.initialized) {
                this.queuePendingRemoveFieldData(fieldIndex);
                return;
            }
            const fieldData = this.fields;
            if (!(0, UIKitUtilities_1.isValidNumberPickerFieldIndex)(fieldIndex, this.fieldCount)) {
                log.w(`removeFieldData: fieldIndex ${fieldIndex} is out of range [0, ${fieldData.length - 1}]`);
                return;
            }
            const previousSelectedField = this.state.selection.selectedField;
            fieldData.splice(fieldIndex, 1);
            this.removeRuntimeField(fieldIndex, previousSelectedField);
            this.markSelectedValuesDirty();
        }
        initialize() {
            if (this.initialized) {
                return false;
            }
            this.pendingAuthoredChildren = this.getRootContentChildren();
            this.state.selection.isExpanded = this._alwaysExpanded;
            this.updateContainerGeometry();
            this.applyPendingFieldDataOperations();
            this.canvasController ??= new CanvasController_1.CanvasController(this.sceneObject);
            this.canvasController.ensure(this.state.container.size);
            if (!super.initialize()) {
                return false;
            }
            this.applyIntermediateFillDepthWritePolicy();
            this.interactable.allowMultipleInteractors = false;
            this.updateVisualSizes();
            this.updateVisualRenderOrders();
            this.state.selection.selectedField =
                this.state.selection.selectedField === -1 || this.state.fields.items.length === 0
                    ? -1
                    : (0, mathUtils_1.clamp)(this.state.selection.selectedField, 0, this.fieldCount - 1);
            return true;
        }
        release() {
            this.isReleasing = true;
            this.state.batch.canvasBindingDirty = false;
            try {
                this.state.animation.formCancelSet.cancel();
                this.state.animation.selectedFieldFadeCancelSet.cancel();
                this.state.animation.selectedFieldMoveCancelSet.cancel();
                this.state.selection.targetField = null;
                this.state.selection.opacity = 0;
                this.state.selection.fadeTargetOpacity = 0;
                if (this.state.selection.selectedVisual && !isNull(this.state.selection.selectedVisual)) {
                    this.state.selection.selectedVisual.destroy();
                }
                this.state.selection.selectedVisual = null;
                this.state.selection.selectedTransform = null;
                this.state.selection.selectedObject = null;
                super.release();
            }
            finally {
                const canvasController = this.canvasController;
                this.canvasController = null;
                canvasController?.release();
            }
        }
        get isToggle() {
            return !this._alwaysExpanded;
        }
        get shouldEnableInstantDrag() {
            return false;
        }
        onEnabled() {
            super.onEnabled();
            this.invalidateCanvasBinding();
        }
        /**
         * Seeds the committed selection and moves developer-owned children after
         * picker-owned visuals in hierarchy order before Element publishes its
         * initialized event.
         */
        beforeInitialized() {
            super.beforeInitialized();
            this.state.batch.selectedValuesSnapshot = this.getCommittedFieldValues();
            const authoredChildren = this.pendingAuthoredChildren;
            this.pendingAuthoredChildren = null;
            if (authoredChildren) {
                this.moveChildrenToForeground(authoredChildren);
            }
        }
        createDefaultVisual() {
            if (!this.state.batch.updateEvent) {
                this.createBatchUpdateEvent();
            }
            if (!this.state.background.object) {
                this.createBackgroundVisual();
            }
            if (!this._visual) {
                this.createSelectionBandVisual();
            }
            if (!this.state.selection.selectedObject) {
                this.createSelectedFieldVisual();
            }
            if (!this.state.container.object) {
                this.createContainer();
            }
            if (!this.state.fields.layoutObject) {
                this.createHorizontalFieldLayout();
            }
            if (!this.state.container.edgeFadeVisual) {
                this.createEdgeFadeVisual();
            }
        }
        moveChildrenToForeground(authoredChildren) {
            const rootContentChildren = this.getRootContentChildren();
            const childrenToMove = [
                ...authoredChildren.filter((child) => rootContentChildren.includes(child)),
                ...rootContentChildren.filter((child) => !authoredChildren.includes(child))
            ];
            for (const child of childrenToMove) {
                if (!isNull(child) && !this.managedSceneObjects.has(child) && child.getParent() === this.sceneObject) {
                    (0, SceneUtilities_1.reappendChild)(child);
                }
            }
        }
        getRootContentChildren() {
            return super.contentChildren;
        }
        getChildrenParent() {
            return this.isReleasing ? null : this.sceneObject;
        }
        createContainer() {
            this.state.container.object = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(CONTAINER_OBJECT_NAME, this.sceneObject);
            this.state.container.transform = this.state.container.object.getTransform();
            this.managedSceneObjects.add(this.state.container.object);
        }
        createEdgeFadeVisual() {
            const container = this.state.container;
            container.edgeFadeObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(EDGE_FADE_OBJECT_NAME, container.object);
            container.edgeFadeTransform = container.edgeFadeObject.getTransform();
            container.edgeFadeTransform.setLocalPosition(container.edgeFadePosition);
            container.edgeFadeVisual = container.edgeFadeObject.createComponent("RenderMeshVisual");
            container.edgeFadeMesh = new EdgeFadeMesh_1.VerticalEdgeFadeBandMesh();
            container.edgeFadeVisual.mesh = container.edgeFadeMesh.mesh;
            container.edgeFadeVisual.mainMaterial = container.edgeFadeMaterial;
            container.edgeFadeVisual.mainPass.fadeColor = new vec3(Colors_1.NumberPickerBackgroundColor.x, Colors_1.NumberPickerBackgroundColor.y, Colors_1.NumberPickerBackgroundColor.z);
            // Track the background plane with only a small forward separation, keeping
            // the silhouettes aligned without z-fighting or losing scene depth occlusion.
            container.edgeFadeVisual.mainPass.depthTest = true;
            container.edgeFadeVisual.mainPass.depthWrite = false;
            container.edgeFadeVisual.enabled = false;
        }
        createBackgroundVisual() {
            this.state.background.object = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(BACKGROUND_OBJECT_NAME, this.sceneObject);
            this.managedSceneObjects.add(this.state.background.object);
            this.state.background.transform = this.state.background.object.getTransform();
            this.state.background.roundedRectangle = this.state.background.object.createComponent(RoundedRectangle_1.RoundedRectangle.getTypeName());
            this.state.background.roundedRectangle.backgroundColor = Colors_1.NumberPickerBackgroundColor;
            this.state.background.roundedRectangle.cornerRadius = BACKGROUND_CORNER_RADIUS;
            this.state.background.roundedRectangle.border = false;
        }
        createHorizontalFieldLayout() {
            this.state.fields.layoutObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(FIELD_LAYOUT_OBJECT_NAME, this.state.container.object);
            this.state.fields.layout = this.state.fields.layoutObject.createComponent(FlexLayout_1.FlexLayout.getTypeName());
            this.state.fields.layout.autoDiscoverItemsOnStart = false;
            this.state.fields.layout.direction = FlexTypes_1.FlexDirection.Row;
            this.state.fields.layout.alignItems = FlexTypes_1.FlexAlign.Stretch;
            this.state.fields.layout.width = this.getFieldLayoutWidth();
            this.state.fields.layout.height = this.state.container.size.y;
            this.createFieldOptionColumns();
        }
        createFieldOptionColumns() {
            const fieldData = this.fields;
            const fieldCount = fieldData.length;
            const fieldWidth = this.getFieldWidth(fieldCount);
            const fieldItems = [];
            for (let i = 0; i < fieldCount; i++) {
                const field = this.createFieldOptionColumn(i, fieldData[i], fieldWidth);
                this.state.fields.items.push(field);
                fieldItems.push(field.item);
            }
            if (fieldItems.length > 0) {
                this.state.fields.layout.addItems(fieldItems);
            }
        }
        createFieldOptionColumn(fieldIndex, fieldData, fieldWidth = this.getFieldWidth()) {
            const optionValues = (0, UIKitUtilities_1.getNumberPickerFieldOptionValues)(fieldData);
            const wrapAround = (0, UIKitUtilities_1.shouldWrapNumberPickerField)(fieldData, optionValues);
            const renderedOptionValues = this.getRenderedOptionValues(optionValues, wrapAround);
            const fieldObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(`${FIELD_OBJECT_NAME_PREFIX}${fieldIndex}`, this.state.fields.layoutObject);
            const fieldItem = fieldObject.createComponent(FlexItem_1.FlexItem.getTypeName());
            fieldItem.setFlex(1);
            fieldItem.overrideWidth = fieldWidth;
            fieldItem.overrideHeight = this.state.container.size.y;
            const contentObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(`${FIELD_CONTENT_OBJECT_NAME_PREFIX}${fieldIndex}`, fieldObject);
            const contentLayout = contentObject.createComponent(FlexLayout_1.FlexLayout.getTypeName());
            contentLayout.autoDiscoverItemsOnStart = false;
            contentLayout.direction = FlexTypes_1.FlexDirection.Column;
            contentLayout.alignItems = FlexTypes_1.FlexAlign.Stretch;
            contentLayout.width = fieldWidth;
            const initialSelectedIndex = (0, UIKitUtilities_1.getNumberPickerFieldInitialIndex)(fieldData, optionValues);
            const field = {
                object: fieldObject,
                item: fieldItem,
                contentObject: contentObject,
                contentLayout: contentLayout,
                scroller: new NumberPickerFieldScroller_1.NumberPickerFieldScroller(contentObject.getTransform(), initialSelectedIndex),
                committedSelection: {
                    optionIndex: initialSelectedIndex,
                    optionValue: optionValues[initialSelectedIndex] ?? null
                },
                optionValues: optionValues,
                renderedOptionValues: renderedOptionValues,
                options: [],
                contentHeight: this.getFieldContentHeight(renderedOptionValues.length),
                poolStartIndex: -1,
                dragSelectedRenderedIndex: -1,
                dragSelectedPoolStartIndex: -1,
                wrapAround: wrapAround
            };
            this.updateOptionPoolSize(field);
            this.updateFieldLayout(field, renderedOptionValues.length, fieldWidth);
            this.rebalanceOptionPoolForField(field, true);
            return field;
        }
        createOptionRow(fieldObject, poolIndex) {
            const optionObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(`${OPTION_OBJECT_NAME_PREFIX}${poolIndex}`, fieldObject);
            optionObject.getTransform().setLocalPosition(this.state.fields.optionPosition);
            const optionText = optionObject.createComponent("Component.Text");
            this.configureOptionText(optionText, "");
            optionText.depthTest = true;
            optionText.renderOrder = this._renderOrder;
            const optionItem = optionObject.createComponent(FlexItem_1.FlexItem.getTypeName());
            optionItem.setFlex(1);
            return {
                object: optionObject,
                item: optionItem,
                text: optionText,
                textEnabled: true,
                edgeOpacity: 1
            };
        }
        configureOptionText(optionText, text) {
            optionText.text = text;
            optionText.size = this.optionTextSize;
            optionText.textFill.color = Colors_1.ContentIdleGray;
            optionText.horizontalAlignment = HorizontalAlignment.Center;
            optionText.verticalAlignment = VerticalAlignment.Center;
            optionText.horizontalOverflow = HorizontalOverflow.Truncate;
            optionText.verticalOverflow = VerticalOverflow.Truncate;
            optionText.layoutRect = Rect.create(-0.5, 0.5, -0.5, 0.5);
        }
        createSelectionBandVisual() {
            this.state.selection.bandObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(SELECTION_BAND_OBJECT_NAME, this.sceneObject);
            this.managedSceneObjects.add(this.state.selection.bandObject);
            this.state.selection.bandObject.getTransform().setLocalPosition(this.state.selection.bandPosition);
            this.state.selection.bandVisual = this.createSelectionBandRoundedRectangleVisual();
            this.visual = this.state.selection.bandVisual;
        }
        createSelectionBandRoundedRectangleVisual() {
            const visual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                sceneObject: this.state.selection.bandObject,
                style: this.selectionBandStyle
            });
            visual.cornerRadius = SELECTION_BAND_CORNER_RADIUS;
            return visual;
        }
        createSelectedFieldVisual() {
            this.state.selection.selectedObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(SELECTED_FIELD_VISUAL_OBJECT_NAME, this.sceneObject);
            this.state.selection.selectedTransform = this.state.selection.selectedObject.getTransform();
            this.managedSceneObjects.add(this.state.selection.selectedObject);
            this.state.selection.selectedObject.enabled = false;
            this.state.selection.selectedVisual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                sceneObject: this.state.selection.selectedObject,
                style: SELECTED_FIELD_STYLE,
                transparent: true
            });
            this.state.selection.selectedVisual.cornerRadius = SELECTION_BAND_CORNER_RADIUS;
            this.state.selection.targetField = null;
            this.state.selection.fadeTargetOpacity = 0;
            this.setSelectedFieldOpacity(0);
        }
        updateVisualRenderOrders() {
            if (this.state.background.roundedRectangle) {
                this.state.background.roundedRectangle.renderOrder = this._renderOrder;
            }
            for (const field of this.state.fields.items) {
                for (const option of field.options) {
                    option.text.renderOrder = this._renderOrder;
                }
            }
            if (this.state.selection.bandVisual) {
                this.state.selection.bandVisual.renderMeshVisual.renderOrder = this._renderOrder;
            }
            if (this.state.selection.selectedVisual) {
                this.state.selection.selectedVisual.renderMeshVisual.renderOrder = this._renderOrder;
            }
            if (this.state.container.edgeFadeVisual) {
                this.state.container.edgeFadeVisual.renderOrder = this._renderOrder;
            }
        }
        updateVisualSizes() {
            this.updateSelectionBandVisualSize();
            this.updateSelectedFieldVisualSize();
            this.updateContainerVisualSizes();
            this.updateFieldLayoutSizes();
        }
        updateSelectionBandVisualSize() {
            if (!this._visual) {
                return;
            }
            this.state.selection.bandSize.x = this.getFieldLayoutWidth();
            this.state.selection.bandSize.y = this.size.y;
            this.state.selection.bandSize.z = this.size.z;
            this._visual.size = this.state.selection.bandSize;
        }
        updateContainerVisualSizes() {
            this.canvasController?.setSize(this.state.container.size);
            if (this.state.background.roundedRectangle) {
                this.state.background.object.enabled = this.state.background.size.x > 0 && this.state.background.size.y > 0;
                this.state.background.transform?.setLocalPosition(this.state.container.position);
                this.state.background.visualSize.x = this.state.background.size.x;
                this.state.background.visualSize.y = this.state.background.size.y;
                this.state.background.roundedRectangle.size = this.state.background.visualSize;
            }
            this.state.container.transform?.setLocalPosition(this.state.container.position);
            this.updateEdgeFadeVisual();
        }
        updateEdgeFadeVisual() {
            if (!this.state.container.edgeFadeObject ||
                !this.state.container.edgeFadeTransform ||
                !this.state.container.edgeFadeVisual ||
                !this.state.container.edgeFadeMaterial) {
                return;
            }
            const container = this.state.container;
            const backgroundSize = this.state.background.size;
            const fadeSize = backgroundSize.y > 0 ? this.size.y / backgroundSize.y : 0;
            container.edgeFadeScale.x = backgroundSize.x;
            container.edgeFadeScale.y = backgroundSize.y;
            container.edgeFadeScale.z = 1;
            container.edgeFadeTransform.setLocalScale(container.edgeFadeScale);
            container.edgeFadeMesh?.setEdgeRatio(fadeSize);
            container.edgeFadeMaterial.mainPass.fadeSize = fadeSize;
            container.edgeFadeMaterial.mainPass.windowSize = backgroundSize;
            container.edgeFadeMaterial.mainPass.radius = BACKGROUND_CORNER_RADIUS;
            container.edgeFadeVisual.enabled = backgroundSize.x > 0 && backgroundSize.y > 0;
        }
        updateFieldLayoutSizes() {
            if (!this.state.fields.layout) {
                return;
            }
            this.state.fields.layout.width = this.getFieldLayoutWidth();
            this.state.fields.layout.height = this.state.container.size.y;
            const fieldWidth = this.getFieldWidth();
            for (const field of this.state.fields.items) {
                this.updateRenderedOptionsForField(field);
                this.updateFieldLayout(field, field.renderedOptionValues.length, fieldWidth);
                this.rebalanceOptionPoolForField(field, true);
            }
            this.state.fields.layout.markDirty();
        }
        updateRenderedOptionsForField(field) {
            const renderedOptionValues = this.getRenderedOptionValues(field.optionValues, field.wrapAround);
            if (field.renderedOptionValues.length === renderedOptionValues.length &&
                field.renderedOptionValues.every((value, index) => value === renderedOptionValues[index])) {
                this.updateOptionPoolSize(field);
                return;
            }
            field.renderedOptionValues = renderedOptionValues;
            field.poolStartIndex = -1;
            this.updateOptionPoolSize(field);
        }
        // ─── Batching ────────────────────────────────────────────────────────
        createBatchUpdateEvent() {
            this.state.batch.updateEvent = this.createEvent("LateUpdateEvent");
            this.state.batch.updateEvent.enabled = false;
            this.state.batch.updateEvent.bind(() => this.flushBatchedUpdatesAndUpdateEvent());
        }
        markGeometryDirty() {
            if (!this.initialized)
                return;
            this.state.batch.geometryDirty = true;
            this.batchUpdate();
        }
        markVisualSizeDirty() {
            if (!this.initialized)
                return;
            this.state.batch.visualSizeDirty = true;
            this.batchUpdate();
        }
        markFieldLayoutDirty() {
            if (!this.initialized)
                return;
            this.state.batch.fieldLayoutDirty = true;
            this.batchUpdate();
        }
        markRenderOrderDirty() {
            if (!this.initialized)
                return;
            this.state.batch.renderOrderDirty = true;
            this.batchUpdate();
        }
        markColliderDirty() {
            if (!this.initialized)
                return;
            this.state.batch.colliderDirty = true;
            this.batchUpdate();
        }
        markSelectedFieldVisualDirty() {
            if (!this.initialized)
                return;
            this.state.batch.selectedFieldVisualDirty = true;
            this.batchUpdate();
        }
        markSelectedValuesDirty() {
            if (!this.initialized)
                return;
            this.state.batch.selectedValuesDirty = true;
            this.batchUpdate();
        }
        batchUpdate() {
            this.state.batch.updateEvent.enabled = true;
        }
        flushBatchedUpdatesAndUpdateEvent() {
            this.state.batch.updateEvent.enabled = false;
            try {
                this.flushBatchedUpdates();
            }
            finally {
                this.state.batch.updateEvent.enabled = this.hasPendingBatchedUpdates();
            }
        }
        hasPendingBatchedUpdates() {
            return (this.state.batch.canvasBindingDirty ||
                this.state.batch.geometryDirty ||
                this.state.batch.visualSizeDirty ||
                this.state.batch.fieldLayoutDirty ||
                this.state.batch.renderOrderDirty ||
                this.state.batch.colliderDirty ||
                this.state.batch.selectedFieldVisualDirty ||
                this.state.batch.selectedValuesDirty);
        }
        flushBatchedUpdates() {
            const canvasBindingDirty = this.state.batch.canvasBindingDirty;
            const geometryDirty = this.state.batch.geometryDirty;
            const visualSizeDirty = this.state.batch.visualSizeDirty;
            const fieldLayoutDirty = this.state.batch.fieldLayoutDirty;
            const renderOrderDirty = this.state.batch.renderOrderDirty;
            const colliderDirty = this.state.batch.colliderDirty;
            const selectedFieldVisualDirty = this.state.batch.selectedFieldVisualDirty;
            const selectedValuesDirty = this.state.batch.selectedValuesDirty;
            this.state.batch.canvasBindingDirty = false;
            this.state.batch.geometryDirty = false;
            this.state.batch.visualSizeDirty = false;
            this.state.batch.fieldLayoutDirty = false;
            this.state.batch.renderOrderDirty = false;
            this.state.batch.colliderDirty = false;
            this.state.batch.selectedFieldVisualDirty = false;
            this.state.batch.selectedValuesDirty = false;
            try {
                if (geometryDirty) {
                    this.updateContainerGeometry();
                }
                if (visualSizeDirty) {
                    this.updateVisualSizes();
                }
                else if (fieldLayoutDirty) {
                    this.updateFieldLayoutSizes();
                }
                if (renderOrderDirty) {
                    this.updateVisualRenderOrders();
                }
                if (colliderDirty) {
                    this.updateCollider();
                }
                if (selectedFieldVisualDirty) {
                    this.updateSelectedFieldVisual();
                }
                if (selectedValuesDirty) {
                    this.invokeSelectedValuesChangeIfSettled();
                }
                if (canvasBindingDirty) {
                    this.canvasController?.reconcile();
                }
            }
            catch (error) {
                if (canvasBindingDirty) {
                    this.state.batch.canvasBindingDirty = true;
                }
                throw error;
            }
        }
        setState(stateName) {
            super.setState(stateName);
            const shouldBeExpanded = this._alwaysExpanded || this.isExpandedState(stateName);
            if (this.state.selection.isExpanded !== shouldBeExpanded) {
                this.setExpanded(shouldBeExpanded);
            }
        }
        onHoverEnterHandler(event) {
            super.onHoverEnterHandler(event);
            if (event.propagationPhase !== "Target") {
                return;
            }
            this.state.selection.hoveredInteractor = event.interactor;
            this.updateSelectedField();
        }
        onHoverExitHandler(event) {
            super.onHoverExitHandler(event);
            if (event.propagationPhase !== "Target") {
                return;
            }
            if (this.state.selection.hoveredInteractor === event.interactor) {
                this.state.selection.hoveredInteractor = null;
            }
            if (!this._isDragged) {
                this.setSelectedFieldIndex(-1, true);
            }
        }
        onInteractableDragStart(dragEvent) {
            const interactionPosition = this.getInteractionPosition(dragEvent.interactor);
            this.state.selection.activeField = interactionPosition ? this.getFieldAtLocalX(interactionPosition.x) : null;
            if (interactionPosition && this.state.selection.activeField) {
                this._isDragged = true;
                this.state.selection.activeField.scroller.beginDrag(interactionPosition.y);
                this.updateDraggedOptionTextColorsForField(this.state.selection.activeField);
            }
            this.updateSelectedField();
        }
        onInteractableDragUpdate(dragEvent) {
            if (!this._isDragged || !this.state.selection.activeField) {
                return;
            }
            const interactionPosition = this.getInteractionPosition(dragEvent.interactor);
            if (interactionPosition) {
                if (this.state.selection.activeField.scroller.updateDrag(interactionPosition.y)) {
                    this.rebalanceOptionPoolForField(this.state.selection.activeField);
                    this.markSelectedValuesDirty();
                }
            }
        }
        onInteractableDragEnd(_dragEvent) {
            this.endActiveFieldDrag();
            if (!this.getHoveredField()) {
                this.setSelectedFieldIndex(-1, true);
            }
            else {
                this.updateSelectedField();
            }
        }
        update() {
            super.update();
            for (const field of this.state.fields.items) {
                if (field.scroller.update()) {
                    this.rebalanceOptionPoolForField(field);
                    this.markSelectedValuesDirty();
                }
            }
            if (this.state.selection.isExpanded && this.state.selection.hoveredInteractor) {
                this.updateSelectedField();
            }
        }
        updateCollider() {
            if (this._colliderFitElement) {
                const dp = this.deltaPosition;
                const ds = this.deltaScale;
                const dx = dp.x / ds.x;
                const dy = dp.y / ds.y;
                const dz = dp.z / ds.z;
                this._colliderSize.x = this.state.container.size.x + dx;
                this._colliderSize.y = this.state.container.size.y + dy;
                this._colliderSize.z = this.size.z + dz;
                this.colliderShape.size = this._colliderSize;
                this.collider.shape = this.colliderShape;
                this._colliderPosScratch.x = -dx * 0.5 + this.state.container.position.x;
                this._colliderPosScratch.y = -dy * 0.5 + this.state.container.position.y;
                this._colliderPosScratch.z = -dz * 0.5 + this.state.container.position.z;
                this.colliderTransform.setLocalPosition(this._colliderPosScratch);
            }
        }
        setExpanded(expanded) {
            if (this.state.selection.isExpanded === expanded) {
                return;
            }
            this.state.animation.formCancelSet.cancel();
            if (!expanded) {
                this.endActiveFieldDrag();
            }
            const startHeight = this.state.container.size.y;
            const startY = this.state.container.position.y;
            const startBackgroundHeight = this.state.background.size.y;
            const targetHeight = this.getContainerHeight(this.size, expanded);
            const targetY = this.getContainerYOffset(this.size.y, expanded);
            const targetBackgroundHeight = this.getBackgroundHeight(this.size, expanded);
            this.state.selection.isExpanded = expanded;
            this.syncInteractableDraggableState();
            if (expanded) {
                this.updateSelectedField();
            }
            else {
                this.setSelectedFieldIndex(-1, true);
            }
            if (!this.initialized) {
                this.updateContainerGeometry();
                return;
            }
            (0, animate_1.default)({
                duration: FORM_ANIMATION_DURATION,
                easing: expanded ? "ease-out-sine" : "ease-in-sine",
                cancelSet: this.state.animation.formCancelSet,
                update: (t) => {
                    this.updateContainerGeometry(this.size, startHeight + (targetHeight - startHeight) * t, startY + (targetY - startY) * t, startBackgroundHeight + (targetBackgroundHeight - startBackgroundHeight) * t);
                    this.updateVisualSizes();
                },
                ended: () => {
                    this.updateContainerGeometry();
                    this.updateVisualSizes();
                    this.updateCollider();
                }
            });
        }
        syncAlwaysExpandedInteractionMode() {
            if (this._interactableStateMachine) {
                this._interactableStateMachine.isToggle = this.isToggle;
                if (this._interactableStateMachine.toggle) {
                    this._interactableStateMachine.toggle = false;
                }
            }
        }
        recreateSelectionBandVisual() {
            if (!this.state.selection.bandObject) {
                return;
            }
            this.state.selection.bandVisual = this.createSelectionBandRoundedRectangleVisual();
            this.visual = this.state.selection.bandVisual;
            this.applyIntermediateFillDepthWritePolicy();
            this.updateSelectionBandVisualSize();
            this.updateVisualRenderOrders();
        }
        applyIntermediateFillDepthWritePolicy() {
            // The background owns picker depth occlusion. These hierarchy-ordered fills
            // stop writing depth only while developer-owned foreground children need it.
            const effectiveDepthWrite = this.requestedIntermediateFillDepthWrite && this.getRootContentChildren().length === 0;
            super.depthWrite = effectiveDepthWrite;
            if (this.state.selection.selectedVisual) {
                this.state.selection.selectedVisual.depthWrite = effectiveDepthWrite;
            }
        }
        get selectionBandStyle() {
            return this._alwaysExpanded ? ALWAYS_EXPANDED_SELECTION_BAND_STYLE : SELECTION_BAND_STYLE;
        }
        endActiveFieldDrag() {
            const field = this.state.selection.activeField;
            field?.scroller.endDrag();
            this.state.selection.activeField = null;
            this._isDragged = false;
            if (field) {
                this.resetOptionTextColorsForField(field);
            }
        }
        get fields() {
            if (!this._fields) {
                this._fields = [];
            }
            return this._fields;
        }
        queuePendingSetFieldData(data, fieldIndex) {
            if (fieldIndex === -1) {
                this.state.fields.pendingDataOperations.push({ type: "append", data: data });
                return;
            }
            const pendingFieldData = (0, UIKitUtilities_1.applyNumberPickerFieldDataOperations)(this.fields, this.state.fields.pendingDataOperations);
            if (!(0, UIKitUtilities_1.isValidNumberPickerFieldIndex)(fieldIndex, pendingFieldData.length)) {
                log.w(`setFieldData: fieldIndex ${fieldIndex} is out of range [0, ${pendingFieldData.length - 1}]`);
                return;
            }
            this.state.fields.pendingDataOperations.push({ type: "replace", fieldIndex: fieldIndex, data: data });
        }
        queuePendingRemoveFieldData(fieldIndex) {
            const pendingFieldData = (0, UIKitUtilities_1.applyNumberPickerFieldDataOperations)(this.fields, this.state.fields.pendingDataOperations);
            if (!(0, UIKitUtilities_1.isValidNumberPickerFieldIndex)(fieldIndex, pendingFieldData.length)) {
                log.w(`removeFieldData: fieldIndex ${fieldIndex} is out of range [0, ${pendingFieldData.length - 1}]`);
                return;
            }
            this.state.fields.pendingDataOperations.push({ type: "remove", fieldIndex: fieldIndex });
        }
        applyPendingFieldDataOperations() {
            if (this.state.fields.pendingDataOperations.length === 0) {
                return;
            }
            this._fields = (0, UIKitUtilities_1.applyNumberPickerFieldDataOperations)(this.fields, this.state.fields.pendingDataOperations);
            this.state.fields.pendingDataOperations.length = 0;
        }
        setSelectedFieldIndex(fieldIndex, updateVisual) {
            if (!(0, UIKitUtilities_1.isValidNumberPickerFieldIndex)(fieldIndex, this.fieldCount) && fieldIndex !== -1) {
                return;
            }
            const nextSelectedField = this.fieldCount > 0 ? fieldIndex : -1;
            if (nextSelectedField === this.state.selection.selectedField) {
                if (updateVisual) {
                    this.markSelectedFieldVisualDirty();
                }
                return;
            }
            this.state.selection.selectedField = nextSelectedField;
            this.events.selectedFieldChange.invoke(this.state.selection.selectedField);
            if (updateVisual) {
                this.markSelectedFieldVisualDirty();
            }
        }
        updateSelectedFieldVisual() {
            const selection = this.state.selection;
            if (!selection.isExpanded) {
                this.hideSelectedFieldVisual();
                return;
            }
            const field = this._isDragged && selection.activeField
                ? selection.activeField
                : this.state.fields.items[selection.selectedField];
            if (!field) {
                this.hideSelectedFieldVisual();
                return;
            }
            selection.position.x = this.getFieldCenterX(field);
            selection.position.y = 0;
            selection.position.z = SELECTED_FIELD_VISUAL_Z_OFFSET;
            this.showSelectedField(field, selection.position, this._isDragged ? Element_1.StateName.triggered : Element_1.StateName.hovered);
        }
        setFieldOptionIndexInternal(fieldIndex, index, animate) {
            const field = this.state.fields.items[fieldIndex];
            if (!field) {
                return false;
            }
            if (!Number.isInteger(index)) {
                log.w(`setFieldOptionIndex: index ${index} is not an integer`);
                return false;
            }
            if (field.optionValues.length === 0) {
                log.w(`setFieldOptionIndex: field ${fieldIndex} has no options`);
                return false;
            }
            if (index < 0 || index >= field.optionValues.length) {
                log.w(`setFieldOptionIndex: index ${index} is out of range [0, ${field.optionValues.length - 1}]`);
                return false;
            }
            if (this.state.selection.activeField === field) {
                this.endActiveFieldDrag();
            }
            const didChange = field.scroller.setSelectedIndex(index, animate);
            if (didChange || !animate) {
                this.rebalanceOptionPoolForField(field, true);
            }
            const didCommit = !animate && this.commitLiveFieldSelection(field);
            return didChange || didCommit;
        }
        setFieldOptionValueInternal(fieldIndex, value, animate) {
            const field = this.state.fields.items[fieldIndex];
            if (!field) {
                return false;
            }
            const optionIndex = field.optionValues.indexOf(value);
            if (optionIndex < 0) {
                log.w(`setFieldOptionValue: value "${value}" was not found in field ${fieldIndex}`);
                return false;
            }
            return this.setFieldOptionIndexInternal(fieldIndex, optionIndex, animate);
        }
        appendRuntimeField(data) {
            if (!this.state.fields.layout) {
                return;
            }
            const previousSelectedField = this.state.selection.selectedField;
            const field = this.createFieldOptionColumn(this.state.fields.items.length, data, this.getFieldWidth(this.state.fields.items.length + 1));
            this.state.fields.items.push(field);
            this.state.fields.layout.addItems([field.item]);
            this.syncFieldLayoutItemOrder();
            this.markRuntimeFieldLayoutDirty();
            this.clampSelectedFieldAfterFieldMutation(previousSelectedField);
        }
        replaceRuntimeField(fieldIndex, data) {
            if (!this.state.fields.layout || !this.state.fields.items[fieldIndex]) {
                return;
            }
            const previousSelectedField = this.state.selection.selectedField;
            const oldField = this.state.fields.items[fieldIndex];
            this.destroyRuntimeField(oldField);
            const newField = this.createFieldOptionColumn(fieldIndex, data, this.getFieldWidth());
            this.state.fields.items[fieldIndex] = newField;
            this.state.fields.layout.addItems([newField.item]);
            this.syncFieldLayoutItemOrder();
            this.markRuntimeFieldLayoutDirty();
            this.clampSelectedFieldAfterFieldMutation(previousSelectedField);
        }
        removeRuntimeField(fieldIndex, previousSelectedField) {
            if (!this.state.fields.layout || !this.state.fields.items[fieldIndex]) {
                this.clampSelectedFieldAfterFieldMutation(previousSelectedField);
                return;
            }
            const removedField = this.state.fields.items.splice(fieldIndex, 1)[0];
            this.destroyRuntimeField(removedField);
            this.syncFieldLayoutItemOrder();
            this.markRuntimeFieldLayoutDirty();
            let preferredSelectedField = previousSelectedField;
            if (previousSelectedField === fieldIndex) {
                preferredSelectedField = Math.min(fieldIndex, this.fieldCount - 1);
            }
            else if (previousSelectedField > fieldIndex) {
                preferredSelectedField = previousSelectedField - 1;
            }
            this.clampSelectedFieldAfterFieldMutation(preferredSelectedField);
        }
        destroyRuntimeField(field) {
            if (this.state.selection.activeField === field) {
                this.endActiveFieldDrag();
            }
            if (this.state.selection.targetField === field) {
                this.hideSelectedFieldVisual();
            }
            if (this.state.fields.layout) {
                this.state.fields.layout.removeItems([field.item]);
            }
            if (field.object && !isNull(field.object)) {
                field.object.destroy();
            }
        }
        syncFieldLayoutItemOrder() {
            if (!this.state.fields.layout || this.state.fields.layout.itemCount !== this.state.fields.items.length) {
                return;
            }
            this.state.fields.layout.reorderItems(this.state.fields.items.map((field) => field.item));
        }
        markRuntimeFieldLayoutDirty() {
            this.markGeometryDirty();
            this.markVisualSizeDirty();
            this.markFieldLayoutDirty();
            this.markRenderOrderDirty();
            this.markColliderDirty();
        }
        clampSelectedFieldAfterFieldMutation(preferredSelectedField) {
            if (preferredSelectedField === -1) {
                this.setSelectedFieldIndex(-1, this.state.selection.isExpanded);
                return;
            }
            const nextSelectedField = this.state.fields.items.length > 0 ? (0, mathUtils_1.clamp)(preferredSelectedField, 0, this.state.fields.items.length - 1) : -1;
            this.setSelectedFieldIndex(nextSelectedField, this.state.selection.isExpanded);
        }
        invokeSelectedValuesChangeIfSettled() {
            if (!this.areSelectedValuesSettled()) {
                this.state.batch.selectedValuesDirty = true;
                return;
            }
            const nextSelection = this.captureLiveSelection();
            const selectedValues = nextSelection.map((field) => field.optionValue);
            const selectedValuesChanged = !this.areSelectedFieldValuesEqual(this.state.batch.selectedValuesSnapshot, selectedValues);
            for (let i = 0; i < nextSelection.length; i++) {
                this.state.fields.items[i].committedSelection = nextSelection[i];
            }
            if (!selectedValuesChanged) {
                return;
            }
            this.state.batch.selectedValuesSnapshot = selectedValues.slice();
            this.events.selectedValuesChange.invoke(this.getSelectedValues());
        }
        captureLiveSelection() {
            return this.state.fields.items.map((field) => this.captureLiveFieldSelection(field));
        }
        captureLiveFieldSelection(field) {
            const optionIndex = field.scroller.selectedIndex;
            return {
                optionIndex: optionIndex,
                optionValue: field.optionValues[optionIndex] ?? null
            };
        }
        commitLiveFieldSelection(field) {
            const nextSelection = this.captureLiveFieldSelection(field);
            if (field.committedSelection.optionIndex === nextSelection.optionIndex &&
                field.committedSelection.optionValue === nextSelection.optionValue) {
                return false;
            }
            field.committedSelection = nextSelection;
            return true;
        }
        getCommittedFieldValues() {
            return this.state.fields.items.map((field) => field.committedSelection.optionValue);
        }
        areSelectedValuesSettled() {
            for (const field of this.state.fields.items) {
                if (!field.scroller.isSettled) {
                    return false;
                }
            }
            return true;
        }
        areSelectedFieldValuesEqual(a, b) {
            if (a.length !== b.length) {
                return false;
            }
            for (let i = 0; i < a.length; i++) {
                if (a[i] !== b[i]) {
                    return false;
                }
            }
            return true;
        }
        updateSelectedField() {
            const selection = this.state.selection;
            if (!selection.selectedObject || !selection.selectedVisual) {
                return;
            }
            const field = this._isDragged && selection.activeField ? selection.activeField : this.getHoveredField();
            if (!field) {
                this.setSelectedFieldIndex(-1, true);
                return;
            }
            this.setSelectedFieldIndex(this.state.fields.items.indexOf(field), false);
            this.markSelectedFieldVisualDirty();
        }
        getHoveredField() {
            if (!this.state.selection.isExpanded) {
                return null;
            }
            if (!this.state.selection.hoveredInteractor) {
                return null;
            }
            const interactionPosition = this.getInteractionPosition(this.state.selection.hoveredInteractor);
            if (!interactionPosition || !this.isInteractionInsideContainer(interactionPosition)) {
                return null;
            }
            return this.getFieldAtLocalX(interactionPosition.x);
        }
        isInteractionInsideContainer(interactionPosition) {
            const leftEdge = this.state.container.size.x * -0.5;
            const rightEdge = this.state.container.size.x * 0.5;
            const bottomEdge = this.state.container.position.y - this.state.container.size.y * 0.5;
            const topEdge = this.state.container.position.y + this.state.container.size.y * 0.5;
            return (interactionPosition.x >= leftEdge &&
                interactionPosition.x <= rightEdge &&
                interactionPosition.y >= bottomEdge &&
                interactionPosition.y <= topEdge);
        }
        getFieldCenterX(field) {
            const fieldIndex = this.state.fields.items.indexOf(field);
            if (fieldIndex < 0) {
                return 0;
            }
            return this.getFieldLayoutWidth() * -0.5 + this.getFieldWidth() * (fieldIndex + 0.5);
        }
        updateSelectedFieldVisualSize() {
            if (!this.state.selection.selectedVisual) {
                return;
            }
            const selectedFieldVisualHeight = this.size.y * SELECTED_FIELD_VISUAL_SIZE_RATIO;
            const selectedFieldVisualVerticalInset = Math.max(0, (this.size.y - selectedFieldVisualHeight) * 0.5);
            const selectedFieldVisualWidth = Math.min(selectedFieldVisualHeight, this.getFieldWidth() - selectedFieldVisualVerticalInset * 2);
            this.state.selection.size.x = selectedFieldVisualWidth;
            this.state.selection.size.y = selectedFieldVisualHeight;
            this.state.selection.size.z = this.size.z;
            this.state.selection.selectedVisual.size = this.state.selection.size;
        }
        hideSelectedFieldVisual() {
            if (!this.state.selection.selectedObject || !this.state.selection.selectedVisual) {
                return;
            }
            const wasTargetingField = this.state.selection.targetField !== null;
            this.state.selection.targetField = null;
            if (wasTargetingField) {
                this.state.animation.selectedFieldMoveCancelSet.cancel();
            }
            this.animateSelectedFieldOpacity(0);
        }
        showSelectedField(field, targetPosition, stateName) {
            const selection = this.state.selection;
            if (!selection.selectedObject || !selection.selectedTransform || !selection.selectedVisual) {
                return;
            }
            const wasHidden = !selection.selectedObject.enabled || selection.opacity <= SELECTED_FIELD_OPACITY_EPSILON;
            const targetChanged = selection.targetField !== field || !(0, UIKitUtilities_1.isEqual)(selection.moveTargetPosition, targetPosition);
            selection.selectedVisual.setState(stateName);
            selection.selectedObject.enabled = true;
            selection.targetField = field;
            if (wasHidden) {
                this.snapSelectedFieldToPosition(targetPosition);
            }
            else if (targetChanged) {
                this.animateSelectedFieldMove(targetPosition);
            }
            this.animateSelectedFieldOpacity(1);
        }
        snapSelectedFieldToPosition(targetPosition) {
            if (!this.state.selection.selectedTransform) {
                return;
            }
            this.state.animation.selectedFieldMoveCancelSet.cancel();
            this.state.selection.moveTargetPosition.copyFrom(targetPosition);
            this.state.selection.selectedTransform.setLocalPosition(this.state.selection.moveTargetPosition);
        }
        animateSelectedFieldMove(targetPosition) {
            const selection = this.state.selection;
            if (!selection.selectedTransform) {
                return;
            }
            this.state.animation.selectedFieldMoveCancelSet.cancel();
            selection.moveStartPosition.copyFrom(selection.selectedTransform.getLocalPosition());
            selection.moveTargetPosition.copyFrom(targetPosition);
            if ((0, UIKitUtilities_1.isEqual)(selection.moveStartPosition, selection.moveTargetPosition)) {
                selection.selectedTransform.setLocalPosition(selection.moveTargetPosition);
                return;
            }
            (0, animate_1.default)({
                duration: SELECTED_FIELD_MOVE_ANIMATION_DURATION,
                easing: "ease-out-sine",
                cancelSet: this.state.animation.selectedFieldMoveCancelSet,
                update: (t) => {
                    if (!selection.selectedTransform) {
                        return;
                    }
                    selection.animatedPosition.x =
                        selection.moveStartPosition.x + (selection.moveTargetPosition.x - selection.moveStartPosition.x) * t;
                    selection.animatedPosition.y =
                        selection.moveStartPosition.y + (selection.moveTargetPosition.y - selection.moveStartPosition.y) * t;
                    selection.animatedPosition.z =
                        selection.moveStartPosition.z + (selection.moveTargetPosition.z - selection.moveStartPosition.z) * t;
                    selection.selectedTransform.setLocalPosition(selection.animatedPosition);
                },
                ended: () => {
                    if (selection.selectedTransform) {
                        selection.selectedTransform.setLocalPosition(selection.moveTargetPosition);
                    }
                }
            });
        }
        animateSelectedFieldOpacity(targetOpacity) {
            const selection = this.state.selection;
            if (!selection.selectedObject || !selection.selectedVisual) {
                return;
            }
            const clampedTargetOpacity = (0, mathUtils_1.clamp)(targetOpacity, 0, 1);
            const targetUnchanged = Math.abs(selection.fadeTargetOpacity - clampedTargetOpacity) <= SELECTED_FIELD_OPACITY_EPSILON;
            const opacityAtTarget = Math.abs(selection.opacity - clampedTargetOpacity) <= SELECTED_FIELD_OPACITY_EPSILON;
            if (targetUnchanged) {
                if (opacityAtTarget) {
                    this.setSelectedFieldOpacity(clampedTargetOpacity);
                    this.updateSelectedFieldEnabledForOpacity(clampedTargetOpacity);
                }
                return;
            }
            this.state.animation.selectedFieldFadeCancelSet.cancel();
            selection.fadeTargetOpacity = clampedTargetOpacity;
            if (opacityAtTarget) {
                this.setSelectedFieldOpacity(clampedTargetOpacity);
                this.updateSelectedFieldEnabledForOpacity(clampedTargetOpacity);
                return;
            }
            const startOpacity = selection.opacity;
            (0, animate_1.default)({
                duration: FORM_ANIMATION_DURATION,
                easing: clampedTargetOpacity > startOpacity ? "ease-out-sine" : "ease-in-sine",
                cancelSet: this.state.animation.selectedFieldFadeCancelSet,
                update: (t) => {
                    this.setSelectedFieldOpacity(startOpacity + (clampedTargetOpacity - startOpacity) * t);
                },
                ended: () => {
                    this.setSelectedFieldOpacity(clampedTargetOpacity);
                    this.updateSelectedFieldEnabledForOpacity(clampedTargetOpacity);
                }
            });
        }
        updateSelectedFieldEnabledForOpacity(opacity) {
            if (!this.state.selection.selectedObject) {
                return;
            }
            if (opacity <= SELECTED_FIELD_OPACITY_EPSILON && this.state.selection.targetField === null) {
                this.state.selection.selectedObject.enabled = false;
            }
        }
        setSelectedFieldOpacity(opacity) {
            this.state.selection.opacity = (0, mathUtils_1.clamp)(opacity, 0, 1);
            if (this.state.selection.selectedVisual) {
                this.state.selection.selectedVisual.opacity = this.state.selection.opacity;
            }
        }
        updateContainerGeometry(size = this.size, containerHeight = this.getContainerHeight(size, this.state.selection.isExpanded), containerYOffset = this.getContainerYOffset(size.y, this.state.selection.isExpanded), backgroundHeight = this.getBackgroundHeight(size, this.state.selection.isExpanded), backgroundWidth = this.getBackgroundWidth(size, backgroundHeight)) {
            this.state.container.size.x = size.x;
            this.state.container.size.y = containerHeight;
            this.state.container.position.y = containerYOffset;
            this.state.background.size.x = backgroundWidth;
            this.state.background.size.y = backgroundHeight;
        }
        getContainerHeight(size, expanded) {
            return size.y * this.getActiveRowCount(expanded);
        }
        getBackgroundHeight(size, expanded) {
            return expanded ? this.getContainerHeight(size, true) : 0;
        }
        getBackgroundWidth(size, backgroundHeight) {
            if (size.y === 0) {
                return 0;
            }
            return size.x * (0, mathUtils_1.clamp)(backgroundHeight / size.y, 0, 1);
        }
        updateFieldLayout(field, optionCount, fieldWidth = this.getFieldWidth()) {
            field.item.overrideWidth = fieldWidth;
            field.item.overrideHeight = this.state.container.size.y;
            const contentHeight = this.getFieldContentHeight(optionCount);
            const visibleRowCount = this.visibleRowCount;
            field.contentHeight = contentHeight;
            field.contentLayout.width = fieldWidth;
            field.contentLayout.height = contentHeight;
            for (const option of field.options) {
                option.text.size = this.optionTextSize;
            }
            field.scroller.configure({
                rowHeight: this.size.y,
                windowHeight: this.state.container.size.y,
                contentHeight: contentHeight,
                optionCount: optionCount,
                wrapAround: field.wrapAround,
                logicalOptionCount: field.optionValues.length,
                visibleRowCount: visibleRowCount
            });
        }
        updateOptionPoolSize(field) {
            const targetPoolSize = this.getOptionPoolSize(field.renderedOptionValues.length);
            if (field.options.length === targetPoolSize) {
                return;
            }
            if (targetPoolSize < field.options.length) {
                const removedOptions = field.options.splice(targetPoolSize);
                if (removedOptions.length > 0) {
                    field.contentLayout.removeItems(removedOptions.map((option) => option.item));
                    for (const option of removedOptions) {
                        option.object.destroy();
                    }
                }
            }
            else {
                const addedOptions = [];
                for (let i = field.options.length; i < targetPoolSize; i++) {
                    const option = this.createOptionRow(field.contentObject, i);
                    field.options.push(option);
                    addedOptions.push(option);
                }
                if (addedOptions.length > 0) {
                    field.contentLayout.addItems(addedOptions.map((option) => option.item));
                }
            }
            field.poolStartIndex = -1;
        }
        rebalanceOptionPoolForField(field, force = false) {
            const renderedOptionCount = field.renderedOptionValues.length;
            const activeCount = Math.min(field.options.length, renderedOptionCount);
            if (renderedOptionCount === 0 || activeCount === 0) {
                if (field.poolStartIndex !== 0 || force) {
                    field.poolStartIndex = 0;
                    field.contentLayout.paddingTop = 0;
                    field.contentLayout.paddingBottom = 0;
                    field.contentLayout.forceLayout();
                }
                return;
            }
            const maxStartIndex = Math.max(0, renderedOptionCount - activeCount);
            const contentPositionY = field.scroller.contentPositionY;
            const contentTopInWindow = field.contentHeight * 0.5 - this.fieldTopPadding + contentPositionY;
            const firstVisibleIndex = Math.floor((contentTopInWindow - this.state.container.size.y * 0.5) / this.size.y);
            const poolStartIndex = (0, mathUtils_1.clamp)(firstVisibleIndex - OPTION_POOL_BUFFER_ROWS, 0, maxStartIndex);
            if (!force && poolStartIndex === field.poolStartIndex) {
                this.updateDraggedOptionTextColorsForField(field);
                this.updateOptionTextOpacitiesForField(field, contentPositionY);
                return;
            }
            field.poolStartIndex = poolStartIndex;
            field.contentLayout.paddingTop = this.fieldTopPadding + poolStartIndex * this.size.y;
            field.contentLayout.paddingBottom =
                this.fieldBottomPadding + (renderedOptionCount - poolStartIndex - activeCount) * this.size.y;
            for (let i = 0; i < activeCount; i++) {
                field.options[i].text.text = field.renderedOptionValues[poolStartIndex + i];
            }
            field.contentLayout.forceLayout();
            this.updateDraggedOptionTextColorsForField(field);
            this.updateOptionTextOpacitiesForField(field, contentPositionY);
        }
        updateDraggedOptionTextColorsForField(field) {
            if (!this._isDragged || this.state.selection.activeField !== field) {
                return;
            }
            const selectedRenderedIndex = field.scroller.selectedRenderedIndex;
            if (field.dragSelectedRenderedIndex === selectedRenderedIndex &&
                field.dragSelectedPoolStartIndex === field.poolStartIndex) {
                return;
            }
            this.updateOptionTextColorsForField(field, selectedRenderedIndex);
            field.dragSelectedRenderedIndex = selectedRenderedIndex;
            field.dragSelectedPoolStartIndex = field.poolStartIndex;
        }
        resetOptionTextColorsForField(field) {
            this.updateOptionTextColorsForField(field, -1);
            field.dragSelectedRenderedIndex = -1;
            field.dragSelectedPoolStartIndex = -1;
        }
        updateOptionTextColorsForField(field, selectedRenderedIndex) {
            const activeCount = Math.min(field.options.length, field.renderedOptionValues.length);
            for (let i = 0; i < field.options.length; i++) {
                const renderedIndex = field.poolStartIndex + i;
                const isSelectedDraggedOption = i < activeCount && selectedRenderedIndex >= 0 && renderedIndex === selectedRenderedIndex;
                this.applyOptionTextColor(field.options[i], isSelectedDraggedOption ? Colors_1.NumberPickerDraggedSelectedOptionTextColor : Colors_1.ContentIdleGray);
            }
        }
        updateOptionTextOpacitiesForField(field, contentPositionY) {
            const activeCount = Math.min(field.options.length, field.renderedOptionValues.length);
            const rowHeight = Math.max(0, this.size.y);
            const edgeFadeCenterY = this.state.container.position.y + this.state.container.edgeFadePosition.y;
            const edgeFadeHalfHeight = Math.max(0, this.state.background.size.y * 0.5);
            const selectionBandCenterY = this.state.selection.bandPosition.y;
            const selectionBandHalfHeight = rowHeight * 0.5;
            // The visible window is the union of the animated edge-fade plane and the
            // fixed selection band; their bounds diverge during form transitions.
            let coveredBottomY = selectionBandCenterY - selectionBandHalfHeight;
            let coveredTopY = selectionBandCenterY + selectionBandHalfHeight;
            if (edgeFadeHalfHeight > 0) {
                coveredBottomY = Math.min(coveredBottomY, edgeFadeCenterY - edgeFadeHalfHeight);
                coveredTopY = Math.max(coveredTopY, edgeFadeCenterY + edgeFadeHalfHeight);
            }
            // Finish fading before glyphs cross the finite edge-fade overlay, preventing
            // their outer pixels from reappearing after the overlay has hidden them.
            const fadeOutInset = rowHeight * OPTION_TEXT_FADE_OUT_INSET_RATIO;
            const bottomFadeDistance = Math.min(rowHeight, Math.max(0, selectionBandCenterY - coveredBottomY));
            const topFadeDistance = Math.min(rowHeight, Math.max(0, coveredTopY - selectionBandCenterY));
            const bottomFadeRange = bottomFadeDistance - fadeOutInset;
            const topFadeRange = topFadeDistance - fadeOutInset;
            const firstRowCenterY = contentPositionY + field.contentHeight * 0.5 - this.fieldTopPadding - rowHeight * 0.5;
            const selectedRenderedIndex = this._isDragged && this.state.selection.activeField === field ? field.scroller.selectedRenderedIndex : -1;
            for (let i = 0; i < field.options.length; i++) {
                const renderedIndex = field.poolStartIndex + i;
                const rowCenterY = firstRowCenterY - renderedIndex * rowHeight;
                const pickerRowCenterY = this.state.container.position.y + rowCenterY;
                let edgeOpacity = 0;
                if (i < activeCount && bottomFadeRange > 0 && topFadeRange > 0) {
                    const bottomOpacity = (0, mathUtils_1.clamp)((pickerRowCenterY - coveredBottomY - fadeOutInset) / bottomFadeRange, 0, 1);
                    const topOpacity = (0, mathUtils_1.clamp)((coveredTopY - pickerRowCenterY - fadeOutInset) / topFadeRange, 0, 1);
                    edgeOpacity = Math.min(bottomOpacity, topOpacity);
                }
                const option = field.options[i];
                const opacityAtEndpoint = edgeOpacity === 0 || edgeOpacity === 1;
                if (!opacityAtEndpoint && Math.abs(option.edgeOpacity - edgeOpacity) < OPTION_TEXT_OPACITY_STEP) {
                    continue;
                }
                // The edge-fade shader supplies the continuous visual transition. This
                // secondary row opacity only prevents glyphs escaping its finite bounds,
                // so quantize it to bound native Text color writes and visual re-preps.
                edgeOpacity = Math.round(edgeOpacity / OPTION_TEXT_OPACITY_STEP) * OPTION_TEXT_OPACITY_STEP;
                if (option.edgeOpacity === edgeOpacity) {
                    continue;
                }
                option.edgeOpacity = edgeOpacity;
                this.applyOptionTextColor(option, selectedRenderedIndex >= 0 && renderedIndex === selectedRenderedIndex
                    ? Colors_1.NumberPickerDraggedSelectedOptionTextColor
                    : Colors_1.ContentIdleGray);
            }
        }
        applyOptionTextColor(option, baseColor) {
            const alpha = baseColor.a * option.edgeOpacity;
            this.optionTextDisplayColor.r = baseColor.r;
            this.optionTextDisplayColor.g = baseColor.g;
            this.optionTextDisplayColor.b = baseColor.b;
            this.optionTextDisplayColor.a = alpha;
            option.text.textFill.color = this.optionTextDisplayColor;
            const textEnabled = alpha > 0;
            if (option.textEnabled !== textEnabled) {
                option.textEnabled = textEnabled;
                option.text.enabled = textEnabled;
            }
        }
        getFieldAtLocalX(localX) {
            const fieldCount = this.state.fields.items.length;
            if (fieldCount === 0) {
                return null;
            }
            const fieldLayoutWidth = this.getFieldLayoutWidth();
            const leftEdge = fieldLayoutWidth * -0.5;
            const rightEdge = fieldLayoutWidth * 0.5;
            if (localX < leftEdge || localX > rightEdge) {
                return null;
            }
            const fieldWidth = fieldLayoutWidth / fieldCount;
            const fieldIndex = (0, mathUtils_1.clamp)(Math.floor((localX - leftEdge) / fieldWidth), 0, fieldCount - 1);
            return this.state.fields.items[fieldIndex];
        }
        getFieldWidth(fieldCount = this.state.fields.items.length) {
            const fieldLayoutWidth = this.getFieldLayoutWidth();
            return fieldCount > 0 ? fieldLayoutWidth / fieldCount : fieldLayoutWidth;
        }
        getFieldLayoutWidth() {
            return this.size.x - SELECTION_BAND_HORIZONTAL_PADDING * 2;
        }
        getFieldContentHeight(optionCount) {
            if (optionCount <= 0) {
                return this.state.container.size.y;
            }
            return this.size.y * optionCount + this.fieldTopPadding + this.fieldBottomPadding;
        }
        getOptionPoolSize(renderedOptionCount) {
            if (renderedOptionCount <= 0) {
                return 0;
            }
            return Math.min(renderedOptionCount, this.visibleRowCount + OPTION_POOL_BUFFER_ROWS * 2);
        }
        getRenderedOptionValues(optionValues, wrapAround) {
            if (!wrapAround || optionValues.length <= 1) {
                return optionValues;
            }
            const bufferRowCount = this.wrapAroundBufferRowCount;
            const renderedOptionCount = optionValues.length + bufferRowCount * 2;
            const renderedOptionValues = [];
            for (let i = 0; i < renderedOptionCount; i++) {
                renderedOptionValues.push(optionValues[(0, UIKitUtilities_1.positiveModulo)(i - bufferRowCount, optionValues.length)]);
            }
            return renderedOptionValues;
        }
        getContainerYOffset(rowHeight = this.size.y, expanded = this.state.selection.isExpanded) {
            return this.getActiveRowCount(expanded) % 2 === 0 ? rowHeight * -0.5 : 0;
        }
        get optionTextSize() {
            return this.size.y * OPTION_TEXT_SIZE_SCALE;
        }
        get fieldTopPadding() {
            return Math.max(0, this.state.container.size.y * 0.5 - this.snapAnchorY - this.size.y * 0.5);
        }
        get fieldBottomPadding() {
            return Math.max(0, this.state.container.size.y * 0.5 + this.snapAnchorY - this.size.y * 0.5);
        }
        get visibleRowCount() {
            return (0, UIKitUtilities_1.getNumberPickerVisibleRowCount)(this.state.container.size.y, this.size.y, this.activeRowCount);
        }
        get wrapAroundBufferRowCount() {
            return this.visibleRowCount + WRAP_AROUND_EXTRA_BUFFER_ROWS;
        }
        get snapAnchorY() {
            return -this.state.container.position.y;
        }
        get activeRowCount() {
            return this.getActiveRowCount(this.state.selection.isExpanded);
        }
        getActiveRowCount(expanded) {
            return expanded ? this.numberOfRowsShown : 1;
        }
        isExpandedState(stateName) {
            return (stateName === Element_1.StateName.toggledDefault ||
                stateName === Element_1.StateName.toggledHovered ||
                stateName === Element_1.StateName.toggledTriggered);
        }
    };
    __setFunctionName(_classThis, "NumberPicker");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        NumberPicker = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return NumberPicker = _classThis;
})();
exports.NumberPicker = NumberPicker;
//# sourceMappingURL=NumberPicker.js.map