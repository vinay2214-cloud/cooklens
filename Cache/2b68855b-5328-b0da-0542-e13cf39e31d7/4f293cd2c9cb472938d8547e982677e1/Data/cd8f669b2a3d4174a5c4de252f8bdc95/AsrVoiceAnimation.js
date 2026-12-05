"use strict";
// @module TextInput/AsrVoiceAnimation — DO NOT REMOVE: prevents Lens Studio module collision
Object.defineProperty(exports, "__esModule", { value: true });
exports.AsrHoldAnimator = exports.TEXT_INPUT_FIELD_DS3_ASR_SWEEP_PALETTE = exports.ASR_FINISH_DIM_DURATION = exports.ASR_FINISH_BOUNCE_DURATION = exports.ASR_HOLD_STOP_PERCENTS = void 0;
exports.buildAsrStaticGradient = buildAsrStaticGradient;
exports.buildAsrHoldGradients = buildAsrHoldGradients;
exports.gradientWithUniformColor = gradientWithUniformColor;
exports.stateGradientsFor = stateGradientsFor;
exports.grayGradientsForState = grayGradientsForState;
const animate_1 = require("InteractionKit.lspkg/Utils/animate");
const Colors_1 = require("../../Themes/System-3.0/Colors");
const RoundedRectangle_1 = require("../../Visuals/RoundedRectangle/RoundedRectangle");
const Element_1 = require("../Element");
const TextInputConsts_1 = require("./TextInputConsts");
exports.ASR_HOLD_STOP_PERCENTS = [0, 0.43, 0.66, 1];
// "hold" finish (matching TextInput_bg 5 / TextInputBehavior.ts): on final, the
// color bounces full -> gray -> full (revealing the message at the gray midpoint),
// then dims full -> gray.
exports.ASR_FINISH_BOUNCE_DURATION = 1.3;
exports.ASR_FINISH_DIM_DURATION = 0.5;
// Voice-input background: the static 4-stop linear gradient from the DS3.0
// "TextInput_bg 5" material (violet -> blue -> teal -> dark teal at 0/0.43/0.66/1
// along a ~170deg axis). Shown in "hold" mode (ramp in, hold, ramp out). Shared
// by TextInputField and the standalone VoiceInputButton so they match exactly.
exports.TEXT_INPUT_FIELD_DS3_ASR_SWEEP_PALETTE = {
    start: new vec2(1, -0.18),
    end: new vec2(-1, 0.18),
    stopPercents: [0, 0.43, 0.66, 1],
    background: [
        Colors_1.TextInputFieldVoiceSweepViolet,
        Colors_1.TextInputFieldVoiceSweepBlue,
        Colors_1.TextInputFieldVoiceSweepTeal,
        Colors_1.TextInputFieldVoiceSweepDarkTeal
    ],
    border: [
        Colors_1.TextInputFieldVoiceSweepViolet,
        Colors_1.TextInputFieldVoiceSweepBlue,
        Colors_1.TextInputFieldVoiceSweepTeal,
        Colors_1.TextInputFieldVoiceSweepDarkTeal
    ]
};
/**
 * Build a static (non-animated) gradient from a palette's color list at the
 * given stop percents. Used by both the hold ramp-in target and the finish
 * sequence.
 */
function buildAsrStaticGradient(palette, colors, stopPercents) {
    const stop3Color = colors[3] ?? colors[colors.length - 1];
    return {
        enabled: true,
        type: "Linear",
        start: palette.start,
        end: palette.end,
        stop0: { enabled: true, percent: stopPercents[0], color: colors[0] },
        stop1: { enabled: true, percent: stopPercents[1], color: colors[1] },
        stop2: { enabled: true, percent: stopPercents[2], color: colors[2] },
        stop3: { enabled: true, percent: stopPercents[3], color: stop3Color }
    };
}
/** The "hold" target: a static colored 4-stop gradient for background + border. */
function buildAsrHoldGradients(palette) {
    const stopPercents = palette.stopPercents ?? exports.ASR_HOLD_STOP_PERCENTS;
    return {
        background: buildAsrStaticGradient(palette, palette.background, stopPercents),
        border: buildAsrStaticGradient(palette, palette.border, stopPercents)
    };
}
/**
 * Copy a gradient's stop topology but force every stop to a single color, so a
 * color<->gray blend fades all stops uniformly (no per-stop alpha lag).
 */
function gradientWithUniformColor(template, color) {
    const grayStop = (stop) => stop === undefined ? undefined : { enabled: stop.enabled, percent: stop.percent, color: color ?? stop.color };
    return {
        enabled: template.enabled,
        type: template.type,
        start: template.start,
        end: template.end,
        stop0: grayStop(template.stop0),
        stop1: grayStop(template.stop1),
        stop2: grayStop(template.stop2),
        stop3: grayStop(template.stop3),
        stop4: grayStop(template.stop4)
    };
}
/** The visual's current per-state gradients (the "gray" the voice look returns to). */
function stateGradientsFor(visual, stateName) {
    // Keep error mappings aligned with RoundedRectangleVisual.updateVisualStates().
    switch (stateName) {
        case Element_1.StateName.hovered:
        case Element_1.StateName.errorHovered:
            return { background: visual.hoveredGradient, border: visual.borderHoveredGradient };
        case Element_1.StateName.triggered:
            return { background: visual.triggeredGradient, border: visual.borderTriggeredGradient };
        case Element_1.StateName.inactive:
            return { background: visual.inactiveGradient, border: visual.borderInactiveGradient };
        case Element_1.StateName.toggledDefault:
            return { background: visual.toggledDefaultGradient, border: visual.borderToggledDefaultGradient };
        case Element_1.StateName.toggledHovered:
            return { background: visual.toggledHoveredGradient, border: visual.borderToggledHoveredGradient };
        case Element_1.StateName.toggledTriggered:
            return { background: visual.toggledTriggeredGradient, border: visual.borderToggledTriggeredGradient };
        case Element_1.StateName.error:
        case Element_1.StateName.default:
        default:
            return { background: visual.defaultGradient, border: visual.borderDefaultGradient };
    }
}
/**
 * Gray gradients matching the color gradients' stop topology, every stop set to
 * the current idle background/border color, so a color<->gray blend fades
 * uniformly and ends at the same gray the visual restores to on state refresh.
 */
function grayGradientsForState(colorGradients, stateGradients) {
    const bgGray = stateGradients?.background.stop0?.color ?? stateGradients?.background.stop1?.color;
    const borderGray = stateGradients?.border.stop0?.color ?? bgGray;
    return {
        background: gradientWithUniformColor(colorGradients.background, bgGray),
        border: gradientWithUniformColor(colorGradients.border, borderGray ?? bgGray)
    };
}
/**
 * Drives the "hold" voice look + finish pulse on a single RoundedRectangleVisual.
 * Stateless gradient math is shared with the text input field (see the builders
 * above); this class owns only the per-target animation state, so a component
 * just constructs one with accessors for its visual / palette / current state.
 *
 * - {@link start}: ramp gray -> static color and hold (listening begins).
 * - {@link stop}: ramp color -> gray (listening cancelled, no final transcript).
 * - {@link runFinish}: on the final transcript, bounce color -> gray -> color
 *   (revealing at the gray midpoint), then dim color -> gray.
 */
class AsrHoldAnimator {
    constructor(getVisual, getPalette, getStateName, 
    // When true, this animator never touches the BORDER channel — neither
    // per-frame gradient writes nor the terminal state refresh (which runs
    // base-only via preserveBorderOverride). The host owns the border (e.g.
    // VoiceInputButton's listening border light) and performs its own full
    // refresh when it finishes. Default false preserves original behavior.
    skipBorder = false) {
        this.getVisual = getVisual;
        this.getPalette = getPalette;
        this.getStateName = getStateName;
        this.skipBorder = skipBorder;
        this.cancelSet = new animate_1.CancelSet();
        this.currentBackground = null;
        this.currentBorder = null;
        this._active = false;
        this.rampingOut = false;
        this.finishing = false;
    }
    /** True while the colored hold is ramping in or holding (listening). */
    get isActive() {
        return this._active;
    }
    /** Ramp from the idle gray state up to the static colored hold. */
    start() {
        const visual = this.getVisual();
        if (!visual)
            return;
        this.cancelSet.cancel();
        this.rampingOut = false;
        this.finishing = false;
        this._active = true;
        const color = buildAsrHoldGradients(this.getPalette());
        const gray = grayGradientsForState(color, stateGradientsFor(visual, this.getStateName()));
        this.crossfade(visual, this.currentBackground ?? gray.background, this.currentBorder ?? gray.border, color.background, color.border);
    }
    /** Ramp the colored hold back down to the idle gray state (cancel / non-final stop). */
    stop() {
        // A finish pulse or an in-flight ramp-out owns the return to gray; don't
        // interrupt it (voice end can fire stop twice: final transcript, then toggle-off).
        if (this.finishing || this.rampingOut)
            return;
        if (!this._active)
            return;
        this._active = false;
        const visual = this.getVisual();
        if (!visual) {
            this.currentBackground = null;
            this.currentBorder = null;
            return;
        }
        this.cancelSet.cancel();
        this.rampingOut = true;
        const color = buildAsrHoldGradients(this.getPalette());
        const gray = grayGradientsForState(color, stateGradientsFor(visual, this.getStateName()));
        this.crossfade(visual, this.currentBackground ?? color.background, this.currentBorder ?? color.border, gray.background, gray.border, () => {
            this.rampingOut = false;
            this.currentBackground = null;
            this.currentBorder = null;
            visual.refreshRoundedRectangleState(this.skipBorder);
        });
    }
    /**
     * Final-result finish: bounce color -> gray -> color over the bounce duration
     * (invoking `reveal` at the gray midpoint), then dim color -> gray.
     *
     * CURRENTLY UNUSED: VoiceInputButton dropped its finish pulse (visdev
     * decision — the body just ramps to grey while the border light fades).
     * Retained because the text field's finish path is the same choreography
     * and folding the field onto this animator is a planned follow-up; delete
     * if that plan is abandoned.
     */
    runFinish(reveal) {
        const visual = this.getVisual();
        if (!visual) {
            reveal();
            this.hardReset(null);
            return;
        }
        this.cancelSet.cancel();
        this._active = false;
        this.rampingOut = true;
        this.finishing = true;
        const color = buildAsrHoldGradients(this.getPalette());
        const gray = grayGradientsForState(color, stateGradientsFor(visual, this.getStateName()));
        let revealed = false;
        const doReveal = () => {
            if (!revealed) {
                revealed = true;
                reveal();
            }
        };
        // Anchor at full color before the bounce (a fast final can arrive before
        // the hold ramp-in finished, so the first frame must not jump).
        this.applyColorAmount(visual, gray, color, 1);
        (0, animate_1.default)({
            cancelSet: this.cancelSet,
            duration: exports.ASR_FINISH_BOUNCE_DURATION,
            easing: "ease-in-out-cubic",
            update: (t) => {
                this.applyColorAmount(visual, gray, color, 1 - Math.sin(t * Math.PI));
                if (t >= 0.5)
                    doReveal();
            },
            ended: () => {
                doReveal();
                (0, animate_1.default)({
                    cancelSet: this.cancelSet,
                    duration: exports.ASR_FINISH_DIM_DURATION,
                    easing: "ease-out-cubic",
                    update: (t) => this.applyColorAmount(visual, gray, color, 1 - t),
                    ended: () => {
                        this.finishing = false;
                        this.rampingOut = false;
                        this.currentBackground = null;
                        this.currentBorder = null;
                        visual.refreshRoundedRectangleState(this.skipBorder);
                    }
                });
            }
        });
    }
    /** Cancel any in-flight animation and snap back to the visual's state (release/destroy). */
    cancel() {
        this.hardReset(this.getVisual());
    }
    hardReset(visual) {
        this.cancelSet.cancel();
        this._active = false;
        this.rampingOut = false;
        this.finishing = false;
        this.currentBackground = null;
        this.currentBorder = null;
        visual?.refreshRoundedRectangleState(this.skipBorder);
    }
    crossfade(visual, fromBackground, fromBorder, toBackground, toBorder, ended) {
        (0, animate_1.default)({
            cancelSet: this.cancelSet,
            duration: TextInputConsts_1.STATE_ANIMATION_DURATION,
            update: (t) => {
                const background = RoundedRectangle_1.GradientParameters.lerp(fromBackground, toBackground, t);
                const border = RoundedRectangle_1.GradientParameters.lerp(fromBorder, toBorder, t);
                this.currentBackground = background;
                this.currentBorder = border;
                visual.applyBaseGradientNow(background);
                if (!this.skipBorder)
                    visual.applyBorderGradientNow(border);
            },
            ended: () => {
                this.currentBackground = toBackground;
                this.currentBorder = toBorder;
                visual.applyBaseGradientNow(toBackground);
                if (!this.skipBorder)
                    visual.applyBorderGradientNow(toBorder);
                ended?.();
            }
        });
    }
    // Blend between gray and color (same stop topology). amount: 1 = color, 0 = gray.
    applyColorAmount(visual, grayGradients, colorGradients, amount) {
        const background = RoundedRectangle_1.GradientParameters.lerp(grayGradients.background, colorGradients.background, amount);
        const border = RoundedRectangle_1.GradientParameters.lerp(grayGradients.border, colorGradients.border, amount);
        this.currentBackground = background;
        this.currentBorder = border;
        visual.applyBaseGradientNow(background);
        if (!this.skipBorder)
            visual.applyBorderGradientNow(border);
    }
}
exports.AsrHoldAnimator = AsrHoldAnimator;
//# sourceMappingURL=AsrVoiceAnimation.js.map