import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {Frame} from "UIKit.lspkg/Scripts/Components/Frame/Frame"
import {addContentToElement} from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory"
import {ElementContent} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"
import {FlexLayout} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout"
import {FlexItem} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem"
import {FlexDirection, FlexJustify, FlexAlign} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexTypes"
import {CanvasController} from "UIKit.lspkg/Scripts/Utility/CanvasController"
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import Event, {PublicApi} from "InteractionKit.lspkg/Utils/Event"

const BONE = new vec4(0.957, 0.937, 0.902, 1)

const INNER_W = 30
const INNER_H = 6
const FRAME_MARGIN = 1
const CONTENT_Z = 0.6

const BUTTON_W = 6.5
const BUTTON_H = 6
const BUTTON_TEXT_SIZE = 28
// Four 6.5 cm buttons + 3 gaps must fit the 30 cm inner width: 26 + 3 * 1.1 = 29.3 cm.
// (The requested 2 cm gap would need 32 cm and overflow the frame's inner area.)
const COLUMN_GAP = 1.1

const LABEL_PAUSE = "Pause"
const LABEL_RESUME = "Resume"
const LABEL_REPEAT = "Repeat"
const LABEL_DEMO_OFF = "DEMO ×10"
const LABEL_DEMO_ON = "DEMO ×10 ON"
const LABEL_REPLACE = "Re-place"

/**
 * Passive controls strip: four capsule buttons in a framed row.
 * Renders pushed state (paused, demo, visibility) and reports intent via events.
 */
@component
export class ControlsStrip extends BaseScriptComponent {
  private _onPauseResume = new Event<void>()
  private _onRepeat = new Event<void>()
  private _onDemo = new Event<void>()
  private _onReplace = new Event<void>()

  public get onPauseResume(): PublicApi<void> {
    return this._onPauseResume
  }
  public get onRepeat(): PublicApi<void> {
    return this._onRepeat
  }
  public get onDemo(): PublicApi<void> {
    return this._onDemo
  }
  public get onReplace(): PublicApi<void> {
    return this._onReplace
  }

  // Pushed state (stored so setters are safe before onAwake).
  private _paused = false
  private _demoOn = false
  private _visible = false

  private _built = false
  private _panel: SceneObject | null = null
  private _pauseContent: ElementContent | null = null
  private _demoContent: ElementContent | null = null

  onAwake(): void {
    this.build()
  }

  public setPaused(paused: boolean): void {
    this._paused = paused
    if (this._built) this.applyPaused()
  }

  public setDemoOn(on: boolean): void {
    this._demoOn = on
    if (this._built) this.applyDemo()
  }

  public setVisible(visible: boolean): void {
    this._visible = visible
    if (this._built) this.applyVisible()
  }

  private build(): void {
    if (this._built) return
    const root = this.getSceneObject()
    if (!root) {
      print("[ControlsStrip] root SceneObject missing; build aborted")
      return
    }

    // Panel host: carries backing + content; toggled for show/hide.
    const panel = createChildSceneObjectWithParentLayer("Panel", root)
    this._panel = panel

    const frame = panel.createComponent(Frame.getTypeName()) as Frame
    if (!frame) {
      print("[ControlsStrip] failed to create Frame; build aborted")
      return
    }
    frame.allowTranslation = false
    frame.autoShowHide = false
    frame.allowScaling = false
    frame.innerSize = new vec2(INNER_W, INNER_H)
    // Close/follow buttons and margin touch Frame internals that only exist
    // after initialization; writing them earlier throws (enableCloseButton of null).
    frame.onInitialized.add(() => {
      frame.allowScaling = false
      frame.showCloseButton = false
      frame.showFollowButton = false
      frame.margin = FRAME_MARGIN
      frame.innerSize = new vec2(INNER_W, INNER_H)
    })

    // Depth separation: Canvas on the panel root + one absolute +Z for the content layer.
    new CanvasController(panel).ensure(new vec2(INNER_W + 2 * FRAME_MARGIN, INNER_H + 2 * FRAME_MARGIN))

    const content = createChildSceneObjectWithParentLayer("Content", panel)
    content.getTransform().setLocalPosition(new vec3(0, 0, CONTENT_Z))

    const row = content.createComponent(FlexLayout.getTypeName()) as FlexLayout
    if (!row) {
      print("[ControlsStrip] failed to create FlexLayout; build aborted")
      return
    }
    row.width = INNER_W
    row.height = INNER_H
    row.direction = FlexDirection.Row
    row.justifyContent = FlexJustify.Center
    row.alignItems = FlexAlign.Center
    row.columnGap = COLUMN_GAP

    this._pauseContent = this.createButton(content, "PauseResumeButton", LABEL_PAUSE, "Primary", this._onPauseResume)
    this.createButton(content, "RepeatButton", LABEL_REPEAT, "Secondary", this._onRepeat)
    this._demoContent = this.createButton(content, "DemoButton", LABEL_DEMO_OFF, "Secondary", this._onDemo)
    this.createButton(content, "ReplaceButton", LABEL_REPLACE, "Secondary", this._onReplace)

    row.refreshChildren()

    this._built = true
    this.applyPaused()
    this.applyDemo()
    this.applyVisible()
    print("[ControlsStrip] built")
  }

  private createButton(
    parent: SceneObject,
    name: string,
    label: string,
    style: string,
    event: Event<void>
  ): ElementContent | null {
    const obj = createChildSceneObjectWithParentLayer(name, parent)
    const item = obj.createComponent(FlexItem.getTypeName()) as FlexItem
    if (item) {
      item.overrideWidth = BUTTON_W
      item.overrideHeight = BUTTON_H
      item.flexShrink = 0
    }

    const button = obj.createComponent(Button.getTypeName()) as Button
    if (!button) {
      print("[ControlsStrip] failed to create Button " + name)
      return null
    }
    button.setVariant({theme: "System3", shape: "Capsule", style: style})
    button.size = new vec3(BUTTON_W, BUTTON_H, 1)
    button.initialize()

    const text = addContentToElement(obj, {text: label, textSize: BUTTON_TEXT_SIZE})
    if (text) {
      text.useTextColorOverride = true
      text.textColorOverride = BONE
    }

    button.onTriggerUp.add(() => event.invoke())
    return text
  }

  private applyPaused(): void {
    if (this._pauseContent) this._pauseContent.text = this._paused ? LABEL_RESUME : LABEL_PAUSE
  }

  // Button style is resolved once at initialize() (setVariant is pre-init only in UIKit 4.0.0),
  // so demo state is shown by relabeling only.
  private applyDemo(): void {
    if (this._demoContent) this._demoContent.text = this._demoOn ? LABEL_DEMO_ON : LABEL_DEMO_OFF
  }

  private applyVisible(): void {
    if (this._panel) this._panel.enabled = this._visible
  }
}
