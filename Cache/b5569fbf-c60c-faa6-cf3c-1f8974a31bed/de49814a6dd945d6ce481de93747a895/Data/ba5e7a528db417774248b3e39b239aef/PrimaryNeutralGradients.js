"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrimaryNeutralGradients = void 0;
const Colors_1 = require("../Colors");
exports.PrimaryNeutralGradients = {
    idleBackground: {
        type: "Linear",
        start: new vec2(-2, 1),
        end: new vec2(2, -1),
        stop0: {
            percent: 0,
            color: Colors_1.DarkestGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.DarkGray
        }
    },
    idleBorder: {
        type: "Linear",
        start: new vec2(-1, 0.8),
        end: new vec2(1, -0.8),
        stop0: {
            percent: 0,
            color: Colors_1.MediumDarkGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.DarkerLessGray
        }
    },
    hoverBackground: {
        type: "Linear",
        start: new vec2(-2, 1),
        end: new vec2(2, -1),
        stop0: {
            percent: 0,
            color: Colors_1.DarkestGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.MediumDarkGray
        }
    },
    pressedBackground: {
        type: "Linear",
        start: new vec2(-2, 1),
        end: new vec2(2, -1),
        stop0: {
            percent: 0,
            color: Colors_1.DarkestGray
        },
        stop1: {
            percent: 0.5,
            color: Colors_1.DarkGray
        },
        stop2: {
            percent: 1,
            color: Colors_1.MediumGray
        }
    },
    pressedBorder: {
        type: "Linear",
        start: new vec2(-1, 0.8),
        end: new vec2(1, -0.8),
        stop0: {
            percent: 0,
            color: Colors_1.TriggeredBorderCyan
        },
        stop1: {
            percent: 0.5,
            color: Colors_1.DarkGray
        },
        stop2: {
            percent: 1,
            color: Colors_1.TriggeredBorderCyanDim
        }
    }
};
//# sourceMappingURL=PrimaryNeutralGradients.js.map