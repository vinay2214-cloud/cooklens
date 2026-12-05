"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SliderParameters = exports.SliderComponentData = exports.SliderGradients = void 0;
const Colors_1 = require("../Colors");
const GhostGradients_1 = require("../Gradients/GhostGradients");
exports.SliderGradients = {
    // Solid-looking idle fill expressed as a gradient (all stops the same
    // colour) so the fill stays baseType "Gradient" across states. That lets
    // idle→hover tween smoothly instead of snapping — a Color→Gradient baseType
    // switch can't animate, which is why the fill was jumping instantly.
    idleFill: {
        type: "Linear",
        start: new vec2(-1, 0.1),
        end: new vec2(1, -0.1),
        stop0: { percent: 0, color: Colors_1.SliderFillIdle },
        stop1: { percent: 0.5, color: Colors_1.SliderFillIdle },
        stop2: { percent: 1, color: Colors_1.SliderFillIdle }
    },
    hoverBackground: {
        type: "Linear",
        start: new vec2(-1, 0.1),
        end: new vec2(1, -0.1),
        stop0: {
            percent: 0,
            color: Colors_1.SliderHoverFillPurple
        },
        stop1: {
            percent: 0.31,
            color: Colors_1.SliderHoverFillGrayBlue
        },
        stop2: {
            percent: 1,
            color: Colors_1.SliderHoverFillCyan
        }
    }
};
exports.SliderComponentData = {
    cornerRadiusFactor: 0.1667,
    knob: {
        knobVisible: false
    }
};
exports.SliderParameters = {
    track: {
        default: {
            // Static track background. Reuses SwitchFlatTrackGray (the same colour
            // the flat switch track uses) — now UIlevel0 #2F3231 per design
            // feedback. The track stays constant across states — the fill carries
            // the interaction colour.
            default: {
                baseType: "Color",
                baseColor: Colors_1.SwitchFlatTrackGray,
                hasBorder: false
            }
        }
    },
    knob: {
        default: {
            default: {
                baseType: "Gradient",
                baseGradient: GhostGradients_1.GhostGradients.idleBackground,
                hasBorder: false
            }
        }
    },
    fill: {
        default: {
            default: {
                baseType: "Gradient",
                baseGradient: exports.SliderGradients.idleFill,
                hasBorder: false
            },
            hovered: {
                baseType: "Gradient",
                baseGradient: exports.SliderGradients.hoverBackground
            },
            triggered: {
                baseType: "Gradient",
                baseGradient: exports.SliderGradients.hoverBackground
            }
        }
    }
};
//# sourceMappingURL=SliderParameters.js.map