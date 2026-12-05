"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRoundedRectButton = void 0;
const RoundedRectangleVisual_1 = require("../../Visuals/RoundedRectangle/RoundedRectangleVisual");
const BaseButton_1 = require("./BaseButton");
class BaseRoundedRectButton extends BaseButton_1.BaseButton {
    constructor() {
        super();
        this._styleSystem3 = this._styleSystem3;
        this._opacity = this._opacity;
    }
    __initialize() {
        super.__initialize();
        this._styleSystem3 = this._styleSystem3;
        this._opacity = this._opacity;
    }
    get effectiveStyle() {
        return this._styleSystem3;
    }
    /**
     * Controls the opacity of this button's visual.
     */
    get opacity() {
        const visual = this.getVisualAsRoundedRectVisual();
        return visual ? visual.opacity : this._opacity;
    }
    /**
     * Sets the opacity of this button's visual.
     *
     * @param opacity - Opacity value in the range [0, 1].
     * @see opacity
     */
    set opacity(opacity) {
        this._opacity = opacity;
        const visual = this.getVisualAsRoundedRectVisual();
        if (!visual) {
            return;
        }
        if (!this.isAlwaysTransparent) {
            visual.transparencyEnabled = opacity < 1.0;
        }
        visual.opacity = opacity;
    }
    getVisualAsRoundedRectVisual() {
        if (!this._visual) {
            return undefined;
        }
        if (!(this._visual instanceof RoundedRectangleVisual_1.RoundedRectangleVisual)) {
            throw new Error(`${this.typeString} expected visual to be RoundedRectangleVisual, got ${this._visual.constructor.name}`);
        }
        return this._visual;
    }
    createDefaultVisual() {
        if (this._visual) {
            return;
        }
        const alwaysTransparent = this.isAlwaysTransparent;
        const defaultVisual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
            sceneObject: this.sceneObject,
            style: {
                visualElementType: this.typeString,
                style: this.effectiveStyle,
                themeName: this.normalizedThemeOverride !== "Inherited" ? this.normalizedThemeOverride : undefined
            },
            transparent: alwaysTransparent || this._opacity < 1.0
        });
        this.configureDefaultRoundedRectVisual(defaultVisual);
        defaultVisual.opacity = this._opacity;
        this._visual = defaultVisual;
    }
    get isAlwaysTransparent() {
        const style = this.effectiveStyle;
        // Ghost and Secondary are outline styles with a transparent fill, so they
        // need alpha blending (PremultipliedAlphaAuto) even at full opacity.
        // Otherwise the default Disabled (opaque) blend mode ignores the fill's
        // alpha and the transparent background renders as solid.
        return style === "Ghost" || style === "Secondary";
    }
}
exports.BaseRoundedRectButton = BaseRoundedRectButton;
//# sourceMappingURL=BaseRoundedRectButton.js.map