"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecondaryGradients = void 0;
const Colors_1 = require("../Colors");
const GRADIENT_MIDDLE_POINT = 0.5;
const ROTATION_ANGLE = 0.2;
exports.SecondaryGradients = {
    idleBackground: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.WarmDarkGray,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.WarmDarkGray,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.WarmDarkGray,
            percent: 1
        }
    },
    idleBorder: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.WarmLightGray,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.WarmLightGray,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.WarmLightGray,
            percent: 1
        }
    },
    hoverBackground: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.AccentPurpleDim,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.AccentBlueDim,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.AccentTealDim,
            percent: 1
        }
    },
    hoverBorder: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.AccentPurpleBright,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.AccentBlueBright,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.AccentTealBright,
            percent: 1
        }
    },
    onHoveredBorder: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.AccentPurpleOnHovered,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.AccentBlueOnHovered,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.AccentTealOnHovered,
            percent: 1
        }
    },
    pressedBackground: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.AccentPurpleDim,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.AccentBlueDim,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.AccentTealDim,
            percent: 1
        }
    },
    pressedBorder: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.AccentPurple,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.AccentBlue,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.AccentTeal,
            percent: 1
        }
    },
    selectedBackground: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.AccentPurpleDim,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.AccentBlueDim,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.AccentTealDim,
            percent: 1
        }
    },
    selectedBorder: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.AccentPurple,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.AccentBlue,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.AccentTeal,
            percent: 1
        }
    },
    inactiveBackground: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.InactiveSecondary,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.InactiveSecondary,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.InactiveSecondary,
            percent: 1
        }
    },
    inactiveBorder: {
        type: "Linear",
        start: new vec2(-1, ROTATION_ANGLE),
        end: new vec2(1, -ROTATION_ANGLE),
        stop0: {
            enabled: true,
            color: Colors_1.InactivePrimary,
            percent: 0
        },
        stop1: {
            enabled: true,
            color: Colors_1.InactivePrimary,
            percent: GRADIENT_MIDDLE_POINT
        },
        stop2: {
            enabled: true,
            color: Colors_1.InactivePrimary,
            percent: 1
        }
    }
};
//# sourceMappingURL=SecondaryGradients.js.map