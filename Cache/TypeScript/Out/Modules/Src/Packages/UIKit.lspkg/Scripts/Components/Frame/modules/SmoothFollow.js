"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mathUtils_1 = require("InteractionKit.lspkg/Utils/mathUtils");
const WorldCameraFinderProvider_1 = require("InteractionKit.lspkg/Providers/CameraProvider/WorldCameraFinderProvider");
const FollowBillboard_1 = require("./FollowBillboard");
const minDistance = 25;
const maxDistance = 110;
const minElevation = -40;
const maxElevation = 40;
const translationTime = 0.45;
const rotationTime = 0.55;
// Tilt mode
const tiltExitBuffer = 5;
const tiltRecoveryThreshold = 1;
/**
 * SmoothFollow is a body dynamic behavior which when applied to a scene object,
 * makes it stay in the same relative horizontal position and distance to the
 * user's field of view as they turn their head left and right and move around.
 * It doesn't affect the positioning of the scene object when the user looks up
 * and down or changes elevation. Interpolation is handled by a spring-damper
 * in cylindrical coordinates.
 *
 * When tiltEnabled is true, the follow behavior switches to gaze-tracking
 * once the camera pitch exceeds the configured thresholds. In tilt mode, the
 * frame moves on a sphere of constant radius centered on the camera, and
 * the billboard up-vector transitions from gravity-aligned to camera-aligned
 * to avoid the lookAt singularity near vertical orientations.
 */
class SmoothFollow {
    /** Whether the follow is currently in tilt/gaze-tracking mode. */
    get inTiltMode() {
        return this._inTiltMode;
    }
    constructor(options) {
        this.options = options;
        this.mainCamera = WorldCameraFinderProvider_1.default.getInstance().getComponent();
        this.cameraTransform = this.mainCamera.getTransform();
        this.transform = this.options.transform;
        this.fieldOfView = 26;
        this.tangentHalfFOV = Math.tan((this.fieldOfView / 2) * mathUtils_1.DegToRad);
        this.visibleWidth = 20;
        // These fields are configured from Frame at runtime; `inTiltMode` is read-only
        // because it reports the internal hysteresis state rather than external config.
        /** Enables tilt mode, which switches to gaze-tracking beyond the pitch thresholds. */
        this.tiltEnabled = false;
        /** Camera pitch (degrees) looking UP at which gaze-tracking activates. */
        this.tiltUpThreshold = 25;
        /** Camera pitch (degrees) looking DOWN at which gaze-tracking activates. */
        this.tiltDownThreshold = 35;
        this._inTiltMode = false;
        this.baseDistance = 0; // radial distance at neutral pitch, used as sphere radius in tilt mode
        this.savedElevation = 0; // elevation snapshot taken on entering tilt mode, restored on return
        this.prevTiltMode = false; // previous frame tilt state for edge detection
        this.tiltRecovering = false; // true while frame is returning to pre-tilt elevation
        this.unsubscribes = [];
        this.target = vec3.zero();
        this.velocity = vec3.zero();
        this.omega = 0;
        this.heading = 0;
        this.dragging = false;
        this.initialRot = this.transform.getLocalRotation();
        this.heading = this.cameraHeading;
        this.resize(options.visibleWidth);
        this.setTilt(options.tiltEnabled ?? this.tiltEnabled, options.tiltUpThreshold ?? this.tiltUpThreshold, options.tiltDownThreshold ?? this.tiltDownThreshold);
        // Self-subscribe to lifecycle events
        this.unsubscribes.push(options.onFollowUpdate.add(() => this.onUpdate()), options.onDragStart.add(() => this.startDragging()), options.onDragEnd.add(() => this.finishDragging()), options.onScalingStart.add(() => this.startDragging()), options.onScalingEnd.add(() => this.finishDragging()), options.onSizeChanged.add((size) => this.resize(size.x)));
    }
    destroy() {
        this.unsubscribes.forEach((u) => u());
        this.unsubscribes = [];
    }
    setTilt(enabled, upThreshold, downThreshold) {
        this.tiltEnabled = enabled;
        this.tiltUpThreshold = upThreshold;
        this.tiltDownThreshold = downThreshold;
    }
    startDragging() {
        this.dragging = true;
    }
    finishDragging() {
        this.dragging = false;
        this.clampPosition();
    }
    /**
     * Re-derive the at-rest follow target from the frame's current pose, for
     * external systems that legitimately move the frame after finishDragging
     * captured the release-time target (e.g. the released depth-clamp
     * correction). No-op mid-drag.
     */
    recaptureRestTarget() {
        this.clampPosition();
    }
    resize(visibleWidth) {
        if (visibleWidth === undefined) {
            return;
        }
        this.visibleWidth = visibleWidth;
        this.clampPosition();
    }
    clampPosition() {
        if (this.dragging)
            return;
        this.target = this.cartesianToCylindrical(this.worldToBody(this.worldPos));
        this.target.z = (0, mathUtils_1.clamp)(this.target.z, minDistance, maxDistance);
        this.target.z = Math.max(this.target.z, (1.1 * this.visibleWidth) / 2 / this.tangentHalfFOV); // handle very wide panels
        this.baseDistance = this.target.z;
        this.target.y = (0, mathUtils_1.clamp)(this.target.y, minElevation, maxElevation);
        this.savedElevation = this.target.y;
        this.tiltRecovering = false;
        this.prevTiltMode = false;
        const dist = new vec2(this.target.y, this.target.z).length;
        const halfFov = Math.atan((this.tangentHalfFOV * dist - this.visibleWidth / 2) / this.target.z);
        this.target.x = (0, mathUtils_1.clamp)(this.target.x, -halfFov, halfFov);
        this.velocity = vec3.zero();
        this.omega = 0;
    }
    onUpdate() {
        if (!this.dragging) {
            const pos = this.cartesianToCylindrical(this.worldToBody(this.worldPos));
            const pitch = this.cameraPitch;
            const pitchDeg = pitch * mathUtils_1.RadToDeg;
            this.updateTiltState(pitchDeg);
            if (this._inTiltMode) {
                if (!this.prevTiltMode) {
                    this.savedElevation = (0, mathUtils_1.clamp)(pos.y, minElevation, maxElevation);
                }
                this.target.y = this.baseDistance * Math.sin(pitch);
                this.target.z = this.baseDistance * Math.cos(pitch);
                this.tiltRecovering = true;
            }
            else if (this.tiltRecovering) {
                this.target.y = this.savedElevation;
                this.target.z = this.baseDistance;
                if (Math.abs(pos.y - this.savedElevation) < tiltRecoveryThreshold) {
                    this.tiltRecovering = false;
                }
            }
            else {
                this.target.y = (0, mathUtils_1.clamp)(pos.y, minElevation, maxElevation);
                this.target.z = this.baseDistance;
            }
            this.prevTiltMode = this._inTiltMode;
            [pos.x, this.velocity.x] = (0, mathUtils_1.smoothDamp)(pos.x, this.target.x, this.velocity.x, translationTime, getDeltaTime());
            [pos.y, this.velocity.y] = (0, mathUtils_1.smoothDamp)(pos.y, this.target.y, this.velocity.y, translationTime, getDeltaTime());
            [pos.z, this.velocity.z] = (0, mathUtils_1.smoothDamp)(pos.z, this.target.z, this.velocity.z, translationTime, getDeltaTime());
            this.worldPos = this.bodyToWorld(this.cylindricalToCartesian(pos));
            [this.heading, this.omega] = (0, mathUtils_1.smoothDampAngle)(this.heading, this.cameraHeading, this.omega, rotationTime, getDeltaTime());
            const lookDir = this.cameraPos.sub(this.worldPos).normalize();
            this.worldRot = (0, FollowBillboard_1.computeBillboardRotation)(lookDir, this.cameraTransform.up, this.initialRot);
        }
    }
    /**
     * Evaluates whether tilt mode should be active based on camera pitch,
     * with hysteresis to prevent flickering at the threshold boundary.
     */
    updateTiltState(pitchDeg) {
        if (this._inTiltMode) {
            const exitUp = this.tiltUpThreshold - Math.min(tiltExitBuffer, this.tiltUpThreshold / 2);
            const exitDown = this.tiltDownThreshold - Math.min(tiltExitBuffer, this.tiltDownThreshold / 2);
            this._inTiltMode = this.tiltEnabled && (pitchDeg > exitUp || pitchDeg < -exitDown);
        }
        else {
            this._inTiltMode = this.tiltEnabled && (pitchDeg > this.tiltUpThreshold || pitchDeg < -this.tiltDownThreshold);
        }
    }
    cartesianToCylindrical(v) {
        return new vec3(Math.atan2(-v.x, -v.z), v.y, Math.sqrt(v.x * v.x + v.z * v.z));
    }
    cylindricalToCartesian(v) {
        return new vec3(v.z * -Math.sin(v.x), v.y, v.z * -Math.cos(v.x));
    }
    worldToBody(v) {
        return quat.angleAxis(-this.cameraHeading, vec3.up()).multiplyVec3(v.sub(this.cameraPos));
    }
    bodyToWorld(v) {
        return quat.angleAxis(this.cameraHeading, vec3.up()).multiplyVec3(v).add(this.cameraPos);
    }
    get cameraPitch() {
        const forward = this.cameraTransform.forward;
        return Math.atan2(-forward.y, Math.sqrt(forward.x * forward.x + forward.z * forward.z));
    }
    get cameraHeading() {
        const forward = this.cameraTransform.forward;
        return Math.atan2(forward.x, forward.z);
    }
    get cameraPos() {
        return this.cameraTransform.getWorldPosition();
    }
    get worldRot() {
        return this.transform.getWorldRotation();
    }
    set worldRot(value) {
        this.transform.setWorldRotation(value);
    }
    get worldPos() {
        return this.transform.getWorldPosition();
    }
    set worldPos(value) {
        this.transform.setWorldPosition(value);
    }
}
exports.default = SmoothFollow;
//# sourceMappingURL=SmoothFollow.js.map