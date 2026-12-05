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
exports.FocusFrameManager = void 0;
const Singleton_1 = require("InteractionKit.lspkg/Decorators/Singleton");
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const log = new NativeLogger_1.default("FocusFrameManager");
/**
 * FocusFrameManager
 *
 * Singleton that arbitrates focus-frame focus across the whole lens. It guarantees that
 * at most one {@link FocusFrameParticipant} is docked to the keyboard at a time, and
 * bridges the external {@link FocusFrameSource} (keyboard enabled/disabled, streamed
 * anchor pose, keyboard-drag signals) to whichever participant currently holds focus.
 *
 * Two independent axes drive the motion:
 *  1. Which participant is *designated* focused — set by `requestFocus` (typically from a
 *     text input entering edit mode). `requestFocus` enforces exclusivity: designating a
 *     new participant revokes the previous one.
 *  2. Whether the focus frame is *enabled* by the source, with a current anchor pose.
 *
 * A participant only docks (receives `onFocusGranted`) when both a designation exists and
 * the source reports an enabled anchor pose. Either condition dropping revokes the dock
 * (`onFocusRevoked`), so the participant returns to rest.
 *
 * This is deliberately independent of `TextInputComponentManager` (which arbitrates text
 * *edit* focus): a participant may be any element, not just a text input.
 */
let FocusFrameManager = (() => {
    let _classDecorators = [Singleton_1.Singleton];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var FocusFrameManager = _classThis = class {
        constructor() {
            this.participants = new Map();
            // The participant designated by requestFocus (intent to focus). Exclusivity operates
            // on this. Distinct from whether that participant is currently docked.
            this._focusedId = null;
            // Whether the currently focused participant has been told to dock (onFocusGranted
            // called and not yet revoked). True only when a designation and an enabled anchor
            // pose coexist.
            this._docked = false;
            // Source state.
            this._source = null;
            this._sourceUnsubscribes = [];
            this._isEnabled = false;
            this._latestAnchorPose = null;
            this._isAnchorMoving = false;
            this.onFocusChangedEvent = new Event_1.default();
            /**
             * Fires when the designated focused participant changes (including to `null`). Useful
             * for observers/tests. Note this tracks *designation*, not the docked transition.
             */
            this.onFocusChanged = this.onFocusChangedEvent.publicApi();
            log.d("FocusFrameManager initialized");
        }
        // --- Registration -------------------------------------------------------------------
        /**
         * Registers a participant. Call during the participant's initialization. Registration
         * does not grant focus — call `requestFocus` for that.
         */
        registerParticipant(participant) {
            if (this.participants.has(participant.focusFrameId)) {
                log.w(`Participant "${participant.focusFrameId}" is already registered`);
                return;
            }
            this.participants.set(participant.focusFrameId, participant);
            log.d(`Registered participant: ${participant.focusFrameId} (${participant.getSceneObject().name})`);
        }
        /**
         * Unregisters a participant. If it currently holds focus, focus is released (and the
         * participant revoked) first. Call on teardown.
         */
        unregisterParticipant(participant) {
            if (!this.participants.has(participant.focusFrameId)) {
                return;
            }
            if (this._focusedId === participant.focusFrameId) {
                this.setFocused(null);
            }
            this.participants.delete(participant.focusFrameId);
            log.d(`Unregistered participant: ${participant.focusFrameId}`);
        }
        // --- Focus arbitration --------------------------------------------------------------
        /**
         * Designates `participant` as the focused one. If another participant is focused, it is
         * revoked first. If the focus frame is already enabled, the participant docks
         * immediately; otherwise it docks when the source next reports an enabled anchor pose.
         *
         * @returns true if the participant is registered and now designated, false otherwise.
         */
        requestFocus(participant) {
            if (!this.participants.has(participant.focusFrameId)) {
                log.e(`Cannot request focus for unregistered participant: ${participant.focusFrameId}`);
                return false;
            }
            if (this._focusedId === participant.focusFrameId) {
                return true;
            }
            this.setFocused(participant.focusFrameId);
            return true;
        }
        /**
         * Releases focus held by `participant` (if it is the focused one), returning it to rest.
         * No-op if the participant is not currently focused.
         */
        releaseFocus(participant) {
            if (this._focusedId !== participant.focusFrameId) {
                return;
            }
            this.setFocused(null);
        }
        setFocused(id) {
            if (this._focusedId === id) {
                return;
            }
            const previous = this.focused;
            // Publish the new designation before revoking, including when suspended. A release
            // from the previous participant's callback must not recursively revoke it again.
            this._focusedId = id;
            this._docked = false;
            previous?.onFocusRevoked();
            if (this._focusedId !== id)
                return;
            const participant = id !== null ? (this.participants.get(id) ?? null) : null;
            this.onFocusChangedEvent.invoke(participant);
            // Dock immediately if the source is already enabled.
            this.reconcile();
        }
        /**
         * Reconciles the docked state against the two axes (designation + enabled anchor pose).
         * Docks or revokes the focused participant as needed.
         */
        reconcile() {
            const shouldDock = this._focusedId !== null && this._isEnabled && this._latestAnchorPose !== null;
            if (shouldDock && !this._docked) {
                const participant = this.participants.get(this._focusedId);
                if (participant) {
                    // Flip the flag BEFORE the callback: onFocusGranted (via onFocusStart) may release
                    // or destroy the participant and re-enter, which must see _docked = true so it can
                    // revoke cleanly rather than leaving _docked stuck true with no focused participant.
                    this._docked = true;
                    participant.onFocusGranted(this._latestAnchorPose);
                }
            }
            else if (!shouldDock && this._docked) {
                const participant = this._focusedId !== null ? this.participants.get(this._focusedId) : null;
                this._docked = false;
                participant?.onFocusRevoked(true);
            }
        }
        get focused() {
            return this._focusedId !== null ? (this.participants.get(this._focusedId) ?? null) : null;
        }
        // --- Source wiring ------------------------------------------------------------------
        /**
         * Installs (or clears, with `null`) the external focus-frame source. The manager
         * unsubscribes from any previous source first. In production this is the runtime-backed
         * adapter; in tests it is a simulated source.
         */
        setSource(source) {
            // Tear down the previous subscription.
            this._sourceUnsubscribes.forEach((unsub) => unsub());
            this._sourceUnsubscribes = [];
            // A source change ends any active focus-frame state.
            this._isEnabled = false;
            this._latestAnchorPose = null;
            this._isAnchorMoving = false;
            this.reconcile();
            this._source = source;
            if (source === null) {
                log.d("Focus frame source cleared");
                return;
            }
            this._sourceUnsubscribes.push(source.onFocusFrameEnabled.add((pose) => this.handleEnabled(pose)), source.onFocusFrameDisabled.add(() => this.handleDisabled()), source.onFocusFrameAnchorPoseUpdated.add((pose) => this.handlePoseUpdated(pose)), source.onFocusFrameAnchorMovementStarted.add(() => this.handleMovementStarted()), source.onFocusFrameAnchorMovementEnded.add(() => this.handleMovementEnded()));
            log.d("Focus frame source installed");
        }
        handleEnabled(pose) {
            this._isEnabled = true;
            this._latestAnchorPose = pose;
            this.reconcile();
        }
        handleDisabled() {
            this._isEnabled = false;
            this._latestAnchorPose = null;
            this._isAnchorMoving = false;
            // Leaving AR suspends docking, but the field may still be editing on Mobile.
            // The owner releases its designation when editing ends.
            this.reconcile();
        }
        handlePoseUpdated(pose) {
            this._latestAnchorPose = pose;
            if (this._docked) {
                this.focused?.onAnchorPoseUpdated(pose);
            }
            else if (this._isEnabled) {
                // Enabled but not yet docked (e.g. enabled fired before a participant was focused,
                // or before a pose existed) — reconcile now that we have a pose. A pose update never
                // manufactures the enabled state on its own; only onFocusFrameEnabled does that.
                this.reconcile();
            }
        }
        handleMovementStarted() {
            this._isAnchorMoving = true;
            if (this._docked) {
                this.focused?.onAnchorMovementStarted();
            }
        }
        handleMovementEnded() {
            this._isAnchorMoving = false;
            if (this._docked) {
                this.focused?.onAnchorMovementEnded();
            }
        }
        // --- State getters ------------------------------------------------------------------
        /** The participant currently designated focused, if any. */
        get focusedParticipant() {
            return this.focused;
        }
        /** Whether any participant is currently designated focused. */
        get hasFocus() {
            return this._focusedId !== null;
        }
        /** Whether the source currently reports the focus frame as enabled (keyboard open). */
        get isEnabled() {
            return this._isEnabled;
        }
        /** The most recent anchor pose reported by the source, or null. */
        get latestAnchorPose() {
            return this._latestAnchorPose;
        }
        /** The source currently installed, or null. Lets a would-be source avoid clobbering another. */
        get currentSource() {
            return this._source;
        }
        /** Whether the user is currently dragging the keyboard. */
        get isAnchorMoving() {
            return this._isAnchorMoving;
        }
        /** Debug snapshot of the manager's state. */
        getDebugInfo() {
            const names = Array.from(this.participants.values())
                .map((p) => `${p.focusFrameId} (${p.getSceneObject().name})`)
                .join(", ");
            return `focused=${this._focusedId ?? "none"}, docked=${this._docked}, enabled=${this._isEnabled}, registered=[${names}]`;
        }
    };
    __setFunctionName(_classThis, "FocusFrameManager");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        FocusFrameManager = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return FocusFrameManager = _classThis;
})();
exports.FocusFrameManager = FocusFrameManager;
//# sourceMappingURL=FocusFrameManager.js.map