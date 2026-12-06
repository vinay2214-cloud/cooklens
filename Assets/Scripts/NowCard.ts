import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {Frame} from "UIKit.lspkg/Scripts/Components/Frame/Frame"
import {addContentToElement} from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory"
import {ElementContent, TextAlignment} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"
import {FlexLayout} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout"
import {FlexItem} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem"
import {FlexDirection, FlexJustify, FlexAlign} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexTypes"
import {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"
import {CanvasController} from "UIKit.lspkg/Scripts/Utility/CanvasController"
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import Event, {PublicApi} from "InteractionKit.lspkg/Utils/Event"

const BONE = new vec4(0.957, 0.937, 0.902, 1)
const STEAM = new vec4(0.686, 0.765, 0.8, 1)
const STEAM_DIM = new vec4(0.343, 0.383, 0.4, 1)
const TEAL = new vec4(0.247, 0.878, 0.773, 1)
const INK = new vec4(0.043, 0.055, 0.071, 0.64)

// Inner content area (cm). Outer frame ~47 x 13 = innerSize + 2 x Frame margin (~1.5).
const INNER_W = 44
const INNER_H = 10
const COL_GAP = 1
const BUTTON_W = 12
const BUTTON_H = 6
const TEXT_COL_W = INNER_W - BUTTON_W - COL_GAP // 31
const DOT_D = 1.2
const DOT_GAP = 0.8
const LINE1_W = TEXT_COL_W - DOT_D - DOT_GAP // 29
const LINE1_SIZE = 110 // body tier floor; 2-line slot so long steps wrap instead of truncating
const LINE1_H = 5 // one line at 80-110; two wrapped lines at the 80 floor (~2 x 2.3 cm)
const LINE2_SIZE = 105 // secondary tier; 20 chars x 0.014 x 105 = 29.4 cm <= 31
const LINE2_H = 2.4 // ~0.022 x 105
const ROW_GAP = 0.4
const BUTTON_TEXT_SIZE = 110
const BUTTON_ICON_CM = 2.2
const CONTENT_Z = 0.6

// Transition (ms / cm).
const OUT_MS = 180
const IN_MS = 220
const SLIDE_CM = 1.2

const PAUSED_LINE1 = "Paused · pinch Resume"
const DEFAULT_DONE_LABEL = "Done"

function applyFont(content: ElementContent | null, font: Font | null): void {
  if (!content || !font) return
  ;(content as unknown as {_font: Font})._font = font
  const t = content.textComponent
  if (t) t.font = font
  content.onInitialized.add(() => {
    const tc = content.textComponent
    if (tc) tc.font = font
  })
}

// Manrope advance widths (em) for ASCII 32..126, from the font's hmtx table; used to fit
// line 1 on one line. em in world cm = EM_CM_PER_SIZE x textSize (measured in Preview).
const MANROPE_ADV: number[] = [0.2,0.314,0.392,0.92,0.589,0.901,0.651,0.213,0.426,0.426,0.436,0.577,0.266,0.42,0.254,0.388,0.61,0.39,0.57,0.553,0.59,0.578,0.621,0.502,0.581,0.621,0.299,0.305,0.615,0.75,0.615,0.523,0.903,0.633,0.613,0.716,0.671,0.57,0.503,0.705,0.684,0.234,0.464,0.594,0.51,0.841,0.684,0.724,0.604,0.724,0.63,0.617,0.597,0.702,0.604,0.935,0.606,0.556,0.614,0.407,0.388,0.407,0.669,0.66,0.489,0.555,0.592,0.553,0.593,0.585,0.354,0.592,0.594,0.234,0.251,0.496,0.234,0.848,0.594,0.592,0.592,0.593,0.36,0.525,0.401,0.594,0.508,0.767,0.527,0.527,0.529,0.419,0.254,0.419,0.662]
const EM_CM_PER_SIZE = 0.0228
const FIT_SAFETY_CM = 0.8
const LINE1_MIN_SIZE = 75
/** UIKit ElementContent default paddingLeft + paddingRight (0.8 + 0.8 cm) inside the slot. */
const CONTENT_PAD_X_CM = 1.6

function textEms(s: string): number {
  let ems = 0
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i)
    if (code >= 32 && code <= 126) ems += MANROPE_ADV[code - 32]
    else if (code === 0xb7) ems += 0.227
    else if (code === 0xd7) ems += 0.487
    else ems += 0.6
  }
  return ems
}

/** Largest textSize in [minSize, maxSize] that keeps `s` on one line of `widthCm`; minSize if none does (then it wraps). */
function fitTextSize(s: string, widthCm: number, minSize: number, maxSize: number): number {
  const ems = textEms(s)
  if (ems <= 0) return maxSize
  const size = Math.floor((widthCm - CONTENT_PAD_X_CM - FIT_SAFETY_CM) / (ems * EM_CM_PER_SIZE))
  return Math.max(minSize, Math.min(maxSize, size))
}

function easeOut(t: number): number {
  const c = Math.min(1, Math.max(0, t))
  const inv = 1 - c
  return 1 - inv * inv * inv
}

function stripDot(s: string): string {
  return (s ?? "").replace(/^\s*●\s*/, "")
}

function stripCheck(s: string): string {
  const out = (s ?? "").replace(/\s*[✓✔]\s*$/, "").trim()
  return out.length > 0 ? out : DEFAULT_DONE_LABEL
}

/** One text slot: two stacked labels, one "current", one used as the cross-fade partner. */
class LineSlot {
  labels: ElementContent[] = []
  objs: SceneObject[] = []
  current: number = 0
  text: string = ""
  color: vec4 = BONE
  animating: boolean = false
  startTime: number = 0
  fit: ((text: string) => number) | null = null

  private setLabelText(i: number, text: string): void {
    const c = this.labels[i]
    if (!c) return
    if (this.fit && text.length > 0) {
      const size = this.fit(text)
      if (c.textSize !== size) c.textSize = size
    }
    c.text = text
  }

  setAlpha(i: number, a: number): void {
    const c = this.labels[i]
    if (!c) return
    c.useTextColorOverride = true
    c.textColorOverride = new vec4(this.color.r, this.color.g, this.color.b, this.color.a * a)
  }

  setY(i: number, y: number): void {
    const o = this.objs[i]
    if (!o) return
    o.getTransform().setLocalPosition(new vec3(0, y, 0))
  }

  /** Snap any running transition to its end state. */
  finish(): void {
    const cur = this.current
    const other = 1 - cur
    this.animating = false
    this.setY(cur, 0)
    this.setAlpha(cur, 1)
    this.setY(other, 0)
    this.setAlpha(other, 0)
    if (this.labels[other]) this.labels[other].text = ""
  }

  /** Apply text immediately, no animation. */
  setInstant(text: string): void {
    this.finish()
    this.text = text
    this.setLabelText(this.current, text)
    this.setAlpha(this.current, 1)
  }

  /** Start a slide/fade transition to new text. */
  transitionTo(text: string, now: number): void {
    this.finish()
    const outgoing = this.current
    const incoming = 1 - outgoing
    this.text = text
    this.setLabelText(incoming, text)
    this.setY(incoming, -SLIDE_CM)
    this.setAlpha(incoming, 0)
    this.current = incoming
    this.startTime = now
    this.animating = true
  }

  /** Per-frame step. */
  tick(now: number): void {
    if (!this.animating) return
    const elapsedMs = (now - this.startTime) * 1000
    const incoming = this.current
    const outgoing = 1 - incoming
    const tOut = easeOut(elapsedMs / OUT_MS)
    const tIn = easeOut(elapsedMs / IN_MS)
    this.setY(outgoing, SLIDE_CM * tOut)
    this.setAlpha(outgoing, 1 - tOut)
    this.setY(incoming, -SLIDE_CM * (1 - tIn))
    this.setAlpha(incoming, tIn)
    if (elapsedMs >= Math.max(OUT_MS, IN_MS)) this.finish()
  }
}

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
  private _doneLabel: string = DEFAULT_DONE_LABEL
  private _visible: boolean = false
  private _accent: vec4 = TEAL

  private _built: boolean = false
  private _panel: SceneObject | null = null
  private _slot1: LineSlot = new LineSlot()
  private _slot2: LineSlot = new LineSlot()
  private _dot: RoundedRectangle | null = null
  private _buttonContent: ElementContent | null = null

  onAwake(): void {
    this.build()
    this.createEvent("UpdateEvent").bind(() => {
      if (!this._slot1.animating && !this._slot2.animating) return
      const now = getTime()
      this._slot1.tick(now)
      this._slot2.tick(now)
    })
  }

  public setLines(line1: string, line2: string): void {
    this._line1 = line1 ?? ""
    this._line2 = line2 ?? ""
    this.applyText(true)
  }

  public setPaused(paused: boolean): void {
    this._paused = !!paused
    this.applyText(true)
  }

  public setDonePillLabel(label: string): void {
    this._doneLabel = stripCheck(label)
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

  public setAccent(color: vec4): void {
    if (!color) return
    this._accent = color
    if (this._dot) {
      this._dot.backgroundColor = this._accent
    }
  }

  private build(): void {
    if (this._built) return
    const root = this.getSceneObject()
    if (!root) {
      print("[NowCard] root SceneObject missing; build aborted")
      return
    }

    let font: Font | null = null
    try {
      font = requireAsset("../Fonts/Manrope.ttf") as Font
    } catch (e) {
      print("[NowCard] font missing: " + e)
    }
    let ink: Texture | null = null
    try {
      ink = requireAsset("../Textures/InkNoise.png") as Texture
    } catch (e) {
      print("[NowCard] ink texture missing: " + e)
    }
    let check: Texture | null = null
    try {
      check = requireAsset("../Icons/check.png") as Texture
    } catch (e) {
      print("[NowCard] check icon missing: " + e)
    }

    // Single show/hide host carrying backing + content.
    // Named so LEAF / preview tools can address the grabbable frame (02 spec section 1: Now card is a
    // UI Kit Frame/Container you can grab).
    const panel = createChildSceneObjectWithParentLayer("NowCardFrame", root)
    this._panel = panel

    // Backing frame (display surface, not a window).
    const frame = panel.createComponent(Frame.getTypeName()) as Frame
    if (!frame) {
      print("[NowCard] Frame could not be created; build aborted")
      return
    }
    frame.allowTranslation = true // grab + drag the card anywhere (Container behaviour)
    frame.autoShowHide = false
    frame.innerSize = new vec2(INNER_W, INNER_H)
    frame.onInitialized.add(() => {
      frame.allowScaling = false
      frame.showCloseButton = false
      frame.showFollowButton = false
      frame.cutOutCenter = true
      frame.innerSize = new vec2(INNER_W, INNER_H)
    })

    // Depth separation: canvas on the panel host, content layer one absolute +Z.
    new CanvasController(panel).ensure(new vec2(INNER_W, INNER_H))

    // Ink backing fills the frame's cut-out centre (before Content).
    const inkObj = createChildSceneObjectWithParentLayer("InkBacking", panel)
    inkObj.getTransform().setLocalPosition(new vec3(0, 0, 0.05))
    const inkRect = inkObj.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    if (inkRect) {
      inkRect.size = new vec2(INNER_W + 2, INNER_H + 2)
      inkRect.cornerRadius = 1.2
      if (ink) {
        inkRect.useTexture = true
        inkRect.texture = ink
        inkRect.textureMode = "Stretch"
        inkRect.backgroundColor = new vec4(1, 1, 1, 1)
      } else {
        inkRect.backgroundColor = INK
      }
      inkRect.initialize()
    }

    const content = createChildSceneObjectWithParentLayer("Content", panel)
    content.getTransform().setLocalPosition(new vec3(0, 0, CONTENT_Z))

    const row = content.createComponent(FlexLayout.getTypeName()) as FlexLayout
    row.width = INNER_W
    row.height = INNER_H
    row.direction = FlexDirection.Row
    row.justifyContent = FlexJustify.SpaceBetween
    row.alignItems = FlexAlign.Center
    row.columnGap = COL_GAP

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
    col.alignItems = FlexAlign.Start
    col.rowGap = ROW_GAP

    // Line 1 row: accent dot + animated text slot.
    const line1Row = createChildSceneObjectWithParentLayer("Line1Row", textCol)
    const l1RowItem = line1Row.createComponent(FlexItem.getTypeName()) as FlexItem
    l1RowItem.overrideWidth = TEXT_COL_W
    l1RowItem.overrideHeight = LINE1_H
    l1RowItem.flexShrink = 0
    const l1RowLayout = line1Row.createComponent(FlexLayout.getTypeName()) as FlexLayout
    l1RowLayout.width = TEXT_COL_W
    l1RowLayout.height = LINE1_H
    l1RowLayout.direction = FlexDirection.Row
    l1RowLayout.justifyContent = FlexJustify.Start
    l1RowLayout.alignItems = FlexAlign.Center
    l1RowLayout.columnGap = DOT_GAP

    const dotObj = createChildSceneObjectWithParentLayer("AccentDot", line1Row)
    const dotItem = dotObj.createComponent(FlexItem.getTypeName()) as FlexItem
    dotItem.overrideWidth = DOT_D
    dotItem.overrideHeight = DOT_D
    dotItem.flexShrink = 0
    const dot = dotObj.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    if (dot) {
      dot.size = new vec2(DOT_D, DOT_D)
      dot.cornerRadius = DOT_D / 2
      dot.backgroundColor = this._accent
      dot.initialize()
      this._dot = dot
    }

    this._slot1.fit = (t: string) => fitTextSize(t, LINE1_W, LINE1_MIN_SIZE, LINE1_SIZE)
    this._slot2.fit = (t: string) => fitTextSize(t, TEXT_COL_W, LINE1_MIN_SIZE, LINE2_SIZE)
    this.buildSlot(this._slot1, "Line1", line1Row, LINE1_W, LINE1_H, LINE1_SIZE, BONE, font)
    l1RowLayout.refreshChildren()

    // Line 2 slot.
    this.buildSlot(this._slot2, "Line2", textCol, TEXT_COL_W, LINE2_H, LINE2_SIZE, STEAM, font)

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
    const btnConfig: {text: string; textSize: number; leadingIcon?: Texture} = {
      text: this._doneLabel,
      textSize: BUTTON_TEXT_SIZE
    }
    if (check) btnConfig.leadingIcon = check
    this._buttonContent = addContentToElement(buttonObj, btnConfig)
    if (check) this._buttonContent.leadingIconSize = BUTTON_ICON_CM
    this._buttonContent.useTextColorOverride = true
    this._buttonContent.textColorOverride = BONE
    applyFont(this._buttonContent, font)
    button.onTriggerUp.add(() => this._onDone.invoke())

    row.refreshChildren()

    this._built = true
    this.applyText(false)
    this.setAccent(this._accent)
    this.setDonePillLabel(this._doneLabel)
    this.setVisible(this._visible)
    print("[NowCard] built")
  }

  private buildSlot(
    slot: LineSlot,
    name: string,
    parent: SceneObject,
    w: number,
    h: number,
    textSize: number,
    color: vec4,
    font: Font | null
  ): void {
    const holder = createChildSceneObjectWithParentLayer(name, parent)
    const item = holder.createComponent(FlexItem.getTypeName()) as FlexItem
    item.overrideWidth = w
    item.overrideHeight = h
    item.flexShrink = 0
    slot.color = color
    const names = ["A", "B"]
    for (let i = 0; i < 2; i++) {
      const obj = createChildSceneObjectWithParentLayer(names[i], holder)
      const c = addContentToElement(obj, {
        text: "",
        textSize: textSize,
        sizeOverride: new vec2(w, h),
        textAlignment: TextAlignment.Left
      })
      applyFont(c, font)
      // One line only: a wrapped second line would be clipped by the slot height; the fit above
      // sizes the text to the slot, and Overflow keeps every word visible if the estimate is off.
      c.wrapText = false
      slot.objs.push(obj)
      slot.labels.push(c)
      slot.setAlpha(i, i === 0 ? 1 : 0)
    }
    slot.current = 0
  }

  private applyText(animate: boolean): void {
    if (!this._built) return
    const t1 = this._paused ? stripDot(PAUSED_LINE1) : stripDot(this._line1)
    const t2 = this._line2
    this._slot1.color = BONE
    this._slot2.color = this._paused ? STEAM_DIM : STEAM
    const canAnimate = animate && this._visible
    const now = getTime()
    this.updateSlot(this._slot1, t1, canAnimate, now)
    this.updateSlot(this._slot2, t2, canAnimate, now)
  }

  private updateSlot(slot: LineSlot, text: string, animate: boolean, now: number): void {
    if (text === slot.text) {
      // Text unchanged: keep any running transition, but refresh colour on the settled label.
      if (!slot.animating) slot.setAlpha(slot.current, 1)
      return
    }
    if (animate) slot.transitionTo(text, now)
    else slot.setInstant(text)
  }
}
