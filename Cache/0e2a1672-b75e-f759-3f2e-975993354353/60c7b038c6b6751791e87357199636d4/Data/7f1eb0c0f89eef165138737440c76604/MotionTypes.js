"use strict";
/**
 * Shared types for Motion — UIKit's animation system.
 *
 * Motion is a retained tween engine: every animated property is a driver that
 * remembers where it is and where it's going, advanced by a single ticker,
 * writing scene properties through channels. Durations, eases, and choreography
 * come from the Motion token library; components reference intents, never
 * literal numbers.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveDirectional = resolveDirectional;
function resolveDirectional(value, forward) {
    if (Array.isArray(value)) {
        return forward ? value[1] : value[0];
    }
    return value;
}
//# sourceMappingURL=MotionTypes.js.map