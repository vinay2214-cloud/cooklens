import {ElementContent, TextAlignment} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"
import {addContentToElement} from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory"
import {FlexItem} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem"
import {FlexLayout} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout"
import {FlexAlign, FlexDirection, FlexJustify} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexTypes"
import {CanvasController} from "UIKit.lspkg/Scripts/Utility/CanvasController"
import {createChildSceneObjectWithParentLayer, getSceneRoots} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"

const BONE = new vec4(0.957, 0.937, 0.902, 1)
const INK = new vec4(0.043, 0.055, 0.071, 0.64)
const INK_FAINT = new vec4(0.043, 0.055, 0.071, 0.4)

// Chip (pill): station icon + station name.
const CHIP_TEXT_SIZE = 95 // station-chip tier, cap ~1.3 cm
const CHIP_H = 3.6
const CHIP_ICON_SIZE = 2.0
const CHIP_MIN_W = 10
const CHIP_MAX_W = 18
const CHIP_PAD = 1.0 // horizontal padding each side inside the pill
const CHIP_UPPER_ADV_PER_SIZE = 0.016 // Manrope uppercase advance ~0.66 em, em = 0.0228 cm x size (measured)
const CHIP_TEXT_SLACK = 1.5 // extra room so the measured text never truncates
const CHIP_ICON_GAP = 0.6 // ElementContent default icon-text spacing is 0.5
const CHIP_BORDER = 0.15

// Digits: fixed-width cells so glyphs never shift between "4:12" and "4:11".
const DIGIT_TEXT_SIZE = 175 // station-digits tier, cap ~2.4 cm
const DIGITS_W = 12
const DIGITS_H = 4
const DIGIT_CELL_W = 1.95 // one tabular digit at size 175 (Manrope digit advance ~0.6 em)
const NARROW_CELL_W = 0.9 // ':' and other separators
const CELL_H = 3.85 // ~0.022 x 175
const MAX_CELLS = 8
const FALLBACK_W = 11.5
const GLYPH_ADVANCE_PER_SIZE = 0.014 // doctrine calibration, cm per textSize unit

const COLUMN_GAP = 0.6
const CANVAS_W = CHIP_MAX_W
const CANVAS_H = CHIP_H + COLUMN_GAP + DIGITS_H

// Depth: backing rects at +0.05, text one absolute layer above at +0.4 (panel-relative).
const BACKING_Z = 0.05
const TEXT_Z_ABOVE_BACKING = 0.35

const ICON_PATHS: {[key: string]: string} = {
  BOARD: "../Icons/content_cut.png",
  POT: "../Icons/soup_kitchen.png",
  PAN: "../Icons/skillet.png"
}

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

function isTabular(text: string): boolean {
  if (text.length === 0 || text.length > MAX_CELLS) return false
  for (let i = 0; i < text.length; i++) {
    if ("0123456789:".indexOf(text.charAt(i)) < 0) return false
  }
  return true
}

function cellWidthFor(ch: string): number {
  return "0123456789".indexOf(ch) >= 0 ? DIGIT_CELL_W : NARROW_CELL_W
}

/**
 * Passive world-space label above a cooking station: an ink pill chip (icon + station name)
 * over large tabular remaining-time digits. Renders what is pushed; holds no domain state.
 * Billboards (yaw only) toward the camera.
 */
@component
export class StationLabel extends BaseScriptComponent {
  @input
  title: string = "BOARD"

  @input
  @allowUndefined
  cameraObject: SceneObject

  private built = false
  private panel: SceneObject | null = null
  private columnLayout: FlexLayout | null = null

  private chipObj: SceneObject | null = null
  private chipRect: RoundedRectangle | null = null
  private chipItem: FlexItem | null = null
  private chipContent: ElementContent | null = null

  private digitsLayout: FlexLayout | null = null
  private digitsRect: RoundedRectangle | null = null
  private cellObjs: SceneObject[] = []
  private cellContents: ElementContent[] = []
  private cellItems: FlexItem[] = []
  private fallbackObj: SceneObject | null = null
  private fallbackContent: ElementContent | null = null
  private layoutSignature: string = ""

  private font: Font | null = null
  private iconCache: {[key: string]: Texture | null} = {}

  private titleValue: string | null = null
  private timeValue: string = ""
  private colorValue: vec4 = BONE
  private visibleValue: boolean = true

  private cameraTransform: Transform | null = null
  private cameraSearched = false

  onAwake(): void {
    this.build()
    this.createEvent("LateUpdateEvent").bind(() => this.billboard())
  }

  // ---- Public API (exact) ----

  public setTitle(title: string): void {
    this.titleValue = title ?? ""
    if (this.built) {
      this.applyTitle()
    }
  }

  public setTime(text: string): void {
    this.timeValue = text ?? ""
    if (this.built) {
      this.applyTime()
    }
  }

  public setColor(color: vec4): void {
    if (!color) {
      return
    }
    this.colorValue = new vec4(color.x, color.y, color.z, 1)
    if (this.built) {
      this.applyColor()
    }
  }

  public setVisible(visible: boolean): void {
    this.visibleValue = !!visible
    if (this.built && this.panel) {
      this.panel.enabled = this.visibleValue
    }
  }

  // ---- Build ----

  private build(): void {
    if (this.built) {
      return
    }
    const root = this.getSceneObject()
    if (!root) {
      print("[StationLabel] no root SceneObject")
      return
    }

    try {
      this.font = requireAsset("../Fonts/Manrope.ttf") as Font
    } catch (e) {
      print("[StationLabel] font missing: " + e)
    }
    let ink: Texture | null = null
    try {
      ink = requireAsset("../Textures/InkNoise.png") as Texture
    } catch (e) {
      print("[StationLabel] ink texture missing: " + e)
    }

    // Single show/hide host carrying backings + content.
    const panel = createChildSceneObjectWithParentLayer("Panel", root)
    this.panel = panel
    new CanvasController(panel).ensure(new vec2(CANVAS_W, CANVAS_H))

    // Column host: chip on top, digits below.
    const layoutHost = createChildSceneObjectWithParentLayer("Content", panel)
    const column = layoutHost.createComponent(FlexLayout.getTypeName()) as FlexLayout
    if (!column) {
      print("[StationLabel] FlexLayout could not be created")
      return
    }
    this.columnLayout = column
    column.width = CANVAS_W
    column.height = CANVAS_H
    column.direction = FlexDirection.Column
    column.justifyContent = FlexJustify.Center
    column.alignItems = FlexAlign.Center
    column.gap = COLUMN_GAP

    // --- Chip: ink pill backing (+0.05 Z) with the label one layer above ---
    const chipObj = createChildSceneObjectWithParentLayer("Chip", layoutHost)
    chipObj.getTransform().setLocalPosition(new vec3(0, 0, BACKING_Z))
    this.chipObj = chipObj
    const chipW = this.chipWidthFor(this.displayName())
    const chipRect = chipObj.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    if (chipRect) {
      chipRect.size = new vec2(chipW, CHIP_H)
      chipRect.cornerRadius = CHIP_H / 2
      if (ink) {
        chipRect.useTexture = true
        chipRect.texture = ink
        chipRect.textureMode = "Stretch"
        chipRect.backgroundColor = new vec4(1, 1, 1, 1)
      } else {
        chipRect.backgroundColor = INK
      }
      chipRect.initialize()
      chipRect.border = true
      chipRect.borderSize = CHIP_BORDER
      chipRect.borderColor = this.colorValue
      this.chipRect = chipRect
    }
    const chipItem = chipObj.createComponent(FlexItem.getTypeName()) as FlexItem
    chipItem.overrideWidth = chipW
    chipItem.overrideHeight = CHIP_H
    this.chipItem = chipItem

    const chipLabelObj = createChildSceneObjectWithParentLayer("ChipLabel", chipObj)
    chipLabelObj.getTransform().setLocalPosition(new vec3(0, 0, TEXT_Z_ABOVE_BACKING))
    const icon = this.resolveIcon(this.displayName())
    const chipConfig: {text: string; textSize: number; sizeOverride: vec2; textAlignment: TextAlignment; leadingIcon?: Texture} = {
      text: this.displayName(),
      textSize: CHIP_TEXT_SIZE,
      sizeOverride: new vec2(chipW - 2 * CHIP_PAD + CHIP_ICON_SIZE * 0, CHIP_H - 0.4),
      textAlignment: TextAlignment.Center
    }
    if (icon) {
      chipConfig.leadingIcon = icon
    }
    this.chipContent = addContentToElement(chipLabelObj, chipConfig)
    applyFont(this.chipContent, this.font)
    this.chipContent.leadingIconSize = CHIP_ICON_SIZE
    this.chipContent.wrapText = false
    this.chipContent.useTextColorOverride = true
    this.chipContent.textColorOverride = BONE

    // --- Digits: faint ink backing (+0.05 Z) + row of fixed-width cells one layer above ---
    const digitsObj = createChildSceneObjectWithParentLayer("Digits", layoutHost)
    digitsObj.getTransform().setLocalPosition(new vec3(0, 0, BACKING_Z))
    const digitsRect = digitsObj.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    if (digitsRect) {
      digitsRect.size = new vec2(DIGITS_W, DIGITS_H)
      digitsRect.cornerRadius = 1.0
      digitsRect.backgroundColor = INK_FAINT
      digitsRect.initialize()
      this.digitsRect = digitsRect
    }
    const digitsLayout = digitsObj.createComponent(FlexLayout.getTypeName()) as FlexLayout
    if (!digitsLayout) {
      print("[StationLabel] digits FlexLayout could not be created")
      return
    }
    this.digitsLayout = digitsLayout
    digitsLayout.width = DIGITS_W
    digitsLayout.height = DIGITS_H
    digitsLayout.direction = FlexDirection.Row
    digitsLayout.justifyContent = FlexJustify.Center
    digitsLayout.alignItems = FlexAlign.Center
    digitsLayout.gap = 0
    const digitsItem = digitsObj.createComponent(FlexItem.getTypeName()) as FlexItem
    digitsItem.overrideWidth = DIGITS_W
    digitsItem.overrideHeight = DIGITS_H

    for (let i = 0; i < MAX_CELLS; i++) {
      const cellObj = createChildSceneObjectWithParentLayer("Cell" + i, digitsObj)
      cellObj.getTransform().setLocalPosition(new vec3(0, 0, TEXT_Z_ABOVE_BACKING))
      const cell = addContentToElement(cellObj, {
        text: "0",
        textSize: DIGIT_TEXT_SIZE,
        sizeOverride: new vec2(DIGIT_CELL_W, CELL_H),
        textAlignment: TextAlignment.Center
      })
      applyFont(cell, this.font)
      cell.useTextColorOverride = true
      cell.textColorOverride = this.colorValue
      const cellItem = cellObj.createComponent(FlexItem.getTypeName()) as FlexItem
      cellItem.overrideWidth = DIGIT_CELL_W
      cellItem.overrideHeight = CELL_H
      cellItem.flexShrink = 0
      this.cellItems.push(cellItem)
      cellObj.enabled = false
      this.cellObjs.push(cellObj)
      this.cellContents.push(cell)
    }

    // Fallback for non-tabular strings ("in 3:20", "Done", ...): one centred label.
    const fallbackObj = createChildSceneObjectWithParentLayer("TimeText", digitsObj)
    fallbackObj.getTransform().setLocalPosition(new vec3(0, 0, TEXT_Z_ABOVE_BACKING))
    this.fallbackContent = addContentToElement(fallbackObj, {
      text: "",
      textSize: DIGIT_TEXT_SIZE,
      sizeOverride: new vec2(FALLBACK_W, CELL_H),
      textAlignment: TextAlignment.Center
    })
    applyFont(this.fallbackContent, this.font)
    this.fallbackContent.useTextColorOverride = true
    this.fallbackContent.textColorOverride = this.colorValue
    const fallbackItem = fallbackObj.createComponent(FlexItem.getTypeName()) as FlexItem
    fallbackItem.overrideWidth = FALLBACK_W
    fallbackItem.overrideHeight = CELL_H
    fallbackObj.enabled = false
    this.fallbackObj = fallbackObj

    column.refreshChildren()

    this.built = true

    // Apply all buffered values.
    if (this.titleValue === null) {
      this.titleValue = this.title ?? ""
    }
    this.applyTitle()
    this.applyTime()
    this.applyColor()
    panel.enabled = this.visibleValue

    print("[StationLabel] built")
  }

  // ---- Apply helpers ----

  private displayName(): string {
    const raw = this.titleValue !== null ? this.titleValue : this.title ?? ""
    return raw.trim().toUpperCase()
  }

  private chipWidthFor(name: string): number {
    const textW = name.length * CHIP_UPPER_ADV_PER_SIZE * CHIP_TEXT_SIZE
    const iconW = ICON_PATHS[name] ? CHIP_ICON_SIZE + CHIP_ICON_GAP : 0
    const w = textW + iconW + CHIP_TEXT_SLACK + 2 * CHIP_PAD
    return Math.max(CHIP_MIN_W, Math.min(CHIP_MAX_W, w))
  }

  private resolveIcon(name: string): Texture | null {
    const path = ICON_PATHS[name]
    if (!path) {
      return null
    }
    if (name in this.iconCache) {
      return this.iconCache[name]
    }
    let tex: Texture | null = null
    try {
      // requireAsset is resolved from string literals at build time; a variable path fails.
      if (name === "BOARD") {
        tex = requireAsset("../Icons/content_cut.png") as Texture
      } else if (name === "POT") {
        tex = requireAsset("../Icons/soup_kitchen.png") as Texture
      } else if (name === "PAN") {
        tex = requireAsset("../Icons/skillet.png") as Texture
      }
    } catch (e) {
      print("[StationLabel] icon missing (" + path + "): " + e)
      tex = null
    }
    this.iconCache[name] = tex
    return tex
  }

  private applyTitle(): void {
    const name = this.displayName()
    const chipW = this.chipWidthFor(name)
    if (this.chipContent) {
      this.chipContent.leadingIcon = this.resolveIcon(name)
      this.chipContent.text = name
      this.chipContent.sizeOverride = new vec2(chipW - 2 * CHIP_PAD, CHIP_H - 0.4)
    }
    if (this.chipRect) {
      this.chipRect.size = new vec2(chipW, CHIP_H)
    }
    if (this.chipItem) {
      this.chipItem.overrideWidth = chipW
      this.chipItem.overrideHeight = CHIP_H
    }
    if (this.columnLayout) {
      this.columnLayout.refreshChildren()
    }
  }

  private applyTime(): void {
    const text = this.timeValue
    // No time to show (idle / waiting without a countdown): hide the empty digits plate.
    if (this.digitsRect) this.digitsRect.enabled = text.length > 0
    let signature: string
    if (isTabular(text)) {
      // Width pattern only: digits share one cell width, so "4:12" -> "4:11" never re-lays out.
      signature = "T"
      for (let i = 0; i < text.length; i++) {
        signature += cellWidthFor(text.charAt(i)) === DIGIT_CELL_W ? "d" : "n"
      }
      for (let i = 0; i < MAX_CELLS; i++) {
        const obj = this.cellObjs[i]
        const cell = this.cellContents[i]
        if (i < text.length) {
          const ch = text.charAt(i)
          cell.text = ch
          const w = cellWidthFor(ch)
          if (cell.sizeOverride.x !== w) {
            cell.sizeOverride = new vec2(w, CELL_H)
            this.cellItems[i].overrideWidth = w
          }
          obj.enabled = true
        } else {
          obj.enabled = false
        }
      }
      if (this.fallbackObj) {
        this.fallbackObj.enabled = false
      }
    } else {
      signature = "F"
      for (const obj of this.cellObjs) {
        obj.enabled = false
      }
      if (this.fallbackContent && this.fallbackObj) {
        // Keep the tier size when it fits; shrink only to keep one line inside the digits area.
        const fitSize = text.length > 0 ? FALLBACK_W / (text.length * GLYPH_ADVANCE_PER_SIZE) : DIGIT_TEXT_SIZE
        this.fallbackContent.textSize = Math.min(DIGIT_TEXT_SIZE, Math.floor(fitSize))
        this.fallbackContent.text = text
        this.fallbackObj.enabled = text.length > 0
        signature += text.length > 0 ? "1" : "0"
      }
    }
    if (signature !== this.layoutSignature && this.digitsLayout) {
      this.layoutSignature = signature
      this.digitsLayout.refreshChildren()
    }
  }

  private applyColor(): void {
    const c = this.colorValue
    if (this.chipRect) {
      this.chipRect.borderColor = c
    }
    for (const cell of this.cellContents) {
      cell.useTextColorOverride = true
      cell.textColorOverride = c
    }
    if (this.fallbackContent) {
      this.fallbackContent.useTextColorOverride = true
      this.fallbackContent.textColorOverride = c
    }
    if (this.chipContent) {
      this.chipContent.useTextColorOverride = true
      this.chipContent.textColorOverride = BONE
    }
  }

  // ---- Billboard (yaw only) ----

  private resolveCamera(): Transform | null {
    if (this.cameraTransform) {
      return this.cameraTransform
    }
    if (this.cameraObject) {
      this.cameraTransform = this.cameraObject.getTransform()
      return this.cameraTransform
    }
    if (this.cameraSearched) {
      return null
    }
    this.cameraSearched = true
    const found = this.findCamera(getSceneRoots())
    if (!found) {
      print("[StationLabel] no camera found; billboard disabled")
      return null
    }
    this.cameraTransform = found.getTransform()
    return this.cameraTransform
  }

  private findCamera(objects: SceneObject[]): SceneObject | null {
    for (const obj of objects) {
      if (!obj) {
        continue
      }
      if (obj.getComponent("Component.Camera")) {
        return obj
      }
      const children: SceneObject[] = []
      const count = obj.getChildrenCount()
      for (let i = 0; i < count; i++) {
        children.push(obj.getChild(i))
      }
      const hit = this.findCamera(children)
      if (hit) {
        return hit
      }
    }
    return null
  }

  private billboard(): void {
    if (!this.built || !this.visibleValue) {
      return
    }
    const cam = this.resolveCamera()
    if (!cam) {
      return
    }
    const t = this.getSceneObject().getTransform()
    const toCam = cam.getWorldPosition().sub(t.getWorldPosition())
    const flat = new vec3(toCam.x, 0, toCam.z)
    if (flat.length < 0.001) {
      return
    }
    // Root +Z (text front) points at the camera; yaw only so text stays upright.
    t.setWorldRotation(quat.lookAt(flat.normalize(), vec3.up()))
  }
}
