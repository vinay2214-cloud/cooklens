"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SwitchParameters = exports.SwitchKnobComponentData = exports.SwitchComponentData = exports.SwitchKnobAspect = void 0;
const Colors_1 = require("../Colors");
const GhostGradients_1 = require("../Gradients/GhostGradients");
const PrimaryGradients_1 = require("../Gradients/PrimaryGradients");
const SecondaryGradients_1 = require("../Gradients/SecondaryGradients");
// Knob sizing strategy keyed by style. `Wide` produces a half-track-wide
// rectangular knob (PrismWide); `Square` forces a square knob (PrismSquare).
// Styles missing from the map leave Slider's default sizing in place
// (square pill at track height) — Flat and Prism use this.
var SwitchKnobAspect;
(function (SwitchKnobAspect) {
    SwitchKnobAspect["Wide"] = "wide";
    SwitchKnobAspect["Square"] = "square";
})(SwitchKnobAspect || (exports.SwitchKnobAspect = SwitchKnobAspect = {}));
exports.SwitchComponentData = {
    cornerRadiusFactor: {
        Flat: 0.5,
        Prism: 0.5,
        PrismWide: 0.2,
        PrismSquare: 0.2
    }
};
exports.SwitchKnobComponentData = {
    knobVisible: {
        Flat: true,
        Prism: true,
        PrismWide: true,
        PrismSquare: true
    },
    knobAspect: {
        PrismWide: SwitchKnobAspect.Wide,
        PrismSquare: SwitchKnobAspect.Square
    }
};
// Hover knob base = the hovered TRACK colour (SwitchFlatHoverBackground), so
// the knob keeps blending into the track on hover and toggledHover instead of
// showing its own fill (same gradient form as the idle one, hover tone).
const FlatKnobHoverTrackGradient = {
    type: "Linear",
    start: new vec2(-1, 0.2),
    end: new vec2(1, -0.2),
    stop0: { enabled: true, color: Colors_1.SwitchFlatHoverBackground, percent: 0 },
    stop1: { enabled: true, color: Colors_1.SwitchFlatHoverBackground, percent: 0.5 },
    stop2: { enabled: true, color: Colors_1.SwitchFlatHoverBackground, percent: 1 }
};
// Idle knob base = the track colour (SwitchFlatTrackGray), so the resting knob
// reads as the same grey as the track and only its border distinguishes it.
// Kept as a gradient (not a flat Color) so the idle→hover state still tweens
// rather than snapping (a Color↔Gradient baseType switch can't animate).
const FlatKnobIdleTrackGradient = {
    type: "Linear",
    start: new vec2(-1, 0.2),
    end: new vec2(1, -0.2),
    stop0: { enabled: true, color: Colors_1.SwitchFlatTrackGray, percent: 0 },
    stop1: { enabled: true, color: Colors_1.SwitchFlatTrackGray, percent: 0.5 },
    stop2: { enabled: true, color: Colors_1.SwitchFlatTrackGray, percent: 1 }
};
const SwitchWarmGrayBorderGradient = {
    type: "Linear",
    start: new vec2(-1, 0.2),
    end: new vec2(1, -0.2),
    stop0: { enabled: true, color: Colors_1.WarmLightGray, percent: 0 },
    stop1: { enabled: true, color: Colors_1.WarmLightGray, percent: 0.5 },
    stop2: { enabled: true, color: Colors_1.WarmLightGray, percent: 1 }
};
const FlatTrackHovered = {
    baseType: "Color",
    baseColor: Colors_1.SwitchFlatHoverBackground,
    hasBorder: true,
    borderSize: 0.2,
    borderType: "Gradient",
    borderGradient: SecondaryGradients_1.SecondaryGradients.hoverBorder
};
const FlatKnobHovered = {
    baseType: "Gradient",
    baseGradient: FlatKnobHoverTrackGradient,
    hasBorder: true,
    borderSize: 0.2,
    borderType: "Gradient",
    borderGradient: SecondaryGradients_1.SecondaryGradients.hoverBorder
};
const FlatKnobPressedBaseGradient = {
    type: "Linear",
    start: new vec2(-1, 0.2),
    end: new vec2(1, -0.2),
    stop0: { enabled: true, color: Colors_1.SwitchDimPurpleBlue, percent: 0 },
    stop1: { enabled: true, color: Colors_1.SwitchDimBlue, percent: 0.5 },
    stop2: { enabled: true, color: Colors_1.SwitchDimTeal, percent: 1 }
};
const FlatFillPressed = {
    baseType: "Gradient",
    baseGradient: GhostGradients_1.GhostGradients.idleBackground
};
const PrismPillTrackPressed = {
    baseType: "Color",
    // Was SwitchNeutralDarkGray17 (#2B2B2B) — design feedback: track backgrounds
    // must use the UIlevel0 (#2F3231) surface color.
    baseColor: Colors_1.UIlevel0,
    hasBorder: true,
    borderSize: 0.2,
    borderType: "Color",
    borderColor: Colors_1.SwitchFloatBorderTeal
};
// Pill-prism track (capsule, transparent base with a thin border). Used by the
// Prism style; PrismWide / PrismSquare use the rectangular track below.
const PrismPillTrackParameters = {
    default: {
        baseType: "Color",
        // Was SwitchNeutralDarkGray15 (#262626) — track backgrounds use UIlevel0.
        baseColor: Colors_1.UIlevel0,
        hasBorder: true,
        borderSize: 0.2,
        borderType: "Color",
        borderColor: Colors_1.SwitchFloatBorderGray
    },
    hovered: {
        baseType: "Color",
        baseColor: Colors_1.SwitchFlatTrackGray,
        hasBorder: true,
        borderSize: 0.2,
        borderType: "Color",
        borderColor: Colors_1.SwitchFloatBorderGray
    },
    triggered: PrismPillTrackPressed,
    toggledDefault: {
        baseType: "Color",
        // Was SwitchNeutralDarkGray17 (#2B2B2B) — see PrismPillTrackPressed note.
        baseColor: Colors_1.UIlevel0,
        hasBorder: true,
        borderSize: 0.2,
        borderType: "Color",
        borderColor: Colors_1.SwitchFloatBorderGray
    },
    toggledHovered: {
        baseType: "Color",
        baseColor: Colors_1.SwitchFlatTrackGray,
        hasBorder: true,
        borderSize: 0.2,
        borderType: "Color",
        borderColor: Colors_1.SwitchFloatBorderGray
    },
    toggledTriggered: PrismPillTrackPressed
};
// Rectangular-prism track: per-state gray variation matching the PrismWide /
// PrismSquare reference. Inactive half visibly brightens on hover and darkens
// on press.
const PrismRectTrackParameters = {
    default: {
        baseType: "Color",
        // Was InactivePrimary — track backgrounds use UIlevel0.
        baseColor: Colors_1.UIlevel0,
        hasBorder: false,
        borderSize: 0
    },
    hovered: {
        baseType: "Color",
        baseColor: Colors_1.GhostHoverGray,
        hasBorder: false,
        borderSize: 0
    },
    triggered: {
        baseType: "Color",
        baseColor: Colors_1.GhostPressedGray,
        hasBorder: false,
        borderSize: 0
    },
    toggledDefault: {
        baseType: "Color",
        // Was InactivePrimary — track backgrounds use UIlevel0.
        baseColor: Colors_1.UIlevel0,
        hasBorder: false,
        borderSize: 0
    },
    toggledHovered: {
        baseType: "Color",
        baseColor: Colors_1.GhostHoverGray,
        hasBorder: false,
        borderSize: 0
    },
    toggledTriggered: {
        baseType: "Color",
        baseColor: Colors_1.GhostPressedGray,
        hasBorder: false,
        borderSize: 0
    }
};
exports.SwitchParameters = {
    track: {
        Flat: {
            default: {
                baseType: "Color",
                baseColor: Colors_1.SwitchFlatTrackGray,
                hasBorder: true,
                borderSize: 0.2,
                borderType: "Gradient",
                borderGradient: SwitchWarmGrayBorderGradient
            },
            hovered: FlatTrackHovered,
            triggered: {
                baseType: "Color",
                baseColor: Colors_1.SwitchFlatTrackGray,
                hasBorder: true,
                borderSize: 0.2,
                borderType: "Gradient",
                borderGradient: SwitchWarmGrayBorderGradient
            },
            toggledDefault: {
                baseType: "Color",
                baseColor: Colors_1.SwitchFlatTrackGray,
                hasBorder: true,
                borderSize: 0.2,
                borderType: "Gradient",
                borderGradient: SwitchWarmGrayBorderGradient
            },
            toggledHovered: FlatTrackHovered,
            toggledTriggered: {
                baseType: "Color",
                baseColor: Colors_1.SwitchFlatTrackGray,
                hasBorder: true,
                borderSize: 0.2,
                borderType: "Gradient",
                borderGradient: SwitchWarmGrayBorderGradient
            }
        },
        Prism: PrismPillTrackParameters,
        PrismWide: PrismRectTrackParameters,
        PrismSquare: PrismRectTrackParameters
    },
    knob: {
        Flat: {
            default: {
                baseType: "Gradient",
                baseGradient: FlatKnobIdleTrackGradient,
                hasBorder: true,
                borderSize: 0.2,
                borderType: "Gradient",
                borderGradient: SwitchWarmGrayBorderGradient
            },
            hovered: FlatKnobHovered,
            triggered: {
                baseType: "Gradient",
                baseGradient: FlatKnobPressedBaseGradient,
                hasBorder: true,
                borderSize: 0.2,
                borderType: "Gradient",
                borderGradient: SecondaryGradients_1.SecondaryGradients.pressedBorder
            },
            toggledDefault: {
                baseType: "Gradient",
                baseGradient: PrimaryGradients_1.PrimaryGradients.hoverBackground,
                hasBorder: true,
                borderSize: 0.2,
                borderType: "Gradient",
                borderGradient: SecondaryGradients_1.SecondaryGradients.selectedBorder
            },
            toggledHovered: {
                baseType: "Gradient",
                baseGradient: FlatKnobHoverTrackGradient,
                hasBorder: true,
                borderSize: 0.2,
                borderType: "Gradient",
                borderGradient: SecondaryGradients_1.SecondaryGradients.selectedBorder
            },
            toggledTriggered: {
                baseType: "Gradient",
                baseGradient: FlatKnobPressedBaseGradient,
                hasBorder: true,
                borderSize: 0.2,
                borderType: "Gradient",
                borderGradient: SecondaryGradients_1.SecondaryGradients.pressedBorder
            }
        }
    },
    fill: {
        Flat: {
            default: { baseType: "Gradient", baseGradient: GhostGradients_1.GhostGradients.idleBackground },
            hovered: { baseType: "Gradient", baseGradient: GhostGradients_1.GhostGradients.idleBackground },
            triggered: FlatFillPressed,
            toggledDefault: { baseType: "Gradient", baseGradient: GhostGradients_1.GhostGradients.idleBackground },
            toggledHovered: { baseType: "Gradient", baseGradient: GhostGradients_1.GhostGradients.idleBackground },
            toggledTriggered: FlatFillPressed
        }
    }
};
//# sourceMappingURL=SwitchParameters.js.map