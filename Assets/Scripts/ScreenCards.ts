import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {Frame} from "UIKit.lspkg/Scripts/Components/Frame/Frame"
import {addContentToElement} from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory"
import {ElementContent, TextAlignment} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"
import {FlexLayout} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout"
import {FlexItem} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem"
import {FlexDirection, FlexJustify, FlexAlign} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexTypes"
import {CanvasController} from "UIKit.lspkg/Scripts/Utility/CanvasController"
import {createChildSceneObjectWithParentLayer, getSceneRoots} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"
import Event, {PublicApi} from "InteractionKit.lspkg/Utils/Event"

const BONE = new vec4(0.957, 0.937, 0.902, 1)
const STEAM = new vec4(0.686, 0.765, 0.8, 1)
const INK = new vec4(0.043, 0.055, 0.071, 0.64)
const CONTENT_Z = 0.6
const INK_Z = 0.05
// Text sizing rules (doctrine build 2): line box height ~= 0.022 x textSize cm,
// line width ~= chars x 0.014 x textSize cm.
const LINE_H = 0.022

type LabelSpec = {
  name: string
  text: string
  textSize: number
  color: vec4
  height: number
  leadingIcon?: Texture | null
  leadingIconSize?: number
}
type ButtonSpec = {name: string; text: string; textSize: number; width: number; height: number}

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

type CardSpec = {
  key: string
  outer: vec2
  inner: vec2
  gap: number
  labels: LabelSpec[]
  button: ButtonSpec
}

type CardRefs = {
  panel: SceneObject
  layout: FlexLayout
  labels: {[name: string]: {obj: SceneObject; content: ElementContent}}
  button: Button
}

/**
 * Passive view for the three full-screen-style world cards (WelcomeCard, PlacingPanel, DoneCard).
 * One component drives three authored scene roots; it renders pushed state and reports button intent.
 */
@component
export class ScreenCards extends BaseScriptComponent {
  @input
  @allowUndefined
  @hint("WelcomeCard root. If unset, resolved by exact name 'WelcomeCard'.")
  welcomeRoot: SceneObject

  @input
  @allowUndefined
  @hint("PlacingPanel root. If unset, resolved by exact name 'PlacingPanel'.")
  placingRoot: SceneObject

  @input
  @allowUndefined
  @hint("DoneCard root. If unset, resolved by exact name 'DoneCard'.")
  doneRoot: SceneObject

  private _onStart = new Event<void>()
  private _onUseDefaultLayout = new Event<void>()
  private _onCookAgain = new Event<void>()

  public get onStart(): PublicApi<void> {
    return this._onStart
  }
  public get onUseDefaultLayout(): PublicApi<void> {
    return this._onUseDefaultLayout
  }
  public get onCookAgain(): PublicApi<void> {
    return this._onCookAgain
  }

  // Pending state (safe before build).
  private welcomeVisible = true
  private placingVisible = false
  private noSurface = false
  private placingTitle = "Pinch to place Board · 1/3"
  private doneVisible = false
  private totalText = "Total 0:00"

  private welcome: CardRefs | null = null
  private placing: CardRefs | null = null
  private done: CardRefs | null = null

  private font: Font | null = null
  private ink: Texture | null = null

  onAwake(): void {
    try {
      this.font = requireAsset("../Fonts/Manrope.ttf") as Font
    } catch (e) {
      print("[ScreenCards] font missing: " + e)
    }
    try {
      this.ink = requireAsset("../Textures/InkNoise.png") as Texture
    } catch (e) {
      print("[ScreenCards] ink texture missing: " + e)
    }
    let check: Texture | null = null
    try {
      check = requireAsset("../Icons/check.png") as Texture
    } catch (e) {
      print("[ScreenCards] check icon missing, text only: " + e)
    }

    // Welcome: inner 46 x 24. Heights 4.2 + 2.9 + 2.4 + 7 + 3 gaps x 1.0 = 19.5 <= 24.
    this.welcome = this.buildCard(this.welcomeRoot, "WelcomeCard", {
      key: "WelcomeCard",
      outer: new vec2(50, 28),
      inner: new vec2(46, 24),
      gap: 1.0,
      labels: [
        {name: "Title", text: "CookLens", textSize: 190, color: BONE, height: 190 * LINE_H},
        {name: "Subtitle", text: "Garlic-chili spaghetti", textSize: 130, color: BONE, height: 130 * LINE_H},
        {name: "Serves", text: "Serves 2", textSize: 110, color: STEAM, height: 110 * LINE_H}
      ],
      button: {name: "StartButton", text: "Start", textSize: 110, width: 14, height: 7}
    }, () => this._onStart.invoke())

    // Placing: inner 46 x 20. Title 2.42 + Instruction 2.31 + Hint 2.31 + button 7 + 3 gaps x 1.0 = 17.0 <= 20.
    // Hint + button show only after 5 s with no surface (02 spec section 9).
    this.placing = this.buildCard(this.placingRoot, "PlacingPanel", {
      key: "PlacingPanel",
      outer: new vec2(50, 24),
      inner: new vec2(46, 20),
      gap: 1.0,
      labels: [
        {name: "Title", text: this.placingTitle, textSize: 110, color: BONE, height: 110 * LINE_H},
        {name: "Instruction", text: "Look at the counter and pinch", textSize: 100, color: STEAM, height: 100 * LINE_H},
        {name: "Hint", text: "Can't find your counter.", textSize: 105, color: STEAM, height: 105 * LINE_H}
      ],
      button: {name: "UseDefaultLayoutButton", text: "Use default layout", textSize: 100, width: 28, height: 7}
    }, () => this._onUseDefaultLayout.invoke())

    // Done: inner 46 x 22. Heights 3.74 + 2.86 + 7 + 2 gaps x 1.0 = 15.6 <= 22.
    this.done = this.buildCard(this.doneRoot, "DoneCard", {
      key: "DoneCard",
      outer: new vec2(50, 26),
      inner: new vec2(46, 22),
      gap: 1.0,
      labels: [
        {
          name: "Headline",
          text: "Landed together",
          textSize: 170,
          color: BONE,
          height: 170 * LINE_H,
          leadingIcon: check,
          leadingIconSize: 3
        },
        {name: "Total", text: this.totalText, textSize: 130, color: STEAM, height: 130 * LINE_H}
      ],
      button: {name: "CookAgainButton", text: "Cook again", textSize: 110, width: 20, height: 7}
    }, () => this._onCookAgain.invoke())

    this.applyAll()
    print("[ScreenCards] built")
  }

  // ---------- Public API ----------

  public showWelcome(): void {
    this.welcomeVisible = true
    this.applyWelcome()
  }

  public hideWelcome(): void {
    this.welcomeVisible = false
    this.applyWelcome()
  }

  public showPlacing(noSurface: boolean): void {
    this.placingVisible = true
    this.noSurface = noSurface === true
    this.applyPlacing()
  }

  /** Placing card headline, e.g. "Pinch to place Pot · 2/3". */
  public setPlacingTitle(text: string): void {
    this.placingTitle = text ?? ""
    if (!this.placing) return
    const title = this.placing.labels["Title"]
    if (title && title.content.text !== this.placingTitle) title.content.text = this.placingTitle
  }

  public hidePlacing(): void {
    this.placingVisible = false
    this.applyPlacing()
  }

  public showDone(totalTimeText: string): void {
    const t = totalTimeText === undefined || totalTimeText === null ? "" : String(totalTimeText)
    this.totalText = t.startsWith("Total") ? t : `Total ${t}`
    this.doneVisible = true
    this.applyDone()
  }

  public hideDone(): void {
    this.doneVisible = false
    this.applyDone()
  }

  // ---------- Apply ----------

  private applyAll(): void {
    this.applyWelcome()
    this.applyPlacing()
    this.applyDone()
  }

  private applyWelcome(): void {
    if (!this.welcome) return
    this.welcome.panel.enabled = this.welcomeVisible
  }

  private applyPlacing(): void {
    if (!this.placing) return
    const title = this.placing.labels["Title"]
    if (title && title.content.text !== this.placingTitle) title.content.text = this.placingTitle
    // Fallback (no surface): hint + "Use default layout" button appear together.
    const hint = this.placing.labels["Hint"]
    const btnObj = this.placing.button.getSceneObject()
    let changed = false
    if (hint && hint.obj.enabled !== this.noSurface) {
      hint.obj.enabled = this.noSurface
      changed = true
    }
    if (btnObj && btnObj.enabled !== this.noSurface) {
      btnObj.enabled = this.noSurface
      changed = true
    }
    if (changed) this.placing.layout.refreshChildren()
    this.placing.panel.enabled = this.placingVisible
  }

  private applyDone(): void {
    if (!this.done) return
    const total = this.done.labels["Total"]
    if (total) total.content.text = this.totalText
    this.done.panel.enabled = this.doneVisible
  }

  // ---------- Build ----------

  private resolveRoot(input: SceneObject | undefined, name: string): SceneObject | null {
    if (input) return input
    const roots = getSceneRoots()
    for (let i = 0; i < roots.length; i++) {
      const found = this.findByName(roots[i], name)
      if (found) return found
    }
    return null
  }

  private findByName(obj: SceneObject, name: string): SceneObject | null {
    if (obj.name === name) return obj
    const count = obj.getChildrenCount()
    for (let i = 0; i < count; i++) {
      const found = this.findByName(obj.getChild(i), name)
      if (found) return found
    }
    return null
  }

  private buildCard(
    input: SceneObject | undefined,
    rootName: string,
    spec: CardSpec,
    onTrigger: () => void
  ): CardRefs | null {
    const root = this.resolveRoot(input, rootName)
    if (!root) {
      print(`[ScreenCards] ${rootName} root not found; skipping card`)
      return null
    }

    // Single host carrying backing + content (hide/show toggles this).
    const panel = createChildSceneObjectWithParentLayer("Panel", root)

    // Depth separation: Canvas on the screen root.
    new CanvasController(panel).ensure(spec.outer)

    // Backing: fixed display surface, not a window.
    const frame = panel.createComponent(Frame.getTypeName()) as Frame
    frame.allowTranslation = false
    frame.autoShowHide = false
    frame.allowScaling = false
    frame.innerSize = spec.inner
    frame.onInitialized.add(() => {
      // These setters touch frame visuals; only valid after initialization.
      frame.allowScaling = false
      frame.showCloseButton = false
      frame.showFollowButton = false
      frame.cutOutCenter = true
      frame.innerSize = spec.inner
    })

    // Ink backing fills the frame's transparent centre (before the Content host).
    const inkObj = createChildSceneObjectWithParentLayer("InkBacking", panel)
    inkObj.getTransform().setLocalPosition(new vec3(0, 0, INK_Z))
    const inkRect = inkObj.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    inkRect.size = new vec2(spec.inner.x + 2, spec.inner.y + 2)
    inkRect.cornerRadius = 1.2
    if (this.ink) {
      inkRect.useTexture = true
      inkRect.texture = this.ink
      inkRect.textureMode = "Stretch"
      inkRect.backgroundColor = new vec4(1, 1, 1, 1)
    } else {
      inkRect.backgroundColor = INK
    }
    inkRect.initialize()

    // Content layer floated one absolute +Z above the backing.
    const content = createChildSceneObjectWithParentLayer("Content", panel)
    content.getTransform().setLocalPosition(new vec3(0, 0, CONTENT_Z))

    const layout = content.createComponent(FlexLayout.getTypeName()) as FlexLayout
    layout.width = spec.inner.x
    layout.height = spec.inner.y
    layout.direction = FlexDirection.Column
    layout.justifyContent = FlexJustify.Center
    layout.alignItems = FlexAlign.Center
    layout.gap = spec.gap

    const labels: {[name: string]: {obj: SceneObject; content: ElementContent}} = {}
    for (const l of spec.labels) {
      const obj = createChildSceneObjectWithParentLayer(l.name, content)
      const item = obj.createComponent(FlexItem.getTypeName()) as FlexItem
      item.overrideWidth = spec.inner.x
      item.overrideHeight = l.height
      item.flexShrink = 0
      const ec = l.leadingIcon
        ? addContentToElement(obj, {
            text: l.text,
            leadingIcon: l.leadingIcon,
            textSize: l.textSize,
            sizeOverride: new vec2(spec.inner.x, l.height),
            textAlignment: TextAlignment.Center
          })
        : addContentToElement(obj, {
            text: l.text,
            textSize: l.textSize,
            sizeOverride: new vec2(spec.inner.x, l.height),
            textAlignment: TextAlignment.Center
          })
      if (l.leadingIcon && l.leadingIconSize !== undefined) ec.leadingIconSize = l.leadingIconSize
      applyFont(ec, this.font)
      ec.useTextColorOverride = true
      ec.textColorOverride = l.color
      labels[l.name] = {obj, content: ec}
    }

    const bObj = createChildSceneObjectWithParentLayer(spec.button.name, content)
    const bItem = bObj.createComponent(FlexItem.getTypeName()) as FlexItem
    bItem.overrideWidth = spec.button.width
    bItem.overrideHeight = spec.button.height
    bItem.flexShrink = 0
    const button = bObj.createComponent(Button.getTypeName()) as Button
    button.setVariant({theme: "System3", shape: "Capsule", style: "Primary"})
    button.size = new vec3(spec.button.width, spec.button.height, 1)
    button.initialize()
    const bLabel = addContentToElement(bObj, {text: spec.button.text, textSize: spec.button.textSize})
    applyFont(bLabel, this.font)
    bLabel.useTextColorOverride = true
    bLabel.textColorOverride = BONE
    button.onTriggerUp.add(() => onTrigger())

    layout.refreshChildren()

    return {panel, layout, labels, button}
  }
}
