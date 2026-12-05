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
exports.Interactable = exports.TargetingPriority = exports.TargetingVisual = void 0;
var __selfType = requireType("./Interactable");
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
const Interactor_1 = require("../../../Core/Interactor/Interactor");
const Event_1 = require("../../../Utils/Event");
const NativeLogger_1 = require("../../../Utils/NativeLogger");
const TAG = "Interactable";
const log = new NativeLogger_1.default(TAG);
/**
 * TargetingVisual is a bitflag that determines the targeting visual representation.
 */
var TargetingVisual;
(function (TargetingVisual) {
    TargetingVisual[TargetingVisual["None"] = 0] = "None";
    TargetingVisual[TargetingVisual["Cursor"] = 1] = "Cursor";
    TargetingVisual[TargetingVisual["Ray"] = 2] = "Ray";
})(TargetingVisual || (exports.TargetingVisual = TargetingVisual = {}));
/**
 * Determines the targeting priority of an Interactable.
 * Higher-priority interactables are preferred over closer, lower-priority ones
 * during target selection.
 */
var TargetingPriority;
(function (TargetingPriority) {
    TargetingPriority[TargetingPriority["Normal"] = 0] = "Normal";
    TargetingPriority[TargetingPriority["High"] = 1] = "High";
})(TargetingPriority || (exports.TargetingPriority = TargetingPriority = {}));
/**
 * This class represents an interactable object that can respond to various interaction events such as hover, trigger,
 * and drag, providing event handlers for these interactions.
 */
let Interactable = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var Interactable = _classThis = class extends _classSuper {
        __initialize() {
            super.__initialize();
            /**
             * All event emitters live in one container and are created LAZILY: each starts `null` and is allocated on first
             * subscribe by its `onX` getter (`this._events.X ??= new Event()`).
             */
            this._events = {
                onHoverEnter: null,
                onHoverUpdate: null,
                onHoverExit: null,
                onInteractorHoverEnter: null,
                onInteractorHoverExit: null,
                onTriggerStart: null,
                onTriggerUpdate: null,
                onTriggerEnd: null,
                onTriggerEndOutside: null,
                onInteractorTriggerStart: null,
                onInteractorTriggerEnd: null,
                onInteractorTriggerEndOutside: null,
                onDragStart: null,
                onDragUpdate: null,
                onDragEnd: null,
                onTriggerCanceled: null,
                onSecondaryTriggerStart: null,
                onSecondaryTriggerUpdate: null,
                onSecondaryTriggerEnd: null,
                onSecondaryTriggerEndOutside: null,
                onInteractorSecondaryTriggerStart: null,
                onInteractorSecondaryTriggerEnd: null,
                onInteractorSecondaryTriggerEndOutside: null,
                onSecondaryTriggerCanceled: null
            };
            /**
             * Bitflags tracking which interactor input types are currently hovering /
             * triggering / secondary-triggering this Interactable. Used to derive the
             * compound first/last semantics of the hover, trigger, and secondary-trigger
             * events. Inlined from the former InteractableEventHandler.
             */
            this._hoveringInteractor = Interactor_1.InteractorInputType.None;
            this._triggeringInteractor = Interactor_1.InteractorInputType.None;
            this._secondaryTriggeringInteractor = Interactor_1.InteractorInputType.None;
            /**
             * Per-Interactable override for the secondary trigger plane-distance threshold (in cm).
             * This is the maximum distance on the Interactable's plane from the initial hit point
             * that the ray intersection can drift before the hold timer is aborted.
             * When null, the interactor's global threshold is used.
             */
            this.secondaryTriggerPlaneDistanceThreshold = null;
            /**
             * Provides all colliders associated with this Interactable.
             */
            this.colliders = [];
            this.targetingMode = this.targetingMode;
            /** Backing store for {@link targetingMode} once its instance accessor is installed. */
            this._targetingModeValue = 3;
            /**
             * Determines the targeting priority of this Interactable.
             * Higher-priority interactables are preferred over closer, lower-priority ones
             * during target selection. Set programmatically (not exposed in the Inspector).
             */
            this._targetingPriority = TargetingPriority.Normal;
            /**
             * Sets the preferred targeting visual.
             * An enclosing InteractionPlane's value overrides this unless `ignoreInteractionPlane` is set.
             * - 0: None
             * - 1: Cursor (default)
             * - 2: Ray
             */
            this.targetingVisual = this.targetingVisual;
            /** Backing store for {@link targetingVisual} once its instance accessor is installed. */
            this._targetingVisualValue = TargetingVisual.Cursor;
            this.ignoreInteractionPlane = this.ignoreInteractionPlane;
            /** Backing store for {@link ignoreInteractionPlane} once its instance accessor is installed. */
            this._ignoreInteractionPlaneValue = false;
            /**
             * When SpecsInteractionModule is active, enables this Interactable's colliders for Physics
             * raycasts, overlaps, and collision events in addition to interaction queries. The legacy
             * Physics implementation always leaves registered colliders Physics-queryable, so this value is
             * an authored module preference rather than a report of their current Physics participation.
             */
            this.includeCollidersInPhysics = this.includeCollidersInPhysics;
            /**
             * Backing store for {@link includeCollidersInPhysics} once its instance accessor is installed.
             * This option has no effect while IK is using its legacy Physics implementation, where the
             * colliders necessarily remain queryable.
             */
            this._includeCollidersInPhysicsValue = false;
            /**
             * Defines the singular source of truth for feedback + UI + cursor components to poll to check
             * if the Interactable should exhibit sticky behavior during trigger
             * (cursor locks on Interactable, remains in active visual state even after de-hovering).
             */
            this.keepHoverOnTrigger = this.keepHoverOnTrigger;
            /**
             * Enable this to allow the Interactable to instantly be dragged on trigger rather than obeying the Interactor's
             * drag threshold.
             */
            this.enableInstantDrag = this.enableInstantDrag;
            /**
             * A flag that enables scroll interactions when this element is interacted with. When true, interactions with this
             * element can scroll a parent ScrollView that has content extending beyond its visible bounds.
             */
            this.isScrollable = this.isScrollable;
            /**
             * Determines whether this Interactable can be simultaneously controlled by multiple Interactors. When false, only
             * one Interactor type (e.g., left hand or right hand) can interact with this Interactable at a time, and subsequent
             * interaction attempts from different Interactors will be blocked. Set to true to enable interactions from multiple
             * sources simultaneously, such as allowing both hands to manipulate the Interactable at once.
             */
            this.allowMultipleInteractors = this.allowMultipleInteractors;
            this.enablePokeDirectionality = this.enablePokeDirectionality;
            /**
             * Controls from which directions a poke interaction can trigger this Interactable along the X-axis:
             * - Left: Finger must approach from -X direction.
             * - Right: Finger must approach from +X direction.
             * - All: Accepts both directions.
             * - None: Disables X-axis poke detection.
             */
            this.acceptableXDirections = this.acceptableXDirections;
            /**
             * Controls from which directions a poke interaction can trigger this Interactable along the Y-axis:
             * - Top: Finger must approach from +Y direction
             * - Bottom: Finger must approach from -Y direction
             * - All: Accepts both directions
             * - None: Disables Y-axis poke detection
             */
            this.acceptableYDirections = this.acceptableYDirections;
            /**
             * Controls from which directions a poke interaction can trigger this Interactable along the Z-axis:
             * - Front: Finger must approach from +Z direction.
             * - Back: Finger must approach from -Z direction.
             * - All: Accepts both directions.
             * - None: Disables Z-axis poke detection.
             */
            this.acceptableZDirections = this.acceptableZDirections;
            this.useFilteredPinch = this.useFilteredPinch;
            // Runs when the compiled component body is evaluated, which the runtime does even for components that start
            // disabled in the hierarchy (OnAwake does not fire until they are enabled). Serialized inputs are already
            // present on the instance at this point, so the accessors exist for the component's whole lifetime.
            this.installInputAccessors();
        }
        /**
         * Called whenever the interactable enters the hovered state.
         *
         * The `onX` getters lazily create their backing Event on first subscribe via
         * `this._events.X ??= new Event<…>()` — a STATIC (inline-cacheable) property
         * access, not a dynamic key lookup — and store it so the subscribe route and the
         * dispatch route (`this._events.X?.invoke`) share one instance. Dispatch never
         * creates (it only reads the slot), so an Event exists iff something subscribed.
         */
        get onHoverEnter() {
            return (this._events.onHoverEnter ??= new Event_1.default());
        }
        /**
         * Called whenever a new interactor hovers over this interactable.
         */
        get onInteractorHoverEnter() {
            return (this._events.onInteractorHoverEnter ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor remains hovering over this interactable.
         */
        get onHoverUpdate() {
            return (this._events.onHoverUpdate ??= new Event_1.default());
        }
        /**
         *  Called whenever the interactable is no longer hovered.
         */
        get onHoverExit() {
            return (this._events.onHoverExit ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor exits hovering this interactable.
         */
        get onInteractorHoverExit() {
            return (this._events.onInteractorHoverExit ??= new Event_1.default());
        }
        /**
         * Called whenever the interactable enters the triggered state.
         */
        get onTriggerStart() {
            return (this._events.onTriggerStart ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor triggers an interactable.
         */
        get onInteractorTriggerStart() {
            return (this._events.onInteractorTriggerStart ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor continues to trigger an interactable.
         */
        get onTriggerUpdate() {
            return (this._events.onTriggerUpdate ??= new Event_1.default());
        }
        /**
         * Called whenever the interactable exits the triggered state while the interactor is hovering it.
         */
        get onTriggerEnd() {
            return (this._events.onTriggerEnd ??= new Event_1.default());
        }
        /**
         * Called whenever the interactable exits the triggered state while the interactor is not hovering it.
         */
        get onTriggerEndOutside() {
            return (this._events.onTriggerEndOutside ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor is no longer triggering the interactable while the interactor is hovering it.
         */
        get onInteractorTriggerEnd() {
            return (this._events.onInteractorTriggerEnd ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor is no longer triggering the interactable while the interactor is not hovering it.
         */
        get onInteractorTriggerEndOutside() {
            return (this._events.onInteractorTriggerEndOutside ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor is lost and was in a down event with this interactable.
         */
        get onTriggerCanceled() {
            return (this._events.onTriggerCanceled ??= new Event_1.default());
        }
        /**
         * Called when an interactor is in a down event with this interactable and
         * has moved a minimum drag distance.
         */
        get onDragStart() {
            return (this._events.onDragStart ??= new Event_1.default());
        }
        /**
         * Called when an interactor is in a down event with this interactable and
         * is moving.
         */
        get onDragUpdate() {
            return (this._events.onDragUpdate ??= new Event_1.default());
        }
        /**
         * Called when an interactor was in a down event with this interactable and
         * was dragging.
         */
        get onDragEnd() {
            return (this._events.onDragEnd ??= new Event_1.default());
        }
        /**
         * Called whenever the interactable enters the secondary triggered state.
         * This is the gate event for the hold-based secondary trigger: the hold
         * timer only starts if the directly targeted Interactable has a listener
         * for this event. Ancestors still receive the dispatched event, but a
         * listener on an ancestor alone will not arm the timer.
         */
        get onSecondaryTriggerStart() {
            return (this._events.onSecondaryTriggerStart ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor secondary-triggers this interactable.
         */
        get onInteractorSecondaryTriggerStart() {
            return (this._events.onInteractorSecondaryTriggerStart ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor continues to secondary-trigger this interactable.
         */
        get onSecondaryTriggerUpdate() {
            return (this._events.onSecondaryTriggerUpdate ??= new Event_1.default());
        }
        /**
         * Called whenever the interactable exits the secondary triggered state while the interactor is hovering it.
         */
        get onSecondaryTriggerEnd() {
            return (this._events.onSecondaryTriggerEnd ??= new Event_1.default());
        }
        /**
         * Called whenever the interactable exits the secondary triggered state while the interactor is not hovering it.
         */
        get onSecondaryTriggerEndOutside() {
            return (this._events.onSecondaryTriggerEndOutside ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor is no longer secondary-triggering the interactable while hovering it.
         */
        get onInteractorSecondaryTriggerEnd() {
            return (this._events.onInteractorSecondaryTriggerEnd ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor is no longer secondary-triggering the interactable while not hovering it.
         */
        get onInteractorSecondaryTriggerEndOutside() {
            return (this._events.onInteractorSecondaryTriggerEndOutside ??= new Event_1.default());
        }
        /**
         * Called whenever an interactor is lost and was in a secondary trigger event with this interactable.
         */
        get onSecondaryTriggerCanceled() {
            return (this._events.onSecondaryTriggerCanceled ??= new Event_1.default());
        }
        /** @returns the targeting priority of this Interactable (higher wins over closer). */
        get targetingPriority() {
            return this._targetingPriority;
        }
        /** Sets the targeting priority and refreshes this Interactable's runtime registration. */
        set targetingPriority(value) {
            if (this._targetingPriority === value)
                return;
            this._targetingPriority = value;
            InteractionManager_1.InteractionManager.getInstance().notifyInteractableOptionsChanged(this);
        }
        constructor() {
            super();
            /**
             * All event emitters live in one container and are created LAZILY: each starts `null` and is allocated on first
             * subscribe by its `onX` getter (`this._events.X ??= new Event()`).
             */
            this._events = {
                onHoverEnter: null,
                onHoverUpdate: null,
                onHoverExit: null,
                onInteractorHoverEnter: null,
                onInteractorHoverExit: null,
                onTriggerStart: null,
                onTriggerUpdate: null,
                onTriggerEnd: null,
                onTriggerEndOutside: null,
                onInteractorTriggerStart: null,
                onInteractorTriggerEnd: null,
                onInteractorTriggerEndOutside: null,
                onDragStart: null,
                onDragUpdate: null,
                onDragEnd: null,
                onTriggerCanceled: null,
                onSecondaryTriggerStart: null,
                onSecondaryTriggerUpdate: null,
                onSecondaryTriggerEnd: null,
                onSecondaryTriggerEndOutside: null,
                onInteractorSecondaryTriggerStart: null,
                onInteractorSecondaryTriggerEnd: null,
                onInteractorSecondaryTriggerEndOutside: null,
                onSecondaryTriggerCanceled: null
            };
            /**
             * Bitflags tracking which interactor input types are currently hovering /
             * triggering / secondary-triggering this Interactable. Used to derive the
             * compound first/last semantics of the hover, trigger, and secondary-trigger
             * events. Inlined from the former InteractableEventHandler.
             */
            this._hoveringInteractor = Interactor_1.InteractorInputType.None;
            this._triggeringInteractor = Interactor_1.InteractorInputType.None;
            this._secondaryTriggeringInteractor = Interactor_1.InteractorInputType.None;
            /**
             * Per-Interactable override for the secondary trigger plane-distance threshold (in cm).
             * This is the maximum distance on the Interactable's plane from the initial hit point
             * that the ray intersection can drift before the hold timer is aborted.
             * When null, the interactor's global threshold is used.
             */
            this.secondaryTriggerPlaneDistanceThreshold = null;
            /**
             * Provides all colliders associated with this Interactable.
             */
            this.colliders = [];
            this.targetingMode = this.targetingMode;
            /** Backing store for {@link targetingMode} once its instance accessor is installed. */
            this._targetingModeValue = 3;
            /**
             * Determines the targeting priority of this Interactable.
             * Higher-priority interactables are preferred over closer, lower-priority ones
             * during target selection. Set programmatically (not exposed in the Inspector).
             */
            this._targetingPriority = TargetingPriority.Normal;
            /**
             * Sets the preferred targeting visual.
             * An enclosing InteractionPlane's value overrides this unless `ignoreInteractionPlane` is set.
             * - 0: None
             * - 1: Cursor (default)
             * - 2: Ray
             */
            this.targetingVisual = this.targetingVisual;
            /** Backing store for {@link targetingVisual} once its instance accessor is installed. */
            this._targetingVisualValue = TargetingVisual.Cursor;
            this.ignoreInteractionPlane = this.ignoreInteractionPlane;
            /** Backing store for {@link ignoreInteractionPlane} once its instance accessor is installed. */
            this._ignoreInteractionPlaneValue = false;
            /**
             * When SpecsInteractionModule is active, enables this Interactable's colliders for Physics
             * raycasts, overlaps, and collision events in addition to interaction queries. The legacy
             * Physics implementation always leaves registered colliders Physics-queryable, so this value is
             * an authored module preference rather than a report of their current Physics participation.
             */
            this.includeCollidersInPhysics = this.includeCollidersInPhysics;
            /**
             * Backing store for {@link includeCollidersInPhysics} once its instance accessor is installed.
             * This option has no effect while IK is using its legacy Physics implementation, where the
             * colliders necessarily remain queryable.
             */
            this._includeCollidersInPhysicsValue = false;
            /**
             * Defines the singular source of truth for feedback + UI + cursor components to poll to check
             * if the Interactable should exhibit sticky behavior during trigger
             * (cursor locks on Interactable, remains in active visual state even after de-hovering).
             */
            this.keepHoverOnTrigger = this.keepHoverOnTrigger;
            /**
             * Enable this to allow the Interactable to instantly be dragged on trigger rather than obeying the Interactor's
             * drag threshold.
             */
            this.enableInstantDrag = this.enableInstantDrag;
            /**
             * A flag that enables scroll interactions when this element is interacted with. When true, interactions with this
             * element can scroll a parent ScrollView that has content extending beyond its visible bounds.
             */
            this.isScrollable = this.isScrollable;
            /**
             * Determines whether this Interactable can be simultaneously controlled by multiple Interactors. When false, only
             * one Interactor type (e.g., left hand or right hand) can interact with this Interactable at a time, and subsequent
             * interaction attempts from different Interactors will be blocked. Set to true to enable interactions from multiple
             * sources simultaneously, such as allowing both hands to manipulate the Interactable at once.
             */
            this.allowMultipleInteractors = this.allowMultipleInteractors;
            this.enablePokeDirectionality = this.enablePokeDirectionality;
            /**
             * Controls from which directions a poke interaction can trigger this Interactable along the X-axis:
             * - Left: Finger must approach from -X direction.
             * - Right: Finger must approach from +X direction.
             * - All: Accepts both directions.
             * - None: Disables X-axis poke detection.
             */
            this.acceptableXDirections = this.acceptableXDirections;
            /**
             * Controls from which directions a poke interaction can trigger this Interactable along the Y-axis:
             * - Top: Finger must approach from +Y direction
             * - Bottom: Finger must approach from -Y direction
             * - All: Accepts both directions
             * - None: Disables Y-axis poke detection
             */
            this.acceptableYDirections = this.acceptableYDirections;
            /**
             * Controls from which directions a poke interaction can trigger this Interactable along the Z-axis:
             * - Front: Finger must approach from +Z direction.
             * - Back: Finger must approach from -Z direction.
             * - All: Accepts both directions.
             * - None: Disables Z-axis poke detection.
             */
            this.acceptableZDirections = this.acceptableZDirections;
            this.useFilteredPinch = this.useFilteredPinch;
            // Runs when the compiled component body is evaluated, which the runtime does even for components that start
            // disabled in the hierarchy (OnAwake does not fire until they are enabled). Serialized inputs are already
            // present on the instance at this point, so the accessors exist for the component's whole lifetime.
            this.installInputAccessors();
        }
        onAwake() {
            this.createEvent("OnDestroyEvent").bind(() => this.release());
            this.createEvent("OnEnableEvent").bind(() => {
                this.enableColliders(true);
            });
            this.createEvent("OnDisableEvent").bind(() => {
                this.enableColliders(false);
            });
            InteractionManager_1.InteractionManager.getInstance().registerInteractable(this);
        }
        release() {
            InteractionManager_1.InteractionManager.getInstance().deregisterInteractable(this);
        }
        /**
         * Replaces the four serialized targeting inputs (`targetingMode`, `targetingVisual`, `ignoreInteractionPlane`,
         * `includeCollidersInPhysics`) with per-instance accessors whose setters refresh runtime registration.
         *
         * The `@input` fields keep their public names so Lens Studio serializes authored values under keys that survive
         * package updates (renaming the field to a private `_name` drops every user-set value from `.ts.meta` and scene
         * files). The host writes those values as plain data properties before the component body is evaluated; each is
         * copied into its `_<name>Value` backing field here, then `Object.defineProperty` swaps the data property for an
         * accessor. Values assigned later (for example after a runtime `createComponent`) flow through the setters.
         *
         * Cost: 4 `Object.defineProperty` calls per Interactable, once, in the constructor. The getter/setter functions and
         * descriptors are class statics shared by every instance, so no per-instance closures are allocated.
         * Idempotent: a second call reads the captured values back through the accessors and re-installs them.
         */
        installInputAccessors() {
            this._targetingModeValue = this.targetingMode;
            this._targetingVisualValue = this.targetingVisual;
            this._ignoreInteractionPlaneValue = this.ignoreInteractionPlane;
            this._includeCollidersInPhysicsValue = this.includeCollidersInPhysics;
            Object.defineProperty(this, "targetingMode", Interactable.TARGETING_MODE_ACCESSOR);
            Object.defineProperty(this, "targetingVisual", Interactable.TARGETING_VISUAL_ACCESSOR);
            Object.defineProperty(this, "ignoreInteractionPlane", Interactable.IGNORE_INTERACTION_PLANE_ACCESSOR);
            Object.defineProperty(this, "includeCollidersInPhysics", Interactable.INCLUDE_COLLIDERS_IN_PHYSICS_ACCESSOR);
        }
        // Accessor bodies for the instance-installed targeting inputs. They are `static` so a single function object per
        // class serves every instance (module-scope functions cannot reach the private backing fields); `this` is the
        // Interactable the accessor was installed on. Each setter mirrors the former prototype setter: early-out when the
        // value is unchanged, otherwise store and notify the InteractionManager once.
        /** @returns how Interactors can target and interact with this Interactable (bitmask of Direct=1, Indirect=2, Poke=4). */
        static getTargetingMode() {
            return this._targetingModeValue;
        }
        /** Sets the targeting mode and refreshes this Interactable's runtime registration. */
        static setTargetingMode(value) {
            if (this._targetingModeValue === value)
                return;
            this._targetingModeValue = value;
            InteractionManager_1.InteractionManager.getInstance().notifyInteractableOptionsChanged(this);
        }
        /** @returns the preferred targeting visual (None=0, Cursor=1, Ray=2). */
        static getTargetingVisual() {
            return this._targetingVisualValue;
        }
        /** Sets the preferred targeting visual and refreshes this Interactable's runtime registration. */
        static setTargetingVisual(value) {
            if (this._targetingVisualValue === value)
                return;
            this._targetingVisualValue = value;
            InteractionManager_1.InteractionManager.getInstance().notifyInteractableOptionsChanged(this);
        }
        /** @returns whether this Interactable ignores its parent InteractionPlane. */
        static getIgnoreInteractionPlane() {
            return this._ignoreInteractionPlaneValue;
        }
        /** Sets whether this Interactable ignores its parent InteractionPlane and refreshes runtime registration. */
        static setIgnoreInteractionPlane(value) {
            if (this._ignoreInteractionPlaneValue === value)
                return;
            this._ignoreInteractionPlaneValue = value;
            InteractionManager_1.InteractionManager.getInstance().notifyInteractableOptionsChanged(this);
        }
        /** @returns whether this Interactable asks SpecsInteractionModule to keep its colliders in Physics. */
        static getIncludeCollidersInPhysics() {
            return this._includeCollidersInPhysicsValue;
        }
        /** Sets the SpecsInteractionModule Physics-participation preference and refreshes registration. */
        static setIncludeCollidersInPhysics(value) {
            if (this._includeCollidersInPhysicsValue === value)
                return;
            this._includeCollidersInPhysicsValue = value;
            InteractionManager_1.InteractionManager.getInstance().notifyInteractableOptionsChanged(this);
        }
        /**
         * Notifies the interactable that it is entering hover state
         * @param eventArgs - the interactor that is driving the event {@link Interactor}
         */
        hoverEnter(eventArgs) {
            if (this._hoveringInteractor === Interactor_1.InteractorInputType.None) {
                this._events.onHoverEnter?.invoke({ ...eventArgs, interactable: this });
                log.v("InteractionEvent : " + "On Hover Enter Event");
            }
            this._hoveringInteractor |= eventArgs.interactor.inputType;
            this._events.onInteractorHoverEnter?.invoke({ ...eventArgs, interactable: this });
            log.v("InteractionEvent : " + "On Interactor Hover Enter Event");
        }
        /**
         * Notifies the interactable that it is still hovering
         * @param eventArgs - event parameters, with omitted interactable
         */
        hoverUpdate(eventArgs) {
            if (this._hoveringInteractor === Interactor_1.InteractorInputType.None) {
                return;
            }
            this._events.onHoverUpdate?.invoke({ ...eventArgs, interactable: this });
        }
        /**
         * Notifies the interactable that it is exiting hover state
         * @param eventArgs - event parameters, with omitted interactable
         */
        hoverExit(eventArgs) {
            this._hoveringInteractor &= ~eventArgs.interactor.inputType;
            this._events.onInteractorHoverExit?.invoke({ ...eventArgs, interactable: this });
            log.v("InteractionEvent : " + "On Interactor Hover Exit Event");
            if (this._hoveringInteractor === Interactor_1.InteractorInputType.None) {
                this._events.onHoverExit?.invoke({ ...eventArgs, interactable: this });
                log.v("InteractionEvent : " + "On Hover Exit Event");
            }
        }
        /**
         * Notifies the interactable that it is entering trigger state
         * @param eventArgs - event parameters, with omitted interactable
         */
        triggerStart(eventArgs) {
            if (this._triggeringInteractor === Interactor_1.InteractorInputType.None) {
                this._events.onTriggerStart?.invoke({ ...eventArgs, interactable: this });
                log.v("InteractionEvent : " + "On Trigger Start Event");
            }
            this._triggeringInteractor |= eventArgs.interactor.inputType;
            this._events.onInteractorTriggerStart?.invoke({ ...eventArgs, interactable: this });
            log.v("InteractionEvent : " + "On Interactor Trigger Start Event");
        }
        /**
         * Notifies the interactable that it is still in a triggering state
         * @param eventArgs - event parameters, with omitted interactable
         */
        triggerUpdate(eventArgs) {
            this._events.onTriggerUpdate?.invoke({ ...eventArgs, interactable: this });
            this.dragStartOrUpdate(eventArgs);
        }
        /**
         * Notifies the interactable that it is exiting trigger state while the interactor is hovering it
         * @param eventArgs - event parameters, with omitted interactable
         */
        triggerEnd(eventArgs) {
            this._triggeringInteractor &= ~eventArgs.interactor.inputType;
            this._events.onInteractorTriggerEnd?.invoke({ ...eventArgs, interactable: this });
            log.v("InteractionEvent : " + "On Interactor Trigger End Event");
            if (this._triggeringInteractor === Interactor_1.InteractorInputType.None) {
                this._events.onTriggerEnd?.invoke({ ...eventArgs, interactable: this });
                log.v("InteractionEvent : " + "On Trigger End Event");
            }
            this.dragEndInternal(eventArgs);
        }
        /**
         * Notifies the interactable that it is exiting trigger state while the interactor is not hovering it.
         * @param eventArgs - event parameters, with omitted interactable
         */
        triggerEndOutside(eventArgs) {
            this._triggeringInteractor &= ~eventArgs.interactor.inputType;
            this._events.onInteractorTriggerEndOutside?.invoke({ ...eventArgs, interactable: this });
            log.v("InteractionEvent : " + "On Interactor Trigger End Outside Event");
            if (this._triggeringInteractor === Interactor_1.InteractorInputType.None) {
                this._events.onTriggerEndOutside?.invoke({ ...eventArgs, interactable: this });
                log.v("InteractionEvent : " + "On Trigger End Outside Event");
            }
            this.dragEndInternal(eventArgs);
        }
        /**
         * Notifies the interactable that it is a cancelled state with the interactor
         * @param eventArgs - event parameters, with omitted interactable
         */
        triggerCanceled(eventArgs) {
            this._triggeringInteractor &= ~eventArgs.interactor.inputType;
            this._events.onTriggerCanceled?.invoke({ ...eventArgs, interactable: this });
            log.v("InteractionEvent : " + "On Trigger Canceled Event");
            this.dragEndInternal(eventArgs);
        }
        /**
         * Notifies the interactable that it is entering secondary trigger state
         * @param eventArgs - event parameters, with omitted interactable
         */
        secondaryTriggerStart(eventArgs) {
            if (this._secondaryTriggeringInteractor === Interactor_1.InteractorInputType.None) {
                this._events.onSecondaryTriggerStart?.invoke({ ...eventArgs, interactable: this });
                log.v("InteractionEvent : " + "On Secondary Trigger Start Event");
            }
            this._secondaryTriggeringInteractor |= eventArgs.interactor.inputType;
            this._events.onInteractorSecondaryTriggerStart?.invoke({ ...eventArgs, interactable: this });
            log.v("InteractionEvent : " + "On Interactor Secondary Trigger Start Event");
        }
        /**
         * Notifies the interactable that it is still in a secondary triggering state
         * @param eventArgs - event parameters, with omitted interactable
         */
        secondaryTriggerUpdate(eventArgs) {
            this._events.onSecondaryTriggerUpdate?.invoke({ ...eventArgs, interactable: this });
        }
        /**
         * Notifies the interactable that it is exiting secondary trigger state while the interactor is hovering it
         * @param eventArgs - event parameters, with omitted interactable
         */
        secondaryTriggerEnd(eventArgs) {
            this._secondaryTriggeringInteractor &= ~eventArgs.interactor.inputType;
            this._events.onInteractorSecondaryTriggerEnd?.invoke({ ...eventArgs, interactable: this });
            log.v("InteractionEvent : " + "On Interactor Secondary Trigger End Event");
            if (this._secondaryTriggeringInteractor === Interactor_1.InteractorInputType.None) {
                this._events.onSecondaryTriggerEnd?.invoke({ ...eventArgs, interactable: this });
                log.v("InteractionEvent : " + "On Secondary Trigger End Event");
            }
        }
        /**
         * Notifies the interactable that it is exiting secondary trigger state while the interactor is not hovering it
         * @param eventArgs - event parameters, with omitted interactable
         */
        secondaryTriggerEndOutside(eventArgs) {
            this._secondaryTriggeringInteractor &= ~eventArgs.interactor.inputType;
            this._events.onInteractorSecondaryTriggerEndOutside?.invoke({ ...eventArgs, interactable: this });
            log.v("InteractionEvent : " + "On Interactor Secondary Trigger End Outside Event");
            if (this._secondaryTriggeringInteractor === Interactor_1.InteractorInputType.None) {
                this._events.onSecondaryTriggerEndOutside?.invoke({ ...eventArgs, interactable: this });
                log.v("InteractionEvent : " + "On Secondary Trigger End Outside Event");
            }
        }
        /**
         * Notifies the interactable that a secondary trigger was cancelled
         * @param eventArgs - event parameters, with omitted interactable
         */
        secondaryTriggerCanceled(eventArgs) {
            this._secondaryTriggeringInteractor &= ~eventArgs.interactor.inputType;
            this._events.onSecondaryTriggerCanceled?.invoke({ ...eventArgs, interactable: this });
            log.v("InteractionEvent : " + "On Secondary Trigger Canceled Event");
        }
        /**
         * Notifies the interactable that a drag has ended.
         *
         * Note: This public method exists to support the deprecated ScrollArea component,
         * which calls dragEnd directly during scroll event propagation.
         * Consider removing when ScrollArea/ScrollView is deprecated.
         *
         * @param eventArgs - event parameters, with omitted interactable
         */
        dragEnd(eventArgs) {
            const previousDragVector = eventArgs.interactor.previousDragVector;
            if (previousDragVector === null) {
                return;
            }
            this._events.onDragEnd?.invoke({
                ...eventArgs,
                interactable: this,
                dragVector: previousDragVector,
                planecastDragVector: eventArgs.interactor.planecastDragVector
            });
            log.v("InteractionEvent : " + "On Drag End Event");
        }
        /**
         * Interactors that are hovering this interactable
         */
        get hoveringInteractor() {
            return this._hoveringInteractor;
        }
        /**
         * Interactors that are triggering this interactable
         */
        get triggeringInteractor() {
            return this._triggeringInteractor;
        }
        /**
         * Interactors that are secondary-triggering this interactable
         */
        get secondaryTriggeringInteractor() {
            return this._secondaryTriggeringInteractor;
        }
        /**
         * @returns if this Interactable is a descendant of the given Interactable.
         */
        isDescendantOf(interactable) {
            return this.sceneObject.isDescendantOf(interactable.sceneObject);
        }
        enableColliders(enable) {
            // `colliders` is a public field populated by external sources (editor @input wiring,
            // UIKit Element subclasses, and IK's own InteractionManager auto-discovery). Any of
            // those can leave a stale entry when its collider's SceneObject is destroyed without
            // unwiring. Guard at this iteration boundary to match the pattern UIKit's own
            // Element.disableManagedComponents uses, and to keep enable/disable cascades robust
            // when an external caller's lifecycle gets ahead of ours.
            for (let i = 0; i < this.colliders.length; i++) {
                const collider = this.colliders[i];
                if (collider && !isNull(collider)) {
                    collider.enabled = enable;
                }
            }
        }
        /**
         * Derives a drag-start or drag-update from a trigger update: the first frame
         * with a current drag vector and no previous one is a start; thereafter it is
         * an update. The drag events augment the payload with `planecastDragVector`,
         * building a fresh `{...eventArgs, interactable: this, ...}` object (the same
         * per-emission copy firewall the non-drag events use).
         */
        dragStartOrUpdate(eventArgs) {
            const currentDrag = eventArgs.interactor.currentDragVector;
            if (currentDrag === null) {
                return;
            }
            if (eventArgs.interactor.previousDragVector === null) {
                this._events.onDragStart?.invoke({
                    ...eventArgs,
                    interactable: this,
                    dragVector: currentDrag,
                    planecastDragVector: eventArgs.interactor.planecastDragVector
                });
                log.v("InteractionEvent : " + "On Drag Start Event");
            }
            else {
                this._events.onDragUpdate?.invoke({
                    ...eventArgs,
                    interactable: this,
                    dragVector: currentDrag,
                    planecastDragVector: eventArgs.interactor.planecastDragVector
                });
            }
        }
        /**
         * Derives a drag-end from a trigger end / end-outside / canceled: fires only
         * if the interactor was dragging (had a previous drag vector). A single spread
         * already includes `planecastDragVector`, matching the public `dragEnd`.
         * Named distinctly from the public `dragEnd` (which ScrollArea calls) since both
         * now live on Interactable.
         */
        dragEndInternal(eventArgs) {
            const previousDrag = eventArgs.interactor.previousDragVector;
            if (previousDrag === null) {
                return;
            }
            this._events.onDragEnd?.invoke({
                ...eventArgs,
                interactable: this,
                dragVector: previousDrag,
                planecastDragVector: eventArgs.interactor.planecastDragVector
            });
            log.v("InteractionEvent : " + "On Drag End Event");
        }
    };
    __setFunctionName(_classThis, "Interactable");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Interactable = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    // Shared descriptors: `configurable` so a later install (or test) can redefine; `enumerable` to match the data
    // property each one replaces.
    _classThis.TARGETING_MODE_ACCESSOR = {
        get: Interactable.getTargetingMode,
        set: Interactable.setTargetingMode,
        enumerable: true,
        configurable: true
    };
    _classThis.TARGETING_VISUAL_ACCESSOR = {
        get: Interactable.getTargetingVisual,
        set: Interactable.setTargetingVisual,
        enumerable: true,
        configurable: true
    };
    _classThis.IGNORE_INTERACTION_PLANE_ACCESSOR = {
        get: Interactable.getIgnoreInteractionPlane,
        set: Interactable.setIgnoreInteractionPlane,
        enumerable: true,
        configurable: true
    };
    _classThis.INCLUDE_COLLIDERS_IN_PHYSICS_ACCESSOR = {
        get: Interactable.getIncludeCollidersInPhysics,
        set: Interactable.setIncludeCollidersInPhysics,
        enumerable: true,
        configurable: true
    };
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Interactable = _classThis;
})();
exports.Interactable = Interactable;
//# sourceMappingURL=Interactable.js.map