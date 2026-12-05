"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TooltipComponentData = void 0;
const Colors_1 = require("../Colors");
exports.TooltipComponentData = {
    backingGradient: {
        enabled: true,
        type: "Rectangle",
        stop0: { enabled: true, percent: -1, color: Colors_1.TooltipFillGray },
        stop1: { enabled: true, percent: 1, color: Colors_1.TooltipFillGray }
    },
    borderGradient: {
        enabled: false
    },
    borderSize: 0,
    text: {
        color: Colors_1.TooltipTextGray,
        horizontalAlignment: HorizontalAlignment.Left,
        verticalAlignment: VerticalAlignment.Center,
        enableRichText: false
    },
    padding: new vec2(0.75, 0.75)
};
//# sourceMappingURL=TooltipParameters.js.map