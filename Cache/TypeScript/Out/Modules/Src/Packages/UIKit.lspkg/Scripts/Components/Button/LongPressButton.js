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
exports.LongPressButton = void 0;
var __selfType = requireType("./LongPressButton");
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
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const MotionChannels = require("Motion.lspkg/Channels");
const Eases_1 = require("Motion.lspkg/Eases");
const Motion_1 = require("Motion.lspkg/Motion");
const SceneUtilities_1 = require("../../Utility/SceneUtilities");
const RoundedRectangleVisual_1 = require("../../Visuals/RoundedRectangle/RoundedRectangleVisual");
const Element_1 = require("../Element");
const Button_1 = require("./Button");
const LongPressFillGradient_1 = require("./LongPressFillGradient");
const LongPressStateCoercion_1 = require("./LongPressStateCoercion");
const log = new NativeLogger_1.default("LongPressButton");
/** Motion channel id. One live tween per (target, id), which is what we want. */
const FILL_CHANNEL_ID = "longPress.fill";
/**
 * `RoundedRectangleVisual`'s own border-size channel id. The component owns
 * `borderSize` (see `applyBorderForProgress`), so it has to kill the visual's
 * state-driven tween on this channel rather than race it.
 */
const BORDER_SIZE_CHANNEL_ID = "rr.borderSize";
/** Below this the fill is treated as empty and the button hands its gradient back. */
const EMPTY_PROGRESS_THRESHOLD = 1e-4;
const FALLBACK_HOLD_SECONDS = 1.0;
const FALLBACK_DRAIN_SECONDS = 0.25;
const FALLBACK_HOLD_BORDER_SIZE = 0.175;
/**
 * `LongPressButton` — a Primary-looking button that only fires after the user
 * holds it. The interior fills left-to-right while held, like a slider being
 * driven by time instead of by a drag.
 *
 * ## Two modes
 *
 * - **Latching** (default, `Repeatable` off). Completing leaves the button filled
 *   in a "Completed" state until reset or external deselection. The button is a toggle,
 *   so the Completed look is the theme's `toggledDefault` / `toggledHovered`
 *   palette and `isOn` / `onFinished` come from `BaseButton`. For one-shot,
 *   irreversible confirmations: delete, unpair, power off.
 * - **Repeatable** (`Repeatable` on). Completing fires and the fill stays full for
 *   as long as the pinch is held; ending the trigger drains it and re-arms. The
 *   button is a plain momentary control — nothing latches, `isOn` stays false.
 *   For actions you may want to invoke again: send, capture, skip.
 *
 * Timing is themeable (`componentData["LongPressButton"]`) with per-instance
 * overrides: `Hold Duration (s)` for how long the fill takes, `Drain Duration (s)`
 * for how fast it empties.
 *
 * ## The states
 *
 * | state           | background            |
 * |-----------------|-----------------------|
 * | default (idle)  | idle tone             |
 * | hovered         | track tone (recessed) |
 * | triggered       | track tone + fill     |
 * | toggled* (done) | fill palette (full)   |
 *
 * Hovering recesses the button to the tone it will fill from; pressing fills it.
 * Backgrounds come from `styles["LongPressButton"]`, not `styles["Button"]` — see
 * {@link visualStyleType}.
 *
 * The OUTLINE is not in that table on purpose. It follows the fill, not the
 * state: any fill at all shows it, an empty fill hides it, and a completed button
 * keeps it because completed is just a full fill. See
 * {@link applyBorderForProgress}.
 *
 * ## Why it extends Button
 *
 * Shape, size, opacity, theme resolution and the Prism/RoundedRect visual choice
 * are all inherited. Only the state palette and the fill are bespoke.
 *
 * ## How the fill is drawn
 *
 * Not a child mesh. `RoundedRectangle` has one scalar `cornerRadius` — no
 * per-corner radii — so a child quad cannot have rounded left corners and a
 * sharp right edge without a mask. Instead the wipe is a hard-edged stop pushed
 * into the button's OWN background gradient via
 * `RoundedRectangleVisual.applyBaseGradientNow`. That clips to the squircle for
 * free and adds no draw call. See `LongPressFillGradient.ts` for the stop math.
 *
 * `applyBaseGradientNow` sets a transient override that makes state transitions
 * skip the base gradient while still applying the border — which is what lets the
 * border track the fill independently of the state.
 *
 * The override is handed back to the theme in exactly ONE place:
 * `writeProgress(0)`, i.e. when the fill actually empties. Completion does NOT
 * release it — at progress 1 the wipe already emits the authored palette verbatim,
 * and the theme keeps `fillPalette` equal to the toggled background, so releasing
 * there would repaint identical pixels while adding a force-restore path that only
 * ran in that one window. It was also where the outline went missing.
 *
 * The handoff SNAPS, so the theme keeps `trackColor` equal to the hovered /
 * triggered background: an empty fill handed back mid-hover is then
 * pixel-identical to the state underneath. See the no-pop invariant in
 * `Themes/System-3.0/Styles/LongPressButtonParameters.ts`.
 *
 * ## How the hold is clocked
 *
 * Motion drives it, so there is no per-frame `update()` and no idle cost — the
 * base `Element` only binds an `UpdateEvent` when a subclass overrides
 * `update()`, and this one does not.
 *
 * ## Events
 *
 * `onTriggerDown` / `onTriggerUp` are inherited from `BaseButton` and remain RAW
 * INPUT. A short tap fires them and does NOT complete the action. Consumers that
 * want "the button was activated" must use {@link onHoldComplete}.
 *
 * ## Inspector note
 *
 * `Toggleable` and `Default To On` are inherited `BaseButton` inputs and neither
 * does anything here: toggle-ness is decided by `Repeatable` (see
 * {@link isToggle}), and in latching mode completion is what turns the button on.
 * Both should be hidden via `ScriptInputsHidden` in `LongPressButton.ts.meta`
 * once Lens Studio has generated it, the same way `Link.ts.meta` hides them. To
 * start a latching instance already completed, call {@link complete} rather than
 * checking `Default To On`.
 *
 * @extends Button
 */
let LongPressButton = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Button_1.Button;
    var LongPressButton = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._holdSecondsOverride = this._holdSecondsOverride;
            this._drainSecondsOverride = this._drainSecondsOverride;
            this._repeatable = this._repeatable;
            this._cancelOnPointerLeave = this._cancelOnPointerLeave;
            this._emitProgressEvents = this._emitProgressEvents;
            this.addLongPressCallbacks = this.addLongPressCallbacks;
            this.holdCompleteCallbacks = this.holdCompleteCallbacks;
            this.holdCanceledCallbacks = this.holdCanceledCallbacks;
            this._progress = 0;
            this._completed = false;
            /** True while a pinch is down and the fill is climbing. */
            this._holding = false;
            /** Distinguishes a replacement hold started synchronously inside a callback. */
            this._holdAttempt = 0;
            /** Set around the `super` call that would otherwise play the wrong cue. */
            this._suppressInheritedAudio = false;
            this._fillPalette = [];
            this._trackColor = new vec4(0, 0, 0, 1);
            this._edgeSoftness = LongPressFillGradient_1.DEFAULT_FILL_EDGE_EPSILON;
            this._themeHoldSeconds = FALLBACK_HOLD_SECONDS;
            this._themeDrainSeconds = FALLBACK_DRAIN_SECONDS;
            /** Outline width used whenever there is any fill. See applyBorderForProgress. */
            this._holdBorderSize = FALLBACK_HOLD_BORDER_SIZE;
            /** Set when the style has no gradient fill to drive (Prism); disables the wipe. */
            this._fillSupported = true;
            /** Whether a transient base-gradient override is currently installed. */
            this._overrideActive = false;
            this._fillChannel = MotionChannels.custom(FILL_CHANNEL_ID, () => ({
                read: () => this._progress,
                write: (value) => this.writeProgress(value)
            }));
            this.holdStartEvent = new Event_1.default();
            this.holdProgressEvent = new Event_1.default();
            this.holdCanceledEvent = new Event_1.default();
            this.holdCompleteEvent = new Event_1.default();
        }
        __initialize() {
            super.__initialize();
            this._holdSecondsOverride = this._holdSecondsOverride;
            this._drainSecondsOverride = this._drainSecondsOverride;
            this._repeatable = this._repeatable;
            this._cancelOnPointerLeave = this._cancelOnPointerLeave;
            this._emitProgressEvents = this._emitProgressEvents;
            this.addLongPressCallbacks = this.addLongPressCallbacks;
            this.holdCompleteCallbacks = this.holdCompleteCallbacks;
            this.holdCanceledCallbacks = this.holdCanceledCallbacks;
            this._progress = 0;
            this._completed = false;
            /** True while a pinch is down and the fill is climbing. */
            this._holding = false;
            /** Distinguishes a replacement hold started synchronously inside a callback. */
            this._holdAttempt = 0;
            /** Set around the `super` call that would otherwise play the wrong cue. */
            this._suppressInheritedAudio = false;
            this._fillPalette = [];
            this._trackColor = new vec4(0, 0, 0, 1);
            this._edgeSoftness = LongPressFillGradient_1.DEFAULT_FILL_EDGE_EPSILON;
            this._themeHoldSeconds = FALLBACK_HOLD_SECONDS;
            this._themeDrainSeconds = FALLBACK_DRAIN_SECONDS;
            /** Outline width used whenever there is any fill. See applyBorderForProgress. */
            this._holdBorderSize = FALLBACK_HOLD_BORDER_SIZE;
            /** Set when the style has no gradient fill to drive (Prism); disables the wipe. */
            this._fillSupported = true;
            /** Whether a transient base-gradient override is currently installed. */
            this._overrideActive = false;
            this._fillChannel = MotionChannels.custom(FILL_CHANNEL_ID, () => ({
                read: () => this._progress,
                write: (value) => this.writeProgress(value)
            }));
            this.holdStartEvent = new Event_1.default();
            this.holdProgressEvent = new Event_1.default();
            this.holdCanceledEvent = new Event_1.default();
            this.holdCompleteEvent = new Event_1.default();
        }
        /** Fires when a hold begins (pinch down on the button). */
        get onHoldStart() {
            return (this._onHoldStart ??= this.holdStartEvent.publicApi());
        }
        /**
         * Fires with progress in [0, 1] as the fill moves. Only emitted when
         * "Emit Progress Events" is on — it is a per-frame event.
         */
        get onHoldProgress() {
            return (this._onHoldProgress ??= this.holdProgressEvent.publicApi());
        }
        /** Fires with the progress reached when a hold is abandoned before completing. */
        get onHoldCanceled() {
            return (this._onHoldCanceled ??= this.holdCanceledEvent.publicApi());
        }
        /**
         * Fires once when the hold completes. THIS is the button's activation event —
         * not `onTriggerUp`, which is raw input and also fires on a short tap.
         */
        get onHoldComplete() {
            return (this._onHoldComplete ??= this.holdCompleteEvent.publicApi());
        }
        /** Current fill progress in [0, 1]. */
        get progress() {
            return this._progress;
        }
        /** True once completed or externally selected, until reset or deselection. */
        get completed() {
            return this._completed;
        }
        /** Seconds of hold required to complete, at full travel. */
        get holdSeconds() {
            return this._holdSecondsOverride > 0 ? this._holdSecondsOverride : this._themeHoldSeconds;
        }
        /**
         * Accepts 0, which is the "use the theme value" sentinel — rejecting it would
         * make an override impossible to clear once set. Matches `drainSeconds`.
         */
        set holdSeconds(seconds) {
            if (seconds === undefined || !(seconds >= 0)) {
                return;
            }
            this._holdSecondsOverride = seconds;
        }
        /** Seconds for the fill to drain after an early release. */
        get drainSeconds() {
            return this._drainSecondsOverride > 0 ? this._drainSecondsOverride : this._themeDrainSeconds;
        }
        set drainSeconds(seconds) {
            if (seconds === undefined || !(seconds >= 0)) {
                return;
            }
            this._drainSecondsOverride = seconds;
        }
        /**
         * True when the button re-arms after each completion instead of latching.
         * @see reset
         */
        get repeatable() {
            return this._repeatable;
        }
        /**
         * Switches between latching and repeatable behavior. Safe before or after
         * `initialize()`.
         *
         * After initialize this has to re-wire the interactable listeners, because
         * {@link isToggle} changes and `InteractableStateMachine` is told whether it is
         * a toggle at subscription time — the same reason `BaseButton.setIsToggleable`
         * exists. Any latched state is cleared first, under the OLD semantics, so a
         * toggled state machine is properly untoggled before toggle-ness changes
         * underneath it.
         */
        set repeatable(value) {
            if (value === undefined || value === this._repeatable) {
                return;
            }
            if (this.initialized) {
                this.reset(false);
            }
            this._repeatable = value;
            if (!this.initialized) {
                return;
            }
            this.removeInteractableListeners();
            this.setUpInteractableListeners();
        }
        /**
         * In LATCHING mode (the default) the button is a toggle: completion is what
         * turns it on, so `BaseButton`'s toggle plumbing supplies the Completed visual
         * state (`toggledDefault` / `toggledHovered`) and the `isOn` / `onFinished`
         * surface. Adding a `completed` entry to `StateName` instead would ripple
         * through every `Style` record in the theme.
         *
         * In REPEATABLE mode it is a plain momentary button. Nothing latches, so the
         * toggled states would never be a truthful description of it — and staying a
         * toggle would leave the state machine holding an `isOn` that completion never
         * sets. Read once at initialize by `BaseButton`, so `Repeatable` must be set
         * before then (it is an `@input`, so the inspector path is fine; programmatic
         * callers should use `setVariant`-style pre-initialize configuration).
         */
        get isToggle() {
            return !this._repeatable;
        }
        /**
         * Resolves per-state looks from `styles["LongPressButton"]` instead of
         * `styles["Button"]`. The hold redefines what the states mean — hover recesses
         * to the track tone with no border, the border only appears while committing,
         * and the completed state keeps it — so a Button palette would be wrong rather
         * than merely unstyled. Registered in BOTH themes; a missing component key has
         * no fallback and leaves the visual unstyled.
         */
        get visualStyleType() {
            return "LongPressButton";
        }
        initialize() {
            if (!super.initialize()) {
                return false;
            }
            this.readThemeData();
            this.checkFillSupport();
            // Forgiving by default: an AR pinch drifts, and losing a one-second hold to
            // a few millimetres of hand travel feels broken. Same idiom as Slider.
            const interactable = this.interactable;
            if (interactable && !isNull(interactable)) {
                interactable.keepHoverOnTrigger = !this._cancelOnPointerLeave;
            }
            // Latching mode only (repeatable mode is not a toggle at all): a completed
            // button must never untoggle from a stray tap — reset or external deselection clears it.
            if (this._interactableStateMachine) {
                this._interactableStateMachine.untoggleOnClick = false;
            }
            // `BaseButton.initialize` seeds `isOn` from the `Default To On` input. Keep
            // the long-press bookkeeping consistent with it, so an instance authored as
            // already-completed doesn't offer a hold that fills from an apparently
            // full bar.
            if (this.isOn) {
                // Through `becomeFull`, not a bare `_progress = 1`: the assignment marked the
                // button complete without painting, so the gradient override was never
                // installed (nothing to hand back on a later `reset`, which popped to the dim
                // track for a frame) and the outline was never asserted — a full fill with no
                // outline, breaking the fill-follows-outline rule this component is built on.
                this.becomeFull();
                // `super.initialize()` already painted a state, and it did so while
                // `_completed` was still false — so `unlatchedStateFor` coerced
                // `toggledDefault` down to `default` AND wrote that back to `this.stateName`.
                // Re-apply the latched state explicitly now that the flag is set.
                this.setState(Element_1.StateName.toggledDefault);
            }
            return true;
        }
        setUpEventCallbacks() {
            super.setUpEventCallbacks();
            if (this.addLongPressCallbacks) {
                this.onHoldComplete.add((0, SceneUtilities_1.createCallbacks)(this.holdCompleteCallbacks));
                this.onHoldCanceled.add((0, SceneUtilities_1.createCallbacks)(this.holdCanceledCallbacks));
            }
        }
        /**
         * Paints the fill at an explicit progress without completing.
         *
         * Deliberately does NOT fire {@link onHoldComplete} even at 1 — a hold that
         * the user did not perform must not read as a confirmation. Use
         * {@link complete} for that. Cancels any hold in flight.
         *
         * @param value - Progress in [0, 1]; out-of-range values are clamped.
         */
        setProgress(value) {
            if (value === undefined) {
                return;
            }
            this._holding = false;
            Motion_1.Motion.killTweensOf(this, FILL_CHANNEL_ID);
            this.writeProgress(value);
        }
        /**
         * Completes the hold immediately, as if the user had held to the end: latches
         * the button and fires {@link onHoldComplete}. Idempotent once completed.
         */
        complete() {
            this.completeHold();
        }
        /**
         * Clears a completed hold and returns the button to idle.
         *
         * The main entry point in latching mode. In repeatable mode the button re-arms
         * itself when the trigger ends, so this is only needed to clear a completed
         * fill while the pinch is still being held.
         *
         * @param animated - When true (default) the fill drains; when false it snaps.
         */
        reset(animated = true) {
            this._completed = false;
            this._holding = false;
            if (this.isOn) {
                this.setOn(false, false);
            }
            if (animated) {
                this.drainFill();
            }
            else {
                Motion_1.Motion.killTweensOf(this, FILL_CHANNEL_ID);
                this.writeProgress(0);
            }
        }
        // ───────────────────────────────── input ─────────────────────────────────
        onTriggerDownHandler(event) {
            super.onTriggerDownHandler(event);
            if (event.propagationPhase !== "Target") {
                return;
            }
            this.beginHold();
        }
        onTriggerUpHandler(event) {
            // `Element.onTriggerUpHandler` plays its trigger-end cue on EVERY release. On a
            // hold-to-confirm control that sounds a confirmation for a short tap that
            // confirmed nothing — the audio would say "done" while `onHoldComplete` never
            // fired. Suppressed here and re-issued from `completeHold` instead, so the cue
            // marks the thing it is supposed to mark. (It also never played on completion
            // before: a hold completes mid-press, not on release, and the
            // `triggerEndOutside` / `triggerCanceled` paths never reach this method at all.)
            this._suppressInheritedAudio = true;
            super.onTriggerUpHandler(event);
            this._suppressInheritedAudio = false;
            if (event.propagationPhase !== "Target") {
                return;
            }
            this.abandonHold();
        }
        /**
         * Gates the inherited trigger-end cue. See {@link onTriggerUpHandler} for why the
         * release is the wrong moment for it on this component.
         */
        playAudioTrack(audioTrack, volume) {
            if (this._suppressInheritedAudio) {
                return;
            }
            super.playAudioTrack(audioTrack, volume);
        }
        onHoverExitHandler(event) {
            super.onHoverExitHandler(event);
            // Target phase only, matching the trigger handlers. `Element` guards its own
            // event dispatch this way but the guard does not carry into an override, so
            // without it a hover-exit BUBBLED from an interactable child would cancel a
            // hold the user is still performing on this button.
            if (event.propagationPhase !== "Target") {
                return;
            }
            if (this._cancelOnPointerLeave) {
                this.abandonHold();
            }
        }
        /**
         * Two jobs.
         *
         * 1. **Pin the completed look.** `InteractableStateMachine` has no "latched"
         *    concept: with `untoggleOnClick = false`, releasing a pinch while still
         *    hovering a toggled button re-invokes `toggledTriggered`, which would
         *    repaint the completed button with the dim PRESSED palette. There is also
         *    no way to steer it from here — its `State` and `Action` enums are not
         *    exported. Coercing the request is robust regardless of how the machine
         *    routes, and pressing an already-completed button showing no press
         *    feedback is correct anyway: there is no further action to invite.
         * 2. **React to the trigger ending.** Dropping into a resting state is the one
         *    signal that covers every way a press can finish — `triggerEnd`,
         *    `triggerEndOutside` and `triggerCanceled`, the last two of which never
         *    reach `onTriggerUpHandler`. An unfinished hold is abandoned; a completed
         *    repeatable one drains and re-arms here, which is what makes the
         *    confirmation last exactly as long as the pinch.
         *
         * See `LongPressStateCoercion` for the mapping and why it is a separate module.
         */
        setState(stateName) {
            // Cast: the coercion module is import-free (so it can be unit-tested) and
            // therefore works in StateName's string values rather than the enum itself.
            const effective = (0, LongPressStateCoercion_1.resolveLongPressState)(stateName, this._completed, this._repeatable);
            super.setState(effective);
            // The state change may have written the theme's `borderSize` for `default`.
            // Re-assert the outline against the fill, which is the only thing that
            // decides it.
            this.applyBorderForProgress();
            if (!(0, LongPressStateCoercion_1.isRestingState)(effective)) {
                return;
            }
            if (this._holding) {
                this.abandonHold();
            }
            else if (this._repeatable && this._completed) {
                this.reArmAfterCompletion();
            }
        }
        /**
         * A plain state must not infer that a completed button was deselected; only reset or an external
         * deselection clears completion. BaseButton already ignores inactive, so this now covers the rest:
         * an error state, or a repeatable button selected through `isOn`.
         */
        setOnFromState(on) {
            if (!on && this._completed) {
                return;
            }
            super.setOnFromState(on);
        }
        /** External selection, including ToggleGroup, keeps completion and fill coherent. */
        setOn(on, explicit) {
            if (this.initialized) {
                if (!on && this._completed) {
                    this._completed = false;
                    this._holding = false;
                    Motion_1.Motion.killTweensOf(this, FILL_CHANNEL_ID);
                    this.writeProgress(0);
                }
                else if (on && !this._completed) {
                    this.becomeFull();
                    if (!this._completed) {
                        return; // A progress callback reset the selection.
                    }
                }
            }
            super.setOn(on, explicit);
        }
        /**
         * Cancels any hold in flight when this component (or an ancestor) is disabled.
         *
         * The hold clock lives on Motion's global ticker, which does not care that the
         * SceneObject is disabled — `Element.onDisabled` turns off the collider,
         * interactable and visual, but nothing stops the tween. Without this, hiding or
         * disabling the UI mid-hold leaves the clock running and `onHoldComplete` can
         * fire for a destructive confirmation whose control is no longer on screen.
         *
         * Snaps rather than drains: an animation for an off-screen control is pointless,
         * and a killed mid-drain would leave a stranded partial fill (and its outline) to
         * greet the user on re-enable.
         *
         * A completed latch is deliberately preserved — being disabled is not the same
         * as being reset. A repeatable completion is not a latch: it lasts as long as
         * the pinch, which the disable ends, so it re-arms here, snapped. Left to
         * `super.onDisabled`, the resting state it paints would re-arm it with an
         * animated drain.
         */
        onDisabled() {
            this.abandonHold(false);
            if (this._repeatable && this._completed) {
                this._completed = false;
            }
            if (!this._completed) {
                // Covers a drain that was already in flight, which `abandonHold` skips
                // because `_holding` is already false.
                Motion_1.Motion.killTweensOf(this, FILL_CHANNEL_ID);
                this.writeProgress(0);
            }
            super.onDisabled();
        }
        /** Repeatable only: end the confirmation, drain the fill, accept a new hold. */
        reArmAfterCompletion() {
            this._completed = false;
            this.drainFill();
        }
        /**
         * The ONE way this component becomes "full": bookkeeping plus a real paint.
         * Deliberately fires no events, so it can be shared by a hold the user actually
         * performed ({@link completeHold}) and an instance authored already-completed
         * (`initialize`, when `Default To On` is set).
         *
         * This exists because "the button is full" has three entry points — the fill
         * tween landing on 1, the public `complete()`, and initialization — and every
         * bug where one of them diverged came from a bare `_progress = 1` assignment
         * skipping the paint. Painting through `writeProgress` is what installs the
         * gradient override AND asserts the outline, so a path that skips it produces a
         * button that is logically complete but visually wrong (no override to hand
         * back, no outline despite a full fill).
         *
         * Killing the fill tween first matters for the same reason: reaching 1 naturally
         * is not the only way in, and `complete()` can land mid-hold where a surviving
         * tween would keep writing partial values and drag the finished button back.
         */
        becomeFull() {
            Motion_1.Motion.killTweensOf(this, FILL_CHANNEL_ID);
            this._completed = true;
            this._holding = false;
            this.writeProgress(1);
        }
        // ─────────────────────────────── hold clock ───────────────────────────────
        beginHold() {
            // Note: an unsupported fill (`_fillSupported === false`, e.g. a Prism style)
            // does NOT block the hold. The clock and the events are the contract; the
            // wipe is the affordance. Silently refusing to complete would make the
            // button look dead, which is worse than completing without a fill — and
            // `checkFillSupport` has already warned loudly. `writeProgress` skips the
            // painting side on its own.
            // inputPaused too: an onTriggerDown listener can pause the button before this runs.
            if (this._completed || this.inactive || this.inputPaused) {
                return;
            }
            const attempt = ++this._holdAttempt;
            this._holding = true;
            this.holdStartEvent.invoke();
            if (!this._holding || attempt !== this._holdAttempt) {
                return;
            }
            const remaining = 1 - this._progress;
            const duration = this.holdSeconds * remaining;
            if (!(duration > 0)) {
                this.completeHold();
                return;
            }
            // Deliberately `Motion.to` and NOT `animateState`: the hold ramp is an
            // interaction requirement, not decoration. A reduced-motion policy returning
            // `snap` would complete a deliberate confirmation gesture instantly, which
            // is a correctness bug rather than a comfort win. The drain and any
            // completion flourish DO respect the policy.
            //
            // Duration scales by remaining travel so re-pressing a partly-filled button
            // finishes at the authored rate instead of restarting the full clock —
            // the same convention StateMotion documents for value-parameterized motion.
            Motion_1.Motion.to(this, {
                channel: this._fillChannel,
                value: 1,
                duration,
                ease: Eases_1.linear,
                onFinish: (forward) => {
                    if (forward && this._holding && attempt === this._holdAttempt) {
                        this.completeHold();
                    }
                }
            });
        }
        /**
         * Release / cancel before completion. No-op if not holding — which also covers
         * the post-completion case, since `completeHold` clears `_holding` before the
         * real trigger-up arrives.
         */
        abandonHold(animated = true) {
            if (!this._holding) {
                return;
            }
            this._holding = false;
            const reached = this._progress;
            if (animated) {
                this.drainFill();
            }
            else {
                // Teardown path (see onDisabled): snap, so nothing is left on Motion's
                // global ticker for a control that is going off screen.
                Motion_1.Motion.killTweensOf(this, FILL_CHANNEL_ID);
                this.writeProgress(0);
            }
            this.holdCanceledEvent.invoke(reached);
        }
        drainFill() {
            // Kill FIRST, unconditionally, before any early-out. A release on the same
            // frame as the press leaves progress at exactly 0, and an "already empty"
            // early return that skipped this would leave the climbing hold tween live to
            // reach 1 and fire completion on its own — a confirmation the user never
            // performed. `killTweensOf` is cheap and idempotent, so it is not worth
            // guarding.
            Motion_1.Motion.killTweensOf(this, FILL_CHANNEL_ID);
            const duration = this.drainSeconds;
            if (this._progress <= EMPTY_PROGRESS_THRESHOLD || !(duration > 0)) {
                // Nothing to animate, but still write: this is what releases the visual's
                // transient gradient override back to the theme.
                this.writeProgress(0);
                return;
            }
            Motion_1.Motion.to(this, { channel: this._fillChannel, value: 0, duration, ease: Eases_1.linear });
        }
        completeHold() {
            if (this._completed) {
                return;
            }
            this.becomeFull();
            // The success cue belongs here, not on release — this is the moment the action
            // actually happened. Deliberately in `completeHold` rather than `becomeFull`,
            // so an instance authored already-completed does not announce itself at
            // startup. Uses the inherited trigger-end track so `Play Audio` and the
            // per-instance track/volume inputs keep working unchanged.
            this.playAudioTrack(this.triggerEndAudioTrack, this.triggerEndAudioVolume);
            if (this._repeatable) {
                // Nothing latches. The full fill stays up for as long as the pinch does —
                // the confirmation is visible exactly as long as the user holds it — and
                // ending the trigger is what drains and re-arms (see setState).
                // `_completed` stays true until then, which also blocks a second completion
                // landing on top of this one: `beginHold` would otherwise see progress at 1,
                // compute a zero-length hold, and re-complete immediately.
                this.holdCompleteEvent.invoke();
                // ...unless there is no trigger to end. A programmatic `complete()` on a
                // button that is already at rest never sees that transition, so nothing
                // would ever drain it and it would sit at 100% until something unrelated
                // moved the state. Re-arm immediately instead: a momentary button completed
                // out of band should still return to empty on its own.
                if ((0, LongPressStateCoercion_1.isRestingState)(this.stateName)) {
                    this.reArmAfterCompletion();
                }
                return;
            }
            // `setOn` moves the visual to toggledDefault / toggledHovered and fires
            // BaseButton's onValueChange + onFinished.
            this.setOn(true, true);
            // Deliberately NOT releasing the fill override here.
            //
            // At progress 1 `buildFillGradient` emits the authored palette verbatim, and
            // the theme keeps `fillPalette` equal to the toggled background (the no-pop
            // invariant), so the override is already painting exactly what handing the
            // base back would paint. It bought nothing and cost the one code path unique
            // to the held-completed window: `refreshRoundedRectangleState` force-restores
            // the base there and nowhere else in this sequence, and that window was the
            // one where the outline went missing while `borderSize` stayed correct.
            //
            // The override is released when the fill actually empties — `reset` drains it
            // and `writeProgress(0)` hands the base back then. Keeping it installed until
            // then also means a completed button's base is painted by one owner for its
            // whole life instead of changing hands mid-state.
            this.holdCompleteEvent.invoke();
        }
        // ──────────────────────────────── rendering ────────────────────────────────
        writeProgress(value) {
            const clamped = value < 0 ? 0 : value > 1 ? 1 : value;
            this._progress = clamped;
            if (this._emitProgressEvents) {
                const attempt = this._holdAttempt;
                this.holdProgressEvent.invoke(clamped);
                if (this._progress !== clamped || attempt !== this._holdAttempt) {
                    return; // The callback replaced this progress write or started another hold.
                }
            }
            if (!this._fillSupported) {
                return;
            }
            this.applyBorderForProgress();
            if (clamped <= EMPTY_PROGRESS_THRESHOLD) {
                this.releaseFillOverride();
                return;
            }
            const visual = this.fillVisual;
            if (visual === undefined) {
                return;
            }
            visual.applyBaseGradientNow((0, LongPressFillGradient_1.buildFillGradient)({
                palette: this._fillPalette,
                trackColor: this._trackColor,
                progress: clamped,
                epsilon: this._edgeSoftness
            }));
            this._overrideActive = true;
        }
        /**
         * Shows the outline whenever there is ANY fill, hides it when the fill is
         * empty — including once completed, which is just a full fill.
         *
         * Written straight to the visual rather than expressed per state. Three
         * state-based attempts failed before this, each because "is there a fill" was
         * being inferred from an interaction state that can disagree with the actual
         * progress; the progress cannot disagree with itself. `RoundedRectangleVisual`'s
         * `borderSize` setter writes through with no gating, and no state except
         * `default` authors a `borderSize`, so nothing clobbers this except that one
         * transition — which re-asserts (see `setState`).
         */
        applyBorderForProgress() {
            const visual = this.fillVisual;
            if (visual === undefined) {
                return;
            }
            // Kill the theme's border-size animation before writing, or it wins.
            //
            // `_rrStates` resolves each state's `borderSize` with a fallback to `default`
            // (`resolveStyleValue(stateParams?.borderSize, defaultParams?.borderSize)`), and
            // `default` is the one state that authors it — as 0. So EVERY state resolves
            // `borderSize` to 0, and `applyRoundedRectangleState` calls `updateBorderSize(0)`
            // on every transition, which starts an `rr.borderSize` tween toward 0 that keeps
            // writing for frames afterwards.
            //
            // While the fill is running that tween is invisible, because `writeProgress`
            // re-writes the real value every frame and always gets the last word. The
            // moment the fill stops — i.e. completion — the per-frame writes stop, the
            // tween finishes its job, and the outline fades out. That is exactly the
            // reported symptom: outline correct while filling, gone once full, flickering
            // back for a frame on any later state change.
            //
            // `default` keeps authoring 0 deliberately: it makes the competing target
            // deterministic and errs toward "no outline" if this assertion is ever missed,
            // rather than a stuck-on ring.
            Motion_1.Motion.killTweensOf(visual, BORDER_SIZE_CHANNEL_ID);
            visual.borderSize = this._progress > EMPTY_PROGRESS_THRESHOLD ? this._holdBorderSize : 0;
        }
        /** Returns the base gradient to the theme's per-state control. */
        releaseFillOverride() {
            if (!this._overrideActive) {
                return;
            }
            this._overrideActive = false;
            this.fillVisual?.refreshRoundedRectangleState();
            // refreshRoundedRectangleState re-applies the current state's style, which
            // for `default` includes borderSize 0. Re-assert against the fill.
            this.applyBorderForProgress();
        }
        get fillVisual() {
            const visual = this._visual;
            if (!visual || isNull(visual) || !(visual instanceof RoundedRectangleVisual_1.RoundedRectangleVisual)) {
                return undefined;
            }
            return visual;
        }
        // ───────────────────────────────── theme ─────────────────────────────────
        readThemeData() {
            const data = this.resolveTheme()?.componentData?.["LongPressButton"];
            if (data === undefined) {
                log.w(`${this.sceneObject.name}: no LongPressButton theme data for "${this.resolveTheme()?.name}". ` +
                    `The hold still works, but the fill will not draw.`);
                this._fillPalette = [];
                return;
            }
            this._fillPalette = (0, LongPressFillGradient_1.readPaletteStops)(data.fillPalette);
            this._trackColor = data.trackColor;
            this._edgeSoftness = data.edgeSoftness > 0 ? data.edgeSoftness : LongPressFillGradient_1.DEFAULT_FILL_EDGE_EPSILON;
            this._themeHoldSeconds = data.holdSeconds > 0 ? data.holdSeconds : FALLBACK_HOLD_SECONDS;
            this._themeDrainSeconds = data.drainSeconds >= 0 ? data.drainSeconds : FALLBACK_DRAIN_SECONDS;
            this._holdBorderSize = data.holdBorderSize > 0 ? data.holdBorderSize : FALLBACK_HOLD_BORDER_SIZE;
        }
        /**
         * The wipe needs a gradient-backed rounded rect. The Prism styles render
         * through `BeveledPrismVisual`, which has no background-gradient seam, so the
         * fill is disabled rather than silently doing nothing on every frame.
         */
        checkFillSupport() {
            if (this.fillVisual !== undefined && this._fillPalette.length > 0) {
                this._fillSupported = true;
                return;
            }
            this._fillSupported = false;
            if (this.usesPrismVisual) {
                log.w(`${this.sceneObject.name}: style "${this.effectiveStyle}" renders as a beveled prism, which has no ` +
                    `gradient fill. Use Primary, Secondary or Ghost for a long-press fill. The hold still completes.`);
            }
        }
        release() {
            this._holding = false;
            Motion_1.Motion.killTweensOf(this, FILL_CHANNEL_ID);
            super.release();
        }
    };
    __setFunctionName(_classThis, "LongPressButton");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        LongPressButton = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return LongPressButton = _classThis;
})();
exports.LongPressButton = LongPressButton;
//# sourceMappingURL=LongPressButton.js.map