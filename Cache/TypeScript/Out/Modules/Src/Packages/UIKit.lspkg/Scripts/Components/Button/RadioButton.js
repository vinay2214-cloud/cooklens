"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RadioButton = void 0;
var __selfType = requireType("./RadioButton");
function component(target) {
    target.getTypeName = function () { return __selfType; };
    if (target.prototype.hasOwnProperty("getTypeName"))
        return;
    Object.defineProperty(target.prototype, "getTypeName", {
        value: function () { return __selfType; },
        configurable: true,
        writable: true
    });
}
const RoundedRectangleVisual_1 = require("../../Visuals/RoundedRectangle/RoundedRectangleVisual");
const RadioButtonParameters_1 = require("../../Themes/System-3.0/Styles/RadioButtonParameters");
const DrawOrderLayering_1 = require("../../Utility/DrawOrderLayering");
const UIKitUtilities_1 = require("../../Utility/UIKitUtilities");
const BaseButton_1 = require("./BaseButton");
// Local +Z step for the toggled dot. Draw order comes from the button's
// Hierarchy Canvas (base on this object, dot as a child) at one flat
// renderOrder; the step only keeps depth testing from rejecting the dot.
// Z_LAYER_STEP (0.05 cm) is the minimum that stays clear of z-fighting at
// panel distance — this is where that figure was first recorded.
const DEFAULT_TOGGLED_VISUAL_DEPTH = DrawOrderLayering_1.Z_LAYER_STEP;
const TOGGLED_WIDTH_RATIO = 0.8;
/**
 * A circular toggle-style button with an inner toggled visual (dot).
 *
 * The outer button size is controlled by `_width`; the inner dot size is
 * controlled by `_toggledWidth`. Both visuals are `RoundedRectangleVisual`s
 * with corner radii set to half of their widths. Both share the button's
 * `renderOrder`: the dot draws above the base by hierarchy order under the
 * button's Canvas (see BaseButton.managesDrawOrderCanvas), with a small +Z
 * step that only guards depth testing. Developer-owned children are kept in
 * the foreground (VisualElement.addChild); while any are present the dot stops
 * writing depth so hierarchy order — not the dot's depth — decides.
 */
let RadioButton = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseButton_1.BaseButton;
    var RadioButton = _classThis = class extends _classSuper {
        constructor() {
            super();
            /**
             *  add per-theme styles, add @input fields like:
             *
             * @input
             * @label("Style")
             * @widget(new ComboBoxWidget([
             *   new ComboBoxItem("StyleName", "StyleName"),
             * ]))
             * protected _styleSystem3: string = "StyleName"
             */
            this._width = this._width;
            this._toggledWidth = this._width * TOGGLED_WIDTH_RATIO;
            this._size = new vec3(this._width, this._width, 1);
            this.toggledVisualEventHandlerUnsubscribes = [];
        }
        __initialize() {
            super.__initialize();
            /**
             *  add per-theme styles, add @input fields like:
             *
             * @input
             * @label("Style")
             * @widget(new ComboBoxWidget([
             *   new ComboBoxItem("StyleName", "StyleName"),
             * ]))
             * protected _styleSystem3: string = "StyleName"
             */
            this._width = this._width;
            this._toggledWidth = this._width * TOGGLED_WIDTH_RATIO;
            this._size = new vec3(this._width, this._width, 1);
            this.toggledVisualEventHandlerUnsubscribes = [];
        }
        /** Corner radius for the inner toggled visual. */
        get toggledCornerRadius() {
            return this._toggledWidth * 0.5;
        }
        /**
         * Gets the render order of the RadioButton.
         */
        get renderOrder() {
            return this._renderOrder;
        }
        /**
         * Sets the render order of the RadioButton and its toggled visual.
         *
         * The toggled visual shares the base render order; it draws above the base
         * by hierarchy order under the button's Canvas, not by a renderOrder bump.
         *
         * @param order - The base render order for the RadioButton.
         */
        set renderOrder(order) {
            if (order === undefined) {
                return;
            }
            super.renderOrder = order;
            if (this._initialized) {
                if (this._toggledVisual) {
                    this._toggledVisual.renderMeshVisual.renderOrder = order;
                }
            }
        }
        /**
         * Controls whether the base visual writes depth. The base owns depth
         * occlusion for the whole button; the toggled dot follows it except while
         * developer-owned foreground children are present.
         *
         * @see applyIntermediateFillDepthWritePolicy
         */
        get depthWrite() {
            return super.depthWrite;
        }
        set depthWrite(depthWrite) {
            super.depthWrite = depthWrite;
            if (this._initialized) {
                this.applyIntermediateFillDepthWritePolicy();
            }
        }
        /**
         * Gets the visual representation of the RadioButton's toggled visual.
         *
         * @returns {Visual} The visual object representing the toggled visual.
         */
        get toggledVisual() {
            return this._toggledVisual;
        }
        /**
         * Sets the visual used when the RadioButton is in the toggled state.
         *
         * Replaces any existing toggled visual, applies sizing, and syncs state. Draw
         * order is hierarchy order under the button's Canvas, so a replacement must
         * live on a child of this SceneObject to draw above the base — it gets the
         * flat base renderOrder, not a bump.
         *
         * @param value - The new toggled visual.
         */
        set toggledVisual(value) {
            if (value === undefined) {
                return;
            }
            if ((0, UIKitUtilities_1.isEqual)(this._toggledVisual, value)) {
                return;
            }
            this.destroyToggledVisual();
            this._toggledVisual = value;
            if (this._initialized) {
                this.configureToggledVisual();
                this._toggledVisual.size = new vec3(this._toggledWidth, this._toggledWidth, 1);
                this._toggledVisual.cornerRadius = this.toggledCornerRadius;
                this._toggledVisual.setState(this.stateName);
                this.applyIntermediateFillDepthWritePolicy();
            }
        }
        /**
         * Gets the width (diameter) of the RadioButton.
         *
         * @returns {number} The width of the RadioButton.
         */
        get width() {
            return this._width;
        }
        /**
         * Sets the width (diameter) of the RadioButton.
         * Updates the base visual size and corner radius when initialized.
         *
         * @param width - The new width of the RadioButton.
         */
        set width(width) {
            if (width === undefined) {
                return;
            }
            this._width = width;
            if (this._initialized) {
                this.size = new vec3(width, width, 1);
                this.visual.cornerRadius = width * 0.5;
            }
            this.toggledWidth = width * TOGGLED_WIDTH_RATIO;
        }
        /**
         * Sets the current visual state of the RadioButton and its toggled visual.
         *
         * @param stateName - The state to apply.
         */
        setState(stateName) {
            super.setState(stateName);
            if (this._initialized) {
                this._toggledVisual.setState(stateName);
            }
        }
        /**
         * Initializes the RadioButton, creating and configuring visuals as needed.
         * Also sets the initial enabled state for the toggled visual.
         */
        initialize() {
            if (!super.initialize()) {
                return false;
            }
            this._size = new vec3(this._width, this._width, 1);
            if (this._toggledVisual) {
                this._toggledVisual.renderMeshVisual.renderOrder = this._renderOrder;
            }
            this.configureToggledVisual();
            return true;
        }
        createDefaultVisual() {
            const theme = this.resolveTheme();
            const baseStyle = theme.styles["RadioButton"]?.["default"] ?? RadioButtonParameters_1.RadioButtonParameters.base.default;
            const toggledStyle = theme.styles["RadioButtonToggled"]?.["default"] ?? RadioButtonParameters_1.RadioButtonParameters.toggled.default;
            if (!this._visual) {
                const defaultVisual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                    sceneObject: this.sceneObject,
                    style: baseStyle
                });
                defaultVisual.cornerRadius = this._width * 0.5;
                this._visual = defaultVisual;
            }
            if (!this._toggledVisual) {
                const toggledVisualObject = global.scene.createSceneObject("ToggledVisual");
                this.managedSceneObjects.add(toggledVisualObject);
                toggledVisualObject.setParent(this.sceneObject);
                toggledVisualObject.getTransform().setLocalPosition(new vec3(0, 0, DEFAULT_TOGGLED_VISUAL_DEPTH));
                const defaultToggledVisual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                    sceneObject: toggledVisualObject,
                    style: toggledStyle,
                    transparent: true
                });
                defaultToggledVisual.cornerRadius = this.toggledCornerRadius;
                defaultToggledVisual.shouldColorChange = true;
                this._toggledVisual = defaultToggledVisual;
            }
        }
        configureVisual() {
            super.configureVisual();
            if (this._visual) {
                this.visualEventHandlerUnsubscribes.push(this._visual.onDestroyed.add(() => {
                    this._toggledVisual = null;
                }));
                this._visual.size = new vec3(this._width, this._width, 1);
            }
        }
        onContentChildrenChanged() {
            super.onContentChildrenChanged();
            this.applyIntermediateFillDepthWritePolicy();
        }
        /**
         * The base visual owns depth occlusion for the button. The toggled dot is an
         * intermediate layer: it writes depth like the base except while
         * developer-owned foreground children are present, so a child at z≈0 that
         * hierarchy order places above the dot is not depth-rejected by it. Checkbox
         * extends this to its checkmark.
         */
        applyIntermediateFillDepthWritePolicy() {
            if (!isNull(this._toggledVisual) && this._toggledVisual) {
                this._toggledVisual.depthWrite = this.intermediateFillDepthWrite;
            }
        }
        configureToggledVisual() {
            if (this._toggledVisual) {
                this.toggledVisualEventHandlerUnsubscribes.push(this._toggledVisual.onDestroyed.add(() => {
                    this._toggledVisual = null;
                }));
                this._toggledVisual.size = new vec3(this._toggledWidth, this._toggledWidth, 1);
            }
        }
        destroyToggledVisual() {
            this.toggledVisualEventHandlerUnsubscribes.forEach((unsubscribe) => unsubscribe());
            this.toggledVisualEventHandlerUnsubscribes = [];
            if (this._toggledVisual) {
                this._toggledVisual.destroy();
                this._toggledVisual = null;
            }
        }
        enableVisuals() {
            super.enableVisuals();
            if (this._initialized) {
                if (!isNull(this._toggledVisual) && this._toggledVisual) {
                    this._toggledVisual.enable();
                }
            }
        }
        disableVisuals() {
            super.disableVisuals();
            if (this._initialized) {
                if (!isNull(this._toggledVisual) && this._toggledVisual) {
                    this._toggledVisual.disable();
                }
            }
        }
        release() {
            if (!isNull(this._toggledVisual) && this._toggledVisual) {
                this._toggledVisual.destroy();
            }
            this._toggledVisual = null;
            super.release();
        }
        get isToggle() {
            return true;
        }
        /**
         * Gets the width (diameter) of the toggled visual.
         *
         * @returns {number} The width of the toggled visual.
         */
        get toggledWidth() {
            return this._toggledWidth;
        }
        /**
         * Sets the width (diameter) of the toggled visual.
         * If the new width is different from the current width, it updates the toggled visual.
         *
         * @param width - The new width of the toggled visual.
         */
        set toggledWidth(width) {
            if (width === undefined) {
                return;
            }
            if ((0, UIKitUtilities_1.isEqual)(this._toggledWidth, width)) {
                return;
            }
            this._toggledWidth = width;
            if (this._initialized) {
                this._toggledVisual.size = new vec3(width, width, 1);
                this._toggledVisual.cornerRadius = this.toggledCornerRadius;
            }
        }
    };
    __setFunctionName(_classThis, "RadioButton");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        RadioButton = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return RadioButton = _classThis;
})();
exports.RadioButton = RadioButton;
//# sourceMappingURL=RadioButton.js.map