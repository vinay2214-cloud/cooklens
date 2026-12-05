"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CursorVisualStatePublisher = void 0;
const resetState = (state) => {
    state.mode = SpecsInteractionModule.CursorVisualMode.Auto;
    state.holdProgress = 0;
    state.holdThresholdMs = 0;
    state.secondaryTriggering = false;
    state.poking = false;
    state.nearField = false;
};
const copyState = (target, source) => {
    target.mode = source.mode;
    target.holdProgress = source.holdProgress;
    target.holdThresholdMs = source.holdThresholdMs;
    target.secondaryTriggering = source.secondaryTriggering;
    target.poking = source.poking;
    target.nearField = source.nearField;
};
const sameNumber = (a, b) => a === b || (Number.isNaN(a) && Number.isNaN(b));
const sameState = (a, b) => a.mode === b.mode &&
    sameNumber(a.holdProgress, b.holdProgress) &&
    sameNumber(a.holdThresholdMs, b.holdThresholdMs) &&
    a.secondaryTriggering === b.secondaryTriggering &&
    a.poking === b.poking &&
    a.nearField === b.nearField;
/**
 * Persistent, value-gated cursor visual publication for one SpecsInteractionModule hand. The
 * module retains non-default visual and hidden state until explicitly changed, so unchanged
 * values produce no writes. A fresh handle starts with default visuals and visible=true; active
 * non-default desires are reasserted once when the hand is rebound after a module-session
 * restart.
 *
 * @internal
 */
class CursorVisualStatePublisher {
    constructor(hand, registry, stateFactory = () => new SpecsInteractionModule.CursorVisualState()) {
        this.hand = hand;
        this.registry = registry;
        this.stateFactory = stateFactory;
        this.desired = {
            mode: SpecsInteractionModule.CursorVisualMode.Auto,
            holdProgress: 0,
            holdThresholdMs: 0,
            secondaryTriggering: false,
            poking: false,
            nearField: false
        };
        this.published = {
            mode: SpecsInteractionModule.CursorVisualMode.Auto,
            holdProgress: 0,
            holdThresholdMs: 0,
            secondaryTriggering: false,
            poking: false,
            nearField: false
        };
        this.moduleState = null;
        this.desiredVisible = true;
        this.publishedVisible = true;
        this.publishedTo = null;
        this.publicationPending = false;
        this.destroyed = false;
        this.reconciledBindingRevision = this.registry.bindingRevisionFor(this.hand);
        this.unsubscribeBound = this.registry.onInteractorBound.add(({ hand }) => {
            if (hand === this.hand) {
                this.flush();
            }
        });
    }
    /** Re-establishes visual claims after a rebind or a transient publication failure. */
    reconcile() {
        if (!this.destroyed &&
            (this.publicationPending || this.reconciledBindingRevision !== this.registry.bindingRevisionFor(this.hand))) {
            this.flush();
        }
    }
    /** Snapshots and publishes visual state only when one scalar value changes. */
    publish(state) {
        if (this.destroyed) {
            return;
        }
        copyState(this.desired, state);
        this.flush();
    }
    /** Sets the final composed visibility intent; fresh handles are visible by default. */
    setVisible(visible) {
        if (this.destroyed) {
            return;
        }
        this.desiredVisible = visible;
        this.flush();
    }
    /**
     * Releases cursor-specific visual state while preserving SIK's hidden service baseline.
     * The publisher remains subscribed so the hidden intent is reasserted after a module restart.
     */
    resetToHidden() {
        if (this.destroyed) {
            return;
        }
        resetState(this.desired);
        this.desiredVisible = false;
        this.flush();
    }
    /** Clears this publisher's active claims and prevents later restart reassertion. */
    destroy() {
        if (this.destroyed) {
            return;
        }
        resetState(this.desired);
        this.desiredVisible = true;
        this.flush();
        this.destroyed = true;
        this.unsubscribeBound();
    }
    flush() {
        this.publicationPending = true;
        this.reconciledBindingRevision = this.registry.bindingRevisionFor(this.hand);
        const interactor = this.registry.peekInteractorFor(this.hand);
        if (interactor === null) {
            this.publishedTo = null;
            this.publicationPending = false;
            return;
        }
        if (this.publishedTo !== interactor) {
            this.publishedTo = interactor;
            resetState(this.published);
            this.publishedVisible = true;
        }
        if (!sameState(this.published, this.desired)) {
            this.writeModuleState(interactor);
            copyState(this.published, this.desired);
        }
        if (this.publishedVisible !== this.desiredVisible) {
            interactor.setCursorVisible(this.desiredVisible);
            this.publishedVisible = this.desiredVisible;
        }
        this.publicationPending = false;
    }
    writeModuleState(interactor) {
        let target = this.moduleState;
        if (target === null) {
            target = this.stateFactory();
            this.moduleState = target;
        }
        const source = this.desired;
        target.mode = source.mode;
        target.holdProgress = source.holdProgress;
        target.holdThresholdMs = source.holdThresholdMs;
        target.secondaryTriggering = source.secondaryTriggering;
        target.poking = source.poking;
        target.nearField = source.nearField;
        interactor.setCursorVisualState(target);
    }
}
exports.CursorVisualStatePublisher = CursorVisualStatePublisher;
//# sourceMappingURL=CursorVisualStatePublisher.js.map