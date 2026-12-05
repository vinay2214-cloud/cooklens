"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Button_1 = require("../../Button/Button");
const ElementContent_1 = require("../../Content/ElementContent");
const FrameButtonSettings_1 = require("../FrameButtonSettings");
const FramePanelVisual_1 = require("../FramePanelVisual");
const closeIcon = requireAsset("Icons.lspkg/Iconography/System/close.png");
/**
 * ButtonHandler — manages the close button on every frame. Follow lives in
 * {@link RightDrawer}. The close button is a Prism `Button` with an
 * `ElementContent` companion icon.
 */
class ButtonHandler {
    set closeButtonOffset(value) {
        if (value === undefined) {
            return;
        }
        this._closeButtonOffset = value;
        this.resize();
    }
    get closeButtonOffset() {
        return this._closeButtonOffset;
    }
    constructor(options) {
        this.options = options;
        this.closeContent = null;
        this._opacity = 1;
        this._renderOrder = 0;
        this._runtimeEnabled = true;
        this._destroyed = false;
        this._closeButtonOffset = vec3.zero();
        this._closeButtonEnabled = false;
        this._closeButtonSuppressed = false;
        this.frame = this.options.frame;
    }
    enableCloseButton(enable) {
        if (this._destroyed)
            return;
        this._closeButtonEnabled = enable;
        // Creation follows the request, not the composed visibility: a composing
        // component may ask for the affordance while its own policy withholds it,
        // and callers still expect `frame.closeButton` to exist so they can wire
        // an icon or a handler to it.
        if (enable && !this.closeButton) {
            this.createCloseButton();
        }
        this.refreshCloseButtonState();
    }
    /**
     * Withholds the close affordance without touching the request, so a
     * composing component's policy cannot be punched open by a consumer setting
     * {@link Frame.showCloseButton}. The request is re-derived when suppression
     * lifts, so a write made during the window lands intact.
     */
    setCloseButtonSuppressed(suppressed) {
        if (this._destroyed)
            return;
        this._closeButtonSuppressed = suppressed;
        this.refreshCloseButtonState();
    }
    refreshCloseButtonState() {
        if (!this.closeButton)
            return;
        this.applyButtonState(this.closeButton, this.closeContent, this._closeButtonEnabled && !this._closeButtonSuppressed);
    }
    /** Suspend hit-testing/visuals without changing authored enabled states. */
    setRuntimeEnabled(enabled) {
        if (this._destroyed)
            return;
        this._runtimeEnabled = enabled;
        this.refreshCloseButtonState();
    }
    /** Stop updating buttons; child SceneObjects die with the Frame visual. */
    destroy() {
        this._destroyed = true;
    }
    createCloseButton() {
        const settings = FrameButtonSettings_1.FRAME_BUTTON_SETTINGS;
        const buttonObject = global.scene.createSceneObject("FrameButton");
        buttonObject.setParent(this.frame.frameObject);
        buttonObject.layer = this.frame.frameObject.layer;
        const thisButton = buttonObject.createComponent(Button_1.Button.getTypeName());
        thisButton.setVariant({ theme: "System 3.0", shape: "Rectangle", style: "Prism" });
        // Depth comes from FramePanelVisual.PANEL_CLOSE_BUTTON_DEPTH; the
        // anchor z in FramePanelVisual.getButtonAnchor("close", …) is half
        // this so the back face lands flush with the body's front plane.
        thisButton.size = new vec3(settings.buttonSize, settings.buttonSize, FramePanelVisual_1.PANEL_CLOSE_BUTTON_DEPTH);
        thisButton.onTriggerUp.add(() => this.options.onButtonTriggerUp());
        thisButton.initialize();
        const content = buttonObject.createComponent(ElementContent_1.ElementContent.getTypeName());
        content.leadingIconSize = settings.iconSize;
        content.leadingIcon = closeIcon;
        this.closeButton = thisButton;
        this.closeContent = content;
        this.applyRenderOrder(thisButton, content);
        this.applyButtonState(thisButton, content, true);
        this.resize();
    }
    resize() {
        if (this._destroyed)
            return;
        const { buttonSize, offset } = FrameButtonSettings_1.FRAME_BUTTON_SETTINGS;
        const totalSize = this.frame.totalSize;
        const visual = this.frame.frameVisual;
        // Keep the Prism depth set at creation; writing a different z here
        // would break the back-face-flush-with-body alignment.
        const size = new vec3(buttonSize, buttonSize, FramePanelVisual_1.PANEL_CLOSE_BUTTON_DEPTH);
        if (this.closeButton) {
            this.closeButton.size = size;
            const anchor = visual.getButtonAnchor("close", totalSize, buttonSize, offset);
            this.closeButton.transform.setLocalPosition(anchor.add(this._closeButtonOffset));
        }
        if (this.closeContent) {
            this.closeContent.leadingIconSize = FrameButtonSettings_1.FRAME_BUTTON_SETTINGS.iconSize;
        }
    }
    set opacity(alpha) {
        if (alpha === undefined) {
            return;
        }
        if (this._destroyed)
            return;
        this._opacity = alpha;
        this.refreshCloseButtonState();
    }
    set renderOrder(renderOrder) {
        if (renderOrder === undefined) {
            return;
        }
        if (this._destroyed)
            return;
        this._renderOrder = renderOrder;
        if (this.closeButton)
            this.applyRenderOrder(this.closeButton, this.closeContent);
    }
    applyButtonState(button, content, enabled) {
        const visible = enabled && this._runtimeEnabled && this._opacity > 0;
        button.sceneObject.enabled = visible;
        button.opacity = this._opacity;
        if (content) {
            content.opacity = this._opacity;
            content.setRenderingEnabled(visible);
        }
    }
    applyRenderOrder(button, content) {
        button.renderOrder = this._renderOrder;
        // Flat renderOrder: under the frame's canvas, layering comes from
        // hierarchy order (icon container is a child of the button object) plus
        // ElementContent's z gap — offsets would override the canvas sorting.
        if (content)
            content.renderOrder = this._renderOrder;
    }
}
exports.default = ButtonHandler;
//# sourceMappingURL=ButtonHandler.js.map