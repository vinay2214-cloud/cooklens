"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckboxParameters = exports.CheckboxComponentData = void 0;
const Colors_1 = require("../Colors");
// Checkmark glyph sourced from the Icons package (Iconography/Alerts-notifications/
// checkmark.png), recolored per state at author time into these textures. The
// squircle check visual can't tint a texture at runtime, so each color is its
// own baked PNG.
const CHECK_TEXTURES = {
    gray: requireAsset("../../../../Textures/check_system3_gray.png"),
    lightGray: requireAsset("../../../../Textures/check_system3_light_gray.png"),
    purple: requireAsset("../../../../Textures/check_system3_purple.png")
};
const GRADIENT_MIDDLE_POINT = 0.5;
const ROTATION_ANGLE = 0.2;
function solidGradient(color) {
    return {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: { enabled: true, color: color, percent: 0 },
        stop1: { enabled: true, color: color, percent: GRADIENT_MIDDLE_POINT },
        stop2: { enabled: true, color: color, percent: 1 }
    };
}
const TRANSPARENT_GRADIENT = {
    enabled: true,
    type: "Linear",
    stop0: { enabled: false, percent: 0, color: vec4.zero() },
    stop1: { enabled: false, percent: GRADIENT_MIDDLE_POINT, color: vec4.zero() },
    stop2: { enabled: false, percent: 1, color: vec4.zero() }
};
const ListCheckboxGradients = {
    baseBackground: solidGradient(Colors_1.ListCheckboxBaseBackground),
    transparent: TRANSPARENT_GRADIENT
};
const CheckboxGradients = {
    baseBackground: solidGradient(Colors_1.CheckboxBaseBackground),
    baseBorder: solidGradient(Colors_1.CheckboxBaseBorder),
    accent: solidGradient(Colors_1.AccentPurple),
    toggledBorder: solidGradient(Colors_1.CheckboxToggledBorder),
    toggledInactive: solidGradient(Colors_1.CheckboxToggledInactive),
    baseInactiveBorder: solidGradient(Colors_1.CheckboxBaseInactiveBorder),
    transparent: TRANSPARENT_GRADIENT
};
exports.CheckboxComponentData = {
    cornerRadiusFactor: 0.2
};
exports.CheckboxParameters = {
    base: {
        Default: {
            default: {
                baseType: "Gradient",
                baseGradient: CheckboxGradients.baseBackground,
                hasBorder: true,
                borderType: "Gradient",
                borderGradient: CheckboxGradients.baseBorder,
                shouldScale: false,
                shouldPosition: false,
                localScale: new vec3(1, 1, 1),
                localPosition: new vec3(0, 0, 0)
            },
            hovered: {
                baseGradient: CheckboxGradients.baseBackground,
                borderGradient: CheckboxGradients.baseBorder
            },
            triggered: {
                baseGradient: CheckboxGradients.accent,
                hasBorder: false
            },
            toggledDefault: {
                baseGradient: CheckboxGradients.baseBackground,
                hasBorder: true,
                borderType: "Gradient",
                borderGradient: CheckboxGradients.toggledBorder
            },
            toggledHovered: {
                baseGradient: CheckboxGradients.baseBackground,
                hasBorder: true,
                borderType: "Gradient",
                borderGradient: CheckboxGradients.accent
            },
            toggledTriggered: {
                baseGradient: CheckboxGradients.accent,
                hasBorder: false
            },
            inactive: {
                baseGradient: CheckboxGradients.baseBackground,
                borderGradient: CheckboxGradients.baseInactiveBorder
            }
        },
        ListCheckbox: {
            default: {
                baseType: "Gradient",
                baseGradient: ListCheckboxGradients.transparent,
                hasBorder: false,
                shouldScale: false,
                shouldPosition: false,
                localScale: new vec3(1, 1, 1),
                localPosition: new vec3(0, 0, 0)
            },
            hovered: {
                baseGradient: ListCheckboxGradients.transparent,
                hasBorder: false
            },
            triggered: {
                baseGradient: CheckboxGradients.baseBackground,
                hasBorder: false
            },
            toggledDefault: {
                baseGradient: CheckboxGradients.baseBackground,
                hasBorder: false
            },
            toggledHovered: {
                baseGradient: CheckboxGradients.transparent,
                hasBorder: false
            },
            toggledTriggered: {
                baseGradient: CheckboxGradients.baseBackground,
                hasBorder: false
            },
            inactive: {
                baseGradient: ListCheckboxGradients.baseBackground,
                hasBorder: true,
                borderType: "Gradient",
                borderGradient: CheckboxGradients.baseInactiveBorder
            }
        }
    },
    toggled: {
        Default: {
            default: {
                baseType: "Gradient",
                baseGradient: CheckboxGradients.transparent,
                hasBorder: false,
                shouldScale: false,
                shouldPosition: false,
                localScale: new vec3(1, 1, 1),
                localPosition: new vec3(0, 0, 0)
            },
            hovered: {
                baseGradient: CheckboxGradients.baseBorder,
                hasBorder: false
            },
            triggered: {
                baseGradient: CheckboxGradients.transparent,
                hasBorder: false
            },
            toggledDefault: {
                baseGradient: CheckboxGradients.accent,
                hasBorder: false
            },
            toggledHovered: {
                baseGradient: CheckboxGradients.baseBorder,
                hasBorder: false
            },
            toggledTriggered: {
                baseGradient: CheckboxGradients.transparent,
                hasBorder: false
            },
            inactive: {
                baseGradient: CheckboxGradients.toggledInactive,
                hasBorder: false
            }
        },
        ListCheckbox: {
            default: {
                baseType: "Gradient",
                baseGradient: ListCheckboxGradients.transparent,
                hasBorder: false,
                shouldScale: false,
                shouldPosition: false,
                localScale: new vec3(1, 1, 1),
                localPosition: new vec3(0, 0, 0)
            },
            hovered: {
                baseGradient: ListCheckboxGradients.transparent,
                hasBorder: false
            },
            triggered: {
                baseGradient: ListCheckboxGradients.transparent,
                hasBorder: false
            },
            toggledDefault: {
                baseGradient: ListCheckboxGradients.transparent,
                hasBorder: false
            },
            toggledHovered: {
                baseGradient: ListCheckboxGradients.transparent,
                hasBorder: false
            },
            toggledTriggered: {
                baseGradient: ListCheckboxGradients.transparent,
                hasBorder: false
            },
            inactive: {
                baseGradient: ListCheckboxGradients.transparent,
                hasBorder: false
            }
        }
    },
    mark: {
        Default: {
            default: {
                baseType: "Gradient",
                baseGradient: CheckboxGradients.transparent,
                hasBorder: false,
                shouldScale: false,
                shouldPosition: false,
                localScale: new vec3(1, 1, 1),
                localPosition: new vec3(0, 0, 0)
            },
            hovered: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.gray
            },
            triggered: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.gray
            },
            toggledDefault: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.gray
            },
            toggledHovered: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.gray
            },
            toggledTriggered: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.gray
            },
            inactive: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.gray
            }
        },
        ListCheckbox: {
            default: {
                baseType: "Gradient",
                baseGradient: ListCheckboxGradients.transparent,
                hasBorder: false,
                shouldScale: false,
                shouldPosition: false,
                localScale: new vec3(1, 1, 1),
                localPosition: new vec3(0, 0, 0)
            },
            hovered: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.gray
            },
            triggered: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.lightGray
            },
            toggledDefault: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.purple
            },
            toggledHovered: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.purple
            },
            toggledTriggered: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.lightGray
            },
            inactive: {
                baseType: "Texture",
                baseTexture: CHECK_TEXTURES.purple
            }
        }
    }
};
//# sourceMappingURL=CheckboxParameters.js.map