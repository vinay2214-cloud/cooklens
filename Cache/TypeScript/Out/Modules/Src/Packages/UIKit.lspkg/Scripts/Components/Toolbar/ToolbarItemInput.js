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
exports.ToolbarItemInput = void 0;
var __selfType = requireType("./ToolbarItemInput");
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
const ToolbarFlexMapping_1 = require("./Helpers/ToolbarFlexMapping");
const ToolbarSchema_1 = require("./Types/ToolbarSchema");
const DEFAULT_MANUAL_SIZES = {
    BUTTON: new vec2(3, 3),
    TEXTFIELD: new vec2(12, 3),
    SLIDER: new vec2(12, 3),
    TOGGLE: new vec2(6, 3),
    SEPARATOR: new vec2(0.1, 3),
    CUSTOM: new vec2(3, 3)
};
let ToolbarItemInput = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var ToolbarItemInput = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.itemType = this.itemType;
            this.id = this.id;
            this.alignment = this.alignment;
            this.customObject = this.customObject;
            this.buttonType = this.buttonType;
            this.icon = this.icon;
            this.iconSizeMode = this.iconSizeMode;
            this.text = this.text;
            this.iconAlignment = this.iconAlignment;
            this.textAlignment = this.textAlignment;
            this.hideTextWhenTooSmall = this.hideTextWhenTooSmall;
            this.buttonTheme = this.buttonTheme;
            this.buttonStyle = this.buttonStyle;
            this.buttonBehavior = this.buttonBehavior;
            // showIf takes one condition, so these follow the behaviour dropdown, which
            // itself only shows for the button type.
            this.buttonIsOn = this.buttonIsOn;
            this.holdSeconds = this.holdSeconds;
            this.drainSeconds = this.drainSeconds;
            this.holdRepeatable = this.holdRepeatable;
            this.voiceFormat = this.voiceFormat;
            this.color = this.color;
            this.placeholder = this.placeholder;
            this.textFieldTextAlignment = this.textFieldTextAlignment;
            this.textFieldIcon = this.textFieldIcon;
            this.min = this.min;
            this.max = this.max;
            this.value = this.value;
            this.step = this.step;
            this.segmented = this.segmented;
            this.numberOfSegments = this.numberOfSegments;
            this.isOn = this.isOn;
            this.buttonSizeMode = this.buttonSizeMode;
            this.buttonManualSize = this.buttonManualSize;
            this.buttonCrossAxisSize = this.buttonCrossAxisSize;
            this.customSizeMode = this.customSizeMode;
            this.customManualSize = this.customManualSize;
            this.customCrossAxisSize = this.customCrossAxisSize;
            this.textFieldSizeMode = this.textFieldSizeMode;
            this.textFieldManualSize = this.textFieldManualSize;
            this.textFieldCrossAxisSize = this.textFieldCrossAxisSize;
            this.sliderSizeMode = this.sliderSizeMode;
            this.sliderManualSize = this.sliderManualSize;
            this.sliderCrossAxisSize = this.sliderCrossAxisSize;
            this.toggleSizeMode = this.toggleSizeMode;
            this.toggleManualSize = this.toggleManualSize;
            this.toggleCrossAxisSize = this.toggleCrossAxisSize;
            this.thickness = this.thickness;
            this.height = this.height;
            this.isAttachedComponent = this.isAttachedComponent;
            this.attachTo = this.attachTo;
            this.attachmentPosition = this.attachmentPosition;
            this.attachmentOffset = this.attachmentOffset;
            this.inactive = this.inactive;
            this._cachedDirection = null;
        }
        __initialize() {
            super.__initialize();
            this.itemType = this.itemType;
            this.id = this.id;
            this.alignment = this.alignment;
            this.customObject = this.customObject;
            this.buttonType = this.buttonType;
            this.icon = this.icon;
            this.iconSizeMode = this.iconSizeMode;
            this.text = this.text;
            this.iconAlignment = this.iconAlignment;
            this.textAlignment = this.textAlignment;
            this.hideTextWhenTooSmall = this.hideTextWhenTooSmall;
            this.buttonTheme = this.buttonTheme;
            this.buttonStyle = this.buttonStyle;
            this.buttonBehavior = this.buttonBehavior;
            // showIf takes one condition, so these follow the behaviour dropdown, which
            // itself only shows for the button type.
            this.buttonIsOn = this.buttonIsOn;
            this.holdSeconds = this.holdSeconds;
            this.drainSeconds = this.drainSeconds;
            this.holdRepeatable = this.holdRepeatable;
            this.voiceFormat = this.voiceFormat;
            this.color = this.color;
            this.placeholder = this.placeholder;
            this.textFieldTextAlignment = this.textFieldTextAlignment;
            this.textFieldIcon = this.textFieldIcon;
            this.min = this.min;
            this.max = this.max;
            this.value = this.value;
            this.step = this.step;
            this.segmented = this.segmented;
            this.numberOfSegments = this.numberOfSegments;
            this.isOn = this.isOn;
            this.buttonSizeMode = this.buttonSizeMode;
            this.buttonManualSize = this.buttonManualSize;
            this.buttonCrossAxisSize = this.buttonCrossAxisSize;
            this.customSizeMode = this.customSizeMode;
            this.customManualSize = this.customManualSize;
            this.customCrossAxisSize = this.customCrossAxisSize;
            this.textFieldSizeMode = this.textFieldSizeMode;
            this.textFieldManualSize = this.textFieldManualSize;
            this.textFieldCrossAxisSize = this.textFieldCrossAxisSize;
            this.sliderSizeMode = this.sliderSizeMode;
            this.sliderManualSize = this.sliderManualSize;
            this.sliderCrossAxisSize = this.sliderCrossAxisSize;
            this.toggleSizeMode = this.toggleSizeMode;
            this.toggleManualSize = this.toggleManualSize;
            this.toggleCrossAxisSize = this.toggleCrossAxisSize;
            this.thickness = this.thickness;
            this.height = this.height;
            this.isAttachedComponent = this.isAttachedComponent;
            this.attachTo = this.attachTo;
            this.attachmentPosition = this.attachmentPosition;
            this.attachmentOffset = this.attachmentOffset;
            this.inactive = this.inactive;
            this._cachedDirection = null;
        }
        toConfig() {
            let id = this.id.trim() || "";
            if (!id) {
                id = (0, ToolbarSchema_1.generateToolbarItemId)(this.sceneObject.name || "item");
                this.id = id;
            }
            const alignment = this.alignment;
            switch (this.itemType) {
                case ToolbarSchema_1.ToolbarItemType.BUTTON:
                    return this.buildButtonConfig(id, alignment);
                case ToolbarSchema_1.ToolbarItemType.SEPARATOR:
                    return this.buildSeparatorConfig(id, alignment);
                case ToolbarSchema_1.ToolbarItemType.TEXTFIELD:
                    return this.buildTextFieldConfig(id, alignment);
                case ToolbarSchema_1.ToolbarItemType.SLIDER:
                    return this.buildSliderConfig(id, alignment);
                case ToolbarSchema_1.ToolbarItemType.TOGGLE:
                    return this.buildToggleConfig(id, alignment);
                case ToolbarSchema_1.ToolbarItemType.CUSTOM:
                    return this.buildCustomItemConfig(id, alignment);
                default:
                    throw new Error(`Unknown item type: ${this.itemType}`);
            }
        }
        buildButtonConfig(itemId, alignment) {
            const size = this.resolveActiveItemSize();
            const config = {
                id: itemId,
                type: ToolbarSchema_1.ToolbarItemType.BUTTON,
                alignment: alignment,
                inactive: this.inactive,
                size: size,
                buttonType: this.buttonType,
                iconAlignment: this.iconAlignment,
                textAlignment: this.textAlignment,
                hideTextWhenTooSmall: this.hideTextWhenTooSmall
            };
            if (this.icon) {
                config.icon = this.icon;
            }
            config.iconSizeMode = this.iconSizeMode;
            if (this.text && this.text.trim() !== "") {
                config.text = this.text;
            }
            if (this.buttonTheme && this.buttonTheme !== "Inherited") {
                config.theme = this.buttonTheme;
            }
            const behavior = this.buttonBehavior;
            if (behavior !== ToolbarSchema_1.ToolbarButtonBehavior.TAP) {
                config.behavior = behavior;
            }
            if (behavior === ToolbarSchema_1.ToolbarButtonBehavior.TOGGLE) {
                config.isOn = this.buttonIsOn;
            }
            else if (behavior === ToolbarSchema_1.ToolbarButtonBehavior.HOLD) {
                if (this.holdSeconds > 0) {
                    config.holdSeconds = this.holdSeconds;
                }
                if (this.drainSeconds > 0) {
                    config.drainSeconds = this.drainSeconds;
                }
                config.repeatable = this.holdRepeatable;
            }
            else if (behavior === ToolbarSchema_1.ToolbarButtonBehavior.VOICE) {
                config.voiceFormat = this.voiceFormat;
            }
            const style = this.buttonStyle.trim();
            if (style !== "") {
                config.style = style;
            }
            this.applyAttachmentToConfig(config);
            return config;
        }
        buildSeparatorConfig(itemId, alignment) {
            const thickness = this.thickness;
            const height = this.height;
            const color = this.color;
            const config = {
                id: itemId,
                type: ToolbarSchema_1.ToolbarItemType.SEPARATOR,
                alignment: alignment,
                inactive: this.inactive,
                thickness: thickness,
                height: height,
                color: color
            };
            this.applyAttachmentToConfig(config);
            return config;
        }
        buildTextFieldConfig(itemId, alignment) {
            const size = this.resolveActiveItemSize();
            const config = {
                id: itemId,
                type: ToolbarSchema_1.ToolbarItemType.TEXTFIELD,
                alignment: alignment,
                inactive: this.inactive,
                size: size,
                placeholder: this.placeholder
            };
            config.textAlignment = this.textFieldTextAlignment;
            if (this.textFieldIcon) {
                config.icon = this.textFieldIcon;
            }
            this.applyAttachmentToConfig(config);
            return config;
        }
        buildSliderConfig(itemId, alignment) {
            const size = this.resolveActiveItemSize();
            const config = {
                id: itemId,
                type: ToolbarSchema_1.ToolbarItemType.SLIDER,
                alignment: alignment,
                inactive: this.inactive,
                size: size,
                min: this.min,
                max: this.max
            };
            config.value = MathUtils.clamp(this.value, this.min, this.max);
            if (this.step > 0) {
                config.step = this.step;
            }
            if (this.segmented) {
                config.segmented = true;
                config.numberOfSegments = Math.max(2, this.numberOfSegments);
            }
            this.applyAttachmentToConfig(config);
            return config;
        }
        buildToggleConfig(itemId, alignment) {
            const size = this.resolveActiveItemSize();
            const config = {
                id: itemId,
                type: ToolbarSchema_1.ToolbarItemType.TOGGLE,
                alignment: alignment,
                inactive: this.inactive,
                size: size,
                isOn: this.isOn
            };
            this.applyAttachmentToConfig(config);
            return config;
        }
        buildCustomItemConfig(itemId, alignment) {
            if (!this.customObject) {
                return null;
            }
            const size = this.resolveActiveItemSize();
            const config = {
                id: itemId,
                type: ToolbarSchema_1.ToolbarItemType.CUSTOM,
                alignment: alignment,
                inactive: this.inactive,
                size: size,
                customObject: this.customObject
            };
            this.applyAttachmentToConfig(config);
            return config;
        }
        applyAttachmentToConfig(config) {
            if (!this.isAttachedComponent || !this.attachTo)
                return;
            let attachToId = this.attachTo.id.trim() || "";
            if (!attachToId) {
                attachToId = (0, ToolbarSchema_1.generateToolbarItemId)(this.attachTo.sceneObject.name || "item");
                this.attachTo.id = attachToId;
            }
            config.attachTo = attachToId;
            config.attachmentPosition = this.attachmentPosition;
            config.attachmentOffset = new vec2(this.attachmentOffset.x, this.attachmentOffset.y);
        }
        getToolbarDirection() {
            if (this._cachedDirection === null) {
                this._cachedDirection = (0, ToolbarSchema_1.getToolbarDirectionFromSceneObject)(this.sceneObject);
            }
            return this._cachedDirection;
        }
        // These size-mode / manual-size / cross-axis inputs stay separate per-type
        // serialized @input fields: collapsing them to one shared set would rename the
        // bindings and orphan the sizes authored in existing prefabs, since Lens Studio
        // has no input-field migration.
        selectActiveItemSize() {
            switch (this.itemType) {
                case ToolbarSchema_1.ToolbarItemType.BUTTON:
                    return {
                        sizeMode: this.buttonSizeMode,
                        manualSize: this.buttonManualSize,
                        crossAxisSize: this.buttonCrossAxisSize,
                        defaultManualSize: DEFAULT_MANUAL_SIZES.BUTTON
                    };
                case ToolbarSchema_1.ToolbarItemType.CUSTOM:
                    return {
                        sizeMode: this.customSizeMode,
                        manualSize: this.customManualSize,
                        crossAxisSize: this.customCrossAxisSize,
                        defaultManualSize: DEFAULT_MANUAL_SIZES.CUSTOM
                    };
                case ToolbarSchema_1.ToolbarItemType.TEXTFIELD:
                    return {
                        sizeMode: this.textFieldSizeMode,
                        manualSize: this.textFieldManualSize,
                        crossAxisSize: this.textFieldCrossAxisSize,
                        defaultManualSize: DEFAULT_MANUAL_SIZES.TEXTFIELD
                    };
                case ToolbarSchema_1.ToolbarItemType.SLIDER:
                    return {
                        sizeMode: this.sliderSizeMode,
                        manualSize: this.sliderManualSize,
                        crossAxisSize: this.sliderCrossAxisSize,
                        defaultManualSize: DEFAULT_MANUAL_SIZES.SLIDER
                    };
                case ToolbarSchema_1.ToolbarItemType.TOGGLE:
                    return {
                        sizeMode: this.toggleSizeMode,
                        manualSize: this.toggleManualSize,
                        crossAxisSize: this.toggleCrossAxisSize,
                        defaultManualSize: DEFAULT_MANUAL_SIZES.TOGGLE
                    };
                default:
                    throw new Error(`No size inputs for item type: ${this.itemType}`);
            }
        }
        resolveActiveItemSize() {
            const active = this.selectActiveItemSize();
            const isHorizontal = this.getToolbarDirection() === ToolbarSchema_1.ToolbarDirections.HORIZONTAL;
            return (0, ToolbarFlexMapping_1.resolveInspectorItemSize)(active.sizeMode, active.manualSize, active.crossAxisSize, active.defaultManualSize, isHorizontal);
        }
    };
    __setFunctionName(_classThis, "ToolbarItemInput");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ToolbarItemInput = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ToolbarItemInput = _classThis;
})();
exports.ToolbarItemInput = ToolbarItemInput;
//# sourceMappingURL=ToolbarItemInput.js.map