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
exports.InteractionPlane = exports.XY_HYSTERESIS_MARGIN_CM = void 0;
var __selfType = requireType("./InteractionPlane");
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
const InteractionManager_1 = require("../../../Core/InteractionManager/InteractionManager");
const LensConfig_1 = require("../../../Utils/LensConfig");
// ============================================================================
// CONSTANTS
// ============================================================================
/** Default depth (cm) for the near-field interaction zone */
const DEFAULT_NEAR_FIELD_DEPTH_CM = 17;
/** Default depth (cm) for the physical interaction zone (poke/direct pinch) */
const DEFAULT_PHYSICAL_ZONE_DEPTH_CM = 3;
/** Default depth (cm) for behind-plane tolerance zone */
const DEFAULT_BEHIND_ZONE_DEPTH_CM = 15;
/**
 * Hysteresis margin (cm) for far↔near transitions.
 * Exit threshold = nearFieldDepth + this value = 17 + 6 = 23cm
 */
const NEAR_FIELD_HYSTERESIS_CM = 6;
/**
 * Hysteresis margin (cm) for near↔physical transitions.
 * Exit threshold = physicalZoneDepth + this value = 3 + 1 = 4cm
 */
const PHYSICAL_ZONE_HYSTERESIS_CM = 1;
/**
 * Margin (cm) for XY bounds hysteresis.
 * Used for both ray intersection entry check and XY exit check.
 * Allows slightly off-plane positions to still count as "within bounds".
 */
exports.XY_HYSTERESIS_MARGIN_CM = 3;
// ============================================================================
// INTERACTION PLANE COMPONENT
// ============================================================================
/**
 * An InteractionPlane defines a zone which triggers near-field targeting logic for HandInteractors.
 *
 * Add an InteractionPlane to any 2D UI with high button density, such as ContainerFrame menus.
 * Only one InteractionPlane should be added per UI (ContainerFrame adds one by default).
 * A SceneObject may contain only one InteractionPlane component. Disabling the component retains
 * that ownership so it can be enabled again; destroy it before adding a replacement to the same
 * SceneObject.
 *
 * ## Interaction Zones (from far to close):
 * - **Far Field**: Beyond `nearFieldDepth` - uses standard ray targeting
 * - **Near Field**: Within `nearFieldDepth` (17cm default) - uses near targeting
 * - **Physical Zone**: Within `physicalZoneDepth` (3cm default) - uses physical targeting
 * - **Behind Zone**: Behind the plane - tolerance for push-through
 *
 * Poke and direct-pinch acquisition are determined from physical casts and overlaps. The field
 * state changes presentation and targeting policy; it does not gate those gesture detectors.
 *
 * ## Hysteresis:
 * Entry and exit thresholds differ to prevent flickering at zone boundaries.
 */
let InteractionPlane = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var InteractionPlane = _classThis = class extends _classSuper {
        __initialize() {
            super.__initialize();
            // ==========================================================================
            // CONFIGURABLE PROPERTIES (@input)
            // ==========================================================================
            this._planeSize = this._planeSize;
            /**
             * Local-space offset of the plane. Allows positioning the effective interaction plane
             * relative to the host SceneObject.
             */
            this._offset = this._offset;
            /**
             * The depth (cm) of the near-field interaction zone along the local Z axis.
             * Hand interactions beyond this distance use far-field targeting.
             * @internal Not exposed in Inspector - use default value of 17cm
             */
            this._nearFieldDepth = DEFAULT_NEAR_FIELD_DEPTH_CM;
            this.targetingVisual = this.targetingVisual; // TargetingVisual.Cursor — literal so the @input meta-default resolves
            /** Backing store for {@link targetingVisual} once its instance accessor is installed. */
            this._targetingVisualValue = 1;
            /**
             * Enables visual debugging of the Interaction Plane.
             * @internal
             */
            this._drawDebug = false;
            // ==========================================================================
            // INTERNAL PROPERTIES (not @input - use constants or computed values)
            // ==========================================================================
            /** Depth (cm) of the physical interaction zone (poke/direct pinch) */
            this._physicalZoneDepth = DEFAULT_PHYSICAL_ZONE_DEPTH_CM;
            /** Depth (cm) of the behind-plane tolerance zone */
            this._behindZoneDepth = DEFAULT_BEHIND_ZONE_DEPTH_CM;
            // ==========================================================================
            // PRIVATE STATE
            // ==========================================================================
            this._collider = null;
            this._cachedTransform = null;
            // Per-frame memo for planeOrigin: the getter costs ~10 vec3 allocations and ~14 host
            // crossings per call and is read by plane-relative consumers and cursor-lock publication.
            // Same getTime-stamp pattern as Frame.getInvWorldThisFrame. Callers must not mutate the
            // returned vec3.
            this._planeOriginCache = null;
            this._planeOriginStamp = -1;
            /** @deprecated This property is no longer used. */
            this.enableDirectZone = true;
            // Runs when the compiled component body is evaluated, which the runtime does even for components that start
            // disabled in the hierarchy (OnAwake does not fire until they are enabled). The serialized input is already
            // present on the instance at this point, so the accessor exists for the component's whole lifetime.
            this.installInputAccessors();
        }
        // ==========================================================================
        // LIFECYCLE
        // ==========================================================================
        constructor() {
            super();
            // ==========================================================================
            // CONFIGURABLE PROPERTIES (@input)
            // ==========================================================================
            this._planeSize = this._planeSize;
            /**
             * Local-space offset of the plane. Allows positioning the effective interaction plane
             * relative to the host SceneObject.
             */
            this._offset = this._offset;
            /**
             * The depth (cm) of the near-field interaction zone along the local Z axis.
             * Hand interactions beyond this distance use far-field targeting.
             * @internal Not exposed in Inspector - use default value of 17cm
             */
            this._nearFieldDepth = DEFAULT_NEAR_FIELD_DEPTH_CM;
            this.targetingVisual = this.targetingVisual; // TargetingVisual.Cursor — literal so the @input meta-default resolves
            /** Backing store for {@link targetingVisual} once its instance accessor is installed. */
            this._targetingVisualValue = 1;
            /**
             * Enables visual debugging of the Interaction Plane.
             * @internal
             */
            this._drawDebug = false;
            // ==========================================================================
            // INTERNAL PROPERTIES (not @input - use constants or computed values)
            // ==========================================================================
            /** Depth (cm) of the physical interaction zone (poke/direct pinch) */
            this._physicalZoneDepth = DEFAULT_PHYSICAL_ZONE_DEPTH_CM;
            /** Depth (cm) of the behind-plane tolerance zone */
            this._behindZoneDepth = DEFAULT_BEHIND_ZONE_DEPTH_CM;
            // ==========================================================================
            // PRIVATE STATE
            // ==========================================================================
            this._collider = null;
            this._cachedTransform = null;
            // Per-frame memo for planeOrigin: the getter costs ~10 vec3 allocations and ~14 host
            // crossings per call and is read by plane-relative consumers and cursor-lock publication.
            // Same getTime-stamp pattern as Frame.getInvWorldThisFrame. Callers must not mutate the
            // returned vec3.
            this._planeOriginCache = null;
            this._planeOriginStamp = -1;
            /** @deprecated This property is no longer used. */
            this.enableDirectZone = true;
            // Runs when the compiled component body is evaluated, which the runtime does even for components that start
            // disabled in the hierarchy (OnAwake does not fire until they are enabled). The serialized input is already
            // present on the instance at this point, so the accessor exists for the component's whole lifetime.
            this.installInputAccessors();
        }
        onAwake() {
            this.createEvent("OnDestroyEvent").bind(() => this.release());
            this.createEvent("OnEnableEvent").bind(() => {
                this.validateGeometry();
                this._collider = InteractionManager_1.InteractionManager.getInstance().registerInteractionPlane(this);
                if (this._updateEvent) {
                    this._updateEvent.enabled = true;
                }
            });
            this.createEvent("OnDisableEvent").bind(() => {
                InteractionManager_1.InteractionManager.getInstance().deregisterInteractionPlane(this);
                if (this._updateEvent) {
                    this._updateEvent.enabled = false;
                }
            });
            if (this.isEnabledInHierarchy) {
                this.validateGeometry();
                this._collider = InteractionManager_1.InteractionManager.getInstance().registerInteractionPlane(this);
            }
        }
        release() {
            if (this._updateEvent) {
                LensConfig_1.LensConfig.getInstance().updateDispatcher.removeEvent(this._updateEvent);
                this._updateEvent = undefined;
            }
            InteractionManager_1.InteractionManager.getInstance().releaseInteractionPlane(this);
            this._collider = null;
        }
        /**
         * Replaces the serialized `targetingVisual` input with a per-instance accessor whose setter refreshes runtime
         * registration. The `@input` keeps its public name so Lens Studio serializes authored values under a key that
         * survives package updates; the host-assigned value is captured into `_targetingVisualValue` before
         * `Object.defineProperty` swaps the data property for the accessor.
         *
         * Cost: 1 `Object.defineProperty` call per InteractionPlane, once, in the constructor. The accessor functions and
         * descriptor are class statics shared by every instance. Idempotent.
         */
        installInputAccessors() {
            this._targetingVisualValue = this.targetingVisual;
            Object.defineProperty(this, "targetingVisual", InteractionPlane.TARGETING_VISUAL_ACCESSOR);
        }
        /** @returns the preferred targeting visual for this InteractionPlane (None=0, Cursor=1, Ray=2). */
        static getTargetingVisual() {
            return this._targetingVisualValue;
        }
        /** Sets the preferred targeting visual and refreshes this plane's runtime registration. */
        static setTargetingVisual(value) {
            if (this._targetingVisualValue === value)
                return;
            this._targetingVisualValue = value;
            InteractionManager_1.InteractionManager.getInstance().notifyInteractionPlaneOptionsChanged(this);
        }
        validateGeometry() {
            if (!Number.isFinite(this._nearFieldDepth) ||
                this._nearFieldDepth <= 0 ||
                !Number.isFinite(this._physicalZoneDepth) ||
                this._physicalZoneDepth <= 0 ||
                !Number.isFinite(this._behindZoneDepth) ||
                this._behindZoneDepth <= 0 ||
                !Number.isFinite(this._planeSize.x) ||
                !Number.isFinite(this._planeSize.y) ||
                this._planeSize.x <= 0 ||
                this._planeSize.y <= 0 ||
                !Number.isFinite(this._offset.x) ||
                !Number.isFinite(this._offset.y) ||
                !Number.isFinite(this._offset.z)) {
                throw new Error("InteractionPlane geometry must have finite values, with depths and planeSize set to positive values.");
            }
        }
        // ==========================================================================
        // PUBLIC API - PRIMARY PROPERTIES
        // ==========================================================================
        /**
         * Returns the generated Physics collider when IK performs interaction-plane detection locally.
         * The reference remains stable while this component is disabled and enabled again. When
         * SpecsInteractionModule manages the interaction plane, this property returns null.
         */
        get collider() {
            return this._collider;
        }
        /** Sets the size (in world units) of the plane along the local X and Y axes. */
        set planeSize(size) {
            const x = size.x;
            const y = size.y;
            if (!Number.isFinite(x) || !Number.isFinite(y) || x <= 0 || y <= 0) {
                throw new Error("InteractionPlane must have planeSize set to finite positive values.");
            }
            if (this._planeSize.equal(size))
                return;
            this._planeSize.copyFrom(size);
            InteractionManager_1.InteractionManager.getInstance().notifyInteractionPlaneOptionsChanged(this);
        }
        /** Returns an owned snapshot of the plane size in local units. */
        get planeSize() {
            return this._planeSize.clone();
        }
        /** @internal Copies the plane size into caller-owned scratch storage without allocating. */
        copyPlaneSize(target) {
            target.copyFrom(this._planeSize);
        }
        /** Sets the depth (cm) of the near-field zone. */
        set nearFieldDepth(depth) {
            if (!Number.isFinite(depth) || depth <= 0) {
                throw new Error("InteractionPlane must have nearFieldDepth set to finite positive values.");
            }
            if (this._nearFieldDepth === depth)
                return;
            this._nearFieldDepth = depth;
            InteractionManager_1.InteractionManager.getInstance().notifyInteractionPlaneOptionsChanged(this);
        }
        /** Returns the depth (cm) of the near-field zone. */
        get nearFieldDepth() {
            return this._nearFieldDepth;
        }
        /** Returns the depth (cm) at which near-field mode is exited (includes hysteresis). */
        get nearFieldExitDepth() {
            return this._nearFieldDepth + NEAR_FIELD_HYSTERESIS_CM;
        }
        /** Sets the depth (cm) of the physical interaction zone (poke/direct pinch). */
        set physicalZoneDepth(depth) {
            if (!Number.isFinite(depth) || depth <= 0) {
                throw new Error("InteractionPlane must have physicalZoneDepth set to finite positive values.");
            }
            if (this._physicalZoneDepth === depth)
                return;
            this._physicalZoneDepth = depth;
            InteractionManager_1.InteractionManager.getInstance().notifyInteractionPlaneOptionsChanged(this);
        }
        /** Returns the depth (cm) of the physical interaction zone. */
        get physicalZoneDepth() {
            return this._physicalZoneDepth;
        }
        /** Returns the depth (cm) at which physical mode is exited (includes hysteresis). */
        get physicalZoneExitDepth() {
            return this._physicalZoneDepth + PHYSICAL_ZONE_HYSTERESIS_CM;
        }
        /** Sets the depth (cm) of the behind-plane tolerance zone. */
        set behindZoneDepth(depth) {
            if (!Number.isFinite(depth) || depth <= 0) {
                throw new Error("InteractionPlane must have behindZoneDepth set to finite positive values.");
            }
            if (this._behindZoneDepth === depth)
                return;
            this._behindZoneDepth = depth;
            InteractionManager_1.InteractionManager.getInstance().notifyInteractionPlaneOptionsChanged(this);
        }
        /** Returns the depth (cm) of the behind-plane tolerance zone. */
        get behindZoneDepth() {
            return this._behindZoneDepth;
        }
        /** Sets if the interaction zone should be drawn via debug gizmos. */
        set drawDebug(enabled) {
            if (this._drawDebug === enabled) {
                return;
            }
            this._drawDebug = enabled;
            if (enabled) {
                this._updateEvent = LensConfig_1.LensConfig.getInstance().updateDispatcher.createUpdateEvent("InteractionPlaneUpdate", () => this.drawDebugPlane());
                return;
            }
            if (this._updateEvent !== undefined) {
                LensConfig_1.LensConfig.getInstance().updateDispatcher.removeEvent(this._updateEvent);
                this._updateEvent = undefined;
            }
        }
        /** Returns if the interaction zone should be drawn via debug gizmos. */
        get drawDebug() {
            return this._drawDebug;
        }
        /** Sets the local-space offset of the interaction plane. */
        set offset(offset) {
            const x = offset.x;
            const y = offset.y;
            const z = offset.z;
            if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
                throw new Error("InteractionPlane must have offset set to finite values.");
            }
            if (this._offset.equal(offset))
                return;
            this._offset.copyFrom(offset);
            this._planeOriginStamp = -1;
            InteractionManager_1.InteractionManager.getInstance().notifyInteractionPlaneOptionsChanged(this);
        }
        /** Returns an owned snapshot of the local-space offset. */
        get offset() {
            return this._offset.clone();
        }
        /** @internal Copies the local offset into caller-owned scratch storage without allocating. */
        copyOffset(target) {
            target.copyFrom(this._offset);
        }
        /** Cached Transform reference to avoid repeated getSceneObject().getTransform() host calls. */
        get cachedTransform() {
            if (!this._cachedTransform) {
                this._cachedTransform = this.getTransform();
            }
            return this._cachedTransform;
        }
        /** Returns the normal vector of the plane (local Z forward). */
        get normal() {
            return this.cachedTransform.forward;
        }
        /** Returns the up vector of the plane (local Y up). */
        get up() {
            return this.cachedTransform.up;
        }
        /** Returns the plane origin in world space (accounting for offset). Do not mutate. */
        get planeOrigin() {
            const stamp = getTime();
            if (this._planeOriginCache !== null && this._planeOriginStamp === stamp) {
                return this._planeOriginCache;
            }
            const transform = this.cachedTransform;
            const s = transform.getWorldScale();
            const r = transform.right;
            const u = transform.up;
            const n = transform.forward;
            const baseOrigin = transform.getWorldPosition();
            const worldOffset = r
                .uniformScale(this._offset.x * s.x)
                .add(u.uniformScale(this._offset.y * s.y))
                .add(n.uniformScale(this._offset.z * s.z));
            this._planeOriginCache = baseOrigin.add(worldOffset);
            this._planeOriginStamp = stamp;
            return this._planeOriginCache;
        }
        // ==========================================================================
        // DEPRECATED ALIASES (for backward compatibility)
        // ==========================================================================
        /** @deprecated Use nearFieldDepth instead */
        set proximityDistance(distance) {
            this.nearFieldDepth = distance;
        }
        /** @deprecated Use nearFieldDepth instead */
        get proximityDistance() {
            return this.nearFieldDepth;
        }
        /** @deprecated Use physicalZoneDepth instead */
        set directZoneDistance(distance) {
            this.physicalZoneDepth = distance;
        }
        /** @deprecated Use physicalZoneDepth instead */
        get directZoneDistance() {
            return this.physicalZoneDepth;
        }
        /** @deprecated Use physicalZoneExitDepth instead */
        get directZoneExitDistance() {
            return this.physicalZoneExitDepth;
        }
        /** @deprecated Exit depth is now computed from physicalZoneDepth + hysteresis */
        set directZoneExitDistance(_distance) {
            // No-op: exit depth is now computed automatically
        }
        /** @deprecated Use behindZoneDepth instead */
        set behindDistance(distance) {
            this.behindZoneDepth = distance;
        }
        /** @deprecated Use behindZoneDepth instead */
        get behindDistance() {
            return this.behindZoneDepth;
        }
        /** @deprecated Use nearFieldDepth instead (entry threshold equals nearFieldDepth) */
        get nearFieldEntryDistance() {
            return this._nearFieldDepth;
        }
        /** @deprecated Set nearFieldDepth instead */
        set nearFieldEntryDistance(distance) {
            this.nearFieldDepth = distance;
        }
        /** @deprecated Use nearFieldExitDepth instead */
        get nearFieldExitDistance() {
            return this.nearFieldExitDepth;
        }
        /** @deprecated Exit depth is now computed from nearFieldDepth + hysteresis */
        set nearFieldExitDistance(_distance) {
            // No-op: exit depth is now computed automatically
        }
        /** @deprecated No longer used (always 0) */
        get lerpOffset() {
            return 0;
        }
        /** @deprecated No longer used */
        set lerpOffset(_distance) {
            // No-op: lerp offset is deprecated
        }
        // ==========================================================================
        // PROJECTION
        // ==========================================================================
        /**
         * Project a 3D point in world space onto the InteractionPlane.
         *
         * @param point - A 3D point in world space
         * @returns A ZoneProjection with the projected point and zone membership, or null if projection fails.
         */
        projectPoint(point) {
            if (!this.enabled || !this.sceneObject.isEnabledInHierarchy) {
                return null;
            }
            const transform = this.cachedTransform;
            const n = transform.forward;
            const r = transform.right;
            const u = transform.up;
            const s = transform.getWorldScale();
            // Calculate plane origin with offset
            const baseOrigin = transform.getWorldPosition();
            const worldOffset = r
                .uniformScale(this._offset.x * s.x)
                .add(u.uniformScale(this._offset.y * s.y))
                .add(n.uniformScale(this._offset.z * s.z));
            const planeOrigin = baseOrigin.add(worldOffset);
            // Project point onto plane using ray-plane intersection
            const v = planeOrigin.sub(point);
            const l = n.uniformScale(-1);
            const t = v.dot(n) / l.dot(n);
            const projectedPoint = point.add(l.uniformScale(t));
            // Get local coordinates within the plane (in world units)
            const d = projectedPoint.sub(planeOrigin);
            const x = d.dot(r);
            const y = d.dot(u);
            // Calculate signed distance from plane
            const distance = point.sub(projectedPoint).length * Math.sign(t);
            // Check zone membership (scale planeSize to world units)
            const halfWidthWorld = (this._planeSize.x / 2) * s.x;
            const halfHeightWorld = (this._planeSize.y / 2) * s.y;
            const withinXY = Math.abs(x) <= halfWidthWorld && Math.abs(y) <= halfHeightWorld;
            const isInNearFieldZone = distance >= 0 && distance <= this._nearFieldDepth && withinXY;
            const isInPhysicalZone = distance >= 0 && distance <= this._physicalZoneDepth && withinXY;
            const isInBehindZone = distance < 0 && distance >= -this._behindZoneDepth && withinXY;
            return {
                point: projectedPoint,
                distance: distance,
                isInNearFieldZone: isInNearFieldZone,
                isInPhysicalZone: isInPhysicalZone,
                isInBehindZone: isInBehindZone,
                withinXYBounds: withinXY,
                localX: x,
                localY: y,
                halfWidth: halfWidthWorld,
                halfHeight: halfHeightWorld,
                // Deprecated aliases
                isWithinInteractionZone: isInNearFieldZone,
                isWithinDirectZone: isInPhysicalZone,
                isWithinBehindZone: isInBehindZone,
                lerpValue: 1
            };
        }
        /**
         * Check if a ray intersects the plane within its bounds.
         *
         * @param rayStart - Ray origin in world space
         * @param rayEnd - Ray endpoint in world space
         * @param margin - Optional margin (cm) to extend the bounds check. Default 0.
         * @returns True if the ray intersects the plane within (planeSize + margin) bounds
         */
        checkRayIntersection(rayStart, rayEnd, margin = 0) {
            const transform = this.cachedTransform;
            const n = transform.forward;
            const r = transform.right;
            const u = transform.up;
            const s = transform.getWorldScale();
            // Calculate plane origin with offset (must match projectPoint calculation)
            const baseOrigin = transform.getWorldPosition();
            const worldOffset = r
                .uniformScale(this._offset.x * s.x)
                .add(u.uniformScale(this._offset.y * s.y))
                .add(n.uniformScale(this._offset.z * s.z));
            const planeOrigin = baseOrigin.add(worldOffset);
            const direction = rayEnd.sub(rayStart);
            const dot = direction.dot(n);
            if (Math.abs(dot) > 1e-6) {
                const w = rayStart.sub(planeOrigin);
                const t = -n.dot(w) / dot;
                const intersectionPoint = rayStart.add(direction.uniformScale(t));
                // Inline bounds check (avoid duplicate transform calculations)
                const d = intersectionPoint.sub(planeOrigin);
                const x = d.dot(r);
                const y = d.dot(u);
                const halfWidth = (this._planeSize.x / 2) * s.x + margin;
                const halfHeight = (this._planeSize.y / 2) * s.y + margin;
                return Math.abs(x) <= halfWidth && Math.abs(y) <= halfHeight;
            }
            return false;
        }
        // ==========================================================================
        // DEBUG VISUALIZATION
        // ==========================================================================
        drawDebugPlane() {
            if (!this.sceneObject || !this.drawDebug)
                return;
            const transform = this.cachedTransform;
            const s = transform.getWorldScale();
            const r = transform.right;
            const u = transform.up;
            const n = transform.forward;
            // Calculate plane origin with offset (must match projectPoint calculation)
            const baseOrigin = transform.getWorldPosition();
            const worldOffset = r
                .uniformScale(this._offset.x * s.x)
                .add(u.uniformScale(this._offset.y * s.y))
                .add(n.uniformScale(this._offset.z * s.z));
            const planeOrigin = baseOrigin.add(worldOffset);
            const halfX = (this._planeSize.x / 2) * s.x;
            const halfY = (this._planeSize.y / 2) * s.y;
            // Draw the plane rectangle (green)
            // corners[0] = bottom-left, [1] = bottom-right, [2] = top-right, [3] = top-left
            const corners = [
                planeOrigin.add(r.uniformScale(-halfX)).add(u.uniformScale(-halfY)),
                planeOrigin.add(r.uniformScale(halfX)).add(u.uniformScale(-halfY)),
                planeOrigin.add(r.uniformScale(halfX)).add(u.uniformScale(halfY)),
                planeOrigin.add(r.uniformScale(-halfX)).add(u.uniformScale(halfY))
            ];
            for (let i = 0; i < 4; i++) {
                global.debugRenderSystem.drawLine(corners[i], corners[(i + 1) % 4], new vec4(0, 1, 0, 1));
            }
            // Draw the nearFieldDepth box (cyan)
            // Zone extends from plane (0) to _nearFieldDepth IN FRONT (positive normal direction)
            // Note: _nearFieldDepth is in world units (cm), not scaled by object scale
            const boxCorners = [];
            for (const dz of [0, this._nearFieldDepth]) {
                for (const dy of [-halfY, halfY]) {
                    for (const dx of [-halfX, halfX]) {
                        boxCorners.push(planeOrigin.add(r.uniformScale(dx)).add(u.uniformScale(dy)).add(n.uniformScale(dz)));
                    }
                }
            }
            const edges = [
                [0, 1],
                [1, 3],
                [3, 2],
                [2, 0],
                [4, 5],
                [5, 7],
                [7, 6],
                [6, 4],
                [0, 4],
                [1, 5],
                [2, 6],
                [3, 7]
            ];
            for (const [i, j] of edges) {
                global.debugRenderSystem.drawLine(boxCorners[i], boxCorners[j], new vec4(0, 0.5, 1, 1));
            }
        }
    };
    __setFunctionName(_classThis, "InteractionPlane");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        InteractionPlane = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    _classThis.TARGETING_VISUAL_ACCESSOR = {
        get: InteractionPlane.getTargetingVisual,
        set: InteractionPlane.setTargetingVisual,
        enumerable: true,
        configurable: true
    };
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return InteractionPlane = _classThis;
})();
exports.InteractionPlane = InteractionPlane;
//# sourceMappingURL=InteractionPlane.js.map