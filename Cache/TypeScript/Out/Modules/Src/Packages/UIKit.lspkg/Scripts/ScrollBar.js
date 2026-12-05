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
exports.ScrollBar = void 0;
var __selfType = requireType("./ScrollBar");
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
const color_1 = require("InteractionKit.lspkg/Utils/color");
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const mathUtils_1 = require("InteractionKit.lspkg/Utils/mathUtils");
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const Element_1 = require("./Components/Element");
const Slider_1 = require("./Components/Slider/Slider");
const UIKitUtilities_1 = require("./Utility/UIKitUtilities");
const RoundedRectangleVisual_1 = require("./Visuals/RoundedRectangle/RoundedRectangleVisual");
const log = new NativeLogger_1.default("ScrollBar");
var ScrollOrientation;
(function (ScrollOrientation) {
    ScrollOrientation["Horizontal"] = "Horizontal";
    ScrollOrientation["Vertical"] = "Vertical";
})(ScrollOrientation || (ScrollOrientation = {}));
const mediumGray = new vec4(0.31, 0.31, 0.31, 1);
const lightGray = new vec4(0.4, 0.4, 0.4, 1);
const bgDarkGray = new vec4(0.15, 0.15, 0.15, 1);
const bgMediumGray = new vec4(0.2, 0.2, 0.2, 1);
const bgLightGray = new vec4(0.25, 0.25, 0.25, 1);
// Track: idle-hidden to match the idle-invisible knob — transparent at
// idle/inactive, gray on hover / direct interaction.
const SCROLL_BAR_BACKGROUND_GRADIENT = {
    enabled: true,
    type: "Rectangle",
    start: new vec2(0, -1),
    end: new vec2(0, 1),
    stop0: { enabled: true, percent: -1, color: (0, color_1.withAlpha)(bgMediumGray, 0) },
    stop1: { enabled: true, percent: 2, color: (0, color_1.withAlpha)(bgDarkGray, 0) }
};
const SCROLL_BAR_BACKGROUND_HOVERED_GRADIENT = {
    enabled: true,
    type: "Rectangle",
    start: new vec2(0, -1),
    end: new vec2(0, 1),
    stop0: { enabled: true, percent: -1, color: bgLightGray },
    stop1: { enabled: true, percent: 2, color: bgMediumGray }
};
const SCROLL_BAR_BACKGROUND_TRIGGERED_GRADIENT = SCROLL_BAR_BACKGROUND_HOVERED_GRADIENT;
const SCROLL_BAR_BACKGROUND_INACTIVE_GRADIENT = SCROLL_BAR_BACKGROUND_GRADIENT;
// Knob states (matches the 3.0 scrollbar mock):
//   idle        → invisible (transparent)
//   hovered     → gray (indirect interaction / hover)
//   triggered   → magenta→cyan linear gradient along the thumb length
//   inactive    → invisible
const s3Magenta = new vec4(0.42, 0.32, 0.62, 1);
const s3Cyan = new vec4(0.28, 0.5, 0.52, 1);
const SCROLL_BAR_KNOB_GRADIENT = {
    enabled: true,
    type: "Linear",
    start: new vec2(-1, 0),
    end: new vec2(1, 0),
    stop0: { enabled: true, percent: 0, color: (0, color_1.withAlpha)(mediumGray, 0) },
    stop1: { enabled: true, percent: 1, color: (0, color_1.withAlpha)(mediumGray, 0) }
};
const SCROLL_BAR_KNOB_HOVERED_GRADIENT = {
    enabled: true,
    type: "Linear",
    start: new vec2(-1, 0),
    end: new vec2(1, 0),
    stop0: { enabled: true, percent: 0, color: mediumGray },
    stop1: { enabled: true, percent: 1, color: lightGray }
};
const SCROLL_BAR_KNOB_TRIGGERED_GRADIENT = {
    enabled: true,
    type: "Linear",
    start: new vec2(-1, 0),
    end: new vec2(1, 0),
    stop0: { enabled: true, percent: 0, color: s3Magenta },
    stop1: { enabled: true, percent: 1, color: s3Cyan }
};
const SCROLL_BAR_KNOB_INACTIVE_GRADIENT = SCROLL_BAR_KNOB_GRADIENT;
let ScrollBar = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var ScrollBar = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._renderOrder = this._renderOrder;
            this._size = this._size;
            this.orientation = this.orientation;
            this._themeOverride = this._themeOverride;
            // Optional so a bar built from code can be given its window with setScrollWindow.
            this.scrollWindow = this.scrollWindow;
            this._playAudio = this._playAudio;
            this.contentLength = 0;
            this._inactive = false;
            this.initialized = false;
            this.started = false;
            this.isDraggingSlider = false;
            /** Borrowed by ScrollWindow while sampling; fully overwritten whenever refreshed. */
            this.velocitySampleScale = vec2.zero();
            this.velocitySampleScaleDirty = true;
            this._currentValue = 0;
            // System3 auto-hide: show the bar (gray) on ANY scroll activity, then slowly
            // fade it back out after a full second of no scrolling. Direct hover/drag on
            // the bar is left to the slider's own state machine.
            this._barHovered = false;
            this._lastScrollTime = -Infinity;
            this.unsubscribes = [];
            this.onScrolledEvent = new Event_1.default();
            /**
             * Event that is invoked when the scrollbar value changes.
             * Provides the current normalized value (0-1) of the scrollbar position.
             */
            this.onScrolled = this.onScrolledEvent.publicApi();
        }
        __initialize() {
            super.__initialize();
            this._renderOrder = this._renderOrder;
            this._size = this._size;
            this.orientation = this.orientation;
            this._themeOverride = this._themeOverride;
            // Optional so a bar built from code can be given its window with setScrollWindow.
            this.scrollWindow = this.scrollWindow;
            this._playAudio = this._playAudio;
            this.contentLength = 0;
            this._inactive = false;
            this.initialized = false;
            this.started = false;
            this.isDraggingSlider = false;
            /** Borrowed by ScrollWindow while sampling; fully overwritten whenever refreshed. */
            this.velocitySampleScale = vec2.zero();
            this.velocitySampleScaleDirty = true;
            this._currentValue = 0;
            // System3 auto-hide: show the bar (gray) on ANY scroll activity, then slowly
            // fade it back out after a full second of no scrolling. Direct hover/drag on
            // the bar is left to the slider's own state machine.
            this._barHovered = false;
            this._lastScrollTime = -Infinity;
            this.unsubscribes = [];
            this.onScrolledEvent = new Event_1.default();
            /**
             * Event that is invoked when the scrollbar value changes.
             * Provides the current normalized value (0-1) of the scrollbar position.
             */
            this.onScrolled = this.onScrolledEvent.publicApi();
        }
        get windowSize() {
            if (!this.scrollWindow)
                return 0;
            if (this.orientation === ScrollOrientation.Horizontal) {
                return this.scrollWindow.windowSize.x;
            }
            else {
                return this.scrollWindow.windowSize.y;
            }
        }
        /**
         * Sets the size of the scrollbar track.
         *
         * @param sz - The new size as a vec2 (x = length along scroll axis, y = thickness).
         */
        set size(sz) {
            this.invalidateVelocitySampleScale();
            this._size = sz;
            if (this.initialized) {
                this.slider.size = new vec3(sz.x, sz.y, 1);
                if (this._trackVisual) {
                    this._trackVisual.cornerRadius = sz.y * 0.5;
                }
                this.updateSliderKnobSize();
            }
        }
        /**
         * Gets the size of the scrollbar track.
         *
         * @returns {vec2} The current size (x = length, y = thickness).
         */
        get size() {
            return this._size;
        }
        /**
         * Gets whether audio should be played for scrollbar interactions.
         *
         * @returns {boolean} `true` if audio should be played; otherwise, `false`.
         */
        get playAudio() {
            return this._playAudio;
        }
        /**
         * Sets whether audio should be played for scrollbar interactions.
         *
         * @param playAudio - A boolean indicating whether audio should be played (`true`) or not (`false`).
         */
        set playAudio(playAudio) {
            if (playAudio === undefined) {
                return;
            }
            this._playAudio = playAudio;
            if (this.initialized) {
                this.slider.playAudio = playAudio;
            }
        }
        /**
         * Gets the render order of the scrollbar.
         *
         * @returns {number} The render order of the scrollbar.
         */
        get renderOrder() {
            return this._renderOrder;
        }
        /**
         * Sets the render order of the scrollbar.
         *
         * @param order - The render order of the scrollbar.
         */
        set renderOrder(order) {
            if (order === undefined) {
                return;
            }
            this._renderOrder = order;
            if (this.initialized) {
                this.slider.renderOrder = order;
            }
        }
        /**
         * Gets the track visual of the scrollbar.
         *
         * @returns {RoundedRectangleVisual | undefined} The track visual of the scrollbar.
         */
        get trackVisual() {
            return this._trackVisual;
        }
        /**
         * Sets the track visual of the scrollbar.
         *
         * @param visual - The new track visual of the scrollbar.
         */
        set trackVisual(visual) {
            if (visual === undefined) {
                return;
            }
            if ((0, UIKitUtilities_1.isEqual)(this._trackVisual, visual)) {
                return;
            }
            this._trackVisual = visual;
            if (this.initialized) {
                this.slider.visual = this._trackVisual;
            }
        }
        /**
         * Gets the knob visual of the scrollbar.
         *
         * @returns {RoundedRectangleVisual | undefined} The knob visual of the scrollbar.
         */
        get knobVisual() {
            return this._knobVisual;
        }
        /**
         * Sets the knob visual of the scrollbar.
         *
         * @param visual - The new knob visual of the scrollbar.
         */
        set knobVisual(visual) {
            if (visual === undefined) {
                return;
            }
            if ((0, UIKitUtilities_1.isEqual)(this._knobVisual, visual)) {
                return;
            }
            this._knobVisual = visual;
            if (this.initialized) {
                this.slider.knobVisual = this._knobVisual;
            }
        }
        /**
         * Gets whether the scrollbar is inactive.
         *
         * @returns {boolean} `true` if the scrollbar is inactive; otherwise, `false`.
         */
        get inactive() {
            return this._inactive;
        }
        /**
         * Sets whether the scrollbar is inactive.
         *
         * @param inactive - A boolean indicating whether the scrollbar should be inactive (`true`) or not (`false`).
         */
        set inactive(inactive) {
            if (inactive === undefined) {
                return;
            }
            this._inactive = inactive;
            if (this.initialized) {
                this.updateSliderVisibility();
            }
        }
        /**
         * Gets whether the scrollbar is scrollable.
         *
         * @returns {boolean} `true` if the scrollbar is scrollable; otherwise, `false`.
         */
        get isScrollable() {
            if (!this.scrollWindow) {
                return false;
            }
            return (((this.orientation === ScrollOrientation.Horizontal && this.scrollWindow.horizontal) ||
                (this.orientation === ScrollOrientation.Vertical && this.scrollWindow.vertical)) &&
                this.contentLength > this.windowSize);
        }
        /**
         * Gets the current value of the scrollbar.
         *
         * @returns {number} The current value of the scrollbar.
         */
        get currentValue() {
            return this._currentValue;
        }
        /**
         * Sets the ScrollWindow this bar scrolls, for a bar built from code. Call it before the bar
         * starts; a bar that started without one builds itself once it has it. A bar that has built
         * keeps its window.
         *
         * @param scrollWindow - The ScrollWindow to scroll. It must scroll along the bar's orientation.
         */
        setScrollWindow(scrollWindow) {
            if (!scrollWindow || scrollWindow === this.scrollWindow) {
                return;
            }
            if (this.isBuilt("setScrollWindow")) {
                return;
            }
            this.scrollWindow = scrollWindow;
            if (this.started) {
                this.build();
            }
        }
        /**
         * Sets whether the bar follows the window's horizontal or vertical scroll. Vertical by default.
         * Call it before the bar builds. The bar always draws along its object's X axis, so rotate a
         * vertical bar's object 90 degrees about Z, as UIKit's example prefab does.
         *
         * @param orientation - "Horizontal" or "Vertical".
         */
        setOrientation(orientation) {
            if (orientation !== ScrollOrientation.Horizontal && orientation !== ScrollOrientation.Vertical) {
                return;
            }
            if (this.isBuilt("setOrientation")) {
                return;
            }
            this.orientation = orientation;
        }
        /**
         * Pins the bar to a theme instead of the global one, as the Inspector's Theme does. Call it
         * before the bar builds.
         *
         * @param theme - "Inherited" or "System3".
         */
        setThemeOverride(theme) {
            if (theme === undefined || this.isBuilt("setThemeOverride")) {
                return;
            }
            this._themeOverride = theme;
        }
        // A bar builds its slider and visuals once, from its window, orientation and theme.
        isBuilt(setter) {
            if (this.slider === undefined) {
                return false;
            }
            log.w(`${setter} on ${this.sceneObject.name} has no effect once the bar has built; call it before the bar starts`);
            return true;
        }
        /**
         * Lifecycle method called when the component awakens. The bar builds its slider, visuals and
         * event handlers when it starts, or once it has a window if it starts without one.
         */
        onAwake() {
            this.createEvent("OnStartEvent").bind(() => {
                this.started = true;
                if (this.scrollWindow) {
                    this.build();
                }
                else {
                    log.w(`${this.sceneObject.name} started without a ScrollWindow; it builds once setScrollWindow gives it one`);
                }
            });
        }
        build() {
            if (this.orientation === ScrollOrientation.Horizontal) {
                if (!this.scrollWindow.horizontal) {
                    throw new Error("Error setting up scrollbar: ScrollWindow orientation is not compatible with horizontal scrollbar");
                }
            }
            else if (this.orientation === ScrollOrientation.Vertical) {
                if (!this.scrollWindow.vertical) {
                    throw new Error("Error setting up scrollbar: ScrollWindow orientation is not compatible with vertical scrollbar");
                }
            }
            const sliderObject = global.scene.createSceneObject("ScrollBarSlider");
            sliderObject.setParent(this.sceneObject);
            this.slider = sliderObject.createComponent(Slider_1.Slider.getTypeName());
            this.slider.knobCornerRadiusOverride = this._size.y * 0.5;
            this.setupDefaultVisuals();
            this.slider.visual = this._trackVisual;
            this.slider.knobVisual = this._knobVisual;
            this.slider.hasTrackVisual = false;
            this.slider.playAudio = this._playAudio;
            // A late setScrollWindow can build a bar whose component is disabled. Its slider stays off
            // until the bar's OnEnable, which also subscribes to the window.
            this.slider.enabled = this.enabled;
            this.updateContentLength();
            this.slider.onInitialized.add(() => {
                this.initialized = true;
                this.slider.size = new vec3(this.size.x, this.size.y, 1);
                this.slider.renderOrder = this._renderOrder;
                if (this.enabled && this.unsubscribes.length === 0) {
                    this.setupScrollWindowEventHandlers();
                    this.setupSliderEventHandlers();
                }
                this.updateSliderKnobPosition();
                this.updateSliderKnobSize();
                this.updateSliderVisibility();
            });
            this.createEvent("UpdateEvent").bind(() => {
                this.updateScrollFade();
            });
            this.createEvent("OnEnableEvent").bind(() => {
                if (this.unsubscribes.length === 0) {
                    this.setupScrollWindowEventHandlers();
                    this.setupSliderEventHandlers();
                }
                this.slider.enabled = true;
            });
            this.createEvent("OnDisableEvent").bind(() => {
                this.finishSliderDrag();
                this.unsubscribes.forEach((unsubscribe) => unsubscribe());
                this.unsubscribes = [];
                this.slider.enabled = false;
            });
            this.createEvent("OnDestroyEvent").bind(() => {
                this.finishSliderDrag();
                this.unsubscribes.forEach((unsubscribe) => unsubscribe());
                this.unsubscribes = [];
                if (!isNull(this.slider)) {
                    this.slider.sceneObject.destroy();
                }
            });
            this.slider.createEvent("OnDestroyEvent").bind(() => {
                this.finishSliderDrag();
                this.unsubscribes.forEach((unsubscribe) => unsubscribe());
                this.unsubscribes = [];
            });
        }
        setupDefaultVisuals() {
            if (this._trackVisual === undefined) {
                const trackDefault = SCROLL_BAR_BACKGROUND_GRADIENT;
                const trackHovered = SCROLL_BAR_BACKGROUND_HOVERED_GRADIENT;
                const trackTriggered = SCROLL_BAR_BACKGROUND_TRIGGERED_GRADIENT;
                const trackInactive = SCROLL_BAR_BACKGROUND_INACTIVE_GRADIENT;
                const trackParameters = {
                    default: {
                        baseType: "Gradient",
                        hasBorder: false,
                        baseGradient: (0, UIKitUtilities_1.gradientParameterClone)(trackDefault)
                    },
                    hovered: {
                        baseGradient: (0, UIKitUtilities_1.gradientParameterClone)(trackHovered)
                    },
                    triggered: {
                        baseGradient: (0, UIKitUtilities_1.gradientParameterClone)(trackTriggered)
                    },
                    inactive: {
                        baseGradient: (0, UIKitUtilities_1.gradientParameterClone)(trackInactive)
                    }
                };
                this._trackVisual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                    sceneObject: this.slider.sceneObject,
                    style: trackParameters,
                    transparent: true
                });
                this._trackVisual.renderMeshVisual.mainPass.blendMode = BlendMode.PremultipliedAlphaAuto;
                this._trackVisual.renderMeshVisual.mainPass.colorMask = new vec4b(true, true, true, true);
                this._trackVisual.shouldColorChange = true;
                this._trackVisual.cornerRadius = this._size.y * 0.5;
                this._trackVisual.initialize();
                // The auto-hide fade rests at opacity 0 and rewrites opacity every frame; skip the draw there.
                this._trackVisual.cullIncludesOpacity = true;
            }
            if (this._knobVisual === undefined) {
                const knobDefault = SCROLL_BAR_KNOB_GRADIENT;
                const knobHovered = SCROLL_BAR_KNOB_HOVERED_GRADIENT;
                const knobTriggered = SCROLL_BAR_KNOB_TRIGGERED_GRADIENT;
                const knobInactive = SCROLL_BAR_KNOB_INACTIVE_GRADIENT;
                const knobParameters = {
                    default: {
                        baseType: "Gradient",
                        hasBorder: false,
                        baseGradient: (0, UIKitUtilities_1.gradientParameterClone)(knobDefault)
                    },
                    hovered: {
                        baseGradient: (0, UIKitUtilities_1.gradientParameterClone)(knobHovered)
                    },
                    triggered: {
                        baseGradient: (0, UIKitUtilities_1.gradientParameterClone)(knobTriggered)
                    },
                    inactive: {
                        baseGradient: (0, UIKitUtilities_1.gradientParameterClone)(knobInactive)
                    }
                };
                const knobObject = global.scene.createSceneObject("ScrollBarKnob");
                knobObject.setParent(this.slider.sceneObject);
                this._knobVisual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                    sceneObject: knobObject,
                    style: knobParameters,
                    transparent: true
                });
                this._knobVisual.renderMeshVisual.mainPass.blendMode = BlendMode.PremultipliedAlphaAuto;
                this._knobVisual.renderMeshVisual.mainPass.colorMask = new vec4b(true, true, true, true);
                this._knobVisual.shouldColorChange = true;
                this._knobVisual.initialize();
                this._knobVisual.cullIncludesOpacity = true;
            }
        }
        setupScrollWindowEventHandlers() {
            this.unsubscribes.push(this.scrollWindow.onScrollDimensionsUpdated.add(() => {
                this.updateContentLength();
                this.updateSliderKnobPosition();
                this.updateSliderKnobSize();
                this.updateSliderVisibility();
            }));
            this.unsubscribes.push(this.scrollWindow.onSizeChanged.add(() => {
                this.invalidateVelocitySampleScale();
                this.updateSliderKnobPosition();
                this.updateSliderKnobSize();
                this.updateSliderVisibility();
            }));
            this.unsubscribes.push(this.scrollWindow.onScrollPositionUpdated.add(() => {
                // Any scroll — direct on the bar or indirect in the window — shows the
                // bar and (re)starts the fade-out timer.
                this.restartScrollFadeHold();
                if (!this.isDraggingSlider) {
                    this.updateSliderKnobPosition();
                }
            }));
        }
        setupSliderEventHandlers() {
            this.unsubscribes.push(this.slider.interactable.onHoverEnter.add(() => {
                this._barHovered = true;
            }));
            this.unsubscribes.push(this.slider.interactable.onHoverExit.add(() => {
                this._barHovered = false;
                this.restartScrollFadeHold();
            }));
            this.unsubscribes.push(this.slider.onTriggerDown.add(() => {
                // Transform has no change notification, so snapshot the exact
                // directional world scales once at the start of every scrub.
                this.refreshVelocitySampleScale();
                this.isDraggingSlider = true;
                this.scrollWindow.isControlledExternally = true;
            }));
            this.unsubscribes.push(this.slider.onTriggerUp.add(() => {
                this.finishSliderDrag(true);
                this.restartScrollFadeHold();
            }));
            // Element only forwards the interactable's onTriggerEnd to slider.onTriggerUp,
            // so end-outside and cancel must be handled at the interactable level to
            // release external control on every way a scrub can finish.
            this.unsubscribes.push(this.slider.interactable.onTriggerEndOutside.add(() => {
                this.finishSliderDrag(true);
                this.restartScrollFadeHold();
            }));
            this.unsubscribes.push(this.slider.interactable.onTriggerCanceled.add(() => {
                this.finishSliderDrag();
                this.restartScrollFadeHold();
            }));
            this.unsubscribes.push(this.slider.onKnobMoved.add(() => {
                if (this.isDraggingSlider) {
                    const sliderValue = this.slider.knobValue;
                    if (this.scrollWindow) {
                        const normalizedPosition = this.scrollWindow.scrollPositionNormalized;
                        // scrollPositionNormalized is reading-order 0..1 (0 = top/left);
                        // the vertical binding keeps the classic knob orientation
                        // (knob 1 = content top), so the vertical axis inverts.
                        if (this.orientation === ScrollOrientation.Horizontal) {
                            normalizedPosition.x = sliderValue;
                        }
                        else if (this.orientation === ScrollOrientation.Vertical) {
                            normalizedPosition.y = 1 - sliderValue;
                        }
                        this.scrollWindow.setExternalScrollPositionNormalized(normalizedPosition, this.getVelocitySampleScale());
                    }
                    if (this._currentValue !== sliderValue) {
                        this._currentValue = sliderValue;
                        this.onScrolledEvent.invoke(this._currentValue);
                    }
                }
            }));
        }
        /** Ends a thumb scrub exactly once, handing normal releases to the assigned ScrollWindow's physics. */
        finishSliderDrag(allowFling = false) {
            if (!this.isDraggingSlider)
                return;
            this.isDraggingSlider = false;
            if (this.scrollWindow && !isNull(this.scrollWindow)) {
                this.scrollWindow.releaseExternalControl(allowFling);
            }
        }
        /**
         * Returns the cached conversion from sampled thumb velocity to the local hand
         * speed a direct ScrollWindow drag would have produced. Geometry changes mark
         * the cache dirty; transform changes are captured unconditionally at the next
         * trigger-down because Lens exposes no general transform-change notification.
         */
        getVelocitySampleScale() {
            if (this.velocitySampleScaleDirty) {
                this.refreshVelocitySampleScale();
            }
            return this.velocitySampleScale;
        }
        invalidateVelocitySampleScale() {
            this.velocitySampleScaleDirty = true;
        }
        /** Recomputes the cached scale without allocating a per-sample result vector. */
        refreshVelocitySampleScale() {
            const result = this.velocitySampleScale;
            result.x = 0;
            result.y = 0;
            const contentTravel = this.contentLength - this.windowSize;
            const thumbTravel = this.slider.size.x - this.slider.knobSize.x;
            if (!Number.isFinite(contentTravel) || !Number.isFinite(thumbTravel) || contentTravel <= 0 || thumbTravel <= 0) {
                this.velocitySampleScaleDirty = false;
                return;
            }
            const sliderAxisScale = this.slider.sceneObject
                .getTransform()
                .getWorldTransform()
                .multiplyDirection(vec3.right()).length;
            const scrollAxis = this.orientation === ScrollOrientation.Horizontal ? vec3.right() : vec3.up();
            const scrollWindowAxisScale = this.scrollWindow.sceneObject
                .getTransform()
                .getWorldTransform()
                .multiplyDirection(scrollAxis).length;
            const axisScale = (thumbTravel * sliderAxisScale) / (contentTravel * scrollWindowAxisScale);
            const safeAxisScale = Number.isFinite(sliderAxisScale) &&
                Number.isFinite(scrollWindowAxisScale) &&
                sliderAxisScale > 0 &&
                scrollWindowAxisScale > 0 &&
                Number.isFinite(axisScale) &&
                axisScale >= 0
                ? axisScale
                : 0;
            if (this.orientation === ScrollOrientation.Horizontal) {
                result.x = safeAxisScale;
            }
            else {
                result.y = safeAxisScale;
            }
            this.velocitySampleScaleDirty = false;
        }
        updateContentLength() {
            this.invalidateVelocitySampleScale();
            if (this.scrollWindow) {
                const scrollDimensions = this.scrollWindow.scrollDimensions;
                if (this.orientation === ScrollOrientation.Horizontal) {
                    if (scrollDimensions.x === -1) {
                        throw new Error("Error setting up scrollbar: ScrollWindow horizontal dimension is not compatible with horizontal scrollbar");
                    }
                    else {
                        this.contentLength = scrollDimensions.x;
                    }
                }
                else if (this.orientation === ScrollOrientation.Vertical) {
                    if (scrollDimensions.y === -1) {
                        throw new Error("Error setting up scrollbar: ScrollWindow vertical dimension is not compatible with vertical scrollbar");
                    }
                    else {
                        this.contentLength = scrollDimensions.y;
                    }
                }
            }
        }
        updateSliderKnobPosition() {
            if (this.slider) {
                let scrollPosition = 0;
                if (this.orientation === ScrollOrientation.Horizontal) {
                    scrollPosition = this.scrollWindow.scrollPositionNormalized.x;
                }
                else if (this.orientation === ScrollOrientation.Vertical) {
                    // Reading-order 0..1 space; vertical inverts to keep the classic knob
                    // orientation (knob 1 = content top).
                    scrollPosition = 1 - this.scrollWindow.scrollPositionNormalized.y;
                }
                const newCurrentValue = (0, mathUtils_1.clamp)(scrollPosition, 0, 1);
                if (this._currentValue !== newCurrentValue) {
                    this._currentValue = newCurrentValue;
                    this.slider.currentValue = this._currentValue;
                    this.onScrolledEvent.invoke(this._currentValue);
                }
            }
        }
        updateSliderKnobSize() {
            if (this.slider && this._knobVisual) {
                // Mark dirty before mutating Slider dimensions: its setters can
                // synchronously reposition the knob and emit onKnobMoved.
                this.invalidateVelocitySampleScale();
                const width = this.slider.customKnobSize ? this.slider.knobSize.y : this.slider.size.y;
                let length = this.slider.size.x;
                if (this.contentLength > 0) {
                    length *= Math.min(this.windowSize / this.contentLength, 1);
                }
                this.slider.knobSize = new vec2(Math.max(length, width), width);
                this.slider.knobCornerRadiusOverride = width * 0.5;
            }
        }
        updateSliderVisibility() {
            if (this.slider) {
                this.slider.inactive = this._inactive;
                this.slider.interactable.enabled = this.isScrollable;
            }
        }
        restartScrollFadeHold() {
            this._lastScrollTime = getTime();
        }
        // Auto-hide fade. Direct hover/drag is left to the slider's own state
        // machine (full opacity). Otherwise the bar shows gray on scroll, holds for
        // SCROLL_SHOW_HOLD, then fades opacity to 0 over SCROLL_FADE_DURATION.
        updateScrollFade() {
            if (!this._trackVisual || !this._knobVisual) {
                return;
            }
            // Inactive and non-scrollable state is applied by updateSliderVisibility;
            // the fade loop must not replace it with hovered visuals or positive opacity.
            if (this._inactive || !this.isScrollable) {
                return;
            }
            // Direct interaction with the bar: the slider drives the visual state; just
            // make sure it's fully opaque.
            if (this._barHovered || this.isDraggingSlider) {
                this._trackVisual.opacity = 1;
                this._knobVisual.opacity = 1;
                return;
            }
            const elapsed = getTime() - this._lastScrollTime;
            const hold = ScrollBar.SCROLL_SHOW_HOLD;
            const fade = ScrollBar.SCROLL_FADE_DURATION;
            let opacity;
            if (elapsed <= hold) {
                opacity = 1;
            }
            else if (elapsed < hold + fade) {
                opacity = 1 - (elapsed - hold) / fade;
            }
            else {
                opacity = 0;
            }
            // Show the gray (hovered) look while scroll-visible so indirect scrolling
            // reads the same as a hover.
            if (opacity > 0) {
                this._trackVisual.setState(Element_1.StateName.hovered);
                this._knobVisual.setState(Element_1.StateName.hovered);
            }
            this._trackVisual.opacity = opacity;
            this._knobVisual.opacity = opacity;
        }
    };
    __setFunctionName(_classThis, "ScrollBar");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ScrollBar = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    })();
    _classThis.SCROLL_SHOW_HOLD = 1.0; // seconds visible after last scroll
    _classThis.SCROLL_FADE_DURATION = 0.5; // seconds to fade out
    (() => {
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ScrollBar = _classThis;
})();
exports.ScrollBar = ScrollBar;
//# sourceMappingURL=ScrollBar.js.map