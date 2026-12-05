"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InteractorRegistry = void 0;
exports.interactorRegistry = interactorRegistry;
const Event_1 = require("../../Utils/Event");
const NativeLogger_1 = require("../../Utils/NativeLogger");
const CursorVisualStatePublisher_1 = require("./CursorVisualStatePublisher");
const InteractionRuntime_1 = require("./InteractionRuntime");
const TAG = "InteractorRegistry";
/**
 * How long a missing hand is considered a benign startup or restart race before the registry
 * reports it. A healthy module session publishes both hand interactors from session start
 * regardless of tracking. A module session that never publishes a handle also produces no removal
 * event, so the immediate empty-roster diagnostic cannot cover every partial or startup failure.
 */
const STARTUP_ROSTER_GRACE_SEC = 15;
/**
 * Owns the SpecsInteractionModule roster: binds `Interactor` object handles by hand. Interactors
 * whose kind is not a recognized hand are ignored.
 *
 * Claim layers subscribe to {@link onInteractorBound} and re-establish their claims on every
 * (re)bind. The registry owns the lifetime of each hand's cursor-visual publisher so its hidden
 * baseline exists independently of optional cursor components; claim state remains encapsulated
 * in the publisher.
 *
 * A module-session restart surfaces here as removal of every old handle, followed by adds
 * with FRESH handles carrying new ids — possibly only after a delay, once the next roster pull
 * succeeds. Handles are never reused across a session generation, so the registry needs no
 * generation awareness: correct add/remove handling covers restarts.
 *
 * @internal
 */
class InteractorRegistry {
    constructor(module, log = new NativeLogger_1.default(TAG), isDevice = () => global.deviceInfoSystem.isSpectacles(), clock = () => getTime()) {
        this.log = log;
        this.isDevice = isDevice;
        this.clock = clock;
        this.left = null;
        this.right = null;
        this.leftBindingRevision = 0;
        this.rightBindingRevision = 0;
        /** Fires on FIRST bind and on every REBIND (e.g. after a module-session restart). */
        this.onInteractorBound = new Event_1.default();
        /**
         * Fires when a bound hand's handle is removed from the roster. Tracking loss does NOT unbind —
         * the handle stays in the roster with `isTracked` flipping.
         */
        this.onInteractorUnbound = new Event_1.default();
        this.rosterEmptyLogged = false;
        /** Per-hand startup/rebind grace. A healthy roster contains both hand handles. */
        this.leftMissingSince = null;
        this.rightMissingSince = null;
        // Seed + subscribe in the SAME synchronous block: onInteractorAdded is future-only, so an
        // interactor connected before construction would otherwise never bind.
        const active = module.activeInteractors;
        for (let i = 0; i < active.length; i++) {
            this.bind(active[i]);
        }
        module.onInteractorAdded.add((interactor) => this.bind(interactor));
        module.onInteractorRemoved.add((interactor) => this.unbind(interactor));
        const now = this.clock();
        this.leftMissingSince = this.left === null ? now : null;
        this.rightMissingSince = this.right === null ? now : null;
        const leftCursorVisualPublisher = new CursorVisualStatePublisher_1.CursorVisualStatePublisher("left", this);
        const rightCursorVisualPublisher = new CursorVisualStatePublisher_1.CursorVisualStatePublisher("right", this);
        this.cursorVisualPublishers = {
            left: leftCursorVisualPublisher,
            right: rightCursorVisualPublisher
        };
        leftCursorVisualPublisher.resetToHidden();
        rightCursorVisualPublisher.resetToHidden();
    }
    /** The SpecsInteractionModule handle for a hand, or null while that hand is not in the roster. */
    interactorFor(hand) {
        this.checkStartupHealth();
        return this.peekInteractorFor(hand);
    }
    /**
     * Internal roster lookup without startup diagnostics. Claim publishers use this from roster
     * callbacks so a late bind cannot diagnose the other hand while the roster is still arriving.
     */
    peekInteractorFor(hand) {
        return hand === "left" ? this.left : this.right;
    }
    /**
     * Local revision of a hand's roster slot. Claim publishers use this to detect a bind or unbind
     * even if an earlier event listener threw before their listener ran.
     */
    bindingRevisionFor(hand) {
        return hand === "left" ? this.leftBindingRevision : this.rightBindingRevision;
    }
    /** Shared cursor presentation owner for this registry's module-backed hand. */
    cursorVisualStatePublisherFor(hand) {
        return this.cursorVisualPublishers[hand];
    }
    /**
     * Per-hand grace diagnostic, checked lazily on reads. Each missing-hand episode is reported at
     * most once; a later bind and removal starts a fresh grace window.
     */
    checkStartupHealth() {
        // The clock crosses the script/runtime boundary. Once both hands are present (or the current
        // missing-hand episode has already been reported), ordinary handle reads stay entirely local.
        if (this.leftMissingSince === null && this.rightMissingSince === null) {
            return;
        }
        const now = this.clock();
        let missing = "";
        if (this.leftMissingSince !== null && now - this.leftMissingSince >= STARTUP_ROSTER_GRACE_SEC) {
            missing = "left";
            this.leftMissingSince = null;
        }
        if (this.rightMissingSince !== null && now - this.rightMissingSince >= STARTUP_ROSTER_GRACE_SEC) {
            missing += missing.length === 0 ? "right" : " and right";
            this.rightMissingSince = null;
        }
        if (missing.length > 0 && this.isDevice()) {
            const noun = missing.indexOf(" and ") >= 0 ? "hands" : "hand";
            this.log.e(`SpecsInteractionModule roster is still missing ${missing} ${noun} after ${STARTUP_ROSTER_GRACE_SEC}s. ` +
                "The missing hand cannot interact until SpecsInteractionModule publishes its interactor.");
        }
    }
    handFor(interactor) {
        if (interactor.kind === SpecsInteractionModule.InteractorKind.LeftHand) {
            return "left";
        }
        if (interactor.kind === SpecsInteractionModule.InteractorKind.RightHand) {
            return "right";
        }
        return null;
    }
    bind(interactor) {
        const hand = this.handFor(interactor);
        if (hand === null) {
            return;
        }
        // Read the slot directly: the public accessor carries the startup diagnostic, and a first
        // bind arriving after the grace window must not fire it on the way in.
        const current = hand === "left" ? this.left : this.right;
        if (current !== null && current.id === interactor.id) {
            return; // duplicate announcement of the bound handle — idempotent
        }
        // Commit state BEFORE notifying: a subscriber that throws (Event.invoke is unguarded) must
        // never leave the registry with an unassigned slot, and subscribers may read interactorFor()
        // from inside the callback.
        if (hand === "left") {
            this.left = interactor;
            this.leftBindingRevision++;
        }
        else {
            this.right = interactor;
            this.rightBindingRevision++;
        }
        this.rosterEmptyLogged = false; // a live hand re-arms the roster-empty diagnostic
        if (hand === "left") {
            this.leftMissingSince = null;
            if (this.right === null && this.rightMissingSince === null) {
                this.rightMissingSince = this.clock();
            }
        }
        else {
            this.rightMissingSince = null;
            if (this.left === null && this.leftMissingSince === null) {
                this.leftMissingSince = this.clock();
            }
        }
        this.onInteractorBound.invoke({ hand, interactor });
    }
    unbind(interactor) {
        const hand = this.handFor(interactor);
        if (hand === null) {
            return;
        }
        // Direct slot read for the same reason as bind(): roster mutation must not run diagnostics.
        const current = hand === "left" ? this.left : this.right;
        if (current === null || current.id !== interactor.id) {
            return; // stale or unknown handle — the live binding (if any) survives
        }
        // Clear BEFORE notifying (same reasoning as bind): subscribers reading interactorFor() from
        // inside the callback must see the post-removal state.
        if (hand === "left") {
            this.left = null;
            this.leftBindingRevision++;
            this.leftMissingSince = this.clock();
        }
        else {
            this.right = null;
            this.rightBindingRevision++;
            this.rightMissingSince = this.clock();
        }
        if (this.left === null && this.right === null && !this.rosterEmptyLogged && this.isDevice()) {
            this.rosterEmptyLogged = true;
            this.leftMissingSince = null;
            this.rightMissingSince = null;
            this.log.e("SpecsInteractionModule roster is empty on Spectacles. Hands cannot interact until the " +
                "module publishes new hand interactors. This can occur briefly while the module restarts.");
        }
        this.onInteractorUnbound.invoke({ hand });
    }
}
exports.InteractorRegistry = InteractorRegistry;
let _instance = null;
/**
 * Shared instance accessor; the instance is created lazily on first use.
 * @internal
 */
function interactorRegistry() {
    if (_instance === null) {
        const profile = (0, InteractionRuntime_1.interactionRuntime)().getRuntimeProfile();
        if (profile.kind !== "specs") {
            throw new Error("SpecsInteractionModule hand interactors are unavailable outside the SpecsInteractionModule runtime.");
        }
        _instance = new InteractorRegistry(profile.module);
    }
    return _instance;
}
//# sourceMappingURL=InteractorRegistry.js.map