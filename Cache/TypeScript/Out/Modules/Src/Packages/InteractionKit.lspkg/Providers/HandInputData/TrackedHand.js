"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PalmState = exports.TrackingEvent = void 0;
const Event_1 = require("../../Utils/Event");
const FrameCache_1 = require("../../Utils/FrameCache");
const FunctionTimingUtils_1 = require("../../Utils/FunctionTimingUtils");
const NativeLogger_1 = require("../../Utils/NativeLogger");
const PinchDetector_1 = require("./GestureProvider/PinchDetection/PinchDetector");
const Joints_1 = require("./Joints");
const ProximitySensor_1 = require("../../Components/Helpers/ProximitySensor");
const mathUtils_1 = require("../../Utils/mathUtils");
const validate_1 = require("../../Utils/validate");
const WorldCameraFinderProvider_1 = require("../CameraProvider/WorldCameraFinderProvider");
const DefaultHandTrackingAssetProvider_1 = require("./DefaultHandTrackingAssetProvider");
const GestureModuleProvider_1 = require("./GestureProvider/GestureModuleProvider");
const PalmTapDetector_1 = require("./GestureProvider/PalmTapDetection/PalmTapDetector");
const Keypoint_1 = require("./Keypoint");
const LandmarkNames_1 = require("./LandmarkNames");
var TrackingEvent;
(function (TrackingEvent) {
    TrackingEvent["OnTrackingStarted"] = "OnTrackingStarted";
    TrackingEvent["OnTrackingLost"] = "OnTrackingLost";
})(TrackingEvent || (exports.TrackingEvent = TrackingEvent = {}));
const TAG = "TrackedHand";
// Module-scope logger: the tag is constant, so one shared instance avoids a
// per-instance field + allocation (matches FrameCache/Interactable convention).
const log = new NativeLogger_1.default(TAG);
const HAND_FACING_THRESHOLD = 40.0;
const FLAT_JOINT_ANGLE_THRESHOLD = Math.cos(150 * mathUtils_1.DegToRad);
const BENT_JOINT_ANGLE_THRESHOLD = Math.cos(80 * mathUtils_1.DegToRad);
const POINTING_PITCH_THRESHOLD = -60.0;
// GestureModule can take up to 350ms to determine if a pinch has been sustained.
const OBJECT_TRACKING_3D_TIMEOUT_MS = 400;
var PalmState;
(function (PalmState) {
    PalmState[PalmState["None"] = 0] = "None";
    PalmState[PalmState["Flat"] = 1] = "Flat";
    PalmState[PalmState["Closed"] = 2] = "Closed";
})(PalmState || (exports.PalmState = PalmState = {}));
/**
 * Manages a tracked hand, instantiates fingers and wrists.
 * Also manages the {@link ObjectTracking3D} and creates
 * the needed scene object hierarchy to achieve hand mesh visualization as well as landmarks tracking
 */
class TrackedHand {
    get onEnabledChanged() {
        return this._events.enabledChanged;
    }
    get onHandFound() {
        return this._events.handFound;
    }
    get onHandLost() {
        return this._events.handLost;
    }
    get onPhoneInHandBegin() {
        return this._events.phoneInHandBegin;
    }
    get onPhoneInHandEnd() {
        return this._events.phoneInHandEnd;
    }
    // Pinch events are owned by the PinchDetector; expose them via getters rather than
    // copying the references into fields.
    get onPinchDown() {
        return this.pinchDetector.onPinchDown;
    }
    get onPinchUp() {
        return this.pinchDetector.onPinchUp;
    }
    get onPinchCancel() {
        return this.pinchDetector.onPinchCancel;
    }
    constructor(config) {
        this.config = config;
        // Dependency injection — only worldCamera is retained as a field (read on the
        // per-frame cached hand-orientation path); the rest are only needed during
        // construction, so they live as locals in the constructor rather than as fields.
        this.worldCamera = WorldCameraFinderProvider_1.default.getInstance();
        // SceneObject
        this._enabled = true;
        this.isDestroyed = false;
        // Events — the backing Event objects are grouped into one container. Event.publicApi()
        // returns the Event itself, so the public PublicApi surface is exposed via getters that
        // return the backing Event directly, rather than a separate field per event.
        this._events = {
            enabledChanged: new Event_1.default(),
            handFound: new Event_1.default(),
            handLost: new Event_1.default(),
            phoneInHandBegin: new Event_1.default(),
            phoneInHandEnd: new Event_1.default()
        };
        this.objectTracking3DRecentlyFound = false;
        // Keypoints — Map kept for external getKeypoint() callers; the direct fields below
        // let hot paths read a joint without a Map.get.
        this.keypoints = new Map();
        // Per-finger / all-points collections, grouped into one container.
        // Exposed through the public getters below; filled once in setKeypointCollections().
        this._collections = { all: [], thumb: [], index: [], middle: [], ring: [], pinky: [] };
        this._isDominantHand = this.config.isDominantHand;
        this._targetingData = {
            targetingDirectionInWorld: vec3.zero(),
            targetingLocusInWorld: vec3.zero(),
            intendsToTarget: false
        };
        this._hasTargetingData = false;
        this._isPhoneInHand = false;
        this._isGrabbing = false;
        this.proximitySensors = new Map();
        // Dedicated scratch vectors for computeHandOrientation — these are returned
        // in the FrameCache'd OrientationVectors and must NOT be shared with other methods.
        this._orientRight = new vec3(0, 0, 0);
        this._orientForward = new vec3(0, 0, 0);
        this._orientUp = new vec3(0, 0, 0);
        this._orientCameraForward = new vec3(0, 0, 0);
        // General-purpose scratch vectors for non-cached methods.
        this._scratchA = new vec3(0, 0, 0);
        this._scratchB = new vec3(0, 0, 0);
        this._scratchC = new vec3(0, 0, 0);
        // Constructor-only dependencies — kept as locals, not fields, since they're only
        // needed here during setup.
        const handTrackingAssetProvider = DefaultHandTrackingAssetProvider_1.default.getInstance();
        const sceneObjectManager = global.scene;
        const gestureModuleProvider = GestureModuleProvider_1.default.getInstance();
        const frameCache = FrameCache_1.FrameCache.getInstance();
        this.ownerSceneObject = sceneObjectManager.createSceneObject(this.handType === "left" ? "LeftHandModelOwner" : "RightHandModelOwner");
        this.cameraObject = this.worldCamera.getComponent().getSceneObject();
        this.ownerSceneObject.setParent(this.cameraObject);
        this.objectTracking3DComponent = this.ownerSceneObject.createComponent("Component.ObjectTracking3D");
        if (this.objectTracking3DComponent === undefined) {
            throw new Error("Failed to create Component.ObjectTracking3D");
        }
        const asset = handTrackingAssetProvider.get(this.config.handType);
        if (!isNull(asset)) {
            this.objectTracking3DComponent.trackingAsset = asset;
        }
        this.objectTracking3DComponent.objectIndex = 0;
        this.objectTracking3DComponent.trackingMode = ObjectTracking3D.TrackingMode.Attachment;
        const logObjectTrackingEvent = (eventName) => {
            log.d(`Received event from ObjectTracking3D: handType: ${this.config.handType}, eventType: ${eventName}`);
        };
        this.objectTracking3DComponent.onTrackingStarted = () => {
            this.objectTracking3DRecentlyFound = true;
            logObjectTrackingEvent(TrackingEvent.OnTrackingStarted);
            log.v("HandEvent : " + "Hand Found Event");
            this.setProximitySensorsEnabled(true);
            this._events.handFound.invoke();
            this.objectTracking3DCancelToken = (0, FunctionTimingUtils_1.setTimeout)(() => {
                this.objectTracking3DRecentlyFound = false;
            }, OBJECT_TRACKING_3D_TIMEOUT_MS);
        };
        this.objectTracking3DComponent.onTrackingLost = () => {
            this.objectTracking3DRecentlyFound = false;
            this._isGrabbing = false;
            if (this.objectTracking3DCancelToken !== undefined) {
                this.objectTracking3DCancelToken.cancelled = true;
            }
            this.objectTracking3DCancelToken = undefined;
            logObjectTrackingEvent(TrackingEvent.OnTrackingLost);
            this.setProximitySensorsEnabled(false);
            this._events.handLost.invoke();
            log.v("HandEvent : " + "Hand Lost Event");
        };
        this.attachJoints(Joints_1.JOINT_HIERARCHY.children);
        this.wrist = this.keypoints.get(LandmarkNames_1.LandmarkName.WRIST);
        this.thumbToWrist = this.keypoints.get(LandmarkNames_1.LandmarkName.WRIST_TO_THUMB);
        this.thumbBaseJoint = this.keypoints.get(LandmarkNames_1.LandmarkName.THUMB_0);
        this.thumbKnuckle = this.keypoints.get(LandmarkNames_1.LandmarkName.THUMB_1);
        this.thumbMidJoint = this.keypoints.get(LandmarkNames_1.LandmarkName.THUMB_2);
        this.thumbTip = this.keypoints.get(LandmarkNames_1.LandmarkName.THUMB_3);
        this.indexToWrist = this.keypoints.get(LandmarkNames_1.LandmarkName.WRIST_TO_INDEX);
        this.indexKnuckle = this.keypoints.get(LandmarkNames_1.LandmarkName.INDEX_0);
        this.indexMidJoint = this.keypoints.get(LandmarkNames_1.LandmarkName.INDEX_1);
        this.indexUpperJoint = this.keypoints.get(LandmarkNames_1.LandmarkName.INDEX_2);
        this.indexTip = this.keypoints.get(LandmarkNames_1.LandmarkName.INDEX_3);
        this.middleToWrist = this.keypoints.get(LandmarkNames_1.LandmarkName.WRIST_TO_MIDDLE);
        this.middleKnuckle = this.keypoints.get(LandmarkNames_1.LandmarkName.MIDDLE_0);
        this.middleMidJoint = this.keypoints.get(LandmarkNames_1.LandmarkName.MIDDLE_1);
        this.middleUpperJoint = this.keypoints.get(LandmarkNames_1.LandmarkName.MIDDLE_2);
        this.middleTip = this.keypoints.get(LandmarkNames_1.LandmarkName.MIDDLE_3);
        this.ringToWrist = this.keypoints.get(LandmarkNames_1.LandmarkName.WRIST_TO_RING);
        this.ringKnuckle = this.keypoints.get(LandmarkNames_1.LandmarkName.RING_0);
        this.ringMidJoint = this.keypoints.get(LandmarkNames_1.LandmarkName.RING_1);
        this.ringUpperJoint = this.keypoints.get(LandmarkNames_1.LandmarkName.RING_2);
        this.ringTip = this.keypoints.get(LandmarkNames_1.LandmarkName.RING_3);
        this.pinkyToWrist = this.keypoints.get(LandmarkNames_1.LandmarkName.WRIST_TO_PINKY);
        this.pinkyKnuckle = this.keypoints.get(LandmarkNames_1.LandmarkName.PINKY_0);
        this.pinkyMidJoint = this.keypoints.get(LandmarkNames_1.LandmarkName.PINKY_1);
        this.pinkyUpperJoint = this.keypoints.get(LandmarkNames_1.LandmarkName.PINKY_2);
        this.pinkyTip = this.keypoints.get(LandmarkNames_1.LandmarkName.PINKY_3);
        this.setKeypointCollections();
        this.pinchDetector = new PinchDetector_1.PinchDetector({
            handType: this.config.handType,
            onHandLost: this.onHandLost,
            isTracked: () => {
                return this.isTracked();
            },
            pinchDetectionSelection: PinchDetector_1.PinchDetectionSelection.LensCoreML
        });
        // Build the per-frame caches. PinchDetector must exist first because two of the
        // caches bridge to it.
        this.cachedHandOrientation = frameCache.wrapMethod(`TrackedHand_${this.config.handType}_getHandOrientation`, this, this.computeHandOrientation);
        this.cachedIsInTargetingPose = frameCache.wrapMethod(`TrackedHand_${this.config.handType}_isInTargetingPose`, this, this.computeIsInTargetingPose);
        // Bridges to native objectTracking3DComponent.isTracking() and is called 20+ times
        // per frame across HandInteractor, HandVisual, etc.
        this.cachedIsTracked = frameCache.wrapMethod(`TrackedHand_${this.config.handType}_isTracked`, this, this.computeIsTracked);
        this.cachedIsPinching = frameCache.wrapMethod(`TrackedHand_${this.config.handType}_isPinching`, this.pinchDetector, this.pinchDetector.isPinching);
        this.cachedGetPinchStrength = frameCache.wrap(`TrackedHand_${this.config.handType}_getPinchStrength`, () => this.computePinchStrength());
        const gestureModule = gestureModuleProvider.getModule();
        if (gestureModule !== undefined) {
            const gestureHandType = this.handType === "right" ? GestureModule.HandType.Right : GestureModule.HandType.Left;
            try {
                gestureModule.getTargetingDataEvent(gestureHandType).add((args) => {
                    this.rayToWorld(args.rayOriginInWorld, args.rayDirectionInWorld, this._targetingData);
                    this._targetingData.intendsToTarget = args.handIntendsToTarget;
                    this._hasTargetingData = true;
                });
            }
            catch (error) {
                log.e(`Error subscribing to targeting ray event: ${error}`);
            }
            try {
                gestureModule.getIsPhoneInHandBeginEvent(gestureHandType).add(() => {
                    this._isPhoneInHand = true;
                    this._events.phoneInHandBegin.invoke();
                    log.i("HandEvent : " + "Phone In Hand Event" + " isPhoneInHand: " + this._isPhoneInHand);
                });
                gestureModule.getIsPhoneInHandEndEvent(gestureHandType).add(() => {
                    this._isPhoneInHand = false;
                    this._events.phoneInHandEnd.invoke();
                    log.i("HandEvent : " + "Phone In Hand Event" + " isPhoneInHand: " + this._isPhoneInHand);
                });
            }
            catch (error) {
                log.e(`Error subscribing to gesture phone in hand event: ${error}`);
            }
            try {
                gestureModule.getGrabBeginEvent(gestureHandType).add(() => {
                    this._isGrabbing = true;
                });
                gestureModule.getGrabEndEvent(gestureHandType).add(() => {
                    this._isGrabbing = false;
                });
            }
            catch (error) {
                log.w(`Grab gesture events are not supported: ${error}`);
            }
            try {
                this.palmTapDetector = new PalmTapDetector_1.default(gestureHandType);
            }
            catch (error) {
                log.w(`PalmTapDetector is not supported: ${error}`);
            }
        }
    }
    get enabled() {
        return this._enabled;
    }
    setEnabled(isEnabled) {
        if (this._enabled === isEnabled) {
            return;
        }
        this._enabled = isEnabled;
        this.objectTracking3DComponent.enabled = this.enabled;
        this.setProximitySensorsEnabled(isEnabled && this.objectTracking3DComponent.isTracking());
        this._events.enabledChanged.invoke(this._enabled);
        log.v("HandEvent : " + "Hand Enabled Changed Event" + " to " + this._enabled);
    }
    isFacingCamera() {
        if (!this.isTracked()) {
            return false;
        }
        const facingCameraAngle = this.getFacingCameraAngle();
        return Boolean(facingCameraAngle !== null && facingCameraAngle < HAND_FACING_THRESHOLD);
    }
    /**
     * Check if hand is in targeting pose, cached per frame for performance.
     * This method is automatically cached by FrameCache utility.
     */
    isInTargetingPose() {
        return this.cachedIsInTargetingPose();
    }
    /**
     * Expensive computation for targeting pose detection.
     * This is wrapped by FrameCache and called only once per frame.
     */
    computeIsInTargetingPose() {
        if (!this.isTracked()) {
            return false;
        }
        const pitchAngle = this.getPalmPitchAngle();
        const isFacingCamera = this.isFacingCamera();
        const isPitchAngleValid = pitchAngle !== null && pitchAngle > POINTING_PITCH_THRESHOLD;
        return !isFacingCamera && isPitchAngleValid;
    }
    getPinchDirection() {
        if (!this.isTracked()) {
            return null;
        }
        const thumbTipPos = this.thumbTip.position;
        const thumbKnucklePos = this.thumbKnuckle.position;
        const indexMidPos = this.indexMidJoint.position;
        const forward = this._scratchA;
        const right = this._scratchB;
        const up = this._scratchC;
        forward.copyFrom(thumbTipPos);
        forward.subInPlace(thumbKnucklePos);
        forward.normalizeInPlace();
        right.copyFrom(indexMidPos);
        right.subInPlace(thumbKnucklePos);
        right.normalizeInPlace();
        if (this.handType === "right") {
            up.copyFrom(right);
            up.crossInPlace(forward);
        }
        else {
            up.copyFrom(forward);
            up.crossInPlace(right);
        }
        return quat.lookAt(forward, up);
    }
    /**
     * Get the hand orientation vectors, cached per frame for performance.
     * This method is automatically cached by FrameCache utility.
     */
    getHandOrientation() {
        return this.cachedHandOrientation();
    }
    /**
     * Expensive computation for hand orientation vectors.
     * This is wrapped by FrameCache and called only once per frame.
     */
    computeHandOrientation() {
        const indexMidPos = this.indexMidJoint.position;
        const middleMidPos = this.middleMidJoint.position;
        const wristPos = this.wrist.position;
        // right = (indexMid - middleMid).normalize()
        this._orientRight.copyFrom(indexMidPos);
        this._orientRight.subInPlace(middleMidPos);
        this._orientRight.normalizeInPlace();
        // forward = (middleMid - wrist).normalize()
        this._orientForward.copyFrom(middleMidPos);
        this._orientForward.subInPlace(wristPos);
        this._orientForward.normalizeInPlace();
        // up = right x forward
        this._orientUp.copyFrom(this._orientRight);
        this._orientUp.crossInPlace(this._orientForward);
        // cameraForward = (cameraPos - wrist).normalize()
        this._orientCameraForward.copyFrom(this.worldCamera.getWorldPosition());
        this._orientCameraForward.subInPlace(wristPos);
        this._orientCameraForward.normalizeInPlace();
        return {
            forward: this._orientForward,
            right: this._orientRight,
            up: this._orientUp,
            cameraForward: this._orientCameraForward
        };
    }
    getFacingCameraAngle() {
        if (!this.isTracked()) {
            return null;
        }
        /**
         * Apply the camera to wrist direction against the derived up vector to get facing angle
         */
        const handOrientationVectors = this.getHandOrientation();
        const dotHandCamera = handOrientationVectors.up.dot(handOrientationVectors.cameraForward);
        const angle = MathUtils.RadToDeg * Math.acos(this.config.handType === "right" ? dotHandCamera : -dotHandCamera);
        return angle;
    }
    get palmState() {
        if (this._isGrabbing && this.isTracked()) {
            return PalmState.Closed;
        }
        const middleKnuckleBendDotProduct = this.getKnuckleBendDotProduct(this.middleUpperJoint, this.middleMidJoint, this.middleKnuckle);
        const ringKnuckleBendDotProduct = this.getKnuckleBendDotProduct(this.ringUpperJoint, this.ringMidJoint, this.ringKnuckle);
        if ((middleKnuckleBendDotProduct !== null && middleKnuckleBendDotProduct > BENT_JOINT_ANGLE_THRESHOLD) ||
            (ringKnuckleBendDotProduct !== null && ringKnuckleBendDotProduct > BENT_JOINT_ANGLE_THRESHOLD)) {
            return PalmState.Closed;
        }
        else if (middleKnuckleBendDotProduct !== null &&
            middleKnuckleBendDotProduct < FLAT_JOINT_ANGLE_THRESHOLD &&
            ringKnuckleBendDotProduct !== null &&
            ringKnuckleBendDotProduct < FLAT_JOINT_ANGLE_THRESHOLD) {
            return PalmState.Flat;
        }
        return PalmState.None;
    }
    getKnuckleBendDotProduct(upperJoint, midJoint, knuckle) {
        const upperPos = upperJoint?.position ?? null;
        const midPos = midJoint?.position ?? null;
        const knucklePos = knuckle?.position ?? null;
        if (upperPos === null || midPos === null || knucklePos === null) {
            return null;
        }
        const midToUpperDirection = this._scratchA;
        const midToKnuckleDirection = this._scratchB;
        midToUpperDirection.copyFrom(upperPos);
        midToUpperDirection.subInPlace(midPos);
        midToUpperDirection.normalizeInPlace();
        midToKnuckleDirection.copyFrom(knucklePos);
        midToKnuckleDirection.subInPlace(midPos);
        midToKnuckleDirection.normalizeInPlace();
        return midToUpperDirection.dot(midToKnuckleDirection);
    }
    getPalmPitchAngle() {
        if (!this.isTracked()) {
            return null;
        }
        /**
         * Compare the hand's forward direction to world up
         */
        const handOrientationVectors = this.getHandOrientation();
        const dotHandUp = handOrientationVectors.forward.dot(TrackedHand.UP);
        const angle = 90 - MathUtils.RadToDeg * Math.acos(dotHandUp);
        return angle;
    }
    getPalmCenter() {
        if (!this.isTracked()) {
            return null;
        }
        const result = vec3.zero();
        result.copyFrom(this.indexKnuckle.position);
        result.addInPlace(this.pinkyKnuckle.position);
        result.addInPlace(this.middleToWrist.position);
        result.uniformScaleInPlace(1.0 / 3.0);
        return result;
    }
    get thumbFinger() {
        return this._collections.thumb;
    }
    get indexFinger() {
        return this._collections.index;
    }
    get middleFinger() {
        return this._collections.middle;
    }
    get ringFinger() {
        return this._collections.ring;
    }
    get pinkyFinger() {
        return this._collections.pinky;
    }
    get points() {
        return this._collections.all;
    }
    get handType() {
        return this.config.handType;
    }
    get isDominantHand() {
        return this._isDominantHand;
    }
    get objectTracking3D() {
        return this.objectTracking3DComponent;
    }
    get targetingData() {
        return this._hasTargetingData ? this._targetingData : null;
    }
    get isPhoneInHand() {
        return this._isPhoneInHand;
    }
    isTracked() {
        return this.cachedIsTracked();
    }
    computeIsTracked() {
        return this.objectTracking3DComponent.isTracking();
    }
    isRecentlyFound() {
        return this.objectTracking3DRecentlyFound;
    }
    getSceneObject() {
        return this.ownerSceneObject;
    }
    setIsDominantHand(isDominantHand) {
        this._isDominantHand = isDominantHand;
    }
    isPinching() {
        return this.cachedIsPinching();
    }
    isTapping() {
        if (this.palmTapDetector === undefined) {
            return {
                state: "unsupported"
            };
        }
        else {
            return {
                state: "available",
                data: {
                    isTapping: this.palmTapDetector.isTapping
                }
            };
        }
    }
    /**
     * Set if the hand's pinch detector should use filtered events or not.
     */
    set useFilteredPinch(useFilteredPinch) {
        if (useFilteredPinch === this.pinchDetector.useFilteredPinch) {
            return;
        }
        this.pinchDetector.useFilteredPinch = useFilteredPinch;
    }
    /**
     * Returns if the hand's pinch detector should use filtered events or not.
     */
    get useFilteredPinch() {
        return this.pinchDetector.useFilteredPinch;
    }
    getPinchStrength() {
        return this.cachedGetPinchStrength();
    }
    computePinchStrength() {
        if (!this.isTracked()) {
            return null;
        }
        return this.pinchDetector.getPinchStrength();
    }
    /**
     * Sets the tracking mode for the hand.
     * @param trackingMode - The new mode.
     */
    setTrackingMode(trackingMode) {
        this.objectTracking3DComponent.trackingMode = trackingMode;
    }
    /**
     * Returns the proximity sensor for a given landmark. Creates a new one if it doesn't exist.
     *
     * Never forces hand-visual instantiation: the sensor lives on its own host SceneObject that
     * the {@link Keypoint} keeps parented to the current attachment point, so a sensor created
     * before a lazy hand rig loads keeps tracking correctly after the rig binds (and after it
     * unbinds again).
     *
     * @param landmarkName - The landmark to get the proximity sensor for.
     * @returns The proximity sensor component.
     */
    getProximitySensor(landmarkName) {
        if (this.proximitySensors.has(landmarkName)) {
            return this.proximitySensors.get(landmarkName);
        }
        const sensorHost = global.scene.createSceneObject(`ProximitySensor_${this.config.handType}_${landmarkName}`);
        this.getKeypoint(landmarkName).attachChild(sensorHost);
        const proximitySensor = sensorHost.createComponent(ProximitySensor_1.ProximitySensor.getTypeName());
        proximitySensor.enabled = this.enabled && this.objectTracking3DComponent.isTracking();
        this.proximitySensors.set(landmarkName, proximitySensor);
        return proximitySensor;
    }
    setProximitySensorsEnabled(enabled) {
        for (const sensor of this.proximitySensors.values()) {
            sensor.enabled = enabled && this.enabled;
        }
    }
    /**
     * Returns the attached {@link HandVisuals} controller, or null when none is attached. Never
     * forces visual instantiation — the returned controller reports lazy readiness explicitly
     * (see {@link HandVisuals.isReady}).
     */
    getHandVisuals() {
        return this.handVisuals ?? null;
    }
    attachHandVisuals(handVisuals) {
        this.handVisuals = handVisuals;
    }
    initHandVisuals() {
        if (!this.handVisuals) {
            throw new Error("initHandVisuals called before attachHandVisuals");
        }
        this.objectTracking3DComponent.trackingMode = ObjectTracking3D.TrackingMode.ProportionsAndPose;
        (0, validate_1.validate)(this.handVisuals.root);
        this.handVisuals.root.setParent(this.ownerSceneObject);
        // Wrist
        this.wrist.addAttachmentPoint(this.handVisuals.wrist);
        // Thumb
        this.thumbToWrist.addAttachmentPoint(this.handVisuals.thumbToWrist);
        this.thumbBaseJoint.addAttachmentPoint(this.handVisuals.thumbBaseJoint);
        this.thumbKnuckle.addAttachmentPoint(this.handVisuals.thumbKnuckle);
        this.thumbMidJoint.addAttachmentPoint(this.handVisuals.thumbMidJoint);
        this.thumbTip.addAttachmentPoint(this.handVisuals.thumbTip);
        // Index
        this.indexToWrist.addAttachmentPoint(this.handVisuals.indexToWrist);
        this.indexKnuckle.addAttachmentPoint(this.handVisuals.indexKnuckle);
        this.indexMidJoint.addAttachmentPoint(this.handVisuals.indexMidJoint);
        this.indexUpperJoint.addAttachmentPoint(this.handVisuals.indexUpperJoint);
        this.indexTip.addAttachmentPoint(this.handVisuals.indexTip);
        // Middle
        this.middleToWrist.addAttachmentPoint(this.handVisuals.middleToWrist);
        this.middleKnuckle.addAttachmentPoint(this.handVisuals.middleKnuckle);
        this.middleMidJoint.addAttachmentPoint(this.handVisuals.middleMidJoint);
        this.middleUpperJoint.addAttachmentPoint(this.handVisuals.middleUpperJoint);
        this.middleTip.addAttachmentPoint(this.handVisuals.middleTip);
        // Ring
        this.ringToWrist.addAttachmentPoint(this.handVisuals.ringToWrist);
        this.ringKnuckle.addAttachmentPoint(this.handVisuals.ringKnuckle);
        this.ringMidJoint.addAttachmentPoint(this.handVisuals.ringMidJoint);
        this.ringUpperJoint.addAttachmentPoint(this.handVisuals.ringUpperJoint);
        this.ringTip.addAttachmentPoint(this.handVisuals.ringTip);
        // Pinky
        this.pinkyToWrist.addAttachmentPoint(this.handVisuals.pinkyToWrist);
        this.pinkyKnuckle.addAttachmentPoint(this.handVisuals.pinkyKnuckle);
        this.pinkyMidJoint.addAttachmentPoint(this.handVisuals.pinkyMidJoint);
        this.pinkyUpperJoint.addAttachmentPoint(this.handVisuals.pinkyUpperJoint);
        this.pinkyTip.addAttachmentPoint(this.handVisuals.pinkyTip);
    }
    /**
     * Unbinds the visual rig's joints from tracking without detaching the {@link HandVisuals}
     * controller: restores the default attachment-based tracking mode and recreates default
     * attachment points (migrating any attached children, e.g. proximity-sensor hosts, onto
     * them). Used when the lazily loaded rig is unloaded (Full → None) while the controller
     * component stays alive and may load a fresh rig later.
     */
    unbindHandVisualsJoints(handVisuals) {
        if (this.handVisuals !== handVisuals) {
            return;
        }
        this.objectTracking3DComponent.trackingMode = ObjectTracking3D.TrackingMode.Attachment;
        this.keypoints.forEach((keypoint) => keypoint.clearAttachmentPoint());
    }
    detachHandVisuals(handVisuals) {
        if (this.handVisuals !== handVisuals) {
            return;
        }
        this.objectTracking3DComponent.trackingMode = ObjectTracking3D.TrackingMode.Attachment;
        this.keypoints.forEach((keypoint) => keypoint.clearAttachmentPoint());
        this.handVisuals = undefined;
    }
    /**
     * Destroys the hand and associated keypoints
     */
    destroy() {
        if (this.isDestroyed) {
            return;
        }
        this.ownerSceneObject.destroy();
        this.isDestroyed = true;
    }
    attachJoints(children) {
        for (const joint of children) {
            this.keypoints.set(joint.name, new Keypoint_1.Keypoint(joint.name, this.objectTracking3DComponent, this.config.handType));
            this.attachJoints(joint.children);
        }
    }
    getKeypoint(landmarkName) {
        const keypoint = this.keypoints.get(landmarkName);
        if (!keypoint) {
            throw new Error(`Keypoint ${landmarkName} is not supported.`);
        }
        return keypoint;
    }
    setKeypointCollections() {
        this._collections.thumb.push(this.thumbToWrist, this.thumbBaseJoint, this.thumbKnuckle, this.thumbMidJoint, this.thumbTip);
        this._collections.index.push(this.indexToWrist, this.indexKnuckle, this.indexMidJoint, this.indexUpperJoint, this.indexTip);
        this._collections.middle.push(this.middleToWrist, this.middleKnuckle, this.middleMidJoint, this.middleUpperJoint, this.middleTip);
        this._collections.ring.push(this.ringToWrist, this.ringKnuckle, this.ringMidJoint, this.ringUpperJoint, this.ringTip);
        this._collections.pinky.push(this.pinkyToWrist, this.pinkyKnuckle, this.pinkyMidJoint, this.pinkyUpperJoint, this.pinkyTip);
        this._collections.all.push(this.wrist, ...this._collections.thumb, ...this._collections.index, ...this._collections.middle, ...this._collections.ring, ...this._collections.pinky);
    }
    rayToWorld(rayOriginInCameraRootSpace, rayDirectionInCameraRootSpace, out) {
        const cameraParent = this.cameraObject.getParent();
        if (!cameraParent) {
            out.targetingLocusInWorld.copyFrom(rayOriginInCameraRootSpace);
            out.targetingDirectionInWorld.copyFrom(rayDirectionInCameraRootSpace);
            return;
        }
        const cameraRoot = cameraParent.getTransform().getWorldTransform();
        this._scratchA.copyFrom(rayOriginInCameraRootSpace);
        this._scratchA.addInPlace(rayDirectionInCameraRootSpace);
        const rayOriginInWorld = cameraRoot.multiplyPoint(rayOriginInCameraRootSpace);
        const rayEndInWorld = cameraRoot.multiplyPoint(this._scratchA);
        out.targetingLocusInWorld.copyFrom(rayOriginInWorld);
        out.targetingDirectionInWorld.copyFrom(rayEndInWorld);
        out.targetingDirectionInWorld.subInPlace(rayOriginInWorld);
    }
}
TrackedHand.UP = new vec3(0, 1, 0);
exports.default = TrackedHand;
//# sourceMappingURL=TrackedHand.js.map