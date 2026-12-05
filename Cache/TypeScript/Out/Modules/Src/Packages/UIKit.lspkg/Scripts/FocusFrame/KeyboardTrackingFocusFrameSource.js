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
exports.KeyboardTrackingFocusFrameSource = void 0;
const Singleton_1 = require("InteractionKit.lspkg/Decorators/Singleton");
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const FocusFrameManager_1 = require("./FocusFrameManager");
/**
 * KeyboardTrackingFocusFrameSource
 *
 * Production {@link FocusFrameSource} backed by TextInputSystem keyboard tracking. UIKit
 * owns the text-editing session, so it uses the "owner" path: the tracking callbacks are
 * installed on the same `KeyboardOptions` that {@link SystemKeyboardModule} passes to
 * `requestKeyboard`. The runtime then streams the keyboard pose, already resolved into Lens
 * world space, to those callbacks.
 *
 * Mapping onto the FocusFrameSource contract:
 *  - Pose suggestions arrive only while the keyboard kind is AR. The first pose while AR
 *    raises `onFocusFrameEnabled`; subsequent poses raise `onFocusFrameAnchorPoseUpdated`.
 *  - Leaving AR, or the keyboard being dismissed, raises `onFocusFrameDisabled`.
 *  - Virtual-keyboard move start/end map straight through.
 *
 * Singleton: one instance is shared across all fields' KeyboardOptions and installed as the
 * manager's source, so whichever field's keyboard is currently open drives the focused
 * participant.
 */
let KeyboardTrackingFocusFrameSource = (() => {
    let _classDecorators = [Singleton_1.Singleton];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var KeyboardTrackingFocusFrameSource = _classThis = class {
        constructor() {
            this.enabledEvent = new Event_1.default();
            this.disabledEvent = new Event_1.default();
            this.poseUpdatedEvent = new Event_1.default();
            this.movementStartedEvent = new Event_1.default();
            this.movementEndedEvent = new Event_1.default();
            this.onFocusFrameEnabled = this.enabledEvent.publicApi();
            this.onFocusFrameDisabled = this.disabledEvent.publicApi();
            this.onFocusFrameAnchorPoseUpdated = this.poseUpdatedEvent.publicApi();
            this.onFocusFrameAnchorMovementStarted = this.movementStartedEvent.publicApi();
            this.onFocusFrameAnchorMovementEnded = this.movementEndedEvent.publicApi();
            this.arActive = false;
            this.enabledEmitted = false;
            // The KeyboardOptions of the session whose keyboard is currently requested. Each field
            // owns its own KeyboardOptions but they all feed this one singleton, so callbacks are
            // scoped to the active session: a stale callback from a previously-active options (e.g. a
            // delayed `None` during a field switch) is ignored so it can't clear the new session.
            this.activeOptions = null;
        }
        /**
         * Installs the keyboard-tracking callbacks on a KeyboardOptions object and ensures this
         * source is registered with the FocusFrameManager. Safe to call for every field; a no-op if
         * the options are missing.
         * Callbacks only take effect while their options is the active session (see {@link activate}).
         */
        attachTo(keyboardOptions) {
            // `keyboardOptions` is typed unknown because callers pass the platform options object through.
            if (!keyboardOptions || typeof keyboardOptions !== "object")
                return;
            const options = keyboardOptions;
            const isActive = () => this.activeOptions === options;
            options.onKeyboardKindChanged = (kind) => {
                if (isActive())
                    this.handleKindChanged(kind);
            };
            options.onTextInputPoseSuggestionChanged = (position, rotation, size) => {
                if (isActive())
                    this.handlePoseSuggestion(position, rotation, size);
            };
            options.onVirtualKeyboardMoveStarted = () => {
                if (isActive())
                    this.movementStartedEvent.invoke();
            };
            options.onVirtualKeyboardMoveEnded = () => {
                if (isActive())
                    this.movementEndedEvent.invoke();
            };
            // Install as the manager's source only when nothing else holds it. This avoids
            // clobbering a source set explicitly elsewhere (e.g. a test's SimulatedFocusFrameSource),
            // and — unlike a permanent latch — lets us re-install after the source is cleared.
            const manager = FocusFrameManager_1.FocusFrameManager.getInstance();
            if (manager.currentSource === null) {
                manager.setSource(this);
            }
        }
        /**
         * Marks `keyboardOptions` as the active session — called by SystemKeyboardModule when it
         * requests the keyboard. Only this options' tracking callbacks are honored afterward, so a
         * late callback from a previously-active session can't clobber the new one. Resets the
         * per-session state; the new keyboard's first pose re-enables with a fresh anchor.
         */
        activate(keyboardOptions) {
            if (!keyboardOptions || typeof keyboardOptions !== "object")
                return;
            this.activeOptions = keyboardOptions;
            this.arActive = false;
            this.enabledEmitted = false;
        }
        handleKindChanged(kind) {
            if (this.isArKind(kind)) {
                // Do NOT dedupe repeated AR notifications: each one may signal a new keyboard
                // instance, which invalidates the previous pose. Re-arm so the next pose
                // suggestion re-enables with a fresh anchor rather than reusing a stale one.
                this.arActive = true;
                this.enabledEmitted = false;
            }
            else {
                // Left AR (KeyboardKind.None / physical / mobile): tear down the focus frame.
                this.arActive = false;
                if (this.enabledEmitted) {
                    this.enabledEmitted = false;
                    this.disabledEvent.invoke();
                }
            }
        }
        handlePoseSuggestion(position, rotation, size) {
            if (!this.arActive)
                return;
            // Position and rotation arrive already resolved into Lens world space. Carry the
            // suggested size so the follower uses the runtime's height instead of its own default.
            const pose = { position, rotation, suggestedSize: size };
            if (!this.enabledEmitted) {
                this.enabledEmitted = true;
                this.enabledEvent.invoke(pose);
            }
            else {
                this.poseUpdatedEvent.invoke(pose);
            }
        }
        /**
         * Whether the reported keyboard kind is AR (the only kind that streams a pose).
         *
         * Instance method, not static: the `@Singleton` decorator replaces the class with a
         * wrapper that copies the prototype and `getInstance` but NOT own static methods, so a
         * static here would be undefined at runtime.
         */
        isArKind(kind) {
            // Guard the enum lookup: TextInputSystem.KeyboardKind may be absent in this build, and
            // reading an unknown property off the native namespace can throw.
            let arValue;
            try {
                arValue = TextInputSystem?.KeyboardKind?.AR;
            }
            catch {
                arValue = undefined;
            }
            if (arValue !== undefined)
                return kind === arValue;
            // Fallback while bindings are absent: accept a string/label form.
            return kind === "AR";
        }
    };
    __setFunctionName(_classThis, "KeyboardTrackingFocusFrameSource");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        KeyboardTrackingFocusFrameSource = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return KeyboardTrackingFocusFrameSource = _classThis;
})();
exports.KeyboardTrackingFocusFrameSource = KeyboardTrackingFocusFrameSource;
//# sourceMappingURL=KeyboardTrackingFocusFrameSource.js.map