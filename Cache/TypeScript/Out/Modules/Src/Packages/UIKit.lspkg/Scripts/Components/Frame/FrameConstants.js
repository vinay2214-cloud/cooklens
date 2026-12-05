"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameConstants = void 0;
const UIKitUtilities_1 = require("../../Utility/UIKitUtilities");
/**
 * Shared Frame theme constants, including the appearance config. Lives in its
 * own file so the visuals can depend on the type without creating a circular
 * import back to Frame.ts. Themes can override any of these via
 * componentData["Frame"].
 */
exports.FrameConstants = {
    nearFieldInteractionZoneDistance: 15,
    borderColor: (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.7, 1),
    borderActiveColor: (0, UIKitUtilities_1.HSVtoRGB)(55, 0.5, 0.8, 1),
    // Drop shadow (opt-in via Frame's hasShadow), in CSS box-shadow terms:
    // offset (cm, y-up), blur = falloff band width (cm), spread = silhouette
    // growth (cm).
    shadowColor: new vec4(0.05, 0.05, 0.05, 0.4),
    shadowOffset: new vec2(0.05, -0.05),
    shadowBlur: 1.5,
    shadowSpread: 0,
    appearance: {
        margin: 2.5,
        borderSize: 0.25
    }
};
//# sourceMappingURL=FrameConstants.js.map