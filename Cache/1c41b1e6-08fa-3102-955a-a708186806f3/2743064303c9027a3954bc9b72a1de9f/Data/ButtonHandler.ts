import {Button} from "../../Button/Button"
import {ElementContent} from "../../Content/ElementContent"
import {Frame} from "../Frame"
import {FRAME_BUTTON_SETTINGS} from "../FrameButtonSettings"
import {PANEL_CLOSE_BUTTON_DEPTH} from "../FramePanelVisual"

type ButtonHandlerConfig = {
  frame: Frame
  onButtonTriggerUp: () => void
}

const closeIcon: Texture = requireAsset("Icons.lspkg/Iconography/System/close.png") as Texture

/**
 * ButtonHandler — manages the close button on every frame. Follow lives in
 * {@link RightDrawer}. The close button is a Prism `Button` with an
 * `ElementContent` companion icon.
 */
export default class ButtonHandler {
  public closeButton: Button

  private closeContent: ElementContent | null = null
  private _opacity: number = 1
  private _renderOrder: number = 0
  private _runtimeEnabled: boolean = true
  private _destroyed: boolean = false

  private _closeButtonOffset: vec3 = vec3.zero()
  private _closeButtonEnabled: boolean = false
  private _closeButtonSuppressed: boolean = false
  public set closeButtonOffset(value: vec3) {
    if (value === undefined) {
      return
    }
    this._closeButtonOffset = value
    this.resize()
  }
  public get closeButtonOffset(): vec3 {
    return this._closeButtonOffset
  }

  private frame: Frame = this.options.frame

  public constructor(private options: ButtonHandlerConfig) {}

  public enableCloseButton(enable: boolean) {
    if (this._destroyed) return
    this._closeButtonEnabled = enable
    // Creation follows the request, not the composed visibility: a composing
    // component may ask for the affordance while its own policy withholds it,
    // and callers still expect `frame.closeButton` to exist so they can wire
    // an icon or a handler to it.
    if (enable && !this.closeButton) {
      this.createCloseButton()
    }
    this.refreshCloseButtonState()
  }

  /**
   * Withholds the close affordance without touching the request, so a
   * composing component's policy cannot be punched open by a consumer setting
   * {@link Frame.showCloseButton}. The request is re-derived when suppression
   * lifts, so a write made during the window lands intact.
   */
  public setCloseButtonSuppressed(suppressed: boolean): void {
    if (this._destroyed) return
    this._closeButtonSuppressed = suppressed
    this.refreshCloseButtonState()
  }

  private refreshCloseButtonState(): void {
    if (!this.closeButton) return
    this.applyButtonState(this.closeButton, this.closeContent, this._closeButtonEnabled && !this._closeButtonSuppressed)
  }

  /** Suspend hit-testing/visuals without changing authored enabled states. */
  public setRuntimeEnabled(enabled: boolean): void {
    if (this._destroyed) return
    this._runtimeEnabled = enabled
    this.refreshCloseButtonState()
  }

  /** Stop updating buttons; child SceneObjects die with the Frame visual. */
  public destroy(): void {
    this._destroyed = true
  }

  private createCloseButton(): void {
    const settings = FRAME_BUTTON_SETTINGS

    const buttonObject = global.scene.createSceneObject("FrameButton")
    buttonObject.setParent(this.frame.frameObject)
    buttonObject.layer = this.frame.frameObject.layer

    const thisButton = buttonObject.createComponent(Button.getTypeName()) as Button
    thisButton.setVariant({theme: "System 3.0", shape: "Rectangle", style: "Prism"})
    // Depth comes from FramePanelVisual.PANEL_CLOSE_BUTTON_DEPTH; the
    // anchor z in FramePanelVisual.getButtonAnchor("close", …) is half
    // this so the back face lands flush with the body's front plane.
    thisButton.size = new vec3(settings.buttonSize, settings.buttonSize, PANEL_CLOSE_BUTTON_DEPTH)

    thisButton.onTriggerUp.add(() => this.options.onButtonTriggerUp())
    thisButton.initialize()

    const content = buttonObject.createComponent(ElementContent.getTypeName()) as ElementContent
    content.leadingIconSize = settings.iconSize
    content.leadingIcon = closeIcon

    this.closeButton = thisButton
    this.closeContent = content

    this.applyRenderOrder(thisButton, content)
    this.applyButtonState(thisButton, content, true)
    this.resize()
  }

  public resize() {
    if (this._destroyed) return
    const {buttonSize, offset} = FRAME_BUTTON_SETTINGS
    const totalSize = this.frame.totalSize
    const visual = this.frame.frameVisual
    // Keep the Prism depth set at creation; writing a different z here
    // would break the back-face-flush-with-body alignment.
    const size = new vec3(buttonSize, buttonSize, PANEL_CLOSE_BUTTON_DEPTH)

    if (this.closeButton) {
      this.closeButton.size = size
      const anchor = visual.getButtonAnchor("close", totalSize, buttonSize, offset)
      this.closeButton.transform.setLocalPosition(anchor.add(this._closeButtonOffset))
    }

    if (this.closeContent) {
      this.closeContent.leadingIconSize = FRAME_BUTTON_SETTINGS.iconSize
    }
  }

  public set opacity(alpha: number) {
    if (alpha === undefined) {
      return
    }
    if (this._destroyed) return
    this._opacity = alpha
    this.refreshCloseButtonState()
  }

  public set renderOrder(renderOrder: number) {
    if (renderOrder === undefined) {
      return
    }
    if (this._destroyed) return
    this._renderOrder = renderOrder
    if (this.closeButton) this.applyRenderOrder(this.closeButton, this.closeContent)
  }

  private applyButtonState(button: Button, content: ElementContent | null, enabled: boolean): void {
    const visible = enabled && this._runtimeEnabled && this._opacity > 0
    button.sceneObject.enabled = visible
    button.opacity = this._opacity
    if (content) {
      content.opacity = this._opacity
      content.setRenderingEnabled(visible)
    }
  }

  private applyRenderOrder(button: Button, content: ElementContent | null): void {
    button.renderOrder = this._renderOrder
    // Flat renderOrder: under the frame's canvas, layering comes from
    // hierarchy order (icon container is a child of the button object) plus
    // ElementContent's z gap — offsets would override the canvas sorting.
    if (content) content.renderOrder = this._renderOrder
  }
}
