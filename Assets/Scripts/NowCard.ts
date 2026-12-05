import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {Frame} from "UIKit.lspkg/Scripts/Components/Frame/Frame"
import {addContentToElement} from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory"
import {ElementContent, TextAlignment} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"
import {FlexLayout} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout"
import {FlexItem} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem"
import {FlexDirection, FlexJustify, FlexAlign} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexTypes"
import {CanvasController} from "UIKit.lspkg/Scripts/Utility/CanvasController"
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import Event, {PublicApi} from "InteractionKit.lspkg/Utils/Event"

const BONE = new vec4(0.957, 0.937, 0.902, 1)
const STEAM = new vec4(0.686, 0.765, 0.8, 1)
const STEAM_DIM = new vec4(0.343, 0.383, 0.4, 1)

// Inner content area (cm). Outer frame ~40x14 comes from innerSize plus Frame margin.
const INNER_W = 34
const INNER_H = 8
const TEXT_COL_W = 21
const BUTTON_W = 12
const BUTTON_H = 6
const LINE1_H = 4
const LINE2_H = 3.4
const CONTENT_Z = 0.6

const PAUSED_LINE1 = "Paused · pinch Resume"

/**
 * NowCard - passive view showing the current step (two lines) and a Done pill.
 * Renders what is pushed; reports intent via onDone. Holds no domain state.
 */
@component
export class NowCard extends BaseScriptComponent {
  private _onDone = new Event<void>()
  public get onDone(): PublicApi<void> {
    return this._onDone
  }

  private _line1: string = "● BOARD · Portion pasta · 200 g"
  private _line2: string = "Next · Pot in 0:40"
  private _paused: boolean = false
  private _doneLabel: string = "Done ✓"
  private _visible: boolean = false

  private _built: boolean = false
  private _panel: SceneObject | null = null
  private _line1Content: ElementContent | null = null
  private _line2Content: ElementContent | null = null
  private _buttonContent: ElementContent | null = null

  onAwake(): void {
    this.build()
  }

  public setLines(line1: string, line2: string): void {
    this._line1 = line1 ?? ""
    this._line2 = line2 ?? ""
    this.applyText()
  }

  public setPaused(paused: boolean): void {
    this._paused = !!paused
    this.applyText()
  }

  public setDonePillLabel(label: string): void {
    this._doneLabel = label ?? ""
    if (this._buttonContent) {
      this._buttonContent.text = this._doneLabel
    }
  }

  public setVisible(visible: boolean): void {
    this._visible = !!visible
    if (this._panel) {
      this._panel.enabled = this._visible
    }
  }

  private build(): void {
    if (this._built) return
    const root = this.getSceneObject()
    if (!root) {
      print("[NowCard] root SceneObject missing; build aborted")
      return
    }

    // Single show/hide host carrying backing + content.
    const panel = createChildSceneObjectWithParentLayer("Panel", root)
    this._panel = panel

    // Backing frame (display surface, not a window).
    const frame = panel.createComponent(Frame.getTypeName()) as Frame
    if (!frame) {
      print("[NowCard] Frame could not be created; build aborted")
      return
    }
    frame.allowTranslation = false
    frame.autoShowHide = false
    frame.allowScaling = false
    frame.innerSize = new vec2(INNER_W, INNER_H)
    frame.onInitialized.add(() => {
      frame.allowScaling = false
      frame.showCloseButton = false
      frame.showFollowButton = false
      frame.innerSize = new vec2(INNER_W, INNER_H)
    })

    // Depth separation: canvas on the panel host, content layer one absolute +Z.
    new CanvasController(panel).ensure(new vec2(INNER_W, INNER_H))

    const content = createChildSceneObjectWithParentLayer("Content", panel)
    content.getTransform().setLocalPosition(new vec3(0, 0, CONTENT_Z))

    const row = content.createComponent(FlexLayout.getTypeName()) as FlexLayout
    row.width = INNER_W
    row.height = INNER_H
    row.direction = FlexDirection.Row
    row.justifyContent = FlexJustify.SpaceBetween
    row.alignItems = FlexAlign.Center
    row.columnGap = 1

    // Left: text column.
    const textCol = createChildSceneObjectWithParentLayer("TextColumn", content)
    const colItem = textCol.createComponent(FlexItem.getTypeName()) as FlexItem
    colItem.overrideWidth = TEXT_COL_W
    colItem.overrideHeight = INNER_H
    colItem.flexShrink = 0
    const col = textCol.createComponent(FlexLayout.getTypeName()) as FlexLayout
    col.width = TEXT_COL_W
    col.height = INNER_H
    col.direction = FlexDirection.Column
    col.justifyContent = FlexJustify.Center
    col.alignItems = FlexAlign.Stretch
    col.rowGap = 0.4

    const line1Obj = createChildSceneObjectWithParentLayer("Line1", textCol)
    const l1Item = line1Obj.createComponent(FlexItem.getTypeName()) as FlexItem
    l1Item.overrideHeight = LINE1_H
    l1Item.flexShrink = 0
    this._line1Content = addContentToElement(line1Obj, {
      text: this._line1,
      textSize: 40,
      sizeOverride: new vec2(TEXT_COL_W, LINE1_H),
      textAlignment: TextAlignment.Left
    })

    const line2Obj = createChildSceneObjectWithParentLayer("Line2", textCol)
    const l2Item = line2Obj.createComponent(FlexItem.getTypeName()) as FlexItem
    l2Item.overrideHeight = LINE2_H
    l2Item.flexShrink = 0
    this._line2Content = addContentToElement(line2Obj, {
      text: this._line2,
      textSize: 30,
      sizeOverride: new vec2(TEXT_COL_W, LINE2_H),
      textAlignment: TextAlignment.Left
    })

    col.refreshChildren()

    // Right: Done pill.
    const buttonObj = createChildSceneObjectWithParentLayer("DoneButton", content)
    const btnItem = buttonObj.createComponent(FlexItem.getTypeName()) as FlexItem
    btnItem.overrideWidth = BUTTON_W
    btnItem.overrideHeight = BUTTON_H
    btnItem.flexShrink = 0
    const button = buttonObj.createComponent(Button.getTypeName()) as Button
    if (!button) {
      print("[NowCard] DoneButton could not be created; build aborted")
      return
    }
    button.setVariant({theme: "System3", shape: "Capsule", style: "Primary"})
    button.size = new vec3(BUTTON_W, BUTTON_H, 1)
    button.initialize()
    this._buttonContent = addContentToElement(buttonObj, {text: this._doneLabel, textSize: 36})
    button.onTriggerUp.add(() => this._onDone.invoke())

    row.refreshChildren()

    this._built = true
    this.applyText()
    this.setDonePillLabel(this._doneLabel)
    this.setVisible(this._visible)
    print("[NowCard] built")
  }

  private applyText(): void {
    if (this._line1Content) {
      this._line1Content.text = this._paused ? PAUSED_LINE1 : this._line1
      this._line1Content.useTextColorOverride = true
      this._line1Content.textColorOverride = BONE
    }
    if (this._line2Content) {
      this._line2Content.text = this._line2
      this._line2Content.useTextColorOverride = true
      this._line2Content.textColorOverride = this._paused ? STEAM_DIM : STEAM
    }
  }
}
