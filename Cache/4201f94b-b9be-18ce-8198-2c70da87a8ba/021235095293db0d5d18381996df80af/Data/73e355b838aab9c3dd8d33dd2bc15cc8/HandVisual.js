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
exports.HandVisual = exports.HandVisualOverride = exports.HandVisualOverrideItem = exports.HandVisualOverrideType = exports.HandVisualSelection = exports.HandMeshType = void 0;
var __selfType = requireType("./HandVisual");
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
const HandInputData_1 = require("../../../Providers/HandInputData/HandInputData");
const Event_1 = require("../../../Utils/Event");
const LensConfig_1 = require("../../../Utils/LensConfig");
const NativeLogger_1 = require("../../../Utils/NativeLogger");
const SceneObjectUtils_1 = require("../../../Utils/SceneObjectUtils");
const validate_1 = require("../../../Utils/validate");
const TAG = "HandVisual";
const log = new NativeLogger_1.default(TAG);
var HandMeshType;
(function (HandMeshType) {
    HandMeshType["None"] = "None";
    HandMeshType["Full"] = "Full";
    /**
     * @deprecated The Index/Thumb mesh was removed in version 3. This alias requests
     * {@link HandMeshType.None} and never creates a visible mesh.
     */
    // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values -- intentional source-compatible alias
    HandMeshType["IndexThumb"] = "None";
})(HandMeshType || (exports.HandMeshType = HandMeshType = {}));
/**
 * Legacy version 2 hand-visual style values.
 *
 * @deprecated Fingertip glow and visual styles were removed in version 3. Assigning
 * these values has no visual effect; use {@link HandVisual.meshType} to select
 * the visible Full mesh.
 */
var HandVisualSelection;
(function (HandVisualSelection) {
    HandVisualSelection["Default"] = "Default";
    HandVisualSelection["AlwaysOn"] = "AlwaysOn";
    HandVisualSelection["Occluder"] = "Occluder";
    HandVisualSelection["None"] = "None";
})(HandVisualSelection || (exports.HandVisualSelection = HandVisualSelection = {}));
/**
 * Legacy version 2 fingertip-glow override kinds.
 *
 * @deprecated The fingertip-glow override system was removed in version 3. These
 * values are retained only so existing source continues to compile.
 */
var HandVisualOverrideType;
(function (HandVisualOverrideType) {
    HandVisualOverrideType[HandVisualOverrideType["ForcePinchVisual"] = 0] = "ForcePinchVisual";
    HandVisualOverrideType[HandVisualOverrideType["ForcePokeVisual"] = 1] = "ForcePokeVisual";
    HandVisualOverrideType[HandVisualOverrideType["DisablePinchVisual"] = 2] = "DisablePinchVisual";
    HandVisualOverrideType[HandVisualOverrideType["DisablePokeVisual"] = 3] = "DisablePokeVisual";
    HandVisualOverrideType[HandVisualOverrideType["PinchDistanceOverride"] = 4] = "PinchDistanceOverride";
    HandVisualOverrideType[HandVisualOverrideType["PokeDistanceOverride"] = 5] = "PokeDistanceOverride";
})(HandVisualOverrideType || (exports.HandVisualOverrideType = HandVisualOverrideType = {}));
/**
 * Legacy version 2 fingertip-glow override data.
 *
 * @deprecated Stored for source compatibility only; it has no rendering or
 * interaction effect in version 3.
 */
class HandVisualOverrideItem {
}
exports.HandVisualOverrideItem = HandVisualOverrideItem;
/**
 * Legacy version 2 fingertip-glow override data for one interactable.
 *
 * @deprecated Stored for source compatibility only; it has no rendering or
 * interaction effect in version 3.
 */
class HandVisualOverride {
}
exports.HandVisualOverride = HandVisualOverride;
const HAND_MESH_RENDER_ORDER = 9999;
const NUM_FRUSTUM_POSITIONS = 11;
const FRUSTUM_PADDING = 2.0;
class frustumVec3 {
    constructor(x = 0, y = 0, z = 0) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
}
/**
 * Lightweight controller for the hand visual. The visible skinned hand model is not part of the
 * serialized scene: it lives in lazy-loading prefabs and is only instantiated when
 * {@link meshType} is set to {@link HandMeshType.Full} (or, for the rig/pin surface only, when
 * {@link requestHandMeshPin} is called on the left hand).
 *
 * With the default {@link HandMeshType.None}, no hand model, rig, mesh, material, or per-frame
 * update callback is created. Hand interaction (pinch/poke) never depends on this component.
 *
 * The Full mesh renders with the bundled hand-occluder material by default; supply
 * {@link fullHandMaterial} in the Inspector or at runtime to override it. The applied material is
 * always a per-hand clone — the source asset is never mutated.
 *
 * Readiness is asynchronous: mesh/root/joint accessors return `undefined` until {@link isReady}
 * is true; subscribe to {@link onReady} (visible Full mesh) or {@link onPinMeshReady} (pin
 * attachment surface) instead of polling.
 */
let HandVisual = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var HandVisual = _classThis = class extends _classSuper {
        constructor() {
            super();
            this.handType = this.handType;
            /**
             * Specifies the hand mesh to display. 'None' (default) shows no hand mesh and loads no hand
             * model assets. 'Full' lazily instantiates the full skinned hand mesh. Can be changed at
             * runtime via {@link meshType}.
             */
            this._meshType = this._meshType;
            /**
             * Optional material override for the Full hand mesh. When empty, the Full mesh uses the
             * bundled hand-occluder material. The applied material is cloned per hand; the assigned
             * source asset is never mutated. Can be changed at runtime via {@link fullHandMaterial},
             * before or after the Full mesh finishes loading.
             */
            this._fullHandMaterial = this._fullHandMaterial;
            // Dependencies
            this.handProvider = HandInputData_1.HandInputData.getInstance();
            // Lazy-instantiation state. `_loadGeneration` invalidates in-flight Full mesh loads: it is
            // bumped whenever the requested state changes away from the pending load (Full→None,
            // destruction). Full-mesh callbacks capture the generation at request time and a stale
            // callback destroys its result instead of activating it. The rig load is guarded by current
            // state instead (still-wanted + duplicate-root checks in onRigLoaded), because the rig is a
            // shared dependency of the Full mesh and the pin surface and must survive whichever of the
            // two requests is still standing.
            this._loadGeneration = 0;
            this._rigLoadInFlight = false;
            this._rigCallbacks = [];
            this._fullLoadInFlight = false;
            this._pinRequested = false;
            this._isReady = false;
            this._destroyed = false;
            this._isVisible = true;
            this._isHandAvailable = false;
            this._isPhoneInHand = false;
            // Previous-frame visibility flag used to skip redundant SceneObject.enabled writes.
            this._lastAppliedVisibility = null;
            // Cached material passes for the applied Full material, to avoid per-frame getPass() bridge
            // crossings in updateFrustumCulling.
            this.cachedPasses = [];
            // Readiness events. publicApi() returns the Event itself (zero-alloc), exposed lazily via
            // getters to keep own-property count down.
            this._events = {
                ready: new Event_1.default(),
                pinMeshReady: new Event_1.default()
            };
            // Frustum-cull scratch data; handPositions is filled when the Full mesh becomes ready.
            this.frustumCull = {
                localMin: new frustumVec3(Infinity, Infinity, Infinity),
                localMax: new frustumVec3(-Infinity, -Infinity, -Infinity),
                isLeftHand: false,
                handPositions: [],
                frustumCullMin: new vec3(0, 0, 0),
                frustumCullMax: new vec3(0, 0, 0)
            };
            /**
             * @internal
             * Display debug rendering for the hand visual.
             */
            this.debugModeEnabled = false;
            // Deprecated source-compatibility state. Scalar fields add no heap allocations;
            // the override Map remains absent until a legacy caller actually uses it.
            this._legacyVisualSelection = HandVisualSelection.None;
            this._initialized = false;
        }
        __initialize() {
            super.__initialize();
            this.handType = this.handType;
            /**
             * Specifies the hand mesh to display. 'None' (default) shows no hand mesh and loads no hand
             * model assets. 'Full' lazily instantiates the full skinned hand mesh. Can be changed at
             * runtime via {@link meshType}.
             */
            this._meshType = this._meshType;
            /**
             * Optional material override for the Full hand mesh. When empty, the Full mesh uses the
             * bundled hand-occluder material. The applied material is cloned per hand; the assigned
             * source asset is never mutated. Can be changed at runtime via {@link fullHandMaterial},
             * before or after the Full mesh finishes loading.
             */
            this._fullHandMaterial = this._fullHandMaterial;
            // Dependencies
            this.handProvider = HandInputData_1.HandInputData.getInstance();
            // Lazy-instantiation state. `_loadGeneration` invalidates in-flight Full mesh loads: it is
            // bumped whenever the requested state changes away from the pending load (Full→None,
            // destruction). Full-mesh callbacks capture the generation at request time and a stale
            // callback destroys its result instead of activating it. The rig load is guarded by current
            // state instead (still-wanted + duplicate-root checks in onRigLoaded), because the rig is a
            // shared dependency of the Full mesh and the pin surface and must survive whichever of the
            // two requests is still standing.
            this._loadGeneration = 0;
            this._rigLoadInFlight = false;
            this._rigCallbacks = [];
            this._fullLoadInFlight = false;
            this._pinRequested = false;
            this._isReady = false;
            this._destroyed = false;
            this._isVisible = true;
            this._isHandAvailable = false;
            this._isPhoneInHand = false;
            // Previous-frame visibility flag used to skip redundant SceneObject.enabled writes.
            this._lastAppliedVisibility = null;
            // Cached material passes for the applied Full material, to avoid per-frame getPass() bridge
            // crossings in updateFrustumCulling.
            this.cachedPasses = [];
            // Readiness events. publicApi() returns the Event itself (zero-alloc), exposed lazily via
            // getters to keep own-property count down.
            this._events = {
                ready: new Event_1.default(),
                pinMeshReady: new Event_1.default()
            };
            // Frustum-cull scratch data; handPositions is filled when the Full mesh becomes ready.
            this.frustumCull = {
                localMin: new frustumVec3(Infinity, Infinity, Infinity),
                localMax: new frustumVec3(-Infinity, -Infinity, -Infinity),
                isLeftHand: false,
                handPositions: [],
                frustumCullMin: new vec3(0, 0, 0),
                frustumCullMax: new vec3(0, 0, 0)
            };
            /**
             * @internal
             * Display debug rendering for the hand visual.
             */
            this.debugModeEnabled = false;
            // Deprecated source-compatibility state. Scalar fields add no heap allocations;
            // the override Map remains absent until a legacy caller actually uses it.
            this._legacyVisualSelection = HandVisualSelection.None;
            this._initialized = false;
        }
        // Test-only override seam. Production code never calls this.
        static __setPrefabsForTest(prefabs) {
            HandVisual.PREFABS = prefabs;
        }
        /**
         * True once the visible Full hand mesh is instantiated, skinned, and active. False while no
         * Full mesh was requested, while a Full load is still in flight, and after switching back to
         * {@link HandMeshType.None}. A pin-only rig load never sets this to true.
         */
        get isReady() {
            return this._isReady;
        }
        /**
         * Fires when the requested visible Full hand mesh finishes loading and is active. A
         * superseded or cancelled load never fires this event. Fires again for each fresh Full
         * instance after a None → Full round trip.
         */
        get onReady() {
            return this._events.ready.publicApi();
        }
        /**
         * Fires when the pin attachment surface requested with {@link requestHandMeshPin} becomes
         * available. Distinct from {@link onReady}: a pin-only load never fires the visible-mesh
         * readiness event, and vice versa.
         */
        get onPinMeshReady() {
            return this._events.pinMeshReady.publicApi();
        }
        /**
         * Gets the full hand mesh visual, or `undefined` until {@link isReady}.
         * @deprecated directly access `handMeshFull` or `handMeshPin` instead.
         */
        get handMesh() {
            return this._handMeshFull;
        }
        /**
         * The RenderMeshVisual of the full hand mesh, or `undefined` until {@link isReady}. Reading
         * this never triggers instantiation.
         */
        get handMeshFull() {
            return this._handMeshFull;
        }
        /**
         * @deprecated The Index/Thumb mesh was removed in version 3. This is always
         * `undefined`. Use {@link handMeshFull} with {@link isReady}/{@link onReady}
         * when a visible hand mesh is required.
         */
        get handMeshIndexThumb() {
            return undefined;
        }
        /**
         * Legacy version 2 visual style selection. Values round-trip for source compatibility,
         * but `Default` and `AlwaysOn` no longer produce fingertip glow and no value
         * creates or loads a mesh. Visible mesh selection is controlled by {@link meshType}.
         *
         * @deprecated Fingertip glow and visual styles were removed in version 3.
         */
        get visualSelection() {
            return this._legacyVisualSelection;
        }
        set visualSelection(selection) {
            this._legacyVisualSelection = selection;
        }
        /**
         * Legacy version 2 override bookkeeping. The per-instance Map is allocated only
         * when a caller first accesses it or calls {@link addOverride}; stored entries
         * have no rendering or interaction effect.
         *
         * @deprecated The fingertip-glow override system was removed in version 3.
         */
        get overrideMap() {
            return (this._overrideMap ??= new Map());
        }
        set overrideMap(overrideMap) {
            this._overrideMap = overrideMap;
        }
        /**
         * True after this component's normal `onAwake` wiring has completed. This does
         * not mean that a lazy Full mesh is ready; use {@link isReady}/{@link onReady}
         * or {@link requestHandMeshPin}/{@link onPinMeshReady} for mesh readiness.
         *
         * @deprecated Normal version 3 lifecycle wiring is automatic.
         */
        get initialized() {
            return this._initialized === true;
        }
        /**
         * Retained as an idempotent source-compatibility no-op. A call before `onAwake`
         * is harmless but does not run lifecycle wiring or synchronously load a rig or
         * mesh. Use {@link isReady}/{@link onReady} or
         * {@link requestHandMeshPin}/{@link onPinMeshReady} for mesh readiness.
         *
         * @deprecated Normal version 3 lifecycle wiring is automatic.
         */
        initialize() { }
        /**
         * Stores a legacy override without applying it to rendering or interaction.
         *
         * @deprecated The fingertip-glow override system was removed in version 3.
         */
        addOverride(override) {
            this.overrideMap.set(override.interactableSceneObject, override);
        }
        /**
         * Removes a stored legacy override using the original return-value semantics.
         * An untouched component returns `false` without allocating a Map.
         *
         * @deprecated The fingertip-glow override system was removed in version 3.
         */
        removeOverride(interactableObject) {
            const overrideMap = this._overrideMap;
            if (overrideMap === undefined || !overrideMap.get(interactableObject)) {
                return false;
            }
            overrideMap.delete(interactableObject);
            return true;
        }
        /**
         * The invisible skinned attachment surface of the left hand, or `undefined` until a
         * {@link requestHandMeshPin} request (or a Full mesh load) has loaded the rig. Always
         * `undefined` on the right hand. Reading this never triggers instantiation — call
         * {@link requestHandMeshPin} and subscribe to {@link onPinMeshReady} instead.
         */
        get handMeshPin() {
            return this._handMeshPin;
        }
        /**
         * The root SceneObject of the instantiated hand model (parent of the rig and meshes), or
         * `undefined` until the lazy rig has loaded.
         */
        get root() {
            return this._rigRoot;
        }
        /**
         * The requested hand mesh mode. Reports the requested mode immediately, including while an
         * asynchronous Full load is still in flight — use {@link isReady} / {@link onReady} for
         * readiness of the visible mesh.
         */
        get meshType() {
            return this._meshType;
        }
        /**
         * Sets the hand mesh mode. `Full` starts (at most one) lazy asynchronous load of the hand
         * model; `None` unloads the visible mesh and, unless the pin surface was explicitly
         * requested, the rig as well. A load still in flight when switching back to `None` is
         * invalidated and its late result is destroyed without firing {@link onReady}.
         */
        set meshType(newMeshType) {
            const normalized = HandVisual.normalizeMeshType(newMeshType);
            if (normalized === this._meshType) {
                return;
            }
            this._meshType = normalized;
            if (normalized === HandMeshType.Full) {
                this.startFullLoad();
            }
            else {
                this.unloadFullMesh();
            }
        }
        /**
         * The developer-supplied material override for the Full hand mesh, or `undefined` when the
         * bundled hand-occluder material is in use. This is the source asset as assigned — the mesh
         * always renders a per-hand clone of it.
         */
        get fullHandMaterial() {
            return this._fullHandMaterial;
        }
        /**
         * Sets (or clears, with `undefined`) the material override for the Full hand mesh. Setting it
         * before the Full mesh is ready is remembered and applied when loading completes; setting it
         * after readiness replaces the current per-hand clone. Never mutates the supplied asset and
         * never instantiates a Full mesh while {@link meshType} is `None`.
         */
        set fullHandMaterial(material) {
            if (material === this._fullHandMaterial) {
                return;
            }
            this._fullHandMaterial = material;
            if (this._handMeshFull !== undefined) {
                this.applyFullMaterial();
            }
        }
        /**
         * Gets whether the hand visual is visible. When false, the hand mesh is not shown regardless
         * of tracking status.
         */
        get isVisible() {
            return this._isVisible;
        }
        /**
         * Sets whether the hand visual is visible. When false, the hand mesh is not shown regardless
         * of tracking status.
         */
        set isVisible(value) {
            this._isVisible = value;
            this.updateVisualsEnabledState();
        }
        /**
         * Requests the left-hand pin attachment surface. This lazily loads the hand rig (a documented
         * exception to "None creates no visual hierarchy": the rig plus the invisible NoDraw pin
         * surface may exist while `meshType` is `None`, but the visible Full mesh is never
         * instantiated or displayed by a pin request). Subscribe to {@link onPinMeshReady} before
         * calling; the event fires once the pin surface is available. No-op on the right hand.
         *
         * Visibility contract: IK never hides the pin surface — on tracking loss (or phone-in-hand)
         * only the visible Full mesh is hidden, and the pin surface stays enabled with its joints
         * frozen at the last tracked pose. Hiding or fading pinned attachments is the consumer's
         * responsibility (e.g. via {@link BaseHand.onHandLost}).
         */
        requestHandMeshPin() {
            if (this.handType === "right") {
                log.w("requestHandMeshPin is only supported on the left hand.");
                return;
            }
            if (this._destroyed || this._pinRequested) {
                return;
            }
            this._pinRequested = true;
            // IK never hides the pin surface: if the Full-mesh visibility state machine had disabled
            // the shared rig (e.g. the hand is currently lost), re-evaluate now so the pin surface is
            // handed over in its always-enabled state. No-op while no Full mesh exists.
            this._lastAppliedVisibility = null;
            this.updateVisualsEnabledState();
            if (this._handMeshPin !== undefined) {
                this._events.pinMeshReady.invoke();
                return;
            }
            this.ensureRig(() => {
                if (!this._destroyed && this._pinRequested && this._handMeshPin !== undefined) {
                    this._events.pinMeshReady.invoke();
                }
            });
        }
        onAwake() {
            // Map stale serialized values (e.g. legacy "IndexThumb") to None — never to Full, which
            // would instantiate a mesh the project never asked for.
            this._meshType = HandVisual.normalizeMeshType(this._meshType);
            this.removeLegacyHandModel();
            this.hand = this.handProvider.getHand(this.handType === "right" ? "right" : "left");
            this.hand.attachHandVisuals(this);
            this.frustumCull.isLeftHand = this.handType !== "right";
            this.defineScriptEvents();
            this.defineHandEvents();
            this._initialized = true;
            if (this._meshType === HandMeshType.Full) {
                this.startFullLoad();
            }
        }
        /**
         * Removes the serialized hand model used before the rig and meshes became lazy prefabs.
         *
         * Lens Studio can preserve a removed prefab child as an instance override when a project
         * intakes a newer IK package. That hierarchy is not owned by the lazy-loading state machine,
         * so leaving it enabled would render an untracked Full occluder even when meshType is None.
         * Match only the old direct-child root for this hand so unrelated direct children survive.
         */
        removeLegacyHandModel() {
            const legacyRootName = this.handType === "right" ? "RightHandModel" : "LeftHandModel";
            for (let i = this.sceneObject.getChildrenCount() - 1; i >= 0; i--) {
                const child = this.sceneObject.getChild(i);
                if (child.name !== legacyRootName) {
                    continue;
                }
                // Disable before destroy so no stale mesh can render if destruction is deferred by the
                // engine while lifecycle callbacks for the old hierarchy finish.
                child.enabled = false;
                child.destroy();
            }
        }
        static normalizeMeshType(value) {
            if (value === HandMeshType.Full) {
                return HandMeshType.Full;
            }
            // Empty string is the unserialized-input default (LensifyTS drops non-literal @input
            // initializers). The stale serialized "IndexThumb" value is a recognized deprecated
            // request. Treat both silently as None; warn only for genuinely unknown values.
            if (value !== HandMeshType.None &&
                value !== "IndexThumb" &&
                value !== "" &&
                value !== undefined &&
                value !== null) {
                log.w(`Unsupported hand mesh type "${value}" — falling back to "None".`);
            }
            return HandMeshType.None;
        }
        defineScriptEvents() {
            this.createEvent("OnEnableEvent").bind(() => {
                this._isVisible = true;
                this.updateVisualsEnabledState();
            });
            this.createEvent("OnDisableEvent").bind(() => {
                this._isVisible = false;
                this.updateVisualsEnabledState();
            });
            this.createEvent("OnDestroyEvent").bind(() => {
                this.defineOnDestroyBehavior();
            });
        }
        defineOnDestroyBehavior() {
            this._destroyed = true;
            this._loadGeneration++;
            this._rigCallbacks.length = 0;
            this._fullLoadInFlight = false;
            this._isReady = false;
            if (this._overrideMap !== undefined) {
                this._overrideMap.clear();
                this._overrideMap = undefined;
            }
            this.destroyUpdateEvent();
            this.releaseFullMesh();
            // Detach BEFORE destroying the rig: detachHandVisuals recreates default attachment points
            // and Keypoint migrates persistent children (e.g. proximity-sensor hosts) off the rig
            // joints. Destroying the rig first would take those children down with it.
            this.hand?.detachHandVisuals(this);
            // The rig is reparented under TrackedHand's owner object at bind time, so destroying this
            // component's SceneObject does not reach it — destroy it explicitly.
            if (this._rigRoot !== undefined) {
                this._rigRoot.destroy();
                this._rigRoot = undefined;
                this._handMeshPin = undefined;
                this.clearJointBindings();
            }
        }
        defineHandEvents() {
            (0, validate_1.validate)(this.hand);
            this.hand.onHandFound.add(() => {
                this._isHandAvailable = true;
                if (this.handVisualUpdateEvent !== undefined) {
                    this.handVisualUpdateEvent.enabled = true;
                }
            });
            this.hand.onHandLost.add(() => {
                this._isHandAvailable = false;
                this.updateVisualsEnabledState();
                if (this.handVisualUpdateEvent !== undefined) {
                    this.handVisualUpdateEvent.enabled = false;
                }
            });
            this.hand.onPhoneInHandBegin.add(() => {
                this._isPhoneInHand = true;
                this.updateVisualsEnabledState();
            });
            this.hand.onPhoneInHandEnd.add(() => {
                this._isPhoneInHand = false;
                this.updateVisualsEnabledState();
            });
        }
        // ==========================================================================
        // Lazy instantiation pipeline
        // ==========================================================================
        startFullLoad() {
            if (this._destroyed || this._isReady || this._fullLoadInFlight) {
                return;
            }
            this._fullLoadInFlight = true;
            const generation = this._loadGeneration;
            this.ensureRig(() => this.loadFullMeshPrefab(generation));
        }
        /**
         * Runs `onRigAvailable` once the shared rig exists. Overlapping Full and pin requests
         * coalesce onto a single rig load — at most one rig instantiation is ever in flight and a
         * duplicate late result is destroyed rather than replacing the active root.
         */
        ensureRig(onRigAvailable) {
            if (this._rigRoot !== undefined) {
                onRigAvailable();
                return;
            }
            this._rigCallbacks.push(onRigAvailable);
            if (this._rigLoadInFlight) {
                return;
            }
            this._rigLoadInFlight = true;
            const prefab = this.handType === "right" ? HandVisual.PREFABS.rightRig : HandVisual.PREFABS.leftRig;
            prefab.instantiateAsync(this.sceneObject, (loadedRoot) => this.onRigLoaded(loadedRoot), (error) => {
                this._rigLoadInFlight = false;
                this._fullLoadInFlight = false;
                this._rigCallbacks.length = 0;
                log.e(`Hand rig instantiation failed: ${error}`);
            }, () => { });
        }
        onRigLoaded(loadedRoot) {
            this._rigLoadInFlight = false;
            const stillWanted = !this._destroyed && (this._meshType === HandMeshType.Full || this._pinRequested);
            if (!stillWanted || this._rigRoot !== undefined) {
                // The request was cancelled (Full → None with no pin request), the component died while
                // loading, or a stray duplicate callback arrived — destroy the late result. It must not
                // become active or fire any readiness event.
                loadedRoot.destroy();
                this._rigCallbacks.length = 0;
                return;
            }
            this._rigRoot = loadedRoot;
            this.bindJoints(loadedRoot);
            // Reparents the rig under the tracked hand's owner, binds joint attachment points, and
            // switches ObjectTracking3D to the rig-driven tracking mode. Existing proximity sensors
            // survive this: Keypoint migrates registered children onto the new attachment points.
            this.hand.initHandVisuals();
            if (this.handType !== "right") {
                this._handMeshPin =
                    (0, SceneObjectUtils_1.findSceneObjectByName)(loadedRoot, "LeftHandMeshPin")?.getComponent("RenderMeshVisual") ?? undefined;
                if (this._handMeshPin === undefined) {
                    log.e("LeftHandMeshPin not found in the left hand rig prefab.");
                }
            }
            const callbacks = this._rigCallbacks;
            this._rigCallbacks = [];
            for (let i = 0; i < callbacks.length; i++) {
                callbacks[i]();
            }
        }
        loadFullMeshPrefab(generation) {
            if (generation !== this._loadGeneration || this._destroyed) {
                return;
            }
            (0, validate_1.validate)(this._rigRoot);
            const prefab = this.handType === "right" ? HandVisual.PREFABS.rightMeshFull : HandVisual.PREFABS.leftMeshFull;
            prefab.instantiateAsync(this._rigRoot, (meshObject) => this.onFullMeshLoaded(meshObject, generation), (error) => {
                this._fullLoadInFlight = false;
                log.e(`Full hand mesh instantiation failed: ${error}`);
            }, () => { });
        }
        onFullMeshLoaded(meshObject, generation) {
            if (generation !== this._loadGeneration || this._destroyed || this._handMeshFull !== undefined) {
                // Superseded, cancelled, or duplicate — destroy the stray instance; it must not become
                // active or fire onReady.
                meshObject.destroy();
                return;
            }
            const meshVisual = meshObject.getComponent("Component.RenderMeshVisual");
            if (meshVisual === null || isNull(meshVisual)) {
                meshObject.destroy();
                this._fullLoadInFlight = false;
                log.e("Full hand mesh prefab has no RenderMeshVisual.");
                return;
            }
            // Fail closed: stay hidden until the visibility state machine enables the mesh below.
            meshObject.enabled = false;
            const rigRoot = this._rigRoot;
            (0, validate_1.validate)(rigRoot);
            const skin = rigRoot.getComponent("Component.Skin");
            if (skin !== null && !isNull(skin)) {
                meshVisual.setSkin(skin);
            }
            else {
                log.e("Hand rig prefab has no Skin component; the Full mesh will not deform.");
            }
            this._handMeshFull = meshVisual;
            // The prefab's serialized material is the bundled hand-occluder default.
            this._defaultFullMaterial = meshVisual.mainMaterial ?? undefined;
            this.applyFullMaterial();
            meshVisual.setRenderOrder(HAND_MESH_RENDER_ORDER);
            this.initFrustumData();
            this.createUpdateEvent();
            this._fullLoadInFlight = false;
            this._isReady = true;
            // Replay the latest tracked/phone-in-hand/visibility state: if the hand became tracked
            // while the mesh was loading, it must be visible now, without waiting for another
            // onHandFound edge.
            this._lastAppliedVisibility = null;
            this.updateVisualsEnabledState();
            this._events.ready.invoke();
        }
        /**
         * Clones the developer override (or the bundled occluder default) onto the Full mesh. The
         * source asset is never assigned directly, so per-hand pass writes (frustum culling) cannot
         * mutate a shared material. The previously applied clone is released by dropping its
         * references (Materials have no script destroy API).
         */
        applyFullMaterial() {
            const meshVisual = this._handMeshFull;
            if (meshVisual === undefined) {
                return;
            }
            const source = this._fullHandMaterial ?? this._defaultFullMaterial;
            if (source === undefined || isNull(source)) {
                log.e("No material available for the Full hand mesh.");
                return;
            }
            const applied = source.clone();
            meshVisual.mainMaterial = applied;
            this._appliedFullMaterial = applied;
            this.configurePassesForAppliedMaterial();
        }
        /** Sets up user-defined frustum culling on the applied clone and re-caches its passes. */
        configurePassesForAppliedMaterial() {
            this.cachedPasses.length = 0;
            const material = this._appliedFullMaterial;
            if (material === undefined || isNull(material)) {
                return;
            }
            const passCount = material.getPassCount();
            for (let i = 0; i < passCount; i++) {
                const pass = material.getPass(i);
                pass.frustumCullMode = FrustumCullMode.UserDefinedAABB;
                pass.frustumCullMin = new vec3(-1, -1, -1);
                pass.frustumCullMax = new vec3(1, 1, 1);
                this.cachedPasses.push(pass);
            }
        }
        unloadFullMesh() {
            // Invalidate any in-flight Full load; a late callback destroys its own result.
            this._loadGeneration++;
            this._fullLoadInFlight = false;
            this._isReady = false;
            this.destroyUpdateEvent();
            this.releaseFullMesh();
            if (this._rigRoot === undefined) {
                return;
            }
            if (this._pinRequested) {
                // The rig stays alive (and driven) for the explicitly requested pin surface. The
                // visibility state machine never disables the wrist while a pin is requested (see
                // updateVisualsEnabledState), so the rig is already in the pin's always-enabled state.
                return;
            }
            // No pin consumer: strict invariant — None unloads the whole visual hierarchy and restores
            // the non-visual tracking behavior.
            this.hand.unbindHandVisualsJoints(this);
            this._rigRoot.destroy();
            this._rigRoot = undefined;
            this._handMeshPin = undefined;
            this.clearJointBindings();
        }
        /** Destroys the instantiated Full mesh object and releases the owned material clone. */
        releaseFullMesh() {
            if (this._handMeshFull !== undefined) {
                const meshObject = this._handMeshFull.sceneObject;
                if (meshObject !== null && !isNull(meshObject)) {
                    meshObject.destroy();
                }
                this._handMeshFull = undefined;
            }
            this._appliedFullMaterial = undefined;
            this._defaultFullMaterial = undefined;
            this.cachedPasses.length = 0;
            this._lastAppliedVisibility = null;
        }
        createUpdateEvent() {
            if (this.handVisualUpdateEvent !== undefined) {
                this.handVisualUpdateEvent.enabled = this.hand.isTracked();
                return;
            }
            const updateDispatcher = LensConfig_1.LensConfig.getInstance().updateDispatcher;
            this.handVisualUpdateEvent = updateDispatcher.createUpdateEvent("HandVisualUpdateEvent");
            this.handVisualUpdateEvent.bind(() => this.onUpdate());
            this.handVisualUpdateEvent.enabled = this.hand.isTracked();
        }
        destroyUpdateEvent() {
            if (this.handVisualUpdateEvent === undefined) {
                return;
            }
            LensConfig_1.LensConfig.getInstance().updateDispatcher.removeEvent(this.handVisualUpdateEvent);
            this.handVisualUpdateEvent = undefined;
        }
        getJointSceneObject(targetSceneObjectName, root) {
            const sceneObject = (0, SceneObjectUtils_1.findSceneObjectByName)(root, targetSceneObjectName);
            if (sceneObject === null) {
                throw new Error(`${targetSceneObjectName} could not be found in children of SceneObject: ${root.name}`);
            }
            return sceneObject;
        }
        bindJoints(root) {
            this.wrist = this.getJointSceneObject("wrist", root);
            this.thumbToWrist = this.getJointSceneObject("wrist_to_thumb", root);
            this.thumbBaseJoint = this.getJointSceneObject("thumb-0", root);
            this.thumbKnuckle = this.getJointSceneObject("thumb-1", root);
            this.thumbMidJoint = this.getJointSceneObject("thumb-2", root);
            this.thumbTip = this.getJointSceneObject("thumb-3", root);
            this.indexToWrist = this.getJointSceneObject("wrist_to_index", root);
            this.indexKnuckle = this.getJointSceneObject("index-0", root);
            this.indexMidJoint = this.getJointSceneObject("index-1", root);
            this.indexUpperJoint = this.getJointSceneObject("index-2", root);
            this.indexTip = this.getJointSceneObject("index-3", root);
            this.middleToWrist = this.getJointSceneObject("wrist_to_mid", root);
            this.middleKnuckle = this.getJointSceneObject("mid-0", root);
            this.middleMidJoint = this.getJointSceneObject("mid-1", root);
            this.middleUpperJoint = this.getJointSceneObject("mid-2", root);
            this.middleTip = this.getJointSceneObject("mid-3", root);
            this.ringToWrist = this.getJointSceneObject("wrist_to_ring", root);
            this.ringKnuckle = this.getJointSceneObject("ring-0", root);
            this.ringMidJoint = this.getJointSceneObject("ring-1", root);
            this.ringUpperJoint = this.getJointSceneObject("ring-2", root);
            this.ringTip = this.getJointSceneObject("ring-3", root);
            this.pinkyToWrist = this.getJointSceneObject("wrist_to_pinky", root);
            this.pinkyKnuckle = this.getJointSceneObject("pinky-0", root);
            this.pinkyMidJoint = this.getJointSceneObject("pinky-1", root);
            this.pinkyUpperJoint = this.getJointSceneObject("pinky-2", root);
            this.pinkyTip = this.getJointSceneObject("pinky-3", root);
        }
        clearJointBindings() {
            this.wrist = undefined;
            this.thumbToWrist = undefined;
            this.thumbBaseJoint = undefined;
            this.thumbKnuckle = undefined;
            this.thumbMidJoint = undefined;
            this.thumbTip = undefined;
            this.indexToWrist = undefined;
            this.indexKnuckle = undefined;
            this.indexMidJoint = undefined;
            this.indexUpperJoint = undefined;
            this.indexTip = undefined;
            this.middleToWrist = undefined;
            this.middleKnuckle = undefined;
            this.middleMidJoint = undefined;
            this.middleUpperJoint = undefined;
            this.middleTip = undefined;
            this.ringToWrist = undefined;
            this.ringKnuckle = undefined;
            this.ringMidJoint = undefined;
            this.ringUpperJoint = undefined;
            this.ringTip = undefined;
            this.pinkyToWrist = undefined;
            this.pinkyKnuckle = undefined;
            this.pinkyMidJoint = undefined;
            this.pinkyUpperJoint = undefined;
            this.pinkyTip = undefined;
        }
        initFrustumData() {
            if (this.frustumCull.handPositions.length === NUM_FRUSTUM_POSITIONS) {
                return;
            }
            this.frustumCull.handPositions = Array.from({ length: NUM_FRUSTUM_POSITIONS }, () => new frustumVec3());
        }
        // ==========================================================================
        // Per-frame update (exists only while the Full mesh is ready)
        // ==========================================================================
        onUpdate() {
            this.updateFrustumCulling();
            this.updateVisualsEnabledState();
        }
        updateVisualsEnabledState() {
            const meshVisual = this._handMeshFull;
            if (meshVisual === undefined) {
                return;
            }
            const isVisible = this._isVisible && this._isHandAvailable && !this._isPhoneInHand;
            if (isVisible === this._lastAppliedVisibility) {
                return;
            }
            this._lastAppliedVisibility = isVisible;
            // Pin contract: IK never hides the pin surface. While a pin is requested, the shared rig
            // (whose root the pin surface lives under) stays enabled and only the visible Full mesh
            // toggles; visibility of pin attachments is owned by the pin consumer.
            const wristVisible = isVisible || this._pinRequested;
            if (this.wrist !== undefined && this.wrist.enabled !== wristVisible) {
                this.wrist.enabled = wristVisible;
            }
            const meshObject = meshVisual.sceneObject;
            if (meshObject.enabled !== isVisible) {
                meshObject.enabled = isVisible;
            }
        }
        updateFrustumCulling() {
            const meshVisual = this._handMeshFull;
            if (meshVisual === undefined || !meshVisual.sceneObject.enabled) {
                return;
            }
            const hand = this.hand;
            const wrist = hand.wrist;
            const frustumCull = this.frustumCull;
            const wristPos = wrist.position;
            const wristPosX = wristPos.x;
            const wristPosY = wristPos.y;
            const wristPosZ = wristPos.z;
            // Derive right/up/forward axes from a single quat read instead of 3 separate
            // vec3 property reads (5 bridge crossings vs 15).
            const wristRot = wrist.rotation;
            const qx = wristRot.x;
            const qy = wristRot.y;
            const qz = wristRot.z;
            const qw = wristRot.w;
            const wristRightX = 1 - 2 * (qy * qy + qz * qz);
            const wristRightY = 2 * (qx * qy + qz * qw);
            const wristRightZ = 2 * (qx * qz - qy * qw);
            const wristUpX = 2 * (qx * qy - qz * qw);
            const wristUpY = 1 - 2 * (qx * qx + qz * qz);
            const wristUpZ = 2 * (qy * qz + qx * qw);
            // Lens Studio forward = -Z axis (right-handed), so negate the rotation matrix Z column
            const wristForwardX = -(2 * (qx * qz + qy * qw));
            const wristForwardY = -(2 * (qy * qz - qx * qw));
            const wristForwardZ = -(1 - 2 * (qx * qx + qy * qy));
            const handPositions = frustumCull.handPositions;
            handPositions[0] = hand.thumbKnuckle.position;
            handPositions[1] = hand.thumbTip.position;
            handPositions[2] = hand.indexKnuckle.position;
            handPositions[3] = hand.indexMidJoint.position;
            handPositions[4] = hand.indexTip.position;
            handPositions[5] = hand.wrist.position;
            handPositions[6] = hand.middleMidJoint.position;
            handPositions[7] = hand.middleTip.position;
            handPositions[8] = hand.ringTip.position;
            handPositions[9] = hand.pinkyKnuckle.position;
            handPositions[10] = hand.pinkyTip.position;
            const localMin = frustumCull.localMin;
            const localMax = frustumCull.localMax;
            const firstPos = handPositions[0];
            const firstRelX = firstPos.x - wristPosX;
            const firstRelY = firstPos.y - wristPosY;
            const firstRelZ = firstPos.z - wristPosZ;
            let minX = firstRelX * wristRightX + firstRelY * wristRightY + firstRelZ * wristRightZ;
            let minY = firstRelX * wristUpX + firstRelY * wristUpY + firstRelZ * wristUpZ;
            let minZ = firstRelX * wristForwardX + firstRelY * wristForwardY + firstRelZ * wristForwardZ;
            let maxX = minX;
            let maxY = minY;
            let maxZ = minZ;
            for (let i = 1; i < NUM_FRUSTUM_POSITIONS; i++) {
                const worldPos = handPositions[i];
                const relX = worldPos.x - wristPosX;
                const relY = worldPos.y - wristPosY;
                const relZ = worldPos.z - wristPosZ;
                const localX = relX * wristRightX + relY * wristRightY + relZ * wristRightZ;
                const localY = relX * wristUpX + relY * wristUpY + relZ * wristUpZ;
                const localZ = relX * wristForwardX + relY * wristForwardY + relZ * wristForwardZ;
                if (localX < minX)
                    minX = localX;
                else if (localX > maxX)
                    maxX = localX;
                if (localY < minY)
                    minY = localY;
                else if (localY > maxY)
                    maxY = localY;
                if (localZ < minZ)
                    minZ = localZ;
                else if (localZ > maxZ)
                    maxZ = localZ;
            }
            localMin.x = minX - FRUSTUM_PADDING;
            localMin.y = minY - FRUSTUM_PADDING;
            localMin.z = minZ - FRUSTUM_PADDING;
            localMax.x = maxX + FRUSTUM_PADDING;
            localMax.y = maxY + FRUSTUM_PADDING;
            localMax.z = maxZ + FRUSTUM_PADDING;
            const frustumCullMin = frustumCull.frustumCullMin;
            const frustumCullMax = frustumCull.frustumCullMax;
            const passes = this.cachedPasses;
            const passCount = passes.length;
            if (frustumCull.isLeftHand) {
                frustumCullMin.setXYZ(localMin.x, -localMax.z, localMin.y);
                frustumCullMax.setXYZ(localMax.x, -localMin.z, localMax.y);
            }
            else {
                frustumCullMin.setXYZ(localMin.x, localMin.y, localMin.z);
                frustumCullMax.setXYZ(localMax.x, localMax.y, localMax.z);
            }
            for (let i = 0; i < passCount; i++) {
                passes[i].frustumCullMin = frustumCullMin;
                passes[i].frustumCullMax = frustumCullMax;
            }
        }
    };
    __setFunctionName(_classThis, "HandVisual");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        HandVisual = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    // Lazy payloads. With `LazyLoading: true` these references are cheap stubs — the prefab
    // contents (rig, meshes, occluder material) deserialize only on the first instantiate call.
    _classThis.PREFABS = {
        leftRig: requireAsset("../../../Prefabs/LeftHandRig.prefab"),
        rightRig: requireAsset("../../../Prefabs/RightHandRig.prefab"),
        leftMeshFull: requireAsset("../../../Prefabs/LeftHandMeshFull.prefab"),
        rightMeshFull: requireAsset("../../../Prefabs/RightHandMeshFull.prefab")
    };
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return HandVisual = _classThis;
})();
exports.HandVisual = HandVisual;
//# sourceMappingURL=HandVisual.js.map