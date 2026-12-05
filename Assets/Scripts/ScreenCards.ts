import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {Frame} from "UIKit.lspkg/Scripts/Components/Frame/Frame"
import {addContentToElement} from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory"
import {ElementContent, TextAlignment} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"
import {FlexLayout} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout"
import {FlexItem} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem"
import {FlexDirection, FlexJustify, FlexAlign} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexTypes"
import {CanvasController} from "UIKit.lspkg/Scripts/Utility/CanvasController"
import {createChildSceneObjectWithParentLayer, getSceneRoots} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import Event, {PublicApi} from "InteractionKit.lspkg/Utils/Event"

const BONE = new vec4(0.957, 0.937, 0.902, 1)
const STEAM = new vec4(0.686, 0.765, 0.8, 1)
const CONTENT_Z = 0.6

type LabelSpec = {name: string; text: string; textSize: number; color: vec4; height: number}
type ButtonSpec = {name: string; text: string; width: number; height: number}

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
  private doneVisible = false
  private totalText = "Total 0:00"

  private welcome: CardRefs | null = null
  private placing: CardRefs | null = null
  private done: CardRefs | null = null

  onAwake(): void {
    this.welcome = this.buildCard(this.welcomeRoot, "WelcomeCard", {
      key: "WelcomeCard",
      outer: new vec2(36, 20),
      inner: new vec2(30, 14),
      gap: 0.5,
      labels: [
        {name: "Title", text: "CookLens", textSize: 44, color: BONE, height: 4},
        {name: "Subtitle", text: "Garlic-chili spaghetti · Serves 2", textSize: 30, color: STEAM, height: 3}
      ],
      button: {name: "StartButton", text: "Start", width: 12, height: 6}
    }, () => this._onStart.invoke())

    this.placing = this.buildCard(this.placingRoot, "PlacingPanel", {
      key: "PlacingPanel",
      outer: new vec2(36, 18),
      inner: new vec2(30, 12),
      gap: 0.2,
      labels: [
        {name: "Title", text: "Place Board, Pot, Pan", textSize: 40, color: BONE, height: 3.4},
        {name: "Hint", text: "Can't find your counter.", textSize: 30, color: STEAM, height: 2.2}
      ],
      button: {name: "UseDefaultLayoutButton", text: "Use default layout", width: 14, height: 6}
    }, () => this._onUseDefaultLayout.invoke())

    this.done = this.buildCard(this.doneRoot, "DoneCard", {
      key: "DoneCard",
      outer: new vec2(36, 20),
      inner: new vec2(30, 14),
      gap: 0.4,
      labels: [
        {name: "Headline", text: "Landed together ✓", textSize: 44, color: BONE, height: 4},
        {name: "Total", text: this.totalText, textSize: 36, color: STEAM, height: 3.2}
      ],
      button: {name: "CookAgainButton", text: "Cook again", width: 12, height: 6}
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
    const hint = this.placing.labels["Hint"]
    if (hint && hint.obj.enabled !== this.noSurface) {
      hint.obj.enabled = this.noSurface
      this.placing.layout.refreshChildren()
    }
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
      frame.innerSize = spec.inner
    })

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
      const ec = addContentToElement(obj, {
        text: l.text,
        textSize: l.textSize,
        sizeOverride: new vec2(spec.inner.x, l.height),
        textAlignment: TextAlignment.Center
      })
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
    addContentToElement(bObj, {text: spec.button.text, textSize: 36})
    button.onTriggerUp.add(() => onTrigger())

    layout.refreshChildren()

    return {panel, layout, labels, button}
  }
}
