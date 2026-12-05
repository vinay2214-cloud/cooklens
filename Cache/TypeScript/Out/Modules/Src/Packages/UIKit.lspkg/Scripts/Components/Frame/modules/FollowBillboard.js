"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.computeBillboardRotation = computeBillboardRotation;
const animate_1 = require("InteractionKit.lspkg/Utils/animate");
const mathUtils_1 = require("InteractionKit.lspkg/Utils/mathUtils");
const LOOK_UP_ANGLE_BLEND_START = 50;
const LOOK_UP_ANGLE_BLEND_END = 30;
const LOOK_DOWN_ANGLE_BLEND_START = 130;
const LOOK_DOWN_ANGLE_BLEND_END = 150;
/**
 * Billboard rotation toward the camera with singularity avoidance near vertical
 * look directions: blends world-up toward camera-up so `quat.lookAt` stays stable.
 */
function computeBillboardRotation(lookDir, cameraUp, initialRot) {
    const lookUpAngle = lookDir.angleTo(vec3.up()) * mathUtils_1.RadToDeg;
    const upBlendFactor = animate_1.easingFunctions["ease-in-out-sine"](clampedRemap(lookUpAngle, LOOK_UP_ANGLE_BLEND_START, LOOK_UP_ANGLE_BLEND_END, 0, 1) +
        clampedRemap(lookUpAngle, LOOK_DOWN_ANGLE_BLEND_START, LOOK_DOWN_ANGLE_BLEND_END, 0, 1));
    const upVector = safeVec3Slerp(vec3.up(), cameraUp, upBlendFactor);
    const rotation = quat.lookAt(lookDir, upVector);
    return initialRot ? rotation.multiply(initialRot) : rotation;
}
function clampedRemap(value, inMin, inMax, outMin, outMax) {
    return Math.max(outMin, Math.min(outMax, ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin));
}
function safeVec3Slerp(a, b, t) {
    const result = vec3.slerp(a, b, t);
    if (isNaN(result.x)) {
        return t < 0.5 ? a : b;
    }
    return result;
}
//# sourceMappingURL=FollowBillboard.js.map