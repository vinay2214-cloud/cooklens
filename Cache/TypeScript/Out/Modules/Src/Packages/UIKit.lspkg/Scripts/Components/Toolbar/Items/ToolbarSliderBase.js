"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolbarSliderBase = void 0;
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
const ToolbarItem_1 = require("./ToolbarItem");
/**
 * Base for toolbar slider and toggle items. Obtain via {@link Toolbar.getItem} or {@link Toolbar.allItems}.
 */
class ToolbarSliderBase extends ToolbarItem_1.ToolbarItem {
    constructor() {
        super();
        this.DEFAULT_HEIGHT = 3.0;
    }
    __initialize() {
        super.__initialize();
        this.DEFAULT_HEIGHT = 3.0;
    }
    /** Underlying Slider component (or Switch for toggle). */
    get sliderComponent() {
        return this._sliderComponent;
    }
    set sliderComponent(value) {
        this._sliderComponent = value;
    }
    /** Intrinsic size from config or slider component size. */
    get intrinsicSize() {
        const componentSize = this.sliderComponent.size;
        const sizeConfig = this.config?.size;
        if (typeof sizeConfig === "object" && !(sizeConfig instanceof vec2)) {
            const x = typeof sizeConfig.x === "number" ? sizeConfig.x : componentSize.x;
            const y = typeof sizeConfig.y === "number" ? sizeConfig.y : componentSize.y;
            return new vec2(x, y);
        }
        return new vec2(componentSize.x, componentSize.y);
    }
    /** Called by the toolbar when the item is created. Not intended for external callers. */
    initializeWithConfig(config) {
        super.initializeWithConfig(config);
        this._sliderComponent.renderOrder = this.renderOrder;
        this._sliderComponent.onHoverEnter.add((e) => this.invokeOnHoverEnter(e));
        this._sliderComponent.onHoverExit.add((e) => this.invokeOnHoverExit(e));
        this._sliderComponent.onTriggerUp.add((e) => this.invokeOnTriggerUp(e));
        this._sliderComponent.onTriggerDown.add((e) => this.invokeOnTriggerDown(e));
    }
    /** Called when the toolbar applies the item's final cell size. */
    onLayoutSizeApplied() {
        this.updateSliderLayout();
    }
    /** Size mode: fill or manual from config.size. */
    getSizeMode() {
        return (0, ToolbarSchema_1.getSizeModeFromSize)(this.config.size);
    }
    applyLayoutSize(size, transpose) {
        const contentSize = transpose ? new vec2(size.y, size.x) : size;
        this.computedSize = size;
        this.sliderComponent.size = new vec3(contentSize.x, contentSize.y, 0);
        this.transform.setLocalScale(vec3.one());
    }
    applyRenderOrder(renderOrder) {
        if (renderOrder !== undefined) {
            this.sliderComponent.renderOrder = renderOrder;
        }
    }
    shouldTransposeLayout() {
        return this.getToolbarDirection() === ToolbarSchema_1.ToolbarDirections.VERTICAL;
    }
    updateSliderLayout() {
        const slider = this.sliderComponent;
        if (!slider)
            return;
        // The Content child's ElementHandler owns the Slider size; assigning it fires
        // the Slider's own onSizeChanged listener, which re-runs fill, knob position,
        // and theme-driven track corner radius. The one thing that listener cannot
        // derive is the square knob for the new cross thickness (it reuses the stale
        // _knobSize), so re-issue knobSize here from the applied cross (size.y — the
        // thickness in the Slider's own frame for both horizontal and transposed
        // vertical). Setting knobSize re-runs updateKnobSize + updateKnobPositionFromValue.
        // Switch sets customKnobSize=true and drives its own knob, so this no-ops for toggles.
        if (!slider.customKnobSize) {
            const cross = slider.size.y;
            if (cross > 0) {
                slider.knobSize = new vec2(cross, cross);
            }
        }
    }
    onInactiveChanged(inactive) {
        if (this.sliderComponent) {
            this.sliderComponent.inactive = inactive;
        }
    }
    setVisualAlpha(_alpha, effectiveAlpha) {
        this.setSliderVisualOpacity(effectiveAlpha);
    }
    setSliderVisualOpacity(alpha) {
        this.setVisualOpacity(this.sliderComponent?.visual, alpha);
        this.setVisualOpacity(this.sliderComponent?.knobVisual, alpha);
        this.setVisualOpacity(this.sliderComponent?.trackFillVisual, alpha);
    }
    setVisualOpacity(visual, alpha) {
        if (!visual)
            return;
        const rmv = visual.renderMeshVisual;
        if (rmv) {
            rmv.enabled = true;
            if (rmv.mainMaterial?.mainPass) {
                rmv.mainMaterial.mainPass.blendMode = BlendMode.PremultipliedAlphaAuto;
            }
        }
        ;
        visual.opacity = alpha;
    }
}
exports.ToolbarSliderBase = ToolbarSliderBase;
//# sourceMappingURL=ToolbarSliderBase.js.map