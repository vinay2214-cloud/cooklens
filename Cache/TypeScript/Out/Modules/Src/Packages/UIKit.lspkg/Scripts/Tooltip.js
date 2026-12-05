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
exports.Tooltip = exports.TailDirection = void 0;
var __selfType = requireType("./Tooltip");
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
const animate_1 = require("InteractionKit.lspkg/Utils/animate");
const color_1 = require("InteractionKit.lspkg/Utils/color");
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const FunctionTimingUtils_1 = require("InteractionKit.lspkg/Utils/FunctionTimingUtils");
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const ReplayEvent_1 = require("InteractionKit.lspkg/Utils/ReplayEvent");
const ThemeService_1 = require("./Themes/ThemeService");
const Assets_1 = require("./Utility/Assets");
const UIKitUtilities_1 = require("./Utility/UIKitUtilities");
const RoundedRectangle_1 = require("./Visuals/RoundedRectangle/RoundedRectangle");
const Triangle_1 = require("./Visuals/Triangle/Triangle");
const log = new NativeLogger_1.default("Tooltip");
var TailDirection;
(function (TailDirection) {
    TailDirection["Down"] = "Down";
    TailDirection["Up"] = "Up";
    TailDirection["Left"] = "Left";
    TailDirection["Right"] = "Right";
})(TailDirection || (exports.TailDirection = TailDirection = {}));
const TOOLTIP_FADE_DURATION = 0.333;
// Push the tail's base slightly past the backing's edge so anti-aliasing along
// the border doesn't leave a visible seam at the join.
const TOOLTIP_TAIL_SEAM_OVERLAP = 0.02;
const DEFAULT_TAIL_COLOR = vec4.one();
const DEFAULT_ICON_SIZE = 0.75;
// The label/icon sit this far ahead of the backing in +Z (toward the viewer) so
// they read on top of it by depth, not by a render-order gap. Matches the 0.1cm
// z-step the rest of the kit uses to separate co-located surfaces.
const TOOLTIP_CONTENT_Z_OFFSET = 0.1;
/**
 * Default visual parameters used when the active theme does not provide a
 * `Tooltip` entry in its `componentData`, or supplies only part of one (theme
 * data is shallow-merged over these).
 */
const TOOLTIP_DEFAULTS = {
    backingGradient: {
        enabled: true,
        type: "Rectangle",
        stop0: { enabled: true, percent: -1, color: new vec4(0.15, 0.15, 0.15, 1) },
        stop1: { enabled: true, percent: 1, color: new vec4(0.24, 0.24, 0.24, 1) }
    },
    borderGradient: {
        enabled: true,
        type: "Linear",
        start: new vec2(1, 1),
        end: new vec2(-1, -1),
        stop0: { enabled: true, percent: -1, color: new vec4(0.05, 0.05, 0.05, 1) },
        stop1: { enabled: true, percent: 1, color: new vec4(0.4, 0.4, 0.4, 1) }
    },
    borderSize: 0.05,
    text: {
        color: new vec4(0.72, 0.72, 0.72, 1),
        horizontalAlignment: HorizontalAlignment.Left,
        verticalAlignment: VerticalAlignment.Center,
        enableRichText: false
    },
    padding: new vec2(0.75, 0.75)
};
let Tooltip = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var Tooltip = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._themeOverride = this._themeOverride;
            this._renderOrder = this._renderOrder;
            this._tip = this._tip;
            this._fadeInDelayMs = this._fadeInDelayMs;
            this._fadeOutDelayMs = this._fadeOutDelayMs;
            this._tailEnabled = this._tailEnabled;
            this._tailSize = this._tailSize;
            this._tailDirection = this._tailDirection;
            this._tailOffsetAlongEdge = this._tailOffsetAlongEdge;
            this._useIcon = this._useIcon;
            this._iconTexture = this._iconTexture;
            this._iconSize = this._iconSize;
            this._iconGap = this._iconGap;
            this._cachedTooltipParams = null;
            this.textTransform = null;
            this.tail = null;
            this.iconSceneObject = null;
            this.iconTransform = null;
            this.iconImage = null;
            this.fadeCancelSet = new animate_1.CancelSet();
            this.delayCancelToken = null;
            this._size = vec2.zero();
            // avoid creating new vecX instances for garbage collection optimization
            this._iconScale = new vec3(DEFAULT_ICON_SIZE, DEFAULT_ICON_SIZE, 1);
            this._textPosition = new vec3(0, 0, TOOLTIP_CONTENT_Z_OFFSET);
            this._iconPosition = new vec3(0, 0, TOOLTIP_CONTENT_Z_OFFSET);
            this._tailPosition = vec3.zero();
            this.managedSceneObjects = [];
            this.managedComponents = [];
            this.isUpdatingBackingSize = false;
            this.onCompleteHandlers = [];
            this.initialized = false;
            this.onDestroyEvent = new Event_1.default();
            this.onDestroy = this.onDestroyEvent.publicApi();
            this.onInitializedEvent = new ReplayEvent_1.default();
            this.onInitialized = this.onInitializedEvent.publicApi();
            this.onSizeChangedEvent = new ReplayEvent_1.default();
            this.onSizeChanged = this.onSizeChangedEvent.publicApi();
            this.fadeAlpha = (alpha, onComplete = () => { }) => {
                const startingOpacity = this.backing.renderMeshVisual.mainPass.opacityFactor;
                this.fadeCancelSet.cancel();
                (0, animate_1.default)({
                    duration: TOOLTIP_FADE_DURATION * Math.abs(alpha - startingOpacity),
                    cancelSet: this.fadeCancelSet,
                    update: (t) => {
                        this.setOpacity(MathUtils.lerp(startingOpacity, alpha, t));
                    },
                    ended: () => {
                        onComplete();
                    }
                });
            };
        }
        __initialize() {
            super.__initialize();
            this._themeOverride = this._themeOverride;
            this._renderOrder = this._renderOrder;
            this._tip = this._tip;
            this._fadeInDelayMs = this._fadeInDelayMs;
            this._fadeOutDelayMs = this._fadeOutDelayMs;
            this._tailEnabled = this._tailEnabled;
            this._tailSize = this._tailSize;
            this._tailDirection = this._tailDirection;
            this._tailOffsetAlongEdge = this._tailOffsetAlongEdge;
            this._useIcon = this._useIcon;
            this._iconTexture = this._iconTexture;
            this._iconSize = this._iconSize;
            this._iconGap = this._iconGap;
            this._cachedTooltipParams = null;
            this.textTransform = null;
            this.tail = null;
            this.iconSceneObject = null;
            this.iconTransform = null;
            this.iconImage = null;
            this.fadeCancelSet = new animate_1.CancelSet();
            this.delayCancelToken = null;
            this._size = vec2.zero();
            // avoid creating new vecX instances for garbage collection optimization
            this._iconScale = new vec3(DEFAULT_ICON_SIZE, DEFAULT_ICON_SIZE, 1);
            this._textPosition = new vec3(0, 0, TOOLTIP_CONTENT_Z_OFFSET);
            this._iconPosition = new vec3(0, 0, TOOLTIP_CONTENT_Z_OFFSET);
            this._tailPosition = vec3.zero();
            this.managedSceneObjects = [];
            this.managedComponents = [];
            this.isUpdatingBackingSize = false;
            this.onCompleteHandlers = [];
            this.initialized = false;
            this.onDestroyEvent = new Event_1.default();
            this.onDestroy = this.onDestroyEvent.publicApi();
            this.onInitializedEvent = new ReplayEvent_1.default();
            this.onInitialized = this.onInitializedEvent.publicApi();
            this.onSizeChangedEvent = new ReplayEvent_1.default();
            this.onSizeChanged = this.onSizeChangedEvent.publicApi();
            this.fadeAlpha = (alpha, onComplete = () => { }) => {
                const startingOpacity = this.backing.renderMeshVisual.mainPass.opacityFactor;
                this.fadeCancelSet.cancel();
                (0, animate_1.default)({
                    duration: TOOLTIP_FADE_DURATION * Math.abs(alpha - startingOpacity),
                    cancelSet: this.fadeCancelSet,
                    update: (t) => {
                        this.setOpacity(MathUtils.lerp(startingOpacity, alpha, t));
                    },
                    ended: () => {
                        onComplete();
                    }
                });
            };
        }
        getTooltipParams() {
            if (this._cachedTooltipParams)
                return this._cachedTooltipParams;
            const mgr = ThemeService_1.ThemeService.getInstance();
            const theme = this._themeOverride !== "Inherited" ? (mgr.getTheme(this._themeOverride) ?? mgr.currentTheme) : mgr.currentTheme;
            // Shallow-merge theme overrides onto defaults so themes can supply a subset
            // (e.g. only colors) without having to replicate the full TOOLTIP_DEFAULTS shape.
            const themeData = theme.componentData?.["Tooltip"];
            this._cachedTooltipParams = { ...TOOLTIP_DEFAULTS, ...(themeData ?? {}) };
            return this._cachedTooltipParams;
        }
        /**
         * The current tooltip text.
         * @returns The tooltip string associated with this instance.
         */
        get tip() {
            return this._tip;
        }
        /**
         * The current tooltip text.
         * @param value - The new tooltip text to display.
         */
        set tip(value) {
            if (value === undefined) {
                return;
            }
            this._tip = value;
            if (this.textComponent) {
                if (this.textComponent.text !== this._tip) {
                    this.textComponent.text = this._tip;
                    this.updateBackingSize();
                }
            }
        }
        /**
         * The render order of the tooltip.
         */
        get renderOrder() {
            return this._renderOrder;
        }
        /**
         * The render order of the tooltip.
         */
        set renderOrder(value) {
            if (value === undefined) {
                return;
            }
            this._renderOrder = value;
            if (this.initialized) {
                this.backing.renderOrder = value;
                this.textComponent.renderOrder = value + 1;
                if (this.tail) {
                    this.tail.renderOrder = value;
                }
                if (this.iconImage) {
                    this.iconImage.renderOrder = value + 1;
                }
            }
        }
        /**
         * Whether the tail (triangular connector) is rendered.
         * Toggling this at runtime creates or destroys the tail SceneObject.
         */
        get tailEnabled() {
            return this._tailEnabled;
        }
        set tailEnabled(value) {
            if (value === undefined || value === this._tailEnabled)
                return;
            this._tailEnabled = value;
            if (!this.initialized)
                return;
            if (value && !this.tail) {
                this.createTail(this.getTooltipParams());
                this.positionTail();
            }
            else if (!value && this.tail) {
                this.destroyTail();
            }
        }
        /**
         * Which edge of the tooltip backing the tail hangs off.
         */
        get tailDirection() {
            return this._tailDirection;
        }
        set tailDirection(value) {
            if (value === undefined || value === this._tailDirection)
                return;
            this._tailDirection = value;
            if (this.tail) {
                this.applyTailRotation();
                this.positionTail();
            }
        }
        /**
         * Base width (x) and apex-depth (y) of the tail, in local-space centimeters.
         */
        get tailSize() {
            return this._tailSize;
        }
        set tailSize(value) {
            if (value === undefined)
                return;
            this._tailSize = value;
            if (this.tail) {
                this.tail.size = value;
                this.positionTail();
            }
        }
        /**
         * Shift along the edge the tail is anchored to (centimeters).
         */
        get tailOffsetAlongEdge() {
            return this._tailOffsetAlongEdge;
        }
        set tailOffsetAlongEdge(value) {
            if (value === undefined || value === this._tailOffsetAlongEdge)
                return;
            this._tailOffsetAlongEdge = value;
            if (this.tail) {
                this.positionTail();
            }
        }
        /**
         * The icon texture displayed alongside the tooltip text.
         * Setting to `null` removes the icon.
         */
        get icon() {
            return this._iconTexture;
        }
        set icon(value) {
            this._iconTexture = value;
            this._useIcon = value !== null;
            if (!this.initialized)
                return;
            if (value && !this.iconSceneObject) {
                this.createIcon();
                this.updateBackingSize();
            }
            else if (value && this.iconImage) {
                this.iconImage.mainPass.baseTex = value;
            }
            else if (!value && this.iconSceneObject) {
                this.destroyIcon();
                this.updateBackingSize();
            }
        }
        /**
         * Width and height of the icon in local-space centimeters.
         */
        get iconSize() {
            return this._iconSize;
        }
        set iconSize(value) {
            if (value === undefined || value === this._iconScale.x)
                return;
            this._iconSize = value;
            this._iconScale.x = value;
            this._iconScale.y = value;
            if (this.iconSceneObject) {
                this.iconTransform.setLocalScale(this._iconScale);
                this.updateBackingSize();
            }
        }
        /**
         * Gap between the icon and the text in local-space centimeters.
         */
        get iconGap() {
            return this._iconGap;
        }
        set iconGap(value) {
            if (value === undefined || value === this._iconGap)
                return;
            this._iconGap = value;
            if (this.iconSceneObject) {
                this.updateBackingSize();
            }
        }
        /**
         * Milliseconds to wait after `setOn(true)` before the fade-in animation
         * starts. Defaults to 0 (immediate).
         */
        get fadeInDelayMs() {
            return this._fadeInDelayMs;
        }
        set fadeInDelayMs(value) {
            if (value === undefined)
                return;
            this._fadeInDelayMs = Math.max(0, value);
        }
        /**
         * Milliseconds to wait after `setOn(false)` before the fade-out animation
         * starts. Defaults to 0 (immediate).
         */
        get fadeOutDelayMs() {
            return this._fadeOutDelayMs;
        }
        set fadeOutDelayMs(value) {
            if (value === undefined)
                return;
            this._fadeOutDelayMs = Math.max(0, value);
        }
        /**
         * Sets the tooltip's visibility state.
         *
         * @param isOn - If `true`, the tooltip will be shown; if `false`, it will be hidden.
         *
         * Respects `fadeInDelayMs` / `fadeOutDelayMs`: the corresponding delay
         * elapses before the fade animation begins. A subsequent call to `setOn`
         * cancels any pending delayed fade from a previous call.
         */
        setOn(isOn) {
            if (this.delayCancelToken) {
                (0, FunctionTimingUtils_1.clearTimeout)(this.delayCancelToken);
                this.delayCancelToken = null;
            }
            if (!this.backing || !this.textComponent)
                return;
            const delayMs = isOn ? this._fadeInDelayMs : this._fadeOutDelayMs;
            if (delayMs > 0) {
                this.delayCancelToken = (0, FunctionTimingUtils_1.setTimeout)(() => {
                    this.delayCancelToken = null;
                    this.fadeAlpha(isOn ? 1 : 0, () => { });
                }, delayMs);
            }
            else {
                this.fadeAlpha(isOn ? 1 : 0, () => { });
            }
        }
        updateBackingSize(onComplete) {
            if (onComplete) {
                this.onCompleteHandlers.push(onComplete);
            }
            if (this.isUpdatingBackingSize) {
                return;
            }
            this.isUpdatingBackingSize = true;
        }
        initialize() {
            if (this.initialized)
                return;
            const params = this.getTooltipParams();
            this.backing = this.sceneObject.createComponent(RoundedRectangle_1.RoundedRectangle.getTypeName());
            this.managedComponents.push(this.backing);
            this.backing.initialize();
            this.backing.gradient = true;
            this.backing.setBackgroundGradient(params.backingGradient);
            this.backing.border = params.borderGradient.enabled;
            this.backing.setBorderGradient(params.borderGradient);
            this.backing.borderSize = params.borderSize;
            this.backing.renderMeshVisual.mainPass.blendMode = BlendMode.PremultipliedAlphaAuto;
            // Depth-tested like the rest of the kit: the tooltip floats above the bar by
            // sitting nearer the viewer in +Z (see positionTooltip), and its label/icon
            // sit a further TOOLTIP_CONTENT_Z_OFFSET ahead of this backing — so layering
            // is decided by geometry, not by disabling depth or stacking render order.
            this.backing.renderMeshVisual.mainMaterial.mainPass.opacityFactor = 0;
            this.backing.renderOrder = this._renderOrder;
            this.backing.cornerRadius = 0.5;
            if (this._tailEnabled) {
                this.createTail(params);
            }
            if (this._useIcon) {
                if (!this._iconTexture) {
                    log.w("Tooltip: icon is enabled, but texture is not set. Icon will not be displayed.");
                }
                else {
                    this.createIcon();
                }
            }
            const textObject = global.scene.createSceneObject("TooltipText");
            this.managedSceneObjects.push(textObject);
            textObject.layer = this.sceneObject.layer;
            this.textComponent = textObject.createComponent("Component.Text");
            this.managedComponents.push(this.textComponent);
            this.textComponent.textFill.color = params.text.color;
            this.textComponent.horizontalAlignment = params.text.horizontalAlignment;
            this.textComponent.verticalAlignment = params.text.verticalAlignment;
            this.textComponent.enableRichText = params.text.enableRichText;
            this.textComponent.renderOrder = this._renderOrder + 1;
            this.textComponent.text = this._tip;
            this.textComponent.textFill.color = (0, color_1.withAlpha)(this.textComponent.textFill.color, 0);
            textObject.setParent(this.sceneObject);
            this.textTransform = textObject.getTransform();
            this.setOpacity(0);
            this.updateBackingSize();
            this.initialized = true;
            this.onInitializedEvent.invoke();
        }
        onAwake() {
            this.createEvent("OnStartEvent").bind(() => {
                this.initialize();
            });
            this.createEvent("LateUpdateEvent").bind(() => {
                if (this.isUpdatingBackingSize) {
                    this.calculateBackingSize();
                    this.onCompleteHandlers.forEach((handler) => {
                        handler();
                    });
                    this.onCompleteHandlers = [];
                }
            });
            this.createEvent("OnEnableEvent").bind(() => {
                // Re-enable managed components to match the current opacity, not unconditionally: a tooltip
                // re-enabled while faded to alpha 0 must stay released. Shape-backed components (backing, tail)
                // drive their own RMV from this enabled flag via Shape.OnEnable/OnDisable, so gating here never
                // resurrects a hidden renderable — unlike a blanket re-enable, which Shape's cascade turns back on.
                const visible = !isNull(this.backing) && this.backing.renderMeshVisual.mainPass.opacityFactor > 0;
                this.managedComponents.forEach((component) => {
                    if (!isNull(component) && component) {
                        component.enabled = visible;
                    }
                });
            });
            this.createEvent("OnDisableEvent").bind(() => {
                this.managedComponents.forEach((component) => {
                    if (!isNull(component) && component) {
                        component.enabled = false;
                    }
                });
            });
            this.createEvent("OnDestroyEvent").bind(() => {
                if (this.delayCancelToken) {
                    (0, FunctionTimingUtils_1.clearTimeout)(this.delayCancelToken);
                    this.delayCancelToken = null;
                }
                this.fadeCancelSet.cancel();
                this.managedComponents.forEach((component) => {
                    if (!isNull(component) && component) {
                        component.destroy();
                    }
                });
                this.managedComponents = [];
                this.managedSceneObjects.forEach((sceneObject) => {
                    if (!isNull(sceneObject) && sceneObject) {
                        sceneObject.destroy();
                    }
                });
                this.managedSceneObjects = [];
                this.onDestroyEvent.invoke();
            });
        }
        calculateBackingSize() {
            if (this.textComponent && this.backing) {
                const params = this.getTooltipParams();
                const textBoundingBox = this.textComponent.getBoundingBox();
                const textW = textBoundingBox.getSize().x;
                const textH = textBoundingBox.getSize().y;
                const hasIcon = this.iconSceneObject !== null;
                const iconS = this._iconScale.x;
                const iconExtra = hasIcon ? iconS + this._iconGap : 0;
                this._size.x = textW + params.padding.x * 2 + iconExtra;
                this._size.y = Math.max(textH, hasIcon ? iconS : 0) + params.padding.y * 2;
                this.backing.size = this._size;
                this.positionTail();
                (0, UIKitUtilities_1.setTextRect)(this.textComponent, this.textComponent.sceneObject, textW, textH);
                if (hasIcon) {
                    const halfW = this._size.x / 2;
                    const iconX = -halfW + params.padding.x + iconS / 2;
                    this._iconPosition.x = iconX;
                    this.iconTransform.setLocalPosition(this._iconPosition);
                    // The backing grew by iconExtra but is centered at origin, so
                    // half the extra went right — pushing the right edge past the
                    // text. Shift the text right by half the extra so it's centered
                    // in the text portion of the backing, not the full backing.
                    this._textPosition.x = iconExtra / 2;
                    this.textTransform.setLocalPosition(this._textPosition);
                }
                else {
                    this._textPosition.x = 0;
                    this.textTransform.setLocalPosition(this._textPosition);
                }
                this.isUpdatingBackingSize = false;
                this.onSizeChangedEvent.invoke(new vec2(this._size.x, this._size.y));
            }
        }
        setOpacity(opacity) {
            // Drive enabled-state from opacity so a faded tooltip releases its renderables instead of holding
            // render/mask cost at alpha 0. For Shape-backed visuals (backing, tail) toggle the component, not
            // the RMV directly: Shape mirrors its RMV from the component's enabled flag (Shape.OnEnable/
            // OnDisable), so the component stays the single owner and we don't fight Shape's enable cascade
            // (e.g. when the host SceneObject is re-enabled).
            this.backing.renderMeshVisual.mainPass.opacityFactor = opacity;
            this.backing.enabled = opacity > 0;
            this.textComponent.textFill.color = (0, color_1.withAlpha)(this.textComponent.textFill.color, opacity);
            this.textComponent.enabled = opacity > 0;
            if (this.tail) {
                this.tail.opacity = opacity;
                this.tail.enabled = opacity > 0;
            }
            if (this.iconImage) {
                this.iconImage.mainPass.baseColor = (0, color_1.withAlpha)(this.iconImage.mainPass.baseColor, opacity);
                this.iconImage.enabled = opacity > 0;
            }
        }
        createTail(params) {
            const tailObject = global.scene.createSceneObject("TooltipTail");
            this.managedSceneObjects.push(tailObject);
            tailObject.layer = this.sceneObject.layer;
            tailObject.setParent(this.sceneObject);
            const tail = tailObject.createComponent(Triangle_1.Triangle.getTypeName());
            this.managedComponents.push(tail);
            tail.size = this._tailSize;
            tail.baseColor = this.resolveTailColor(params);
            tail.initialize();
            tail.renderMeshVisual.mainPass.blendMode = BlendMode.PremultipliedAlphaAuto;
            // Layer the tail by depth like the backing, not by draw order. Under a
            // hierarchy-sorted Canvas the surrounding UI (e.g. a toolbar) draws by depth;
            // the tail's Triangle.mat ships depthTest/depthWrite off, so it neither wins
            // depth against nearer UI nor writes depth to protect its own pixels, and any
            // overlapping surface overdraws it. Enabling both lets the tail sit in front
            // via its +Z offset, exactly as the depth-tested backing already does.
            tail.renderMeshVisual.mainMaterial.mainPass.depthTest = true;
            tail.renderMeshVisual.mainMaterial.mainPass.depthWrite = true;
            tail.renderOrder = this._renderOrder;
            tail.opacity = this.backing.renderMeshVisual.mainPass.opacityFactor;
            this.tail = tail;
            this.applyTailRotation();
        }
        destroyTail() {
            if (!this.tail)
                return;
            const tailObj = this.tail.sceneObject;
            const idx = this.managedComponents.indexOf(this.tail);
            if (idx !== -1)
                this.managedComponents.splice(idx, 1);
            const objIdx = this.managedSceneObjects.indexOf(tailObj);
            if (objIdx !== -1)
                this.managedSceneObjects.splice(objIdx, 1);
            tailObj.destroy();
            this.tail = null;
        }
        applyTailRotation() {
            if (!this.tail)
                return;
            let rotZ = 0;
            // The unit mesh's apex points toward -Y. Rotate around +Z (right-hand rule)
            // to retarget: +π/2 sweeps -Y → +X (Right), -π/2 sweeps -Y → -X (Left).
            switch (this._tailDirection) {
                case TailDirection.Up:
                    rotZ = Math.PI;
                    break;
                case TailDirection.Right:
                    rotZ = Math.PI / 2;
                    break;
                case TailDirection.Left:
                    rotZ = -Math.PI / 2;
                    break;
                case TailDirection.Down:
                default:
                    rotZ = 0;
                    break;
            }
            this.tail.transform.setLocalRotation(quat.angleAxis(rotZ, vec3.forward()));
        }
        /**
         * Creates the icon Image following the same pattern as ElementContent's
         * createIconSceneObject: a SceneObject with an Image component using a
         * cloned IMAGE_MATERIAL_ASSET, sized via local scale.
         */
        createIcon() {
            if (!this._iconTexture)
                return;
            const iconObject = global.scene.createSceneObject("TooltipIcon");
            this.managedSceneObjects.push(iconObject);
            iconObject.layer = this.sceneObject.layer;
            iconObject.setParent(this.sceneObject);
            const image = iconObject.createComponent("Component.Image");
            image.mainMaterial = Assets_1.IMAGE_MATERIAL_ASSET.clone();
            image.mainPass.baseTex = this._iconTexture;
            image.stretchMode = StretchMode.Stretch;
            image.verticalAlignment = VerticalAlignment.Center;
            image.horizontalAlignment = HorizontalAlignment.Center;
            image.renderOrder = this._renderOrder + 1;
            image.mainPass.baseColor = (0, color_1.withAlpha)(image.mainPass.baseColor, this.backing.renderMeshVisual.mainPass.opacityFactor);
            this.managedComponents.push(image);
            this._iconScale.x = this._iconSize;
            this._iconScale.y = this._iconSize;
            this.iconTransform = iconObject.getTransform();
            this.iconTransform.setLocalScale(this._iconScale);
            this.iconSceneObject = iconObject;
            this.iconImage = image;
        }
        destroyIcon() {
            if (!this.iconSceneObject)
                return;
            const idx = this.managedComponents.indexOf(this.iconImage);
            if (idx !== -1)
                this.managedComponents.splice(idx, 1);
            const objIdx = this.managedSceneObjects.indexOf(this.iconSceneObject);
            if (objIdx !== -1)
                this.managedSceneObjects.splice(objIdx, 1);
            this.iconSceneObject.destroy();
            this.iconSceneObject = null;
            this.iconTransform = null;
            this.iconImage = null;
        }
        /**
         * Resolves the tail's solid fill color. Defaults to the backing gradient's
         * primary stop, which matches the System 3.0 design (uniform fill).
         */
        resolveTailColor(params) {
            return params.backingGradient.stop0?.color ?? DEFAULT_TAIL_COLOR;
        }
        /**
         * Snaps the tail to the appropriate edge of the freshly-sized backing.
         * `_tailOffsetAlongEdge` shifts the tail along the parallel axis (e.g.
         * left/right along the bottom edge for `Down`).
         */
        positionTail() {
            if (!this.tail)
                return;
            const offset = this._tailOffsetAlongEdge;
            const halfW = this._size.x / 2;
            const halfH = this._size.y / 2;
            const seam = TOOLTIP_TAIL_SEAM_OVERLAP;
            switch (this._tailDirection) {
                case TailDirection.Up:
                    this._tailPosition.x = offset;
                    this._tailPosition.y = halfH - seam;
                    this._tailPosition.z = 0;
                    break;
                case TailDirection.Left:
                    this._tailPosition.x = -halfW + seam;
                    this._tailPosition.y = offset;
                    this._tailPosition.z = 0;
                    break;
                case TailDirection.Right:
                    this._tailPosition.x = halfW - seam;
                    this._tailPosition.y = offset;
                    this._tailPosition.z = 0;
                    break;
                case TailDirection.Down:
                default:
                    this._tailPosition.x = offset;
                    this._tailPosition.y = -halfH + seam;
                    this._tailPosition.z = 0;
                    break;
            }
            this.tail.transform.setLocalPosition(this._tailPosition);
        }
    };
    __setFunctionName(_classThis, "Tooltip");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Tooltip = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Tooltip = _classThis;
})();
exports.Tooltip = Tooltip;
//# sourceMappingURL=Tooltip.js.map