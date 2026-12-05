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
exports.Checkbox = void 0;
var __selfType = requireType("./Checkbox");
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
const CheckboxParameters_1 = require("../../Themes/System-3.0/Styles/CheckboxParameters");
const UIKitUtilities_1 = require("../../Utility/UIKitUtilities");
const RadioButton_1 = require("./RadioButton");
// Local +Z steps for the toggled fill and for the checkmark (a child of the
// fill, so its step is relative). Draw order comes from the button's Hierarchy
// Canvas — base, then fill, then mark, all at one flat renderOrder — so these
// steps only keep depth testing from rejecting a later, nearer layer.
const DEFAULT_TOGGLED_VISUAL_DEPTH = 0.01;
const DEFAULT_CHECK_VISUAL_DEPTH = 0.02;
const TOGGLED_WIDTH_RATIO = 0.8;
const CHECK_MARK_SIZE_RATIO = 0.7;
/**
 * Checkbox-style button derived from `RadioButton`.
 *
 * Composition:
 * - Base `RoundedRectangleVisual` (cornerRadius = cornerRadiusFactor × size)
 * - "Toggled" `RoundedRectangleVisual` above the base
 * - Checkmark `RoundedRectangleVisual` (child of the toggled visual) whose
 *   per-state `baseTexture` swaps between the pre-colored checkmark textures
 *   defined by the resolved theme's `CheckboxMark` style.
 *
 * Layering: all three share the button's `renderOrder`. The button's Canvas
 * (Hierarchy sorting, see BaseButton.managesDrawOrderCanvas) draws them in
 * tree order — base on this object, toggled fill as a child, checkmark as a
 * grandchild — and the small +Z steps only keep depth testing from rejecting
 * a later, nearer layer. No renderOrder bumps. Developer-owned children are
 * kept in the foreground (VisualElement.addChild); while any are present the
 * fill and the mark stop writing depth so hierarchy order decides.
 *
 * Sizing:
 * - `_width` controls the base size (`width` setter updates it)
 * - `_toggledWidth` controls the toggled visual size
 * - `_checkMarkSize` controls the checkmark size (`checkMarkWidth` mirrors it)
 */
let Checkbox = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = RadioButton_1.RadioButton;
    var Checkbox = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._styleSystem3 = this._styleSystem3;
            this._width = this._width;
            this._toggledWidth = this._width * TOGGLED_WIDTH_RATIO;
            this._checkMarkSize = this._width * CHECK_MARK_SIZE_RATIO;
            this._checkMarkVisual = null;
            this.checkVisualEventHandlerUnsubscribes = [];
        }
        __initialize() {
            super.__initialize();
            this._styleSystem3 = this._styleSystem3;
            this._width = this._width;
            this._toggledWidth = this._width * TOGGLED_WIDTH_RATIO;
            this._checkMarkSize = this._width * CHECK_MARK_SIZE_RATIO;
            this._checkMarkVisual = null;
            this.checkVisualEventHandlerUnsubscribes = [];
        }
        get cornerRadiusFactor() {
            const data = this.resolveTheme()?.componentData?.["Checkbox"];
            return data?.cornerRadiusFactor ?? 0.25;
        }
        /** Corner radius (cm) for the inner fill, concentric with the outer box. */
        get toggledCornerRadius() {
            return this.getConcentricCornerRadius(this._toggledWidth);
        }
        /** Corner radius (cm) for the check-mark mask, concentric with the outer box. */
        get checkMarkCornerRadius() {
            return this.getConcentricCornerRadius(this._checkMarkSize);
        }
        getConcentricCornerRadius(innerWidth) {
            const outerRadius = this._width * this.cornerRadiusFactor;
            const inset = (this._width - innerWidth) / 2;
            return Math.max(0, outerRadius - inset);
        }
        get effectiveStyle() {
            return this._styleSystem3;
        }
        /**
         * Gets the render order of the Checkbox.
         */
        get renderOrder() {
            return this._renderOrder;
        }
        /**
         * Sets the render order of the Checkbox and its toggled and check visuals.
         *
         * All three share the base order; the toggled fill and the checkmark draw
         * above the base by hierarchy order under the button's Canvas, not by a
         * renderOrder bump (a bump would outrank the Canvas and escape sibling
         * chrome such as edge fades).
         *
         * @param order - The base render order for the Checkbox.
         */
        set renderOrder(order) {
            if (order === undefined) {
                return;
            }
            super.renderOrder = order;
            if (this._initialized && this._checkMarkVisual) {
                this._checkMarkVisual.renderMeshVisual.renderOrder = order;
            }
        }
        /**
         * Gets the check visual of the Checkbox.
         *
         * @returns {Visual | null} The visual object representing the check visual.
         */
        get checkVisual() {
            return this._checkMarkVisual;
        }
        /**
         * Sets the check visual.
         *
         * Replaces any existing check visual, applies sizing, and syncs state. Draw
         * order is hierarchy order under the button's Canvas, so a replacement must
         * live under the toggled visual's SceneObject (or later in this object's
         * child order) to draw above the fill — it gets the flat base renderOrder,
         * not a bump.
         *
         * @param value - The new check visual.
         */
        set checkVisual(value) {
            if ((0, UIKitUtilities_1.isEqual)(this._checkMarkVisual, value)) {
                return;
            }
            this.destroyCheckVisual();
            this._checkMarkVisual = value;
            if (this._initialized && this._checkMarkVisual) {
                this.configureCheckVisual();
                this._checkMarkVisual.renderMeshVisual.renderOrder = this._renderOrder;
                this._checkMarkVisual.size = new vec3(this._checkMarkSize, this._checkMarkSize, 1);
                this._checkMarkVisual.cornerRadius = this.checkMarkCornerRadius;
                this._checkMarkVisual.setState(this.stateName);
                this.applyIntermediateFillDepthWritePolicy();
            }
        }
        /**
         * Gets the size of the Checkbox button.
         *
         * @returns {number} The width of the Checkbox.
         */
        get width() {
            return this._width;
        }
        /**
         * Sets the size of the Checkbox button.
         * Uses a corner radius of cornerRadiusFactor × size for a less rounded base than a radio button.
         *
         * @param width - The new size of the Checkbox.
         */
        set width(width) {
            if (width === undefined) {
                return;
            }
            this._width = width;
            if (this._initialized) {
                this.size = new vec3(width, width, 1);
                this.visual.cornerRadius = width * this.cornerRadiusFactor;
            }
            this.toggledWidth = width * TOGGLED_WIDTH_RATIO;
            this.checkMarkWidth = width * CHECK_MARK_SIZE_RATIO;
        }
        /**
         * Sets the current visual state of the checkbox and its toggled / checkmark visuals.
         *
         * Forwards the state to `_checkMarkVisual` so it swaps between the
         * pre-colored textures resolved from the theme's `CheckboxMark` style.
         *
         * @param stateName - The state to apply.
         */
        setState(stateName) {
            super.setState(stateName);
            if (this._initialized && this._checkMarkVisual) {
                this._checkMarkVisual.setState(stateName);
            }
        }
        initialize() {
            if (!super.initialize()) {
                return false;
            }
            if (this._checkMarkVisual) {
                this._checkMarkVisual.renderMeshVisual.renderOrder = this._renderOrder;
                this._checkMarkVisual.size = new vec3(this._checkMarkSize, this._checkMarkSize, 1);
                this._checkMarkVisual.cornerRadius = this.checkMarkCornerRadius;
            }
            this.configureCheckVisual();
            return true;
        }
        createDefaultVisual() {
            const theme = this.resolveTheme();
            const styleName = this.effectiveStyle;
            const baseStyle = theme.styles["Checkbox"]?.[styleName] ?? CheckboxParameters_1.CheckboxParameters.base[styleName] ?? CheckboxParameters_1.CheckboxParameters.base.Default;
            const toggledStyle = theme.styles["CheckboxToggled"]?.[styleName] ??
                CheckboxParameters_1.CheckboxParameters.toggled[styleName] ??
                CheckboxParameters_1.CheckboxParameters.toggled.Default;
            const markStyle = theme.styles["CheckboxMark"]?.[styleName] ?? CheckboxParameters_1.CheckboxParameters.mark[styleName] ?? CheckboxParameters_1.CheckboxParameters.mark.Default;
            if (!this._visual) {
                const defaultVisual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                    sceneObject: this.sceneObject,
                    style: baseStyle
                });
                defaultVisual.cornerRadius = this._width * this.cornerRadiusFactor;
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
                this._toggledVisual = defaultToggledVisual;
            }
            if (!this._checkMarkVisual) {
                const checkVisualObject = global.scene.createSceneObject("CheckVisual");
                this.managedSceneObjects.add(checkVisualObject);
                checkVisualObject.setParent(this._toggledVisual.sceneObject);
                checkVisualObject.getTransform().setLocalPosition(new vec3(0, 0, DEFAULT_CHECK_VISUAL_DEPTH));
                const visual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                    sceneObject: checkVisualObject,
                    style: markStyle,
                    transparent: true
                });
                visual.cornerRadius = this.checkMarkCornerRadius;
                visual.size = new vec3(this._checkMarkSize, this._checkMarkSize, 1);
                this._checkMarkVisual = visual;
            }
        }
        onEnabled() {
            super.onEnabled();
            if (this._initialized) {
                this._checkMarkVisual?.enable();
            }
        }
        onDisabled() {
            super.onDisabled();
            if (this._initialized) {
                this._checkMarkVisual?.disable();
            }
        }
        release() {
            this.destroyCheckVisual();
            super.release();
        }
        /** @see RadioButton.applyIntermediateFillDepthWritePolicy — the mark is an intermediate layer too. */
        applyIntermediateFillDepthWritePolicy() {
            super.applyIntermediateFillDepthWritePolicy();
            if (!isNull(this._checkMarkVisual) && this._checkMarkVisual) {
                this._checkMarkVisual.depthWrite = this.intermediateFillDepthWrite;
            }
        }
        configureCheckVisual() {
            if (this._checkMarkVisual) {
                this.checkVisualEventHandlerUnsubscribes.push(this._checkMarkVisual.onDestroyed.add(() => {
                    this._checkMarkVisual = null;
                }));
            }
        }
        destroyCheckVisual() {
            this.checkVisualEventHandlerUnsubscribes.forEach((unsubscribe) => unsubscribe());
            this.checkVisualEventHandlerUnsubscribes = [];
            if (this._checkMarkVisual) {
                this._checkMarkVisual.destroy();
                this._checkMarkVisual = null;
            }
        }
        /**
         * Gets the size of the toggled visual.
         *
         * @returns {number} The width of the toggled visual.
         */
        get toggledWidth() {
            return this._toggledWidth;
        }
        /**
         * Sets the size of the toggled visual.
         * Uses an outer-radius-minus-inset corner radius so it stays concentric.
         *
         * @param width - The new size of the toggled visual.
         */
        set toggledWidth(width) {
            if (width === undefined) {
                return;
            }
            if ((0, UIKitUtilities_1.isEqual)(this._toggledWidth, width)) {
                return;
            }
            this._toggledWidth = width;
            if (this._initialized && this._toggledVisual) {
                this._toggledVisual.size = new vec3(width, width, 1);
                this._toggledVisual.cornerRadius = this.toggledCornerRadius;
            }
        }
        /**
         * Gets the size of the checkmark.
         *
         * @returns {number} The width of the checkmark.
         */
        get checkMarkWidth() {
            return this._checkMarkSize;
        }
        /**
         * Sets the size of the checkmark visual.
         *
         * @param width - The new width of the checkmark.
         */
        set checkMarkWidth(width) {
            if (width === undefined) {
                return;
            }
            if ((0, UIKitUtilities_1.isEqual)(this._checkMarkSize, width)) {
                return;
            }
            this._checkMarkSize = width;
            if (!this._initialized) {
                return;
            }
            if (this._checkMarkVisual) {
                this._checkMarkVisual.size = new vec3(width, width, 1);
                this._checkMarkVisual.cornerRadius = this.checkMarkCornerRadius;
            }
        }
    };
    __setFunctionName(_classThis, "Checkbox");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Checkbox = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Checkbox = _classThis;
})();
exports.Checkbox = Checkbox;
//# sourceMappingURL=Checkbox.js.map