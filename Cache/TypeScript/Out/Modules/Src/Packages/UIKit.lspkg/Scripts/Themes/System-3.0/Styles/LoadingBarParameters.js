"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoadingBarComponentData = void 0;
// @module System-3.0/Styles/LoadingBarParameters — DO NOT REMOVE: prevents Lens Studio module collision
const Colors_1 = require("../Colors");
exports.LoadingBarComponentData = {
    lineColorHead: Colors_1.LoadingBarTeal,
    lineColorTail: new vec4(Colors_1.LoadingBarTeal.x, Colors_1.LoadingBarTeal.y, Colors_1.LoadingBarTeal.z, Colors_1.Transparent.w),
    cometColorHead: Colors_1.LoadingBarTeal,
    cometColorTail: new vec4(Colors_1.LoadingBarCometPurple.x, Colors_1.LoadingBarCometPurple.y, Colors_1.LoadingBarCometPurple.z, 0.0),
    lineGlowShape: 0,
    cometGlowShape: 2.2,
    lineHeadSoftness: 0.18,
    cometHeadSoftness: 0.45
};
//# sourceMappingURL=LoadingBarParameters.js.map