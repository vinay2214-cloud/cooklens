"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProximitySensor = void 0;
var __selfType = requireType("./ProximitySensor");
function component(target) {
    target.getTypeName = function () { return __selfType; };
    if (target.prototype.hasOwnProperty("getTypeName"))
        return;
    Object.defineProperty(target.prototype, "getTypeName", {
        value: function () { return __selfType; },
        configurable: true,
        writable: true
    });
}
const InteractionRuntime_1 = require("../../Core/SpecsInteraction/InteractionRuntime");
const ProximitySource_1 = require("../../Core/SpecsInteraction/ProximitySource");
const LensConfig_1 = require("../../Utils/LensConfig");
const OverlapTracker_1 = require("../../Utils/OverlapTracker");
const EMPTY_OVERLAPS = [];
/**
 * Creates a spherical proximity sensor whose result scope is selected with the interaction
 * runtime profile at Lens startup:
 *
 * - The module-backed profiles report only registered IK Interactable colliders on the
 *   interaction-owned layer. Ordinary, unregistered Physics colliders are not reported.
 * - The legacy profile preserves pre-migration behavior and reports any overlapping Physics
 *   collider. Lens Studio Preview uses this profile.
 *
 * This profile-dependent result scope is intentional. `ProximitySensor` is not a backend-neutral
 * generic Physics-overlap API. Cross-profile callers that need registered IK Interactables can
 * resolve or filter returned colliders with `InteractionManager.getInteractableByCollider()`.
 * Callers that need arbitrary Physics colliders must keep those colliders Physics-participating
 * and use a Physics-specific query.
 *
 * Maintains the set of colliders inside its radius from edge-triggered enter/exit events supplied
 * by the selected interaction runtime.
 *
 * Disabling the component destroys its proximity source and clears membership. Re-enabling
 * creates a fresh source; membership remains hidden through the first Update and becomes readable
 * in LateUpdate after the new source has evaluated its current position.
 */
let ProximitySensor = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var ProximitySensor = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.radius = this.radius;
            /**
             * When enabled, refreshes each overlapping collider's closest-point distance, readable via
             * {@link getOverlaps} as `Overlap.distance`. This adds per-overlap distance work in the selected
             * runtime, so enable it only when the distances are consumed.
             */
            this._trackDistances = this._trackDistances;
            /**
             * Display debug rendering for the proximity sensor.
             * @internal
             */
            this.debugModeEnabled = false;
            this.source = null;
            this.overlapTracker = null;
            this.lastDistanceRefreshFrame = -1;
            this.membershipReadable = false;
        }
        __initialize() {
            super.__initialize();
            this.radius = this.radius;
            /**
             * When enabled, refreshes each overlapping collider's closest-point distance, readable via
             * {@link getOverlaps} as `Overlap.distance`. This adds per-overlap distance work in the selected
             * runtime, so enable it only when the distances are consumed.
             */
            this._trackDistances = this._trackDistances;
            /**
             * Display debug rendering for the proximity sensor.
             * @internal
             */
            this.debugModeEnabled = false;
            this.source = null;
            this.overlapTracker = null;
            this.lastDistanceRefreshFrame = -1;
            this.membershipReadable = false;
        }
        /** @returns whether overlapping colliders' distances refresh each frame (see the setter). */
        get trackDistances() {
            return this._trackDistances;
        }
        /**
         * Enables or disables per-frame distance tracking. Distance tracking is fixed at probe
         * creation, so changing it while the sensor is live rebuilds the underlying source:
         * membership cold-restarts from the new source's enter batches over the next frames.
         */
        set trackDistances(enabled) {
            if (this._trackDistances === enabled) {
                return;
            }
            this._trackDistances = enabled;
            if (this.overlapTracker !== null) {
                this.destroySource();
                this.createSource();
            }
        }
        onAwake() {
            this.assertValidRadius(this.radius);
            this.createProximitySource = (0, ProximitySource_1.createProximitySourceFactory)((0, InteractionRuntime_1.interactionRuntime)().getRuntimeProfile());
            this.transform = this.getTransform();
            this.updateDispatcher = LensConfig_1.LensConfig.getInstance().updateDispatcher;
            this.resumeMembershipUpdateEvent = this.createEvent("UpdateEvent");
            this.resumeMembershipUpdateEvent.bind(() => this.beginResume());
            this.resumeMembershipUpdateEvent.enabled = false;
            this.resumeMembershipLateUpdateEvent = this.createEvent("LateUpdateEvent");
            this.resumeMembershipLateUpdateEvent.bind(() => this.finishResume());
            this.resumeMembershipLateUpdateEvent.enabled = false;
            if (this.isEnabledInHierarchy) {
                this.createSource();
                this.membershipReadable = true;
            }
            this.createEvent("OnDestroyEvent").bind(() => this.onDestroyed());
            this.createEvent("OnDisableEvent").bind(() => this.onDisabled());
            this.createEvent("OnEnableEvent").bind(() => this.onEnabled());
        }
        /**
         * Updates the radius at runtime. The next overlap query uses the new value.
         * @param newRadius - The new radius in centimeters.
         */
        setRadius(newRadius) {
            this.assertValidRadius(newRadius);
            this.radius = newRadius;
            if (this.source !== null) {
                this.source.setRadii(this.radius, this.radius);
            }
        }
        /**
         * Returns a list of all colliders currently inside the sensor's volume.
         * @returns An array of the overlapping ColliderComponents (owned copy — safe to retain).
         */
        getOverlappingColliders() {
            if (!this.membershipReadable) {
                return [];
            }
            if (this.debugModeEnabled) {
                const sensorCenter = this.transform.getWorldPosition();
                global.debugRenderSystem.drawSphere(sensorCenter, this.radius, new vec4(0.7, 0.7, 0.7, 1));
            }
            return this.overlapTracker !== null ? this.overlapTracker.getColliders().slice() : [];
        }
        /** Number of colliders currently inside the sensor. Allocation-free. */
        get overlapCount() {
            return this.membershipReadable ? (this.overlapTracker?.count ?? 0) : 0;
        }
        /**
         * The overlaps currently inside the sensor's volume. Shared, tracker-owned buffer: do NOT
         * mutate or retain it; the call is allocation-free and safe every frame. With
         * {@link trackDistances} enabled, each overlap's `distance` holds the closest-point distance
         * (cm) from its collider to the sensor center (`-1` when not tracked). Read module-backed
         * distances in LateUpdate for the current frame; the legacy source refreshes on this call.
         */
        getOverlaps() {
            if (!this.membershipReadable || this.overlapTracker === null || this.source === null) {
                return EMPTY_OVERLAPS;
            }
            this.refreshDistancesOncePerFrame();
            return this.overlapTracker.getOverlaps();
        }
        /** Whether this frame's overlaps carry refreshed distances. */
        isTrackingDistances() {
            return this.membershipReadable && this.source !== null && this.source.tracksDistances;
        }
        onDisabled() {
            this.membershipReadable = false;
            this.resumeMembershipUpdateEvent.enabled = false;
            this.resumeMembershipLateUpdateEvent.enabled = false;
            this.destroySource();
        }
        onEnabled() {
            this.createSource();
            this.membershipReadable = false;
            this.resumeMembershipUpdateEvent.enabled = true;
            this.resumeMembershipLateUpdateEvent.enabled = false;
        }
        beginResume() {
            this.resumeMembershipUpdateEvent.enabled = false;
            this.resumeMembershipLateUpdateEvent.enabled = true;
        }
        finishResume() {
            this.membershipReadable = this.source !== null;
            this.resumeMembershipLateUpdateEvent.enabled = false;
        }
        onDestroyed() {
            this.membershipReadable = false;
            this.resumeMembershipUpdateEvent.enabled = false;
            this.resumeMembershipLateUpdateEvent.enabled = false;
            this.destroySource();
        }
        createSource() {
            if (this.source !== null) {
                return;
            }
            this.assertValidRadius(this.radius);
            this.source = this.createProximitySource(this.getSceneObject(), this.radius, this.radius, this._trackDistances);
            this.lastDistanceRefreshFrame = -1;
            this.source.setDebug(this.debugModeEnabled);
            this.overlapTracker = new OverlapTracker_1.OverlapTracker(this.source);
        }
        /**
         * Proximity sources require finite, positive radii. Validate both public updates and source
         * rebuilds so the component cannot report geometry that its active source rejected.
         */
        assertValidRadius(radius) {
            if (!Number.isFinite(radius) || radius <= 0) {
                throw new Error("ProximitySensor radius must be finite and positive.");
            }
        }
        refreshDistancesOncePerFrame() {
            if (this.source === null || !this.source.tracksDistances) {
                return;
            }
            const frameCount = this.updateDispatcher.frameCount;
            if (frameCount === this.lastDistanceRefreshFrame) {
                return;
            }
            this.source.refreshDistances();
            this.lastDistanceRefreshFrame = frameCount;
        }
        destroySource() {
            if (this.overlapTracker !== null) {
                this.overlapTracker.destroy();
                this.overlapTracker = null;
                this.source = null;
            }
        }
    };
    __setFunctionName(_classThis, "ProximitySensor");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ProximitySensor = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ProximitySensor = _classThis;
})();
exports.ProximitySensor = ProximitySensor;
//# sourceMappingURL=ProximitySensor.js.map