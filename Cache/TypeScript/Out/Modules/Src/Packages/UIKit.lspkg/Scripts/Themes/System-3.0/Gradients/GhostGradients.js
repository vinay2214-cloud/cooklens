"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GhostGradients = void 0;
// @module System-3.0/Gradients/GhostGradients — DO NOT REMOVE: prevents Lens Studio module collision
const color_1 = require("InteractionKit.lspkg/Utils/color");
const Colors_1 = require("../Colors");
exports.GhostGradients = {
    idleBackground: {
        type: "Linear",
        start: new vec2(-0.6, 1),
        end: new vec2(0.6, -1),
        stop0: {
            percent: 0,
            color: (0, color_1.withAlpha)(Colors_1.GhostHoverGray, 0)
        },
        stop1: {
            percent: 1,
            color: (0, color_1.withAlpha)(Colors_1.GhostHoverGray, 0)
        }
    },
    idleBorder: {
        type: "Linear",
        start: new vec2(-0.8, 1),
        end: new vec2(0.8, -1),
        stop0: {
            percent: 0,
            color: (0, color_1.withAlpha)(Colors_1.GhostHoverGray, 0)
        },
        stop1: {
            percent: 1,
            color: (0, color_1.withAlpha)(Colors_1.GhostHoverGray, 0)
        }
    },
    hoverBackground: {
        type: "Linear",
        start: new vec2(-0.6, 1),
        end: new vec2(0.6, -1),
        stop0: {
            percent: 0,
            color: Colors_1.GhostHoverGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.GhostHoverGray
        }
    },
    hoverBorder: {
        type: "Linear",
        start: new vec2(-0.8, 1),
        end: new vec2(0.8, -1),
        stop0: {
            percent: 0,
            color: Colors_1.GhostHoverGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.GhostHoverGray
        }
    },
    onHoveredBackground: {
        type: "Linear",
        start: new vec2(-0.6, 1),
        end: new vec2(0.6, -1),
        stop0: {
            percent: 0,
            color: Colors_1.GhostOnHoveredGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.GhostOnHoveredGray
        }
    },
    onHoveredBorder: {
        type: "Linear",
        start: new vec2(-0.8, 1),
        end: new vec2(0.8, -1),
        stop0: {
            percent: 0,
            color: Colors_1.GhostOnHoveredGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.GhostOnHoveredGray
        }
    },
    pressedBackground: {
        type: "Linear",
        start: new vec2(-0.6, 1),
        end: new vec2(0.6, -1),
        stop0: {
            percent: 0,
            color: Colors_1.GhostPressedGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.GhostPressedGray
        }
    },
    pressedBorder: {
        type: "Linear",
        start: new vec2(-0.8, 1),
        end: new vec2(0.8, -1),
        stop0: {
            percent: 0,
            color: Colors_1.GhostPressedGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.GhostPressedGray
        }
    },
    selectedBackground: {
        type: "Linear",
        start: new vec2(-0.6, 1),
        end: new vec2(0.6, -1),
        stop0: {
            percent: 0,
            color: Colors_1.GhostSelectedGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.GhostSelectedGray
        }
    },
    selectedBorder: {
        type: "Linear",
        start: new vec2(-0.8, 1),
        end: new vec2(0.8, -1),
        stop0: {
            percent: 0,
            color: Colors_1.GhostSelectedGray
        },
        stop1: {
            percent: 1,
            color: Colors_1.GhostSelectedGray
        }
    },
    // Disabled ghost stays chromeless like idle — no fill or border; only the
    // content dims. (Was GhostSelectedGray, which made disabled read as
    // selected.)
    inactiveBackground: {
        type: "Linear",
        start: new vec2(-0.6, 1),
        end: new vec2(0.6, -1),
        stop0: {
            percent: 0,
            color: Colors_1.Transparent
        },
        stop1: {
            percent: 1,
            color: Colors_1.Transparent
        }
    },
    inactiveBorder: {
        type: "Linear",
        start: new vec2(-0.8, 1),
        end: new vec2(0.8, -1),
        stop0: {
            percent: 0,
            color: Colors_1.Transparent
        },
        stop1: {
            percent: 1,
            color: Colors_1.Transparent
        }
    }
};
//# sourceMappingURL=GhostGradients.js.map