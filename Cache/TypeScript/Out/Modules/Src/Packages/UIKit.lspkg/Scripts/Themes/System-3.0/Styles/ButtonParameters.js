"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonParameters = void 0;
const Colors_1 = require("../Colors");
const GhostGradients_1 = require("../Gradients/GhostGradients");
const PrimaryGradients_1 = require("../Gradients/PrimaryGradients");
const SecondaryGradients_1 = require("../Gradients/SecondaryGradients");
// PalmButton center "blur" fill: a transparent purple->blue->teal gradient in the
// accent hues, aligned with the ring direction. Brightness == alpha, so the same
// gradient is built at two levels: a dim one for hover (glow preview) and a
// brighter one for the toggled-on state.
function palmFillGradient(alpha) {
    const withAlpha = (base) => new vec4(base.r, base.g, base.b, alpha);
    return {
        enabled: true,
        type: "Linear",
        start: new vec2(-1, 0.2),
        end: new vec2(1, -0.2),
        stop0: { enabled: true, percent: 0, color: withAlpha(Colors_1.AccentPurple) },
        stop1: { enabled: true, percent: 0.5, color: withAlpha(Colors_1.AccentBlue) },
        stop2: { enabled: true, percent: 1, color: withAlpha(Colors_1.AccentTeal) }
    };
}
const PALM_FILL_HOVER = palmFillGradient(0.28); // dimmer — hover glow preview
const PALM_FILL_TOGGLED = palmFillGradient(0.6); // brighter — toggled on
exports.ButtonParameters = {
    Primary: {
        default: {
            baseType: "Gradient",
            baseGradient: PrimaryGradients_1.PrimaryGradients.idleBackground,
            borderSize: 0.175,
            borderSoftness: 0.07,
            hasBorder: true,
            borderType: "Gradient",
            borderGradient: PrimaryGradients_1.PrimaryGradients.idleBorder,
            shouldScale: false,
            shouldPosition: true,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        hovered: {
            baseGradient: PrimaryGradients_1.PrimaryGradients.hoverBackground,
            borderGradient: PrimaryGradients_1.PrimaryGradients.hoverBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        triggered: {
            baseGradient: PrimaryGradients_1.PrimaryGradients.pressedBackground,
            borderGradient: PrimaryGradients_1.PrimaryGradients.pressedBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledDefault: {
            baseGradient: PrimaryGradients_1.PrimaryGradients.selectedBackground,
            borderGradient: PrimaryGradients_1.PrimaryGradients.selectedBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledHovered: {
            baseGradient: PrimaryGradients_1.PrimaryGradients.onHoveredBackground,
            borderGradient: PrimaryGradients_1.PrimaryGradients.onHoveredBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledTriggered: {
            baseGradient: PrimaryGradients_1.PrimaryGradients.pressedBackground,
            borderGradient: PrimaryGradients_1.PrimaryGradients.pressedBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        inactive: {
            baseGradient: PrimaryGradients_1.PrimaryGradients.inactiveBackground,
            borderGradient: PrimaryGradients_1.PrimaryGradients.inactiveBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        }
    },
    Secondary: {
        default: {
            baseType: "Color",
            baseColor: Colors_1.Transparent,
            borderSize: 0.175,
            borderSoftness: 0.07,
            hasBorder: true,
            borderType: "Gradient",
            borderGradient: SecondaryGradients_1.SecondaryGradients.idleBorder,
            shouldScale: false,
            shouldPosition: true,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        hovered: {
            borderSize: 0.2,
            borderGradient: SecondaryGradients_1.SecondaryGradients.hoverBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        triggered: {
            borderGradient: SecondaryGradients_1.SecondaryGradients.pressedBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledDefault: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel0,
            borderGradient: SecondaryGradients_1.SecondaryGradients.selectedBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledHovered: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel0,
            borderSize: 0.2,
            borderGradient: SecondaryGradients_1.SecondaryGradients.onHoveredBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledTriggered: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel0,
            borderGradient: SecondaryGradients_1.SecondaryGradients.pressedBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        inactive: {
            borderGradient: SecondaryGradients_1.SecondaryGradients.inactiveBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        }
    },
    Ghost: {
        default: {
            baseType: "Gradient",
            baseGradient: GhostGradients_1.GhostGradients.idleBackground,
            hasBorder: true,
            borderSize: 0.1,
            borderType: "Gradient",
            borderGradient: GhostGradients_1.GhostGradients.idleBorder,
            shouldScale: false,
            shouldPosition: true,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        hovered: {
            baseGradient: GhostGradients_1.GhostGradients.hoverBackground,
            borderGradient: GhostGradients_1.GhostGradients.hoverBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        triggered: {
            baseGradient: GhostGradients_1.GhostGradients.pressedBackground,
            borderGradient: GhostGradients_1.GhostGradients.pressedBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledDefault: {
            baseGradient: GhostGradients_1.GhostGradients.selectedBackground,
            borderGradient: GhostGradients_1.GhostGradients.selectedBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledHovered: {
            baseGradient: GhostGradients_1.GhostGradients.onHoveredBackground,
            borderGradient: GhostGradients_1.GhostGradients.onHoveredBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledTriggered: {
            baseGradient: GhostGradients_1.GhostGradients.pressedBackground,
            borderGradient: GhostGradients_1.GhostGradients.pressedBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        inactive: {
            baseGradient: GhostGradients_1.GhostGradients.inactiveBackground,
            borderGradient: GhostGradients_1.GhostGradients.inactiveBorder,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        }
    },
    // Flat rounded-rect chip: near-black idle, lifts on hover, settles darker on press.
    // Solid per-state fill, no border (DS3.0 reference). Radius = the shape's default.
    Chip: {
        default: {
            baseType: "Color",
            baseColor: Colors_1.PanelLevel0,
            hasBorder: false,
            shouldScale: false,
            shouldPosition: true,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        hovered: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel2,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        triggered: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel0,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledDefault: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel0,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledHovered: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel2,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledTriggered: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel0,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        inactive: {
            baseType: "Color",
            baseColor: Colors_1.PanelLevel0,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        }
    },
    // Flat rounded-rect tag: UI-surface tones, slightly lighter than Chip; no border.
    Tag: {
        default: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel0,
            hasBorder: false,
            shouldScale: false,
            shouldPosition: true,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        hovered: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel1,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        triggered: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel2,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledDefault: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel1,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledHovered: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel1,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledTriggered: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel2,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        inactive: {
            baseType: "Color",
            baseColor: Colors_1.UIlevel0,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        }
    },
    // PalmButton look (consumed via the PalmButton component in _Internal/PalmButton.ts):
    // round, transparent center, gradient ring. Idle/inactive use a flat #BDBDBD ring.
    // Hover takes the lit center fill (dim) + accent border (the glow "preview");
    // press has no fill and feeds back with a slight overall scale-down (no border
    // thickening); toggled-on shows the brightest fill. `shouldScale` is set on every
    // state so the press scale-down applies on transition in AND resets on release.
    Palm: {
        default: {
            baseType: "Color",
            baseColor: Colors_1.Transparent,
            borderSize: 0.175,
            borderSoftness: 0.07,
            hasBorder: true,
            borderType: "Gradient",
            borderGradient: {
                enabled: true,
                type: "Linear",
                start: new vec2(-1, 0.2),
                end: new vec2(1, -0.2),
                stop0: { enabled: true, percent: 0, color: Colors_1.PalmButtonIdle },
                stop1: { enabled: true, percent: 0.5, color: Colors_1.PalmButtonIdle },
                stop2: { enabled: true, percent: 1, color: Colors_1.PalmButtonIdle }
            },
            shouldScale: true,
            shouldPosition: true,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        // Hover ← old "triggered" look: dim lit center fill + accent pressed-border.
        hovered: {
            baseType: "Gradient",
            baseGradient: PALM_FILL_HOVER,
            borderSize: 0.2,
            borderGradient: SecondaryGradients_1.SecondaryGradients.pressedBorder,
            shouldScale: true,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        // Trigger ← old "hover" look: no fill + hover border at the default border
        // size (no thickening); press feedback is a slight overall scale-down.
        triggered: {
            baseType: "Color",
            baseColor: Colors_1.Transparent,
            borderSize: 0.175,
            borderGradient: SecondaryGradients_1.SecondaryGradients.hoverBorder,
            shouldScale: true,
            localScale: new vec3(0.9, 0.9, 1),
            localPosition: new vec3(0, 0, 0)
        },
        // Toggled on: brightest fill.
        toggledDefault: {
            baseType: "Gradient",
            baseGradient: PALM_FILL_TOGGLED,
            borderSize: 0.2,
            borderGradient: SecondaryGradients_1.SecondaryGradients.selectedBorder,
            shouldScale: true,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        toggledHovered: {
            baseType: "Gradient",
            baseGradient: PALM_FILL_TOGGLED,
            borderSize: 0.2,
            borderGradient: SecondaryGradients_1.SecondaryGradients.onHoveredBorder,
            shouldScale: true,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        },
        // Toggled press: keep the bright fill (still on) + the scale-down feedback.
        toggledTriggered: {
            baseType: "Gradient",
            baseGradient: PALM_FILL_TOGGLED,
            borderSize: 0.175,
            borderGradient: SecondaryGradients_1.SecondaryGradients.hoverBorder,
            shouldScale: true,
            localScale: new vec3(0.9, 0.9, 1),
            localPosition: new vec3(0, 0, 0)
        },
        inactive: {
            baseType: "Color",
            baseColor: Colors_1.Transparent,
            borderSize: 0.175,
            borderGradient: {
                enabled: true,
                type: "Linear",
                start: new vec2(-1, 0.2),
                end: new vec2(1, -0.2),
                stop0: { enabled: true, percent: 0, color: Colors_1.PalmButtonIdle },
                stop1: { enabled: true, percent: 0.5, color: Colors_1.PalmButtonIdle },
                stop2: { enabled: true, percent: 1, color: Colors_1.PalmButtonIdle }
            },
            shouldScale: true,
            localScale: new vec3(1, 1, 1),
            localPosition: new vec3(0, 0, 0)
        }
    }
};
//# sourceMappingURL=ButtonParameters.js.map