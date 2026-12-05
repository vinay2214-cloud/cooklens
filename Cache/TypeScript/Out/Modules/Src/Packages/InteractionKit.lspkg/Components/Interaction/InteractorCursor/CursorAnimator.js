"use strict";
// ─────────────────────────────────────────────────────────────────────────────
// CursorAnimator — visual animation state from raw interaction inputs.
// Logic lives here; CursorVisual is a pure rendering sink.
// ─────────────────────────────────────────────────────────────────────────────
Object.defineProperty(exports, "__esModule", { value: true });
exports.CursorAnimator = exports.ACTION_TIMER_WAIT_MS = exports.HAND_RELEASE_MS = exports.HAND_CONFIRM_MS = void 0;
const mathUtils_1 = require("../../../Utils/mathUtils");
// Far-field anticipation curve
// Visibility thresholds for ring contraction before a trigger fires.
// Confirm/release transitions are driven by the pinch trigger state.
const ANTICIPATE_ENTER = 0.35;
const ANTICIPATE_EXIT = 0.27; // ANTICIPATE_ENTER − 0.08 hysteresis
const ANTICIPATION_NORMALIZE_TOP = 0.85; // strength mapped to full anticipation height
const ANTICIPATION_FRACTION = 0.6;
const MIN_HELD_FRAMES = 1;
exports.HAND_CONFIRM_MS = 80;
exports.HAND_RELEASE_MS = 120;
// Timer visual treatment
exports.ACTION_TIMER_WAIT_MS = 300; // invisible hold before arc appears
const TIMER_RAMP_IN_FRAC = 0.04; // thickness ramps in over first 4% of visual fill
const TIMER_THIN_OUT_MS = 80; // thickness fades out over 80ms on release
const TIMER_FILL_ROTATION = Math.PI; // start-angle drift per unit fill
// Near-field
const NEAR_ANTICIPATE_START_CM = 10;
// Non-interactable
const NON_INTERACTABLE_ANIM_MS = 240;
// Two-hand arc
const ARC_CUTOUT_MS = 240;
const TAU = Math.PI * 2;
const HALF_ARC_EXTENT = Math.PI;
const LEFT_ARC_CENTER = Math.PI;
const RIGHT_ARC_CENTER = 0;
// Unified circle
const UNIFIED_GROW_MS = 120;
// ═════════════════════════════════════════════════════════════════════════════
// FarFieldStateMachine
// ═════════════════════════════════════════════════════════════════════════════
var FFState;
(function (FFState) {
    FFState[FFState["Released"] = 0] = "Released";
    FFState[FFState["Anticipating"] = 1] = "Anticipating";
    FFState[FFState["ConfirmingDown"] = 2] = "ConfirmingDown";
    FFState[FFState["Held"] = 3] = "Held";
})(FFState || (FFState = {}));
/** Maps interaction strength + pinch trigger to press progress.
 * - Released: pressProgress=0
 * - Anticipating: strength-driven press-progress curve, no trigger yet
 * - ConfirmingDown: pinch trigger fired — tween pressProgress→1 over confirmMs
 * - Held: pressProgress=1 while pinch trigger is active
 */
class FarFieldStateMachine {
    /**
     * @param confirmMs - Duration of the confirm-down tween. 0 for instant.
     * @param releaseMs - Max time to descend from 1→0. 0 for instant.
     */
    constructor(confirmMs, releaseMs) {
        this.confirmMs = confirmMs;
        this.releaseMs = releaseMs;
        this.state = FFState.Released;
        this.pressProgress_ = 0;
        this.tweenStartPressProgress = 0;
        this.tweenElapsedMs = 0;
        this.heldFrames = 0;
    }
    get pressProgress() {
        return this.pressProgress_;
    }
    get isClosed() {
        return this.state === FFState.Held;
    }
    tick(rawStrength, isPinchTriggerActive, dtMs) {
        const range = ANTICIPATION_NORMALIZE_TOP - ANTICIPATE_ENTER;
        const normalizedStrength = Math.max(0, Math.min(1, (rawStrength - ANTICIPATE_ENTER) / range));
        switch (this.state) {
            case FFState.Released:
                this.pressProgress_ = 0;
                if (isPinchTriggerActive) {
                    this.enterConfirmingDown();
                }
                else if (rawStrength > ANTICIPATE_ENTER) {
                    this.state = FFState.Anticipating;
                }
                break;
            case FFState.Anticipating: {
                const target = ANTICIPATION_FRACTION * normalizedStrength;
                if (this.pressProgress_ > target && this.releaseMs > 0) {
                    // Descending from a higher state — rate-limit for smooth release.
                    this.pressProgress_ = Math.max(target, this.pressProgress_ - dtMs / this.releaseMs);
                }
                else {
                    // Ascending or steady — track input directly (it's pre-filtered).
                    this.pressProgress_ = target;
                }
                if (isPinchTriggerActive) {
                    this.enterConfirmingDown();
                }
                else if (rawStrength < ANTICIPATE_EXIT && this.pressProgress_ <= 0) {
                    this.state = FFState.Released;
                    this.pressProgress_ = 0;
                }
                break;
            }
            case FFState.ConfirmingDown: {
                if (this.confirmMs === 0) {
                    this.pressProgress_ = 1.0;
                    this.state = FFState.Held;
                    this.heldFrames = 0;
                    break;
                }
                this.tweenElapsedMs += dtMs;
                const t = Math.min(this.tweenElapsedMs / this.confirmMs, 1.0);
                this.pressProgress_ = this.tweenStartPressProgress + (1.0 - this.tweenStartPressProgress) * t;
                if (t >= 1.0) {
                    this.pressProgress_ = 1.0;
                    this.state = FFState.Held;
                    this.heldFrames = 0;
                }
                break;
            }
            case FFState.Held:
                this.pressProgress_ = 1.0;
                this.heldFrames++;
                if (this.heldFrames > MIN_HELD_FRAMES && !isPinchTriggerActive) {
                    this.state = FFState.Anticipating;
                }
                break;
        }
    }
    enterConfirmingDown() {
        this.tweenStartPressProgress = this.pressProgress_;
        this.tweenElapsedMs = 0;
        this.state = FFState.ConfirmingDown;
    }
}
// ═════════════════════════════════════════════════════════════════════════════
// NearFieldStateMachine
// ═════════════════════════════════════════════════════════════════════════════
/**
 * Maps fingertip-to-cursor distance to press progress (10cm → 0, 0cm → 1.0).
 * Press is driven by the poke trigger.
 */
class NearFieldStateMachine {
    constructor() {
        this.pressProgress_ = 0;
        this.isPressed_ = false;
    }
    get pressProgress() {
        return this.pressProgress_;
    }
    get isPressed() {
        return this.isPressed_;
    }
    tick(distCm, isPokeTriggerActive) {
        if (distCm === null) {
            this.pressProgress_ = 0;
            this.isPressed_ = false;
            return;
        }
        this.pressProgress_ = Math.max(0, Math.min(1, 1 - distCm / NEAR_ANTICIPATE_START_CM));
        this.isPressed_ = isPokeTriggerActive;
    }
}
// ═════════════════════════════════════════════════════════════════════════════
// ActionTimer
// ═════════════════════════════════════════════════════════════════════════════
/**
 * Visual treatment for the long-press timer arc.
 * Driven by `Interactor.holdTimerProgress`; handles thickness ramp-in and thin-out.
 */
class ActionTimer {
    constructor() {
        this.wasActive = false;
        this.thinOutElapsedMs = 0;
        this.lastActiveProgress = 0;
        this.fillValue_ = 0;
        this.thicknessMult_ = 0;
    }
    get fillValue() {
        return this.fillValue_;
    }
    get thicknessMult() {
        return this.thicknessMult_;
    }
    tick(dtMs, holdTimerProgress, holdThresholdMs, isSecondaryTriggering) {
        // Keep arc fully filled while secondary trigger is held; stays full after hold completes until release.
        if (isSecondaryTriggering) {
            this.fillValue_ = 1.0;
            this.thicknessMult_ = 1.0;
            this.lastActiveProgress = 1.0;
            this.thinOutElapsedMs = 0;
            this.wasActive = true;
            return;
        }
        // Arc is invisible during ACTION_TIMER_WAIT_MS, then fills over the remainder.
        const waitFrac = exports.ACTION_TIMER_WAIT_MS / holdThresholdMs;
        const visualProgress = holdTimerProgress <= waitFrac ? 0 : (holdTimerProgress - waitFrac) / (1.0 - waitFrac);
        const isActive = visualProgress > 0;
        if (isActive) {
            this.fillValue_ = visualProgress;
            this.thicknessMult_ = visualProgress < TIMER_RAMP_IN_FRAC ? visualProgress / TIMER_RAMP_IN_FRAC : 1.0;
            this.lastActiveProgress = visualProgress;
            this.thinOutElapsedMs = 0;
            this.wasActive = true;
            return;
        }
        if (!this.wasActive && this.thicknessMult_ === 0)
            return;
        // Thin out instead of vanishing on release/completion.
        this.thinOutElapsedMs += dtMs;
        this.thicknessMult_ = Math.max(0, 1.0 - this.thinOutElapsedMs / TIMER_THIN_OUT_MS);
        this.fillValue_ = this.lastActiveProgress;
        if (this.thicknessMult_ === 0) {
            this.wasActive = false;
            this.fillValue_ = 0;
            this.lastActiveProgress = 0;
        }
    }
}
// ═════════════════════════════════════════════════════════════════════════════
// TwoHandArcAnimator
// ═════════════════════════════════════════════════════════════════════════════
/**
 * Drives the truncated arc and unified-circle visuals when two cursors are active.
 * Tracks the cutout tween, hand-positioned arc center, and unified-circle grow/release.
 */
class TwoHandArcAnimator {
    constructor() {
        this.cutoutProgress_ = 0;
        this.arcCenter_ = 0;
        this.active_ = false;
        this.prevClosed_ = false;
        this.growProgress_ = 0;
        this.releaseAlpha_ = 0;
    }
    /** Stroke arc extent in radians: TAU when single-hand, π when two-hand. */
    get strokeArcExtent() {
        return HALF_ARC_EXTENT + (1.0 - this.cutoutProgress_) * (TAU - HALF_ARC_EXTENT);
    }
    /** Stroke arc center angle in radians. */
    get strokeArcCenter() {
        return this.arcCenter_;
    }
    /** Unifying circle grow progress, 0 (hidden) to 1 (full). */
    get unifyingProgress() {
        return this.growProgress_;
    }
    /** Unifying circle release fade alpha, 1 (visible) to 0 (gone). */
    get unifyingAlpha() {
        return this.releaseAlpha_;
    }
    tick(active, isClosed, handType, dtMs) {
        this.active_ = active;
        this.arcCenter_ = handType < 0 ? LEFT_ARC_CENTER : RIGHT_ARC_CENTER;
        this.cutoutProgress_ = (0, mathUtils_1.moveToward)(this.cutoutProgress_, active ? 1.0 : 0.0, dtMs / ARC_CUTOUT_MS);
        if (this.active_) {
            if (isClosed) {
                this.growProgress_ = Math.min(1.0, this.growProgress_ + dtMs / UNIFIED_GROW_MS);
                this.releaseAlpha_ = 0;
            }
            else {
                if (this.prevClosed_) {
                    this.releaseAlpha_ = this.growProgress_;
                    this.growProgress_ = 0;
                }
                this.releaseAlpha_ = Math.max(0, this.releaseAlpha_ - dtMs / UNIFIED_GROW_MS);
            }
        }
        else {
            this.growProgress_ = isClosed ? 1.0 : 0.0;
            this.releaseAlpha_ = 0;
        }
        this.prevClosed_ = isClosed;
    }
}
// ═════════════════════════════════════════════════════════════════════════════
// CursorAnimator
// ═════════════════════════════════════════════════════════════════════════════
/**
 * Cursor animation state from raw interaction inputs.
 * Output composes via `max(pressProgress)` and `farPressed || nearPressed`.
 */
class CursorAnimator {
    /**
     * @param confirmMs - Confirm-down tween duration. 0 for instant (mouse/mobile).
     * @param releaseMs - Release tween duration. 0 for instant (mouse/mobile).
     */
    constructor(confirmMs, releaseMs) {
        this.nearFieldSM = new NearFieldStateMachine();
        this.actionTimer = new ActionTimer();
        this.twoHandArc = new TwoHandArcAnimator();
        this.pressProgress_ = 0;
        this.compositeClosed_ = false;
        this.nonInteractableProgress_ = 0;
        this.baseAlpha_ = 0.5;
        this.timerStartAngle_ = Math.PI / 2;
        this.farFieldSM = new FarFieldStateMachine(confirmMs, releaseMs);
    }
    /** Visual progression from idle ring (0) to pressed unified circle (1). */
    get pressProgress() {
        return this.pressProgress_;
    }
    /** Whether the active cursor mode is in its fully-pressed state. */
    get isClosed() {
        return this.compositeClosed_;
    }
    /** Base opacity: 0.5 when released, 1.0 when pressed. */
    get baseAlpha() {
        return this.baseAlpha_;
    }
    /** Timer arc fill amount, 0 (empty) to 1 (full). */
    get timerFillAmount() {
        return this.actionTimer.fillValue;
    }
    /** Timer arc start angle in radians. Drifts as the arc fills. */
    get timerStartAngle() {
        return this.timerStartAngle_;
    }
    /** Timer arc thickness multiplier for ramp-in and thin-out animations. */
    get timerThicknessMult() {
        return this.actionTimer.thicknessMult;
    }
    /** 0 when hovering over an interactable, 1 when not. Animated over {@link NON_INTERACTABLE_ANIM_MS}. */
    get nonInteractableProgress() {
        return this.nonInteractableProgress_;
    }
    get strokeArcExtent() {
        return this.twoHandArc.strokeArcExtent;
    }
    get strokeArcCenter() {
        return this.twoHandArc.strokeArcCenter;
    }
    get unifyingProgress() {
        return this.twoHandArc.unifyingProgress;
    }
    get unifyingAlpha() {
        return this.twoHandArc.unifyingAlpha;
    }
    /** Advances animation state by one frame. */
    tick(input) {
        const { interactionStrength, isPinchTriggerActive, nearFieldDistCm, isPokeTriggerActive, isNonInteractable, holdTimerProgress, holdThresholdMs, isSecondaryTriggering, multipleInteractorsActive, handType, dtMs } = input;
        // Freeze far-field during secondary trigger so the cursor stays pressed
        if (!isSecondaryTriggering) {
            this.farFieldSM.tick(interactionStrength, isPinchTriggerActive, dtMs);
        }
        this.nearFieldSM.tick(nearFieldDistCm, isPokeTriggerActive);
        this.pressProgress_ = Math.max(this.farFieldSM.pressProgress, this.nearFieldSM.pressProgress);
        this.compositeClosed_ = this.farFieldSM.isClosed || this.nearFieldSM.isPressed;
        this.actionTimer.tick(dtMs, holdTimerProgress, holdThresholdMs, isSecondaryTriggering);
        this.baseAlpha_ = this.compositeClosed_ || isSecondaryTriggering ? 1.0 : 0.5;
        this.timerStartAngle_ = Math.PI / 2 - this.actionTimer.fillValue * TIMER_FILL_ROTATION;
        const niTarget = isNonInteractable ? 1.0 : 0.0;
        this.nonInteractableProgress_ = (0, mathUtils_1.moveToward)(this.nonInteractableProgress_, niTarget, dtMs / NON_INTERACTABLE_ANIM_MS);
        this.twoHandArc.tick(multipleInteractorsActive, this.compositeClosed_, handType, dtMs);
    }
}
exports.CursorAnimator = CursorAnimator;
//# sourceMappingURL=CursorAnimator.js.map