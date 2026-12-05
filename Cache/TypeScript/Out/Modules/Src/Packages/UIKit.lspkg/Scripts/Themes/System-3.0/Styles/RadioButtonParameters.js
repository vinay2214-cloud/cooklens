"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RadioButtonParameters = void 0;
const Colors_1 = require("../Colors");
exports.RadioButtonParameters = {
    base: {
        default: {
            default: {
                baseType: "Color",
                baseColor: Colors_1.RadioFillGray,
                hasBorder: true,
                borderSize: 0.1,
                borderType: "Color",
                borderColor: Colors_1.RadioBorderGray,
                shouldScale: false,
                shouldPosition: false,
                localScale: new vec3(1, 1, 1),
                localPosition: new vec3(0, 0, 0)
            },
            hovered: {
                baseColor: Colors_1.RadioFillGray,
                borderColor: Colors_1.RadioBorderGray
            },
            triggered: {
                baseType: "Color",
                baseColor: Colors_1.RadioAccentViolet,
                hasBorder: false
            },
            toggledDefault: {
                baseColor: Colors_1.RadioFillGray,
                hasBorder: true,
                borderSize: 0.1,
                borderType: "Color",
                borderColor: Colors_1.RadioBorderGray
            },
            toggledHovered: {
                baseColor: Colors_1.RadioFillGray,
                hasBorder: true,
                borderSize: 0.1,
                borderType: "Color",
                borderColor: Colors_1.RadioAccentViolet
            },
            toggledTriggered: {
                baseType: "Color",
                baseColor: Colors_1.RadioAccentViolet,
                hasBorder: false
            }
        }
    },
    toggled: {
        default: {
            default: {
                baseType: "Color",
                baseColor: Colors_1.Transparent,
                hasBorder: false,
                borderType: "Color",
                shouldScale: false,
                shouldPosition: false,
                localScale: new vec3(1, 1, 1),
                localPosition: new vec3(0, 0, 0)
            },
            hovered: {
                baseColor: Colors_1.RadioBorderGray
            },
            triggered: {
                baseColor: Colors_1.RadioAccentViolet
            },
            toggledDefault: {
                baseType: "Color",
                baseColor: Colors_1.RadioAccentViolet,
                hasBorder: false
            },
            toggledHovered: {
                baseColor: Colors_1.RadioBorderGray,
                hasBorder: false
            },
            toggledTriggered: {
                baseColor: Colors_1.RadioAccentViolet,
                hasBorder: false
            }
        }
    }
};
//# sourceMappingURL=RadioButtonParameters.js.map