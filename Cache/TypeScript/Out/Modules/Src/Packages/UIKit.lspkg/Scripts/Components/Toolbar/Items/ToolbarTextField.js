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
exports.ToolbarTextField = void 0;
var __selfType = requireType("./ToolbarTextField");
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
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const TextInputConsts_1 = require("../../TextInput/TextInputConsts");
const TextInputField_1 = require("../../TextInputField/TextInputField");
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
const ToolbarItem_1 = require("./ToolbarItem");
const log = new NativeLogger_1.default("ToolbarTextField");
/**
 * Toolbar text field item. Obtain via {@link Toolbar.getItem} or {@link Toolbar.allItems}.
 */
let ToolbarTextField = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = ToolbarItem_1.ToolbarItem;
    var ToolbarTextField = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.DEFAULT_WIDTH = 10.0;
            this.DEFAULT_HEIGHT = 3.0;
            this.userIsEditing = false;
        }
        __initialize() {
            super.__initialize();
            this.DEFAULT_WIDTH = 10.0;
            this.DEFAULT_HEIGHT = 3.0;
            this.userIsEditing = false;
        }
        /** Underlying text input field component. */
        get textFieldComponent() {
            return this.textField;
        }
        /** The field's current text. Forwards to {@link textFieldComponent}. */
        get text() {
            return this.textField.text;
        }
        set text(value) {
            this.textField.text = value;
        }
        /** Intrinsic size from config or defaults. */
        get intrinsicSize() {
            if (!this.textFieldConfig) {
                return new vec2(this.DEFAULT_WIDTH, this.DEFAULT_HEIGHT);
            }
            const sizeConfig = this.textFieldConfig.size;
            if (sizeConfig instanceof vec2) {
                return new vec2(sizeConfig.x, sizeConfig.y);
            }
            if (typeof sizeConfig === "object") {
                const x = typeof sizeConfig.x === "number" ? sizeConfig.x : this.DEFAULT_WIDTH;
                const y = typeof sizeConfig.y === "number" ? sizeConfig.y : this.DEFAULT_HEIGHT;
                return new vec2(x, y);
            }
            return new vec2(this.DEFAULT_WIDTH, this.DEFAULT_HEIGHT);
        }
        /** Called by the toolbar when the item is created. Not intended for external callers. */
        initializeWithConfig(config) {
            this.textFieldConfig = config;
            // The base reads config.renderOrder through _config, and createTextField
            // runs before super.initializeWithConfig assigns it.
            this._config = config;
            const size = this.intrinsicSize;
            this._size = new vec3(size.x, size.y, 0);
            this.createTextField(config);
            super.initializeWithConfig(config);
        }
        /** Size mode: fill or manual from config.size. */
        getSizeMode() {
            return (0, ToolbarSchema_1.getSizeModeFromSize)(this.textFieldConfig.size);
        }
        applyLayoutSize(size, transpose) {
            const contentSize = transpose ? new vec2(size.y, size.x) : size;
            this.computedSize = size;
            this.textFieldComponent.size = new vec3(contentSize.x, contentSize.y, 0);
            this.transform.setLocalScale(vec3.one());
        }
        applyRenderOrder(renderOrder) {
            if (renderOrder === undefined) {
                return;
            }
            this.textField.renderOrder = renderOrder;
            if (this.textField.shadowVisual?.renderMeshVisual) {
                this.textField.shadowVisual.renderMeshVisual.renderOrder = renderOrder - 1;
            }
        }
        shouldTransposeLayout() {
            return this.getToolbarDirection() === ToolbarSchema_1.ToolbarDirections.VERTICAL;
        }
        getAttachmentTargetSize() {
            if (this.getToolbarDirection() !== ToolbarSchema_1.ToolbarDirections.VERTICAL) {
                const actualSize = this.textFieldComponent.size;
                if (actualSize.x > 0 && actualSize.y > 0) {
                    return new vec2(actualSize.x, actualSize.y);
                }
            }
            return super.getAttachmentTargetSize();
        }
        onInactiveChanged(inactive) {
            if (this.textField) {
                this.textField.inactive = inactive;
            }
        }
        setVisualAlpha(_alpha, effectiveAlpha) {
            // Drive the field's own opacity rather than individual sub-visuals: its
            // applyOpacity fades the body (and toggles transparencyEnabled), the text,
            // and the text-manipulation module, then TextInputField extends it to the
            // action-slot button and the clear button. Hand-poking visual/text/
            // actionSlotContent reached neither the clear button nor transparency.
            if (this.textField) {
                this.textField.opacity = effectiveAlpha;
                // A faded-out field still costs render and mask work, and opacity alone
                // doesn't release it. This also holds the field's interaction components
                // disabled, which is safe here because hover auto-reveal watches the
                // toolbar's own background collider, not the items'.
                this.textField.setRenderingEnabled(effectiveAlpha !== 0);
            }
            // Not covered by applyOpacity: the drop shadow is a separate visual.
            if (this.textField?.shadowVisual?.renderMeshVisual?.mainMaterial?.mainPass) {
                this.textField.shadowVisual.renderMeshVisual.mainMaterial.mainPass.opacityFactor = effectiveAlpha;
                this.textField.shadowVisual.renderMeshVisual.enabled = true;
            }
        }
        createTextField(config) {
            // Canonical TextInputField lives on the Content child so its own
            // ElementHandler owns size (its size setter batches the field relayout);
            // the wrapper anchor stays pinned at container-local origin, and the 90°
            // rotation for a vertical toolbar is applied to the Content child by
            // ToolbarFlexItem.transposeAxes, not by the wrapper transform.
            this.textField = this._contentObject.createComponent(TextInputField_1.TextInputField.getTypeName());
            this.managedComponents.add(this.textField);
            // Theme resolves at init time, so the override has to land before initialize().
            if (config.theme) {
                this.textField.setThemeOverride(config.theme);
            }
            // The keyboard type is snapshotted at init, so it has to land before initialize().
            if (config.inputType) {
                this.textField.inputType = config.inputType;
            }
            const intrinsicSize = this.intrinsicSize;
            this.textField.size = new vec3(intrinsicSize.x, intrinsicSize.y, 0);
            // Deprecated no-op since TextInputField dropped setIconSide: the slot's side
            // follows textAlignment. Kept in the schema so a config that sets it still
            // compiles; say so instead of dropping it silently.
            if (config.iconSide !== undefined) {
                log.w(`ToolbarTextField "${config.id}": config.iconSide is deprecated and has no effect; the action slot's side ` +
                    `follows textAlignment.`);
            }
            if (config.icon) {
                // The field's action slot is EXCLUSIVE and defaults to "voiceInput", so an
                // icon replaces the dictation button. Say so rather than doing it silently:
                // the voice callbacks below stay wired, but the field can no longer raise
                // them from user speech. onVoiceStateChanged has its single invoke site
                // inside the voice-button wiring, so it becomes unreachable; onVoiceFinalize
                // is then only reachable through TextInputField.simulateVoiceResult().
                // Letting a caller pick the slot instead would need a new config field.
                if (config.onVoiceFinalize || config.onVoiceStateChanged) {
                    log.w(`ToolbarTextField "${config.id}": config.icon takes the field's single action slot, which would otherwise ` +
                        `hold the voice-input button, so the voice callbacks passed with it cannot fire from user speech. Drop ` +
                        `config.icon to keep dictation, or drop the voice callbacks to keep the icon.`);
                }
                this.textField.actionSlot = "iconChange";
                this.textField.icon = config.icon;
            }
            this.textField.placeholderText = config.placeholder ?? "";
            this.textField.initialize();
            if (config.initialText) {
                this.textField.text = config.initialText;
            }
            this.textField.onHoverEnter.add((e) => this.invokeOnHoverEnter(e));
            this.textField.onHoverExit.add((e) => this.invokeOnHoverExit(e));
            this.textField.onTriggerUp.add((e) => this.invokeOnTriggerUp(e));
            this.textField.onTriggerDown.add((e) => this.invokeOnTriggerDown(e));
            // Flat at the item's order (the toolbar's base unless config.renderOrder).
            // The shadow stays one below on purpose: renderOrder outranks Canvas
            // hierarchy sorting, and the shadow is a child of the body's object, so at
            // an equal order tree order would draw it in front (plan §0.5).
            const renderOrder = this.renderOrder;
            this.textField.renderOrder = renderOrder;
            if (this.textField.shadowVisual?.renderMeshVisual) {
                this.textField.shadowVisual.renderMeshVisual.renderOrder = renderOrder - 1;
            }
            if (config.textAlignment) {
                this.applyTextAlignment();
            }
            const textChangedHandler = (text) => {
                if (config.onTextChanged) {
                    config.onTextChanged(text);
                }
                if (this.textFieldConfig.textAlignment) {
                    this.applyTextAlignment();
                }
            };
            this.textField.onTextChanged.add(textChangedHandler);
            if (config.onSubmit) {
                this.textField.onReturnKeyPressed.add((text) => {
                    config.onSubmit?.(text);
                });
            }
            if (config.onVoiceFinalize) {
                this.textField.onVoiceFinalize.add((text) => {
                    config.onVoiceFinalize?.(text);
                });
            }
            if (config.onVoiceStateChanged) {
                this.textField.onVoiceStateChanged.add((isActive) => {
                    config.onVoiceStateChanged?.(isActive);
                });
            }
            if (config.onFocusGained) {
                this.textField.onEditMode.add((isEditing) => {
                    this.userIsEditing = isEditing;
                    if (isEditing) {
                        config.onFocusGained?.();
                    }
                    if (this.textFieldConfig.textAlignment) {
                        this.applyTextAlignment();
                    }
                });
            }
            else if (this.textFieldConfig.textAlignment) {
                this.textField.onEditMode.add((isEditing) => {
                    this.userIsEditing = isEditing;
                    this.applyTextAlignment();
                });
            }
            if (config.onFocusLost) {
                this.textField.onKeyboardStateChanged.add((isOpen) => {
                    if (!isOpen) {
                        config.onFocusLost?.();
                    }
                });
            }
            if (this.textField.visual && this.textField.visual.renderMeshVisual) {
                this.textField.visual.renderMeshVisual.mainMaterial.mainPass.blendMode = BlendMode.PremultipliedAlphaAuto;
            }
        }
        applyTextAlignment() {
            if (!this.textField?.textComponent) {
                return;
            }
            if (this.textFieldConfig.textAlignment && !this.userIsEditing) {
                const alignment = this.textFieldConfig.textAlignment;
                if (alignment === ToolbarSchema_1.ToolbarAlignment.LEFT) {
                    this.textField.horizontalTextAlignment = TextInputConsts_1.TextAlignment.Left;
                }
                else if (alignment === ToolbarSchema_1.ToolbarAlignment.RIGHT) {
                    this.textField.horizontalTextAlignment = TextInputConsts_1.TextAlignment.Right;
                }
                else {
                    this.textField.textComponent.horizontalAlignment = HorizontalAlignment.Center;
                }
            }
            else {
                this.textField.horizontalTextAlignment = TextInputConsts_1.TextAlignment.Left;
                // Center-aligned toolbar fields set the native Text alignment directly because the public
                // TextInputField API intentionally rejects Center. Its logical alignment is already Left, so
                // assigning the public property alone can be a no-op on edit entry.
                this.textField.textComponent.horizontalAlignment = HorizontalAlignment.Left;
            }
        }
    };
    __setFunctionName(_classThis, "ToolbarTextField");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ToolbarTextField = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ToolbarTextField = _classThis;
})();
exports.ToolbarTextField = ToolbarTextField;
//# sourceMappingURL=ToolbarTextField.js.map