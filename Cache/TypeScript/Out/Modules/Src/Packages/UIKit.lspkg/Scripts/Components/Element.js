"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Element = exports.StateName = void 0;
const Interactable_1 = require("InteractionKit.lspkg/Components/Interaction/Interactable/Interactable");
const HandInteractor_1 = require("InteractionKit.lspkg/Core/HandInteractor/HandInteractor");
const Interactor_1 = require("InteractionKit.lspkg/Core/Interactor/Interactor");
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const ReplayEvent_1 = require("InteractionKit.lspkg/Utils/ReplayEvent");
const InteractableStateMachine_1 = require("../Utility/InteractableStateMachine");
const UIKitAudioPlayer_1 = require("../Utility/UIKitAudioPlayer");
const UIKitUtilities_1 = require("../Utility/UIKitUtilities");
const UIKitBrands_1 = require("./Layout2D/UIKitBrands");
// Side-effect import: register UIKit's Layout2D handlers on the shared
// ItemHandlerRegistry. Element is the canonical UIKit base class, so every
// UIKit-derived component pulls this in transitively. See UIKitBootstrap.ts.
require("../UIKitBootstrap");
const log = new NativeLogger_1.default("Element");
const TRIGGER_END_AUDIO_TRACK = requireAsset("../../Audio/TriggerEndAudioTrack.wav");
const TRIGGER_END_AUDIO_VOLUME = 1;
const ENLARGE_COLLIDER_MULTIPLIER = 3;
var StateName;
(function (StateName) {
    StateName["default"] = "default";
    StateName["hovered"] = "hovered";
    StateName["triggered"] = "triggered";
    StateName["error"] = "error";
    StateName["errorHovered"] = "errorHovered";
    StateName["inactive"] = "inactive";
    StateName["toggledDefault"] = "toggledDefault";
    StateName["toggledHovered"] = "toggledHovered";
    StateName["toggledTriggered"] = "toggledTriggered";
})(StateName || (exports.StateName = StateName = {}));
/**
 * Abstract class representing an element in UIKit.
 *
 * @abstract
 */
// Bits of Element._input.
const PRESS_IN_FLIGHT = 1;
const HOVER_IN_FLIGHT = 2;
const DRAG_IN_FLIGHT = 4;
// The press in flight was dropped by pausing input, so it ends as a cancel even once resumed.
const PRESS_DROPPED = 8;
const INPUT_PAUSED = 16;
// The targeting mode a paused element's Interactable had, put back when it resumes. Kept off the
// element, which sits close to the engine's own-property limit.
const targetingModesBeforePause = new WeakMap();
class Element extends BaseScriptComponent {
    constructor() {
        super();
        /**
         * Type brand consumed by the Layout2D `ElementHandler` finder. Inherited
         * unchanged by every Element subclass so they all resolve to the same
         * handler without redeclaring. See `Layout2D/UIKitBrands.ts`.
         */
        this.__uikitBrand = UIKitBrands_1.UIKitBrands.Element;
        // Having this here is a hack for re-ordering the inputs in the inspector
        // TODO: Move it to VisualElement once we have a way to re-order the inputs in the inspector
        this._renderOrder = this._renderOrder;
        this._size = this._size;
        this._inactive = this._inactive;
        this._playAudio = this._playAudio;
        this._transform = this.sceneObject.getTransform();
        this.initialPosition = vec3.zero();
        this.initialScale = vec3.one();
        this.currentPosition = this.initialPosition;
        this.currentScale = this.initialScale;
        this._colliderFitElement = true;
        this._colliderSize = vec3.one();
        this._colliderCenter = vec3.zero();
        this.managedSceneObjects = new Set();
        this.managedComponents = [];
        this.stateName = StateName.default;
        this._initialized = false;
        this._hasError = false;
        this._triggerEndAudioTrack = TRIGGER_END_AUDIO_TRACK;
        this._triggerEndAudioVolume = TRIGGER_END_AUDIO_VOLUME;
        /**
         * Indicates whether the element is currently being dragged.
         * This property is used to track the drag state of the element.
         */
        this._isDragged = false;
        // What this element has reported and not yet ended: PRESS_IN_FLIGHT from onTriggerDown until the
        // one end event (onTriggerUp, onTriggerEndOutside or onTriggerCanceled) that pairs with it, and
        // HOVER_IN_FLIGHT from onHoverEnter until its onHoverExit, and DRAG_IN_FLIGHT from
        // onInteractableDragStart until its onInteractableDragEnd. Also INPUT_PAUSED while inputPaused,
        // and PRESS_DROPPED on a press that pausing dropped. One field for all: subclasses such as Button
        // sit close to the engine's own-property limit.
        this._input = 0;
        // Backing events grouped into one own-property (was 7 separate fields). Public access is via
        // the lazy getters below; internal dispatch uses these directly (e.g. this._events.sizeChanged.invoke()).
        this._events = {
            initialized: new ReplayEvent_1.default(),
            stateChanged: new ReplayEvent_1.default(),
            hoverEnter: new Event_1.default(),
            hoverExit: new Event_1.default(),
            triggerDown: new Event_1.default(),
            triggerUp: new Event_1.default(),
            triggerEndOutside: new Event_1.default(),
            triggerCanceled: new Event_1.default(),
            sizeChanged: new Event_1.default()
        };
        // Interactable listener unsubscribes. Bound at registration (setUpInteractableListeners) and
        // torn down by draining these arrays. Replaces eager `.bind(this)` handler fields and lets
        // subclasses toggle drag listeners without disturbing hover/trigger/toggle subscriptions.
        this.interactableStateUnsubs = [];
        this.interactableHoverUnsubs = [];
        this.interactableTriggerUnsubs = [];
        this.interactableDraggableUnsubs = [];
    }
    __initialize() {
        super.__initialize();
        /**
         * Type brand consumed by the Layout2D `ElementHandler` finder. Inherited
         * unchanged by every Element subclass so they all resolve to the same
         * handler without redeclaring. See `Layout2D/UIKitBrands.ts`.
         */
        this.__uikitBrand = UIKitBrands_1.UIKitBrands.Element;
        // Having this here is a hack for re-ordering the inputs in the inspector
        // TODO: Move it to VisualElement once we have a way to re-order the inputs in the inspector
        this._renderOrder = this._renderOrder;
        this._size = this._size;
        this._inactive = this._inactive;
        this._playAudio = this._playAudio;
        this._transform = this.sceneObject.getTransform();
        this.initialPosition = vec3.zero();
        this.initialScale = vec3.one();
        this.currentPosition = this.initialPosition;
        this.currentScale = this.initialScale;
        this._colliderFitElement = true;
        this._colliderSize = vec3.one();
        this._colliderCenter = vec3.zero();
        this.managedSceneObjects = new Set();
        this.managedComponents = [];
        this.stateName = StateName.default;
        this._initialized = false;
        this._hasError = false;
        this._triggerEndAudioTrack = TRIGGER_END_AUDIO_TRACK;
        this._triggerEndAudioVolume = TRIGGER_END_AUDIO_VOLUME;
        /**
         * Indicates whether the element is currently being dragged.
         * This property is used to track the drag state of the element.
         */
        this._isDragged = false;
        // What this element has reported and not yet ended: PRESS_IN_FLIGHT from onTriggerDown until the
        // one end event (onTriggerUp, onTriggerEndOutside or onTriggerCanceled) that pairs with it, and
        // HOVER_IN_FLIGHT from onHoverEnter until its onHoverExit, and DRAG_IN_FLIGHT from
        // onInteractableDragStart until its onInteractableDragEnd. Also INPUT_PAUSED while inputPaused,
        // and PRESS_DROPPED on a press that pausing dropped. One field for all: subclasses such as Button
        // sit close to the engine's own-property limit.
        this._input = 0;
        // Backing events grouped into one own-property (was 7 separate fields). Public access is via
        // the lazy getters below; internal dispatch uses these directly (e.g. this._events.sizeChanged.invoke()).
        this._events = {
            initialized: new ReplayEvent_1.default(),
            stateChanged: new ReplayEvent_1.default(),
            hoverEnter: new Event_1.default(),
            hoverExit: new Event_1.default(),
            triggerDown: new Event_1.default(),
            triggerUp: new Event_1.default(),
            triggerEndOutside: new Event_1.default(),
            triggerCanceled: new Event_1.default(),
            sizeChanged: new Event_1.default()
        };
        // Interactable listener unsubscribes. Bound at registration (setUpInteractableListeners) and
        // torn down by draining these arrays. Replaces eager `.bind(this)` handler fields and lets
        // subclasses toggle drag listeners without disturbing hover/trigger/toggle subscriptions.
        this.interactableStateUnsubs = [];
        this.interactableHoverUnsubs = [];
        this.interactableTriggerUnsubs = [];
        this.interactableDraggableUnsubs = [];
    }
    /**
     * A public API event that is triggered when the element is initialized.
     */
    get onInitialized() {
        return (this._onInitialized ??= this._events.initialized.publicApi());
    }
    /**
     * An event that is triggered whenever the state of the element changes.
     */
    get onStateChanged() {
        return (this._onStateChanged ??= this._events.stateChanged.publicApi());
    }
    /**
     * An event that is triggered when a hover interaction starts on the element.
     */
    get onHoverEnter() {
        return (this._onHoverEnter ??= this._events.hoverEnter.publicApi());
    }
    /**
     * An event that is triggered when a hover interaction ends on the element.
     */
    get onHoverExit() {
        return (this._onHoverExit ??= this._events.hoverExit.publicApi());
    }
    /**
     * An event that is triggered when a trigger interaction starts on the element.
     */
    get onTriggerDown() {
        return (this._onTriggerDown ??= this._events.triggerDown.publicApi());
    }
    /**
     * An event that is triggered when a trigger interaction ends on the element. Only ends a press
     * that onTriggerDown reported and nothing else ended; see onTriggerEndOutside.
     */
    get onTriggerUp() {
        return (this._onTriggerUp ??= this._events.triggerUp.publicApi());
    }
    /**
     * An event that is triggered when a press ends with the interactor off the element, e.g. a pinch
     * released after the ray left it.
     *
     * A press that onTriggerDown reported ends with one of onTriggerUp, onTriggerEndOutside or
     * onTriggerCanceled, never more than one, and none of them fires without an onTriggerDown first.
     * This one still fires if the element became inactive during the press.
     */
    get onTriggerEndOutside() {
        return (this._onTriggerEndOutside ??= this._events.triggerEndOutside.publicApi());
    }
    /**
     * An event that is triggered when a press ends without a release, e.g. a parent ScrollWindow took
     * the gesture over, the hand was lost, or the element was disabled or made inactive mid-press. A
     * release that arrives while the element is inactive also ends the press here, since onTriggerUp
     * does not fire for an inactive element.
     *
     * Fires once per press, only after onTriggerDown, and only when the last interactor holding the
     * element lets go: losing one of two hands does not end the press.
     */
    get onTriggerCanceled() {
        return (this._onTriggerCanceled ??= this._events.triggerCanceled.publicApi());
    }
    /**
     * An event that is triggered when the size of the element changes.
     */
    get onSizeChanged() {
        return (this._onSizeChanged ??= this._events.sizeChanged.publicApi());
    }
    /**
     * Gets the layout width in local space centimeters.
     * @returns The current width of the element.
     */
    get width() {
        return this._size.x;
    }
    /**
     * Sets the layout width in local space centimeters.
     * @param value - The new width value.
     */
    set width(value) {
        this.size = new vec3(value, this._size.y, this._size.z);
    }
    /**
     * Gets the layout height in local space centimeters.
     * @returns The current height of the element.
     */
    get height() {
        return this._size.y;
    }
    /**
     * Sets the layout height in local space centimeters.
     * @param value - The new height value.
     */
    set height(value) {
        this.size = new vec3(this._size.x, value, this._size.z);
    }
    /**
     * Gets the layout depth in local space centimeters.
     * @returns The current depth of the element.
     */
    get depth() {
        return this._size.z;
    }
    /**
     * Sets the layout depth in local space centimeters.
     * @param value - The new depth value.
     */
    set depth(value) {
        this.size = new vec3(this._size.x, this._size.y, value);
    }
    /**
     * Gets the layout size as a vec3.
     * @returns The layout size with width, height, and depth.
     */
    get layoutSize() {
        return this._size;
    }
    /**
     * Gets the transform associated with this element.
     *
     * @returns {Transform} The transform of the element.
     */
    get transform() {
        return this._transform;
    }
    /**
     * Gets the children of the element that are not managed by the element.
     *
     * @returns {SceneObject[]} The children of the element that are not managed by the element.
     */
    get contentChildren() {
        return this.sceneObject.children.filter((child) => !this.managedSceneObjects.has(child));
    }
    /**
     * Gets the number of children of the element that are not managed by the element.
     *
     * @returns {number} The number of children of the element that are not managed by the element.
     */
    get contentChildrenCount() {
        let managedChildrenCount = 0;
        this.managedSceneObjects.forEach((child) => {
            if (child.getParent() === this.sceneObject) {
                managedChildrenCount++;
            }
        });
        return this.sceneObject.children.length - managedChildrenCount;
    }
    /**
     * Register an externally-managed SceneObject so it is excluded from
     * contentChildren and destroyed on release().
     */
    registerManagedChild(sceneObject) {
        this.managedSceneObjects.add(sceneObject);
    }
    /**
     * Gets the ColliderComponent instance associated with this element.
     * The collider is used for detecting interactions or collisions with the element.
     *
     * @returns {ColliderComponent} The collider instance.
     */
    get collider() {
        return this._collider;
    }
    /**
     * Gets whether the collider automatically fits the element's size.
     *
     * @returns {boolean} True if the collider fits the element, false if using custom size/position.
     */
    get colliderFitElement() {
        return this._colliderFitElement;
    }
    /**
     * Sets whether the collider should automatically fit the element's size.
     *
     * @param colliderFitElement - True to make the collider fit the element, false to use custom size/position.
     */
    set colliderFitElement(colliderFitElement) {
        this._colliderFitElement = colliderFitElement;
        if (this._initialized) {
            if (this._colliderFitElement) {
                const delta = this.deltaPosition.div(this.deltaScale);
                this.colliderShape.size = this._size.add(delta);
                this.colliderTransform.setLocalPosition(vec3.zero());
            }
            else {
                this.colliderShape.size = this._colliderSize;
                this.colliderTransform.setLocalPosition(this._colliderCenter);
            }
            this._collider.shape = this.colliderShape;
        }
    }
    /**
     * Gets the custom size of the collider.
     * This size is only used when colliderFitElement is false.
     *
     * @returns {vec3} The custom collider size in local space coordinates.
     */
    get colliderSize() {
        return this._colliderSize;
    }
    /**
     * Sets the custom size of the collider.
     * This size is only applied when colliderFitElement is false.
     *
     * @param size - The custom collider size in local space coordinates.
     */
    set colliderSize(size) {
        this._colliderSize.x = size.x;
        this._colliderSize.y = size.y;
        this._colliderSize.z = size.z;
        if (this._initialized) {
            if (!this._colliderFitElement) {
                this.colliderShape.size = this._colliderSize;
                this._collider.shape = this.colliderShape;
            }
        }
    }
    /**
     * Gets the custom center position of the collider.
     * This position is only used when colliderFitElement is false.
     *
     * @returns {vec3} The custom collider center position in local space coordinates.
     */
    get colliderCenter() {
        return this._colliderCenter;
    }
    /**
     * Sets the custom center position of the collider.
     * This position is only applied when colliderFitElement is false.
     *
     * @param center - The custom collider center position in local space coordinates.
     */
    set colliderCenter(center) {
        this._colliderCenter = center;
        if (this._initialized) {
            if (!this._colliderFitElement) {
                this.colliderTransform.setLocalPosition(this._colliderCenter);
            }
        }
    }
    /**
     * Gets the interactable property of the element.
     *
     * @returns {Interactable} The current interactable instance associated with this element.
     */
    get interactable() {
        return this._interactable;
    }
    /**
     * Indicates whether the element has been initialized.
     *
     * @returns {boolean} `true` if the element is initialized, otherwise `false`.
     */
    get initialized() {
        return this._initialized;
    }
    /**
     * Gets whether TriggerEnd audio playback is enabled.
     *
     * @returns {boolean} `true` if TriggerEnd audio plays on trigger up; otherwise, `false`.
     */
    get playAudio() {
        return this._playAudio;
    }
    /**
     * Sets whether TriggerEnd audio plays on trigger up.
     *
     * @param playAudio - A boolean indicating whether audio should be played.
     */
    set playAudio(playAudio) {
        if (playAudio === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._playAudio, playAudio)) {
            return;
        }
        this._playAudio = playAudio;
    }
    /**
     * Gets the audio track to be played at the end of a trigger event.
     *
     * @returns {AudioTrackAsset} The audio track asset associated with the trigger end event.
     */
    get triggerEndAudioTrack() {
        return this._triggerEndAudioTrack;
    }
    /**
     * Sets the audio track to be played at the end of a trigger event.
     *
     * @param audioTrack - The audio track asset to be assigned.
     */
    set triggerEndAudioTrack(audioTrack) {
        if (audioTrack === undefined) {
            return;
        }
        this._triggerEndAudioTrack = audioTrack;
    }
    /**
     * Gets the volume level for the trigger end audio.
     *
     * @returns {number} The volume level for the trigger end audio.
     */
    get triggerEndAudioVolume() {
        return this._triggerEndAudioVolume;
    }
    /**
     * Sets the volume level for the trigger end audio.
     *
     * @param volume - The desired volume level as a number.
     */
    set triggerEndAudioVolume(volume) {
        if (volume === undefined) {
            return;
        }
        this._triggerEndAudioVolume = volume;
    }
    /**
     * @returns is inactive or not
     */
    get inactive() {
        return this._inactive;
    }
    /**
     * @param inactive set is inactive or is not inactive
     */
    set inactive(inactive) {
        if (inactive === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._inactive, inactive)) {
            return;
        }
        this._inactive = inactive;
        if (this._initialized) {
            if (this._inactive) {
                // Drop any press in flight first. The state machine never sees IK's cancel for the
                // Interactable disabled below, so it would stay triggered.
                if (this._interactableStateMachine) {
                    this._interactableStateMachine.handleOwnerInactive();
                }
                this.setState(StateName.inactive);
            }
            for (const { component, disabledWhenInactive } of this.managedComponents) {
                if (disabledWhenInactive && !isNull(component) && component) {
                    component.enabled = !this._inactive;
                }
            }
            // After the loop: resuming a press needs the Interactable enabled again.
            if (!this._inactive && !this.resumePress()) {
                if (this.stateName === StateName.inactive) {
                    this.stateName = this.activeRestingState;
                }
                this.setState(this.stateName);
            }
        }
    }
    /**
     * Whether the element's input is paused: it takes no hover, press or drag, and unlike
     * {@link inactive} it keeps its look. For moments a control must not take input, such as while
     * its panel moves or a command it started runs.
     *
     * Pausing drops a hover or press in flight. The press still ends with onTriggerEndOutside or
     * onTriggerCanceled, never onTriggerUp, even if input resumes before the release. A drag stops
     * where it is and keeps that value. It holds through the element or an ancestor being disabled
     * and enabled again, which turning the collider off does not.
     *
     * @returns Whether input is paused.
     */
    get inputPaused() {
        return (this._input & INPUT_PAUSED) !== 0;
    }
    /**
     * @param paused - Whether to pause the element's input. Safe before initialize.
     */
    set inputPaused(paused) {
        if (paused === undefined || paused === this.inputPaused) {
            return;
        }
        if (paused) {
            this._input |= INPUT_PAUSED;
        }
        else {
            this._input &= ~INPUT_PAUSED;
        }
        if (this._initialized) {
            this.applyInputPaused();
        }
    }
    // Pauses through the Interactable's targeting mode, which nothing rewrites after initialize. The
    // collider is no gate: Element's and IK's enable paths, Frame's button handler and ScrollWindow's
    // child pass all turn it back on. IK still sends the hover exit for an untargetable Interactable.
    applyInputPaused() {
        const interactable = this._interactable;
        const stateMachine = this._interactableStateMachine;
        if (this.inputPaused) {
            targetingModesBeforePause.set(interactable, interactable.targetingMode);
            interactable.targetingMode = Interactor_1.TargetingMode.None;
            if ((this._input & PRESS_IN_FLIGHT) !== 0) {
                this._input |= PRESS_DROPPED;
            }
            // Repaints the resting look, keeping a toggle. IK keeps a pinch on its target until the
            // release, so the machine then ignores the rest of the press.
            stateMachine.inputPaused = true;
            stateMachine.handleOwnerDisabled();
        }
        else {
            // A mode someone else wrote while paused is left alone.
            if (interactable.targetingMode === Interactor_1.TargetingMode.None) {
                interactable.targetingMode = targetingModesBeforePause.get(interactable) ?? Interactor_1.TargetingMode.All;
            }
            targetingModesBeforePause.delete(interactable);
            stateMachine.inputPaused = false;
        }
    }
    /**
     * The state painted when the element stops being inactive and no press is in flight.
     * BaseButton returns toggledDefault while it is on.
     */
    get activeRestingState() {
        return StateName.default;
    }
    /**
     * @returns current size
     */
    get size() {
        return this._size;
    }
    /**
     * Sets current size. Stores by copy via `copyFrom`, so callers may reuse
     * the same vec3 reference across multiple setters (e.g. when sizing two
     * sibling Elements with one local). External mutation of the passed vec3
     * after the call does not alias this Element's `_size`.
     *
     * @param size set current size
     */
    set size(size) {
        if (size === undefined) {
            return;
        }
        if ((0, UIKitUtilities_1.isEqual)(this._size, size)) {
            return;
        }
        this._size.copyFrom(size);
        if (this._initialized) {
            if (this._colliderFitElement) {
                const delta = this.deltaPosition.div(this.deltaScale);
                this.colliderShape.size = this._size.add(delta);
                this._collider.shape = this.colliderShape;
            }
            this._events.sizeChanged.invoke(this._size);
        }
    }
    /**
     * Determines whether the element is draggable.
     *
     * @returns {boolean} Always returns `false`, indicating that the element is not draggable.
     */
    get isDraggable() {
        return false;
    }
    get shouldEnableInstantDrag() {
        return this.isDraggable;
    }
    /**
     * Initializes the element and its associated components. This method ensures that
     * the element is set up properly, including its collider, interactable state, size,
     * and event listeners.
     *
     * Subclass overrides must stop their own initialization when this returns
     * `false`; that means an earlier call already initialized the hierarchy.
     *
     * @returns `true` when initialization ran, or `false` when already initialized.
     */
    initialize() {
        if (this._initialized) {
            return false;
        }
        this.colliderObject = global.scene.createSceneObject("Collider");
        this.managedSceneObjects.add(this.colliderObject);
        this.colliderObject.setParent(this.sceneObject);
        this.colliderTransform = this.colliderObject.getTransform();
        this._collider = this.colliderObject.createComponent("ColliderComponent");
        this.collider.fitVisual = false;
        this.colliderShape = Shape.createBoxShape();
        if (this._colliderFitElement) {
            const delta = this.deltaPosition.div(this.deltaScale);
            this.colliderShape.size = this._size.add(delta);
            this.colliderTransform.setLocalPosition(vec3.zero());
        }
        else {
            this.colliderShape.size = this._colliderSize;
            this.colliderTransform.setLocalPosition(this._colliderCenter);
        }
        this._collider.shape = this.colliderShape;
        this._collider.enabled = !this._inactive;
        this.addInteractionComponent(this._collider);
        this._interactable =
            this.sceneObject.getComponent(Interactable_1.Interactable.getTypeName()) ||
                this.sceneObject.createComponent(Interactable_1.Interactable.getTypeName());
        this._interactable.targetingMode = Interactor_1.TargetingMode.All;
        this._interactable.enableInstantDrag = this.shouldEnableInstantDrag;
        this.addInteractionComponent(this._interactable);
        this._interactableStateMachine = new InteractableStateMachine_1.InteractableStateMachine(this._interactable, this.sceneObject);
        this._interactableStateMachine.initialize();
        this._interactableStateMachine.isDraggable = this.isDraggable;
        if (this.inputPaused) {
            this.applyInputPaused();
        }
        this._interactable.enabled = !this._inactive;
        this.setUpInteractableListeners();
        this.beforeInitialized();
        this._initialized = true;
        if (this._inactive) {
            // A pre-init inactive was only recorded; clear the flag so the setter's
            // equality guard does not no-op the deferred state application.
            this._inactive = false;
            this.inactive = true;
        }
        else {
            this.setState(this.stateName);
        }
        this._events.initialized.invoke();
        return true;
    }
    setUpEventCallbacks() { }
    /**
     * Performs subclass-specific pre-initialization work after interaction setup
     * completes and before the initial state is applied. This includes event
     * callback registration. `initialized` is still false while this hook runs.
     */
    beforeInitialized() {
        this.setUpEventCallbacks();
    }
    update() { }
    release() {
        this.removeInteractableListeners();
        if (this._interactableStateMachine) {
            this._interactableStateMachine.teardown();
        }
        for (const { component } of this.managedComponents) {
            if (!isNull(component) && component) {
                component.destroy();
            }
        }
        this.managedComponents = [];
        this.managedSceneObjects.forEach((sceneObject) => {
            if (!isNull(sceneObject) && sceneObject) {
                sceneObject.destroy();
            }
        });
        this.managedSceneObjects.clear();
    }
    setState(stateName) {
        this.stateName = stateName;
        this._events.stateChanged.invoke(stateName);
    }
    get isToggle() {
        return false;
    }
    get deltaPosition() {
        return this.currentPosition.sub(this.initialPosition);
    }
    get deltaScale() {
        return this.currentScale.div(this.initialScale);
    }
    setUpInteractableListeners() {
        if (this._interactableStateMachine) {
            this._interactableStateMachine.isToggle = this.isToggle;
            this.setUpInteractableStateListeners();
            this.setUpInteractableHoverListeners();
            this.setUpInteractableTriggerListeners();
            this.syncInteractableDraggableState();
        }
    }
    removeInteractableListeners() {
        this.drainInteractableUnsubscribes(this.interactableStateUnsubs);
        this.drainInteractableUnsubscribes(this.interactableHoverUnsubs);
        this.drainInteractableUnsubscribes(this.interactableTriggerUnsubs);
        this.removeInteractableDraggableListeners();
    }
    setUpInteractableStateListeners() {
        if (!this._interactableStateMachine || this.interactableStateUnsubs.length > 0) {
            return;
        }
        const u = this.interactableStateUnsubs;
        u.push(this._interactableStateMachine.onDefault.add(this.gatedOnInactive((e) => this.onInteractableDefault(e))));
        u.push(this._interactableStateMachine.onHovered.add(this.gatedOnInactive((e) => this.onInteractableHovered(e))));
        u.push(this._interactableStateMachine.onTriggered.add(this.gatedOnInactive((e) => this.onInteractableTriggered(e))));
        u.push(this._interactableStateMachine.onToggledDefault.add(this.gatedOnInactive((e) => this.onInteractableToggledDefault(e))));
        u.push(this._interactableStateMachine.onToggledHovered.add(this.gatedOnInactive((e) => this.onInteractableToggledHovered(e))));
        u.push(this._interactableStateMachine.onToggledTriggered.add(this.gatedOnInactive((e) => this.onInteractableToggledTriggered(e))));
    }
    setUpInteractableHoverListeners() {
        if (!this._interactable || this.interactableHoverUnsubs.length > 0) {
            return;
        }
        const u = this.interactableHoverUnsubs;
        u.push(this.interactable.onHoverEnter.add(this.gatedOnInput((e) => this.onHoverEnterHandler(e))));
        // Not gated, like the press's end events: going inactive while hovered disables the Interactable,
        // and IK's HoverExit for it arrives after the flag is set. A reported enter still gets its exit.
        u.push(this.interactable.onHoverExit.add((e) => this.onHoverExitHandler(e)));
    }
    setUpInteractableTriggerListeners() {
        if (!this._interactable || this.interactableTriggerUnsubs.length > 0) {
            return;
        }
        const u = this.interactableTriggerUnsubs;
        u.push(this.interactable.onTriggerStart.add(this.gatedOnInput((e) => this.onTriggerDownHandler(e))));
        // The end events are not gated: making the element inactive mid-press disables its
        // Interactable, and IK delivers the resulting TriggerCanceled after the flag is set. A press
        // that reported its start must still report its end, so a release while inactive, which must
        // not read as onTriggerUp, ends it as a cancel. So does the release of a press pausing dropped:
        // IK counts a poke as ending on its target whatever its targeting mode.
        u.push(this.interactable.onTriggerEnd.add((e) => this._inactive || (this._input & PRESS_DROPPED) !== 0
            ? this.onTriggerCanceledHandler(e)
            : this.onTriggerUpHandler(e)));
        u.push(this.interactable.onTriggerEndOutside.add((e) => this.onTriggerEndOutsideHandler(e)));
        u.push(this.interactable.onTriggerCanceled.add((e) => this.onTriggerCanceledHandler(e)));
    }
    setUpInteractableDraggableListeners() {
        if (!this._interactable || !this.isDraggable || this.interactableDraggableUnsubs.length > 0) {
            return;
        }
        const u = this.interactableDraggableUnsubs;
        // An inactive or paused element never starts or moves a drag, even when a host re-enabled its
        // Interactable (VirtualizedLayout) or IK kept a pinch on it. The end is not gated, so a drag in
        // progress when the element went inactive or paused still finishes and clears its state. Updates
        // and the end only run for a drag whose start ran: IK still ends one it started while the
        // element was inactive or paused, and overrides such as Switch's and ConfirmationSlider's end act
        // without checking.
        u.push(this._interactable.onDragStart.add(this.gatedOnInput((e) => this.startDrag(e))));
        u.push(this._interactable.onDragUpdate.add(this.gatedOnInput((e) => this.updateDrag(e))));
        u.push(this._interactable.onDragEnd.add((e) => this.endDrag(e)));
    }
    startDrag(event) {
        this._input |= DRAG_IN_FLIGHT;
        this.onInteractableDragStart(event);
    }
    updateDrag(event) {
        if ((this._input & DRAG_IN_FLIGHT) !== 0) {
            this.onInteractableDragUpdate(event);
        }
    }
    endDrag(event) {
        if ((this._input & DRAG_IN_FLIGHT) === 0) {
            return;
        }
        this._input &= ~DRAG_IN_FLIGHT;
        this.onInteractableDragEnd(event);
    }
    removeInteractableDraggableListeners() {
        this.drainInteractableUnsubscribes(this.interactableDraggableUnsubs);
        // The end of a drag in flight will not arrive now.
        this._input &= ~DRAG_IN_FLIGHT;
    }
    syncInteractableDraggableState() {
        const draggable = this.isDraggable;
        if (this._interactableStateMachine) {
            this._interactableStateMachine.isDraggable = draggable;
        }
        if (this._interactable) {
            this._interactable.enableInstantDrag = this.shouldEnableInstantDrag;
        }
        if (draggable) {
            this.setUpInteractableDraggableListeners();
        }
        else {
            this.removeInteractableDraggableListeners();
        }
    }
    drainInteractableUnsubscribes(unsubscribes) {
        for (let i = 0; i < unsubscribes.length; i++) {
            unsubscribes[i]();
        }
        unsubscribes.length = 0;
    }
    // Gates at the registration seam: hosts (e.g. VirtualizedLayout) rewrite
    // collider/interactable enablement, so disabled components can't gate input.
    gatedOnInactive(handler) {
        return (event) => {
            if (this._inactive) {
                return;
            }
            handler(event);
        };
    }
    // Also gated while input is paused. Not used for the state events, which repaint a paused
    // element's resting look and a toggle set from script.
    gatedOnInput(handler) {
        return (event) => {
            if (this._inactive || (this._input & INPUT_PAUSED) !== 0) {
                return;
            }
            handler(event);
        };
    }
    onInteractableDefault(_) {
        this.setState(this._hasError ? StateName.error : StateName.default);
    }
    onInteractableHovered(_) {
        this.setState(this._hasError ? StateName.errorHovered : StateName.hovered);
    }
    onInteractableTriggered(_) {
        this.setState(StateName.triggered);
    }
    onInteractableToggledDefault(_) {
        this.setState(StateName.toggledDefault);
    }
    onInteractableToggledHovered(_) {
        this.setState(StateName.toggledHovered);
    }
    onInteractableToggledTriggered(_) {
        this.setState(StateName.toggledTriggered);
    }
    onHoverEnterHandler(event) {
        if (event.propagationPhase !== "Target") {
            return;
        }
        this._input |= HOVER_IN_FLIGHT;
        this._events.hoverEnter.invoke(event);
    }
    onHoverExitHandler(event) {
        // Only the exit of a reported enter, once: an inactive element whose Interactable a host
        // re-enabled (VirtualizedLayout) can get IK hover events that never raised onHoverEnter.
        if (event.propagationPhase !== "Target" || (this._input & HOVER_IN_FLIGHT) === 0) {
            return;
        }
        this._input &= ~HOVER_IN_FLIGHT;
        this._events.hoverExit.invoke(event);
    }
    onTriggerDownHandler(event) {
        if (event.propagationPhase !== "Target") {
            return;
        }
        log.d(`${this.sceneObject.name} onTriggerDown by ${event.interactor.inputType}`);
        this._input |= PRESS_IN_FLIGHT;
        this._events.triggerDown.invoke(event);
    }
    onTriggerUpHandler(event) {
        if (!this.endPress(event)) {
            return;
        }
        log.d(`${this.sceneObject.name} onTriggerUp by ${event.interactor.inputType}`);
        this.playAudioTrack(this._triggerEndAudioTrack, this._triggerEndAudioVolume);
        this._events.triggerUp.invoke(event);
    }
    onTriggerEndOutsideHandler(event) {
        if (!this.endPress(event)) {
            return;
        }
        log.d(`${this.sceneObject.name} onTriggerEndOutside by ${event.interactor.inputType}`);
        this._events.triggerEndOutside.invoke(event);
    }
    onTriggerCanceledHandler(event) {
        // Unlike its TriggerEnd, IK fires TriggerCanceled for every interactor, and several times in
        // one frame when a hand is lost. It clears the canceled interactor before invoking, so one
        // still listed means another hand holds the press.
        if (this.interactable.triggeringInteractor !== Interactor_1.InteractorInputType.None || !this.endPress(event)) {
            return;
        }
        log.d(`${this.sceneObject.name} onTriggerCanceled by ${event.interactor.inputType}`);
        this._events.triggerCanceled.invoke(event);
    }
    // Ends the press onTriggerDown reported, once. False for other phases or with no press in flight.
    endPress(event) {
        if (event.propagationPhase !== "Target" || (this._input & PRESS_IN_FLIGHT) === 0) {
            return false;
        }
        this._input &= ~(PRESS_IN_FLIGHT | PRESS_DROPPED);
        return true;
    }
    // Puts back the pressed look of a press that outlived going inactive or disabled: active again
    // within the frame, IK never cancels it, so its release still comes and must run from triggered.
    // Never one pausing dropped.
    resumePress() {
        return ((this._input & (PRESS_IN_FLIGHT | PRESS_DROPPED | INPUT_PAUSED)) === PRESS_IN_FLIGHT &&
            this._interactableStateMachine?.resumePress() === true);
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInteractableDragStart(dragEvent) {
        if (this._colliderFitElement) {
            const delta = this.deltaPosition.div(this.deltaScale);
            this.colliderShape.size = this._size.add(delta).uniformScale(ENLARGE_COLLIDER_MULTIPLIER);
            this._collider.shape = this.colliderShape;
        }
        this._isDragged = true;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInteractableDragUpdate(dragEvent) { }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInteractableDragEnd(dragEvent) {
        if (this._colliderFitElement) {
            const delta = this.deltaPosition.div(this.deltaScale);
            this.colliderShape.size = this._size.add(delta);
            this._collider.shape = this.colliderShape;
        }
        this._isDragged = false;
    }
    getInteractionPosition(interactor) {
        let currentInteractionPosition = null;
        if (interactor instanceof HandInteractor_1.HandInteractor) {
            const hand = interactor.hand;
            // Pinch drag update does not update the target hit position
            if (interactor.activeTargetingMode === Interactor_1.TargetingMode.Direct) {
                currentInteractionPosition = this._transform
                    .getInvertedWorldTransform()
                    .multiplyPoint(hand.indexTip.position.add(hand.thumbTip.position).uniformScale(0.5));
            }
            else if (interactor.planecastPoint) {
                currentInteractionPosition = this._transform
                    .getInvertedWorldTransform()
                    .multiplyPoint(interactor.planecastPoint);
            }
            else {
                currentInteractionPosition = this._transform.getInvertedWorldTransform().multiplyPoint(hand.indexTip.position);
            }
        }
        else if (interactor.planecastPoint) {
            currentInteractionPosition = this._transform.getInvertedWorldTransform().multiplyPoint(interactor.planecastPoint);
        }
        return currentInteractionPosition;
    }
    /**
     * Plays the specified audio track at the given volume.
     *
     * @param audioTrack - The audio track asset to be played.
     * @param volume - The volume level at which the audio track should be played.
     */
    playAudioTrack(audioTrack, volume) {
        if (this._playAudio && audioTrack) {
            UIKitAudioPlayer_1.UIKitAudioPlayer.getInstance().play(audioTrack, volume);
        }
    }
    onAwake() {
        this.createEvent("OnStartEvent").bind(this.onStart.bind(this));
        // Only run a per-frame UpdateEvent when a subclass actually overrides the
        // (empty) base update(); otherwise every Element pays an idle trampoline.
        if (this.update !== Element.prototype.update) {
            this.createEvent("UpdateEvent").bind(this.onUpdate.bind(this));
        }
        this.createEvent("OnDestroyEvent").bind(this.onDestroy.bind(this));
        this.createEvent("OnEnableEvent").bind(this.onEnabled.bind(this));
        this.createEvent("OnDisableEvent").bind(this.onDisabled.bind(this));
    }
    onStart() {
        if (!this._initialized) {
            this.initialize();
        }
    }
    onUpdate() {
        if (this._initialized) {
            this.update();
        }
    }
    onDestroy() {
        this.release();
    }
    onEnabled() {
        this.enableManagedComponents();
        if (this._initialized && !this._inactive) {
            this.resumePress();
        }
    }
    onDisabled() {
        this.disableManagedComponents();
    }
    /**
     * Register a component to follow this Element's enable/disable lifecycle.
     * It always re-enables when the SceneObject is enabled. Use this for visuals
     * and sub-widgets that should not be gated by the inactive state.
     */
    addManagedComponent(component) {
        this.managedComponents.push({ component, disabledWhenInactive: false });
    }
    /**
     * Register an interaction component (interactable, collider) whose enablement
     * follows the `inactive` flag: it stays disabled while inactive, including
     * across a disabled->enabled SceneObject transition. Keeps the inactive
     * invariant intact without hardcoding component identities in the enable path.
     */
    addInteractionComponent(component) {
        this.managedComponents.push({ component, disabledWhenInactive: true });
    }
    /**
     * Stop managing a component (e.g. before destroying it). Removes it from both
     * the lifecycle loop and any inactive gating.
     */
    removeManagedComponent(component) {
        const index = this.managedComponents.findIndex((managed) => managed.component === component);
        if (index !== -1) {
            this.managedComponents.splice(index, 1);
        }
    }
    enableManagedComponents() {
        for (const { component, disabledWhenInactive } of this.managedComponents) {
            if (!isNull(component) && component) {
                // Interaction components stay disabled while the element is inactive so
                // the inactive state survives a disabled->enabled SceneObject
                // transition; everything else re-enables with the SceneObject.
                component.enabled = !(this._inactive && disabledWhenInactive);
            }
        }
    }
    disableManagedComponents() {
        for (const { component } of this.managedComponents) {
            if (!isNull(component) && component) {
                component.enabled = false;
                if (component === this._interactable && this._interactableStateMachine) {
                    this._interactableStateMachine.handleOwnerDisabled();
                }
            }
        }
    }
}
exports.Element = Element;
//# sourceMappingURL=Element.js.map