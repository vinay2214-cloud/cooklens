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
exports.TextInputComponentManager = void 0;
const Singleton_1 = require("InteractionKit.lspkg/Decorators/Singleton");
const FunctionTimingUtils_1 = require("InteractionKit.lspkg/Utils/FunctionTimingUtils");
const TextInputConsts_1 = require("./TextInputConsts");
/**
 * TextInputComponentManager controls focus across all text input components
 * (both TextInputField and TextInputArea).
 * This class is created and handled automatically and dynamically.
 * You should not have to add it manually.
 * If you see it in the scene preview that is good!
 */
let TextInputComponentManager = (() => {
    let _classDecorators = [Singleton_1.Singleton];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var TextInputComponentManager = _classThis = class {
        constructor() {
            this.activeTextInputComponent = null;
            this.pendingFocusTextInputComponent = null;
            this.pendingFocusCancelToken = null;
            this.recentlyClosed = false;
            this.recentlyClosedCancelToken = null;
            this.focusSwitchInProgress = false;
            this.requestFocus = (textInputComponent) => {
                if (this.activeTextInputComponent === textInputComponent)
                    return;
                const needsSwitchDelay = this.activeTextInputComponent !== null || this.recentlyClosed;
                this.focusSwitchInProgress = true;
                try {
                    this.cancelPendingFocus();
                    this.blurActive();
                }
                finally {
                    this.focusSwitchInProgress = false;
                }
                this.pendingFocusTextInputComponent = textInputComponent;
                this.pendingFocusCancelToken = (0, FunctionTimingUtils_1.setTimeout)(() => {
                    if (this.pendingFocusTextInputComponent !== textInputComponent)
                        return;
                    this.pendingFocusTextInputComponent = null;
                    this.pendingFocusCancelToken = null;
                    textInputComponent.editMode(true);
                }, needsSwitchDelay ? TextInputConsts_1.KEYBOARD_DELAY_DESELECT : TextInputConsts_1.KEYBOARD_DELAY_DEFAULT);
            };
            this.cancelFocusRequest = (textInputComponent) => {
                if (this.pendingFocusTextInputComponent !== textInputComponent)
                    return;
                this.cancelPendingFocus();
            };
            this.registerActive = (textInputComponent) => {
                if (this.activeTextInputComponent === textInputComponent)
                    return;
                this.focusSwitchInProgress = true;
                try {
                    this.cancelPendingFocus();
                    this.blurActive();
                }
                finally {
                    this.focusSwitchInProgress = false;
                }
                this.activeTextInputComponent = textInputComponent;
            };
            this.deregisterActive = (textInputComponent) => {
                this.cancelFocusRequest(textInputComponent);
                if (this.activeTextInputComponent !== textInputComponent)
                    return;
                this.activeTextInputComponent = null;
                this.markRecentlyClosed();
            };
            this.blurActive = () => {
                this.activeTextInputComponent?.editMode(false);
            };
            this.cancelPendingFocus = () => {
                const pendingFocusTextInputComponent = this.pendingFocusTextInputComponent;
                if (this.pendingFocusCancelToken) {
                    (0, FunctionTimingUtils_1.clearTimeout)(this.pendingFocusCancelToken);
                }
                pendingFocusTextInputComponent?.resetPendingFocusState();
                this.pendingFocusCancelToken = null;
                this.pendingFocusTextInputComponent = null;
            };
            this.markRecentlyClosed = () => {
                this.recentlyClosed = true;
                if (this.recentlyClosedCancelToken) {
                    (0, FunctionTimingUtils_1.clearTimeout)(this.recentlyClosedCancelToken);
                }
                this.recentlyClosedCancelToken = (0, FunctionTimingUtils_1.setTimeout)(() => {
                    this.recentlyClosed = false;
                    this.recentlyClosedCancelToken = null;
                }, TextInputConsts_1.KEYBOARD_DELAY_DESELECT);
            };
        }
        /**
         * True while the manager is blurring the previous field on behalf of a new one — i.e.
         * the blur a field is currently handling is a field switch, not a plain deselect. Blur
         * handlers use this to decide whether a refocus is imminent (e.g. the focus frame holds
         * its dock through a switch but flies home immediately on a plain deselect).
         */
        get isFocusSwitchInProgress() {
            return this.focusSwitchInProgress;
        }
    };
    __setFunctionName(_classThis, "TextInputComponentManager");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        TextInputComponentManager = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return TextInputComponentManager = _classThis;
})();
exports.TextInputComponentManager = TextInputComponentManager;
//# sourceMappingURL=TextInputComponentManager.js.map