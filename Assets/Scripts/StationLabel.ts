import {ElementContent, TextAlignment} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"
import {addContentToElement} from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory"
import {FlexItem} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem"
import {FlexLayout} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout"
import {FlexAlign, FlexDirection, FlexJustify} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexTypes"
import {CanvasController} from "UIKit.lspkg/Scripts/Utility/CanvasController"
import {createChildSceneObjectWithParentLayer, getSceneRoots} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"

const BONE = new vec4(0.957, 0.937, 0.902, 1)
const BACKING_TINT = new vec4(0.05, 0.06, 0.07, 0.55)
const CHIP_SIZE = new vec2(10, 5)
const TITLE_SIZE = new vec2(10, 2)
const TIME_SIZE = new vec2(10, 3)
const CONTENT_Z = 0.1

/**
 * Passive world-space chip above a cooking station: title + time.
 * Renders what is pushed; holds no domain state. Billboards (yaw only) toward the camera.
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
  private backing: RoundedRectangle | null = null
  private titleContent: ElementContent | null = null
  private timeContent: ElementContent | null = null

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
    if (this.built && this.titleContent) {
      this.titleContent.text = this.titleValue
    }
  }

  public setTime(text: string): void {
    this.timeValue = text ?? ""
    if (this.built && this.timeContent) {
      this.timeContent.text = this.timeValue
    }
  }

  public setColor(color: vec4): void {
    if (!color) {
      return
    }
    this.colorValue = color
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

    // Single show/hide host carrying backing + content.
    const panel = createChildSceneObjectWithParentLayer("Panel", root)
    this.panel = panel
    new CanvasController(panel).ensure(CHIP_SIZE)

    // Lightweight translucent dark backing (UIKit RoundedRectangle).
    const backing = panel.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    if (backing) {
      backing.size = CHIP_SIZE
      backing.cornerRadius = 1.2
      backing.backgroundColor = BACKING_TINT
      backing.initialize()
      backing.backgroundColor = BACKING_TINT
      backing.border = true
      backing.borderSize = 0.15
      this.backing = backing
    }

    // Content layer, one absolute +Z above the backing.
    const content = createChildSceneObjectWithParentLayer("Content", panel)
    content.getTransform().setLocalPosition(new vec3(0, 0, CONTENT_Z))

    const layout = content.createComponent(FlexLayout.getTypeName()) as FlexLayout
    if (!layout) {
      print("[StationLabel] FlexLayout could not be created")
      return
    }
    layout.width = CHIP_SIZE.x
    layout.height = CHIP_SIZE.y
    layout.direction = FlexDirection.Column
    layout.justifyContent = FlexJustify.Center
    layout.alignItems = FlexAlign.Stretch
    layout.gap = 0

    const titleObj = createChildSceneObjectWithParentLayer("Title", content)
    this.titleContent = addContentToElement(titleObj, {
      text: this.titleValue ?? this.title ?? "",
      textSize: 32,
      sizeOverride: TITLE_SIZE,
      textAlignment: TextAlignment.Center
    })
    this.titleContent.useTextColorOverride = true
    titleObj.createComponent(FlexItem.getTypeName())

    const timeObj = createChildSceneObjectWithParentLayer("Time", content)
    this.timeContent = addContentToElement(timeObj, {
      text: this.timeValue,
      textSize: 48,
      sizeOverride: TIME_SIZE,
      textAlignment: TextAlignment.Center
    })
    this.timeContent.useTextColorOverride = true
    this.timeContent.textColorOverride = BONE
    timeObj.createComponent(FlexItem.getTypeName())

    layout.refreshChildren()

    this.built = true

    // Apply all buffered values.
    if (this.titleValue === null) {
      this.titleValue = this.title ?? ""
    }
    this.titleContent.text = this.titleValue
    this.timeContent.text = this.timeValue
    this.applyColor()
    panel.enabled = this.visibleValue

    print("[StationLabel] built")
  }

  private applyColor(): void {
    if (this.titleContent) {
      this.titleContent.useTextColorOverride = true
      this.titleContent.textColorOverride = this.colorValue
    }
    if (this.backing) {
      const c = this.colorValue
      this.backing.borderColor = new vec4(c.x, c.y, c.z, 0.8)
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
