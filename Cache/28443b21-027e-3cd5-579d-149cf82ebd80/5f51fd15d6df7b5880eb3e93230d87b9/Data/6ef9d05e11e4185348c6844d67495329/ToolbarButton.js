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
exports.ToolbarButton = void 0;
var __selfType = requireType("./ToolbarButton");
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
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const ThemeService_1 = require("../../../Themes/ThemeService");
const Assets_1 = require("../../../Utility/Assets");
const SceneUtilities_1 = require("../../../Utility/SceneUtilities");
const Button_1 = require("../../Button/Button");
const LongPressButton_1 = require("../../Button/LongPressButton");
const VoiceInputButton_1 = require("../../Button/VoiceInputButton");
const ElementContent_1 = require("../../Content/ElementContent");
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
const ToolbarItem_1 = require("./ToolbarItem");
const log = new NativeLogger_1.default("ToolbarButton");
const TEXT_ALIGNMENT_MAP = {
    [ToolbarSchema_1.ToolbarAlignment.LEFT]: ElementContent_1.TextAlignment.Left,
    [ToolbarSchema_1.ToolbarAlignment.CENTER]: ElementContent_1.TextAlignment.Center,
    [ToolbarSchema_1.ToolbarAlignment.RIGHT]: ElementContent_1.TextAlignment.Right
};
/**
 * Toolbar button item (rectangle or capsule, with optional icon and text). Obtain via {@link Toolbar.getItem} or {@link Toolbar.allItems}.
 * `config.behavior` picks what a press does: tap, toggle, hold (a LongPressButton) or voice (a
 * VoiceInputButton); see {@link ToolbarButtonBehavior}.
 */
let ToolbarButton = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = ToolbarItem_1.ToolbarItem;
    var ToolbarButton = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._elementContent = null;
            this.fillIconObject = null;
            this.fillIconImage = null;
            this.fillIconTransform = null;
            this.hasIcon = false;
            this.hasText = false;
            this._iconSize = null;
            this.textHiddenDueToSize = false;
            this.cachedNaturalTextWidth = null;
            this.hideTextRecheckUnsubscribe = null;
            this.iconPositionTween = new animate_1.CancelSet();
            // The icon slide's pending one-shot. Held so the next slide and release()
            // drop it: left behind by a change that never announced, it would fire on an
            // unrelated later presentation and slide the icon from a stale start.
            this.iconSlideUnsubscribe = null;
            // Set in release(). Gates the one-shot layout and presentation callbacks,
            // which can still be pending when the item is destroyed, so none of them
            // starts a tween.
            this.released = false;
            this.DEFAULT_ICON_SIZE = 1.1;
            this.MIN_BUTTON_SIZE = 3.0;
            this.DEFAULT_TEXT_SIZE = 30;
            this.TEXT_PADDING = 1;
            this.VERTICAL_PADDING = 0.5;
            this.ICON_TEXT_SPACING = 0.6;
            this.HIDE_TEXT_PADDING = 0.3;
            this.HIDE_TEXT_THRESHOLD_FACTOR = 0.85;
            this.ICON_TWEEN_DURATION = 0.2;
            this.FILL_ICON_Z_POSITION = new vec3(0, 0, 0.1);
            this.MIN_BUTTON_SIZE_VEC2 = new vec2(this.MIN_BUTTON_SIZE, this.MIN_BUTTON_SIZE);
        }
        __initialize() {
            super.__initialize();
            this._elementContent = null;
            this.fillIconObject = null;
            this.fillIconImage = null;
            this.fillIconTransform = null;
            this.hasIcon = false;
            this.hasText = false;
            this._iconSize = null;
            this.textHiddenDueToSize = false;
            this.cachedNaturalTextWidth = null;
            this.hideTextRecheckUnsubscribe = null;
            this.iconPositionTween = new animate_1.CancelSet();
            // The icon slide's pending one-shot. Held so the next slide and release()
            // drop it: left behind by a change that never announced, it would fire on an
            // unrelated later presentation and slide the icon from a stale start.
            this.iconSlideUnsubscribe = null;
            // Set in release(). Gates the one-shot layout and presentation callbacks,
            // which can still be pending when the item is destroyed, so none of them
            // starts a tween.
            this.released = false;
            this.DEFAULT_ICON_SIZE = 1.1;
            this.MIN_BUTTON_SIZE = 3.0;
            this.DEFAULT_TEXT_SIZE = 30;
            this.TEXT_PADDING = 1;
            this.VERTICAL_PADDING = 0.5;
            this.ICON_TEXT_SPACING = 0.6;
            this.HIDE_TEXT_PADDING = 0.3;
            this.HIDE_TEXT_THRESHOLD_FACTOR = 0.85;
            this.ICON_TWEEN_DURATION = 0.2;
            this.FILL_ICON_Z_POSITION = new vec3(0, 0, 0.1);
            this.MIN_BUTTON_SIZE_VEC2 = new vec2(this.MIN_BUTTON_SIZE, this.MIN_BUTTON_SIZE);
        }
        /** Underlying button component. */
        get buttonComponent() {
            return this.button;
        }
        /** Companion content component hosting the label and fixed-size icon, or null for icon-FILL and empty buttons. */
        get elementContent() {
            return this._elementContent;
        }
        /** What a press does; `tap` unless the config chose otherwise. */
        get behavior() {
            return this.buttonConfig.behavior ?? ToolbarSchema_1.ToolbarButtonBehavior.TAP;
        }
        /**
         * A `toggle` button's latch, or whether a `voice` button is listening. Writes
         * are ignored for the other behaviours, which have no on state to set.
         */
        get isOn() {
            return this.button.isOn;
        }
        set isOn(value) {
            if (this.behavior === ToolbarSchema_1.ToolbarButtonBehavior.TOGGLE || this.behavior === ToolbarSchema_1.ToolbarButtonBehavior.VOICE) {
                this.button.isOn = value;
            }
        }
        /** The LongPressButton behind a `hold` button, else null. Its `reset()` re-arms a completed hold. */
        get longPressButton() {
            return this.button instanceof LongPressButton_1.LongPressButton ? this.button : null;
        }
        /** The VoiceInputButton behind a `voice` button, else null. */
        get voiceInputButton() {
            return this.button instanceof VoiceInputButton_1.VoiceInputButton ? this.button : null;
        }
        /** Button label text. */
        get text() {
            return this.buttonConfig.text ?? this._elementContent?.text ?? "";
        }
        set text(value) {
            if (this.rejectsLabelWrite("text")) {
                return;
            }
            this.buttonConfig.text = value;
            this.hasText = value.length > 0;
            if (!value && !this._elementContent) {
                return;
            }
            const content = this.ensureElementContent();
            // While hidden the label component does not exist, so the stale cached width
            // keeps the re-show threshold answerable; it refreshes on the next visible pass.
            if (!this.textHiddenDueToSize) {
                this.cachedNaturalTextWidth = null;
                content.text = value;
            }
        }
        /** Button icon texture. */
        get icon() {
            return this.buttonConfig.icon;
        }
        set icon(value) {
            if (!value || this.rejectsLabelWrite("icon"))
                return;
            const config = this.buttonConfig;
            config.icon = value;
            this.hasIcon = true;
            const iconSizeMode = config.iconSizeMode || ToolbarSchema_1.ToolbarIconSizeMode.FIXED;
            if (iconSizeMode === ToolbarSchema_1.ToolbarIconSizeMode.FILL) {
                if (this.fillIconImage) {
                    this.fillIconImage.mainPass.baseTex = value;
                }
                else {
                    this.createFillIcon(value);
                }
                this.syncFillIconSize();
            }
            else {
                const content = this.ensureElementContent();
                content.leadingIconSize = this.iconSize;
                content.leadingIcon = value;
                this.applyContentLayout(content);
            }
        }
        /** Label size, as a raw size or a TextStylePresets ranking. Defaults to 30. */
        get textSize() {
            return this.buttonConfig.textSize ?? this.DEFAULT_TEXT_SIZE;
        }
        set textSize(value) {
            this.buttonConfig.textSize = value;
            if (this._elementContent) {
                this.applyTextSize(this._elementContent, value);
            }
        }
        /** Fixed-mode icon cell size in centimeters. Defaults to the standard toolbar icon size. */
        get iconSize() {
            return this._iconSize ?? this.DEFAULT_ICON_SIZE;
        }
        set iconSize(value) {
            this._iconSize = value;
            if (this._elementContent && this.hasIcon) {
                this._elementContent.leadingIconSize = value;
            }
        }
        /** Icon alignment within the button. */
        set iconAlignment(value) {
            this.buttonConfig.iconAlignment = value;
            if (this._elementContent) {
                this.applyContentLayout(this._elementContent);
            }
        }
        /** Intrinsic size from config or measured from the content layout. */
        get intrinsicSize() {
            const config = this.buttonConfig;
            if (config.size instanceof vec2) {
                return config.size;
            }
            return this.measureIntrinsicSize() ?? config.minSize ?? this.MIN_BUTTON_SIZE_VEC2;
        }
        /** Called by the toolbar when the item is created. Not intended for external callers. */
        initializeWithConfig(config) {
            this._config = config;
            // A voice button keeps VoiceInputButton's own mic icon content, which adopts
            // any ElementContent on its object, so the wrapper builds no label for it.
            const voice = config.behavior === ToolbarSchema_1.ToolbarButtonBehavior.VOICE;
            if (voice && (config.icon || config.text)) {
                log.w(`"${config.id}": a voice button keeps its own mic icon; the icon and text config are ignored`);
            }
            this.hasIcon = !voice && !!config.icon;
            const iconSizeMode = config.iconSizeMode || ToolbarSchema_1.ToolbarIconSizeMode.FIXED;
            this.hasText = !voice && iconSizeMode !== ToolbarSchema_1.ToolbarIconSizeMode.FILL && !!config.text;
            this.createButton(config);
            const size = this.intrinsicSize;
            this._size = new vec3(size.x, size.y, 0);
            super.initializeWithConfig(config);
        }
        /** Size mode: fill or manual from config.size. */
        getSizeMode() {
            return (0, ToolbarSchema_1.getSizeModeFromSize)(this.buttonConfig.size);
        }
        applyLayoutSize(size, transpose) {
            const contentSize = transpose ? new vec2(size.y, size.x) : size;
            this.computedSize = size;
            this.buttonComponent.size = new vec3(contentSize.x, contentSize.y, 0);
            this.transform.setLocalScale(vec3.one());
        }
        /**
         * Applies a render order to the button, its label content and its fill icon,
         * and nothing else: visibility and opacity belong to `setVisualAlpha`, so a
         * consumer's `elementContent.setRenderingEnabled(false)` holds across the
         * per-pass calls an attached item receives.
         */
        applyRenderOrder(renderOrder) {
            if (renderOrder === undefined) {
                return;
            }
            if (this.button) {
                // Through the Button's own setter, so button.renderOrder stays the truth.
                this.button.renderOrder = renderOrder;
            }
            if (this._elementContent) {
                this._elementContent.renderOrder = renderOrder;
            }
            if (this.fillIconImage) {
                this.fillIconImage.renderOrder = renderOrder;
            }
        }
        /** Called when the toolbar applies the item's final cell size (e.g. fill or manual). */
        onLayoutSizeApplied() {
            this.updateHideTextState();
            this.syncFillIconSize();
        }
        /**
         * Stops the icon tween and drops the pending one-shots before the base
         * destroys the objects they write to. IK's animate() runs every animation
         * from one shared handler with no try/catch, so a tween left writing to a
         * destroyed icon transform would lose itself and every animation queued
         * after it, and Lens Studio never calls a handler that threw again, so every
         * animation in the lens would stop for good.
         */
        release() {
            this.released = true;
            this.iconPositionTween.cancel();
            this.hideTextRecheckUnsubscribe?.();
            this.hideTextRecheckUnsubscribe = null;
            this.iconSlideUnsubscribe?.();
            this.iconSlideUnsubscribe = null;
            super.release();
        }
        onInactiveChanged(inactive) {
            if (this.button) {
                this.button.inactive = inactive;
            }
        }
        setVisualAlpha(alpha, effectiveAlpha) {
            if (this.button) {
                if (this.button.visual?.renderMeshVisual) {
                    this.button.visual.renderMeshVisual.enabled = alpha > 0;
                }
                this.button.opacity = alpha;
            }
            // The plate and the ElementContent get the undimmed alpha: the button's
            // inactive state already re-resolves both to the theme's inactive colors, so
            // multiplying DISABLED_ALPHA in as well would double-dim them. The fill icon
            // is a plain Image outside the theme, so it takes the dimmed effectiveAlpha.
            // An `inactive` toggle re-derives through here too (the base class's
            // updateDisabledVisuals), so a toggle and a fade always agree.
            this.applyContentAlpha(alpha, effectiveAlpha);
        }
        get buttonConfig() {
            return this._config;
        }
        applyContentAlpha(contentAlpha, fillIconAlpha) {
            if (this._elementContent) {
                this._elementContent.opacity = contentAlpha;
            }
            if (this.fillIconImage) {
                const currentColor = this.fillIconImage.mainPass.baseColor;
                this.fillIconImage.mainPass.baseColor = new vec4(currentColor.r, currentColor.g, currentColor.b, fillIconAlpha);
            }
        }
        createButton(config) {
            // The canonical Button and its companions (ElementContent label, fill icon)
            // live on the Content child so the child's own ElementHandler owns size; the
            // wrapper's anchor SceneObject stays pinned at container-local origin.
            this.button = this.createButtonComponent(config);
            this.managedComponents.add(this.button);
            this.applyButtonVariant(config);
            const iconSizeMode = config.iconSizeMode || ToolbarSchema_1.ToolbarIconSizeMode.FIXED;
            if (this.hasText || (this.hasIcon && iconSizeMode !== ToolbarSchema_1.ToolbarIconSizeMode.FILL)) {
                this.createElementContent(config);
            }
            this.button.initialize();
            // Flat at the item's order (the toolbar's base unless config.renderOrder):
            // under the toolbar's Canvas the plate, this button and its companions sort
            // by tree order and z, not by a per-item bump.
            this.button.renderOrder = this.renderOrder;
            if (this._elementContent) {
                this._elementContent.renderOrder = this.button.renderOrder;
            }
            this.button.onTriggerUp.add((e) => this.invokeOnTriggerUp(e));
            this.button.onTriggerDown.add((e) => this.invokeOnTriggerDown(e));
            this.button.onHoverEnter.add((e) => this.invokeOnHoverEnter(e));
            this.button.onHoverExit.add((e) => this.invokeOnHoverExit(e));
            if (this.button.visual?.renderMeshVisual) {
                this.button.visual.renderMeshVisual.mainMaterial.mainPass.blendMode = BlendMode.PremultipliedAlphaAuto;
            }
            this.wireBehaviorCallbacks(config);
            if (this.hasIcon && iconSizeMode === ToolbarSchema_1.ToolbarIconSizeMode.FILL && config.icon) {
                this.createFillIcon(config.icon);
            }
        }
        applyButtonVariant(config) {
            // VoiceInputButton pins System 3.0 and its own style, and its size setter
            // re-applies the field corner radius, so shape, theme and style would be
            // dropped or undone; setVariant would only warn about them.
            if (config.behavior === ToolbarSchema_1.ToolbarButtonBehavior.VOICE) {
                return;
            }
            const buttonType = config.buttonType || ToolbarSchema_1.ToolbarButtonType.RECTANGLE;
            const shape = buttonType === ToolbarSchema_1.ToolbarButtonType.CAPSULE ? "Capsule" : "Rectangle";
            let theme = config.theme;
            let style = config.style;
            // Button drops shape and style writes while the theme override is "Inherited",
            // so a capsule or explicit style without a theme resolves the active theme;
            // pinning the theme's default style keeps inherited-style resolution unchanged.
            if (!theme && (shape === "Capsule" || style)) {
                const currentTheme = ThemeService_1.ThemeService.getInstance().currentTheme;
                theme = currentTheme.name;
                style = style ?? currentTheme.defaultStyleName;
            }
            if (theme) {
                this.button.setVariant({ theme, shape, style });
            }
        }
        // The Button subclass the behaviour needs. Toggle mode and a starting state
        // are set before initialize(), where BaseButton reads them; a LongPressButton's
        // 0 durations mean "the theme's", so only positive values are forwarded.
        createButtonComponent(config) {
            const host = this._contentObject;
            switch (config.behavior ?? ToolbarSchema_1.ToolbarButtonBehavior.TAP) {
                case ToolbarSchema_1.ToolbarButtonBehavior.HOLD: {
                    const button = host.createComponent(LongPressButton_1.LongPressButton.getTypeName());
                    if (config.holdSeconds) {
                        button.holdSeconds = config.holdSeconds;
                    }
                    if (config.drainSeconds) {
                        button.drainSeconds = config.drainSeconds;
                    }
                    if (config.repeatable !== undefined) {
                        button.repeatable = config.repeatable;
                    }
                    return button;
                }
                case ToolbarSchema_1.ToolbarButtonBehavior.VOICE: {
                    const button = host.createComponent(VoiceInputButton_1.VoiceInputButton.getTypeName());
                    if (config.voiceFormat) {
                        button.format = config.voiceFormat;
                    }
                    return button;
                }
                case ToolbarSchema_1.ToolbarButtonBehavior.TOGGLE: {
                    const button = host.createComponent(Button_1.Button.getTypeName());
                    button.setIsToggleable(true);
                    if (config.isOn !== undefined) {
                        button.isOn = config.isOn;
                    }
                    return button;
                }
                default:
                    return host.createComponent(Button_1.Button.getTypeName());
            }
        }
        // The behaviour's own callbacks, on top of the trigger and hover ones every
        // item wires in setupCallbacks. Called once the button is initialized.
        wireBehaviorCallbacks(config) {
            const onToggled = config.onToggled;
            const hasOnState = this.behavior === ToolbarSchema_1.ToolbarButtonBehavior.TOGGLE || this.behavior === ToolbarSchema_1.ToolbarButtonBehavior.VOICE;
            if (onToggled && hasOnState) {
                this.button.onValueChange.add((value) => onToggled(value === 1));
            }
            const longPress = this.longPressButton;
            if (longPress) {
                if (config.onHoldStart) {
                    longPress.onHoldStart.add(config.onHoldStart);
                }
                if (config.onHoldComplete) {
                    longPress.onHoldComplete.add(config.onHoldComplete);
                }
                if (config.onHoldCanceled) {
                    longPress.onHoldCanceled.add(config.onHoldCanceled);
                }
            }
            const voice = this.voiceInputButton;
            if (voice) {
                const onListeningUpdate = config.onListeningUpdate;
                if (onListeningUpdate) {
                    voice.onListeningUpdate.add(([text, isFinal]) => onListeningUpdate(text, isFinal));
                }
                if (config.onListeningError) {
                    voice.onListeningError.add(config.onListeningError);
                }
            }
        }
        // A voice button's label and icon belong to VoiceInputButton: a wrapper
        // ElementContent on the same object would be adopted as its icon content.
        rejectsLabelWrite(what) {
            if (!this.voiceInputButton) {
                return false;
            }
            log.w(`"${this.id}": a voice button keeps its own mic icon; the ${what} write is ignored`);
            return true;
        }
        // A ranking carries its own size and weight, so the two forms are exclusive:
        // clearing the ranking is what lets a raw size take effect again.
        applyTextSize(content, textSize) {
            if (typeof textSize === "string") {
                content.ranking = textSize;
                return;
            }
            content.ranking = null;
            content.textSize = textSize ?? this.DEFAULT_TEXT_SIZE;
        }
        createElementContent(config) {
            const content = this._contentObject.createComponent(ElementContent_1.ElementContent.getTypeName());
            this._elementContent = content;
            this.applyTextSize(content, config.textSize);
            // Toolbar labels never wrap: a squeezed cell keeps a single line (legacy
            // behavior) instead of splitting the label across lines.
            content.wrapText = false;
            content.spacing = this.ICON_TEXT_SPACING;
            content.padding = {
                top: this.VERTICAL_PADDING,
                right: this.TEXT_PADDING,
                bottom: this.VERTICAL_PADDING,
                left: this.TEXT_PADDING
            };
            if (this.hasText && config.text) {
                content.text = config.text;
            }
            if (this.hasIcon && config.icon) {
                content.leadingIconSize = this.iconSize;
                content.leadingIcon = config.icon;
            }
            this.applyContentLayout(content);
            return content;
        }
        applyContentLayout(content) {
            const config = this.buttonConfig;
            const iconAlignment = config.iconAlignment || ToolbarSchema_1.ToolbarHorizontalAlignment.LEFT;
            const textAlignment = config.textAlignment || ToolbarSchema_1.ToolbarAlignment.CENTER;
            content.iconLayout = iconAlignment === ToolbarSchema_1.ToolbarHorizontalAlignment.RIGHT ? ElementContent_1.IconLayout.Right : ElementContent_1.IconLayout.Left;
            // Centered icon+text moves as one group: Fit sizing hugs the text's natural
            // width so justifyContent centers the icon+label pair like the legacy layout.
            content.textSizing =
                iconAlignment === ToolbarSchema_1.ToolbarHorizontalAlignment.CENTER && this.hasIcon && this.hasText
                    ? ElementContent_1.TextSizing.Fit
                    : ElementContent_1.TextSizing.Hug;
            content.textAlignment = TEXT_ALIGNMENT_MAP[textAlignment] ?? ElementContent_1.TextAlignment.Center;
        }
        ensureElementContent() {
            if (this._elementContent) {
                return this._elementContent;
            }
            const content = this.createElementContent(this.buttonConfig);
            if (this.button) {
                content.renderOrder = this.button.renderOrder;
            }
            return content;
        }
        createFillIcon(texture) {
            this.fillIconObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)("Icon", this._contentObject);
            this.managedSceneObjects.add(this.fillIconObject);
            this.fillIconTransform = this.fillIconObject.getTransform();
            this.fillIconImage = this.fillIconObject.createComponent("Component.Image");
            this.fillIconImage.mainMaterial = Assets_1.IMAGE_MATERIAL_ASSET.clone();
            this.fillIconImage.mainPass.baseTex = texture;
            this.fillIconImage.stretchMode = StretchMode.Stretch;
            this.fillIconImage.verticalAlignment = VerticalAlignment.Center;
            this.fillIconImage.horizontalAlignment = HorizontalAlignment.Center;
            this.fillIconImage.renderOrder = this.button?.renderOrder ?? this.renderOrder;
            this.syncFillIconSize();
            this.fillIconTransform.setLocalPosition(this.FILL_ICON_Z_POSITION);
        }
        syncFillIconSize() {
            if (!this.fillIconTransform || !this.button) {
                return;
            }
            const buttonSize = this.button.size;
            this.fillIconTransform.setLocalScale(new vec3(buttonSize.x, buttonSize.y, 1));
        }
        measureIntrinsicSize() {
            const elementContent = this._elementContent;
            const layout = elementContent?.layout;
            if (!elementContent || !layout) {
                return null;
            }
            // An unresolved label measures zero but padding+icon still yield a positive
            // content size; treat that half-measured state as not-yet-measurable so the
            // config/min-size fallback applies instead of a truncated width.
            if (this.hasText && elementContent.measureNaturalTextWidth() === null) {
                return null;
            }
            const content = layout.computeContentSize();
            if (content.width <= 0 || content.height <= 0 || !isFinite(content.width) || !isFinite(content.height)) {
                return null;
            }
            return new vec2(Math.max(content.width, this.MIN_BUTTON_SIZE), Math.max(content.height, this.MIN_BUTTON_SIZE));
        }
        updateHideTextState() {
            const config = this.buttonConfig;
            if (!config.hideTextWhenTooSmall || !this.hasIcon || !this.hasText || !this._elementContent) {
                return;
            }
            this.refreshCachedTextWidth();
            if (this.cachedNaturalTextWidth === null) {
                // Nothing measurable yet: a fresh label's first query can come back
                // pending, or the content has not built its Text at all, and the toolbar
                // may never run another layout pass. Re-check when the content can next
                // answer; see scheduleHideTextRecheck.
                this.scheduleHideTextRecheck();
                return;
            }
            const textWidth = this.cachedNaturalTextWidth + this.HIDE_TEXT_PADDING * 2;
            const minWidthForBoth = this.iconSize + this.ICON_TEXT_SPACING + textWidth + this.TEXT_PADDING * 2;
            const hideThreshold = minWidthForBoth * this.HIDE_TEXT_THRESHOLD_FACTOR;
            const actualButtonWidth = this.button.size.x;
            if (actualButtonWidth < hideThreshold && !this.textHiddenDueToSize) {
                this.textHiddenDueToSize = true;
                this.animateIconAcrossContentChange(() => {
                    this._elementContent.text = "";
                });
            }
            else if (actualButtonWidth >= hideThreshold && this.textHiddenDueToSize) {
                this.textHiddenDueToSize = false;
                this.animateIconAcrossContentChange(() => {
                    this._elementContent.text = this.buttonConfig.text ?? "";
                });
            }
        }
        // A re-created label measures null on its first layout pass and while hidden the
        // Text component does not exist at all, so threshold checks run on the last valid
        // measurement instead of flapping on degenerate reads.
        refreshCachedTextWidth() {
            if (this.textHiddenDueToSize) {
                return;
            }
            const natural = this._elementContent?.measureNaturalTextWidth();
            if (natural !== null && natural !== undefined) {
                this.cachedNaturalTextWidth = natural;
            }
        }
        // Re-checks on the content's NEXT LAYOUT PASS. The text handler has just
        // measured the label there, so this check's own query is a cache hit, which
        // also clears a pending answer its earlier query left on the content; still
        // unmeasurable, it re-arms. onPresentationReady alone is the wrong trigger for
        // a retry: it fires once per request generation and never again for one that
        // already announced, and presentationReady reads false whenever anything is
        // pending, so "not yet" and "already announced" look alike. It stays as the
        // second trigger because a content that has not built yet has no layout to
        // wait on, and its first presentation is the first moment the label is
        // measurable. Whichever fires first runs the check and drops both; the
        // identity test skips a stale call from an event snapshot already in flight.
        scheduleHideTextRecheck() {
            if (this.hideTextRecheckUnsubscribe) {
                return;
            }
            const content = this._elementContent;
            if (!content) {
                return;
            }
            const unsubscribes = [];
            const unsubscribeAll = () => {
                for (const unsubscribe of unsubscribes) {
                    unsubscribe();
                }
            };
            const recheck = () => {
                if (this.hideTextRecheckUnsubscribe !== unsubscribeAll) {
                    return;
                }
                unsubscribeAll();
                this.hideTextRecheckUnsubscribe = null;
                if (this.released) {
                    return;
                }
                this.updateHideTextState();
            };
            unsubscribes.push(content.onPresentationReady.add(recheck));
            const layout = content.layout;
            if (layout) {
                unsubscribes.push(layout.onLayoutComplete.add(recheck));
            }
            this.hideTextRecheckUnsubscribe = unsubscribeAll;
        }
        // Slides the icon from where the label change finds it to where it lands.
        // The label write starts a new presentation generation, so the content's
        // next onPresentationReady is this change's: it fires once the new label is
        // measured and laid out, when the icon's target is final. The content
        // layout's onLayoutComplete is too early: showing a label creates a new
        // Text, and the first pass after that runs before the Text is measured. In
        // Lens Studio that pass put a centred icon at a provisional spot past its
        // final one, and a slide keyed on it ended there. The one-shot
        // lives in iconSlideUnsubscribe, so a newer slide replaces it and release()
        // drops it; the identity test skips a superseded call from an event snapshot
        // already in flight.
        animateIconAcrossContentChange(mutate) {
            this.iconSlideUnsubscribe?.();
            this.iconSlideUnsubscribe = null;
            const content = this._elementContent;
            const iconObject = content?.leadingIconObject;
            if (!content || !iconObject) {
                mutate();
                return;
            }
            const iconTransform = iconObject.getTransform();
            const startPosition = iconTransform.getLocalPosition();
            const unsubscribe = content.onPresentationReady.add(() => {
                if (this.iconSlideUnsubscribe !== unsubscribe) {
                    return;
                }
                unsubscribe();
                this.iconSlideUnsubscribe = null;
                // Never start a tween for a released item or a vanished icon: the tween's
                // writes would land on destroyed objects inside animate()'s shared handler.
                if (this.released || isNull(iconObject)) {
                    return;
                }
                const targetPosition = iconTransform.getLocalPosition();
                if (targetPosition.distance(startPosition) < 0.001) {
                    return;
                }
                iconTransform.setLocalPosition(startPosition);
                this.iconPositionTween.cancel();
                (0, animate_1.default)({
                    duration: this.ICON_TWEEN_DURATION,
                    // The icon object can also be destroyed while the button lives on (a
                    // consumer clearing elementContent.leadingIcon destroys it), which
                    // release() does not cover. Bail and cancel rather than write to it.
                    update: (t) => {
                        if (isNull(iconObject)) {
                            this.iconPositionTween.cancel();
                            return;
                        }
                        iconTransform.setLocalPosition(vec3.lerp(startPosition, targetPosition, t));
                    },
                    ended: () => {
                        if (!isNull(iconObject)) {
                            iconTransform.setLocalPosition(targetPosition);
                        }
                    },
                    cancelSet: this.iconPositionTween
                });
            });
            this.iconSlideUnsubscribe = unsubscribe;
            mutate();
        }
    };
    __setFunctionName(_classThis, "ToolbarButton");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ToolbarButton = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ToolbarButton = _classThis;
})();
exports.ToolbarButton = ToolbarButton;
//# sourceMappingURL=ToolbarButton.js.map