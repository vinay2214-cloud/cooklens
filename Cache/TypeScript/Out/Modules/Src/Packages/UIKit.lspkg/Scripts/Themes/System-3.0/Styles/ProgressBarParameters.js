"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressBarParameters = exports.ProgressBarComponentData = void 0;
const Colors_1 = require("../Colors");
exports.ProgressBarComponentData = {
    cornerRadiusFactor: 0.5
};
exports.ProgressBarParameters = {
    track: {
        default: {
            default: {
                baseType: "Color",
                baseColor: Colors_1.ProgressBarTrackGray,
                hasBorder: false
            }
        }
    },
    fill: {
        default: {
            default: {
                baseType: "Color",
                baseColor: Colors_1.ProgressBarFillGreen,
                hasBorder: false
            }
        }
    }
};
//# sourceMappingURL=ProgressBarParameters.js.map