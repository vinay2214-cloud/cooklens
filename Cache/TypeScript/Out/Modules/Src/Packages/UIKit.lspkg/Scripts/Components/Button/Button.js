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
exports.Button = exports.DEFAULT_BUTTON_CORNER_RADIUS = void 0;
var __selfType = requireType("./Button");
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
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const Theme_1 = require("../../Themes/Theme");
const BeveledPrismVisual_1 = require("../../Visuals/BeveledPrism/BeveledPrismVisual");
const RoundedRectangleVisual_1 = require("../../Visuals/RoundedRectangle/RoundedRectangleVisual");
const BaseButton_1 = require("./BaseButton");
// Default corner radius (cm) for a Rectangle-shape button. Exported so
// containers (e.g. ElementGroup) can derive a concentric outer radius from it
// instead of duplicating the literal.
exports.DEFAULT_BUTTON_CORNER_RADIUS = 0.5;
const log = new NativeLogger_1.default("Button");
// Inspector combobox values per theme. setVariant validates against these
// to catch typos at the call site instead of silently falling back at
// resolve time.
// Keyed by canonical theme name (what `theme.name` returns), NOT by the
// exported theme identifiers — those two are deliberately different strings.
const VALID_SHAPES = {
    [Theme_1.SYSTEM_3_NAME]: ["Rectangle", "Capsule", "Round"]
};
// TODO(uikit-visual-factory): Visual selection here uses hardcoded (theme,
// style) checks + per-type instanceof helpers, which won't scale beyond the
// current two Visual subclasses. Follow-up should replace with a
// (theme, style) → VisualFactory registry where each Visual self-registers.
// Specifically:
//   - usesPrismVisual + the parallel branches in createDefaultVisual
//     → factory lookup (one construction path)
//   - getVisualAsRoundedRectVisual / getVisualAsBeveledPrismVisual
//     → a SizableVisual interface (size, cornerRadius) — drops instanceof
//   - shouldOverrideCornerRadius's Prism+Rectangle special-case
//     → Visual.autoCornerRadiusForShape(shape) getter (decision lives on
//       the Visual, not Button)
//   - setVariant's style-field write (`_styleSystem3`): if other components
//     grow multi-style choices, lift to a polymorphic `setStyleField(style)`
//     hook on VisualElement. For now Button is the only multi-style
//     component so the write is here.
// Tracking ticket: TBD.
/**
 * Main Button component for UIKit
 * Select Theme, Shape and Style
 */
let Button = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseButton_1.BaseButton;
    var Button = _classThis = class extends _classSuper {
        constructor() {
            super();
            this._size = this._size;
            this._shapeSystem3 = this._shapeSystem3;
            this._styleSystem3 = this._styleSystem3;
            this._opacity = this._opacity;
            // The Rectangle radius pinned by the cornerRadius setter, or null.
            this._cornerRadiusOverride = null;
        }
        __initialize() {
            super.__initialize();
            this._size = this._size;
            this._shapeSystem3 = this._shapeSystem3;
            this._styleSystem3 = this._styleSystem3;
            this._opacity = this._opacity;
            // The Rectangle radius pinned by the cornerRadius setter, or null.
            this._cornerRadiusOverride = null;
        }
        get effectiveStyle() {
            return this._styleSystem3;
        }
        get effectiveShape() {
            return this._shapeSystem3;
        }
        /**
         * Key this button's visual looks up in `theme.styles`. Deliberately NOT
         * `typeString`: subclasses that are only behaviorally different should keep
         * rendering as a Button rather than silently falling back to an unstyled
         * visual because nobody added a `styles` entry under their class name.
         *
         * Override only when a subclass ships its own per-state palette AND registers
         * it in every theme — a missing entry resolves to the theme's default style,
         * and a missing component key entirely leaves the visual unstyled.
         *
         * @see LongPressButton
         */
        get visualStyleType() {
            return "Button";
        }
        get opacity() {
            const roundedRectVisual = this.getVisualAsRoundedRectVisual();
            if (roundedRectVisual) {
                return roundedRectVisual.opacity;
            }
            const prismVisual = this.getVisualAsBeveledPrismVisual();
            return prismVisual ? prismVisual.opacity : this._opacity;
        }
        set opacity(opacity) {
            this._opacity = opacity;
            const roundedRectVisual = this.getVisualAsRoundedRectVisual();
            if (roundedRectVisual) {
                if (!this.isAlwaysTransparent) {
                    roundedRectVisual.transparencyEnabled = opacity < 1.0;
                }
                roundedRectVisual.opacity = opacity;
                return;
            }
            const prismVisual = this.getVisualAsBeveledPrismVisual();
            if (prismVisual) {
                prismVisual.opacity = opacity;
            }
        }
        /**
         * Corner radius in cm of the button's body, as applied for its shape.
         *
         * Rectangle: the radius set here, else the default,
         * {@link DEFAULT_BUTTON_CORNER_RADIUS} or the theme's radius on the Prism
         * styles. Capsule and Round always derive theirs from size (half the shorter
         * side, half the width): a radius set on them is kept but not applied.
         *
         * Setting pins the Rectangle radius until {@link resetCornerRadius}. Size
         * writes and visual replacement keep it, and after initialization it applies
         * at once, drop shadow included. Safe to set before or after initialization.
         *
         * Set it here, not on `visual.cornerRadius`: size writes re-apply the
         * button's radius, so a direct visual write is lost on the next resize. The
         * one exception is a Prism Rectangle with no radius set, where size writes
         * leave the visual's radius alone.
         */
        get cornerRadius() {
            const visual = this.getVisualAsRoundedRectVisual() ?? this.getVisualAsBeveledPrismVisual();
            if (visual) {
                return visual.cornerRadius;
            }
            // No visual yet: the radius initialize will apply.
            return this.shouldOverrideCornerRadius ? this.getCornerRadius() : this.prismStyleCornerRadius;
        }
        set cornerRadius(value) {
            if (value === undefined) {
                return;
            }
            this._cornerRadiusOverride = value;
            if (this._initialized) {
                this.applyCornerRadius();
            }
        }
        /**
         * Clears a {@link cornerRadius} override so the button takes its shape's
         * default radius again, and re-applies that default (drop shadow included)
         * when initialized.
         */
        resetCornerRadius() {
            this._cornerRadiusOverride = null;
            if (this._initialized) {
                this.applyCornerRadius();
            }
        }
        /**
         * The button's `Visual`. One assigned after initialization takes the
         * button's corner radius at once, as it would on the next size write.
         */
        get visual() {
            return super.visual;
        }
        set visual(value) {
            const previous = this._visual;
            super.visual = value;
            if (this._initialized && this._visual !== previous) {
                this.applyCornerRadius();
            }
        }
        get size() {
            return this._size;
        }
        set size(size) {
            if (size === undefined) {
                return;
            }
            const shape = this.effectiveShape;
            if (shape === "Round") {
                size = new vec3(size.x, size.x, size.z);
            }
            super.size = size;
            if (this._initialized) {
                const rrVisual = this.getVisualAsRoundedRectVisual();
                if (rrVisual) {
                    rrVisual.size = size;
                    rrVisual.cornerRadius = this.getCornerRadius();
                    // Capsule and Round radii follow size; configureShadow copies the body radius only at
                    // initialize, so a resize would otherwise leave the shadow's corner behind.
                    if (this.shadowVisual) {
                        this.shadowVisual.cornerRadius = rrVisual.cornerRadius;
                    }
                }
                else {
                    const prismVisual = this.getVisualAsBeveledPrismVisual();
                    if (prismVisual) {
                        prismVisual.size = size;
                        if (this.shouldOverrideCornerRadius) {
                            prismVisual.cornerRadius = this.getCornerRadius();
                        }
                    }
                }
            }
        }
        /**
         * Programmatically set the theme override and style before initialize().
         * Must be called before initialize() — createDefaultVisual() reads both
         * fields at init time to pick the Visual subclass. Replaces direct field
         * assignment from runtime callers (tests, dynamic UI factories) that
         * can't drag values in the LS Inspector.
         *
         * Theme half delegates to `VisualElement.setThemeOverride` (reusable by
         * any themeable component); the style write is Button-specific by
         * current convention. If style becomes polymorphic, lift to a
         * `setStyleField` hook on VisualElement (see Visual factory TODO above).
         *
         * @param theme  "System 3.0" or "Inherited"
         * @param style  style name valid for the chosen theme (e.g. "Prism",
         *               "Primary", "Secondary", "Ghost"). Invalid styles fall
         *               back to the theme's default at resolve time.
         */
        setTheme(theme, style) {
            this.setVariant({ theme, style });
        }
        /**
         * Type-safe pre-initialize configuration. Sets theme override, shape,
         * and style in one call so runtime factories don't have to reach into
         * private fields via `as any` casts. Must be called before initialize().
         *
         * Shape and style are written to the System 3.0 fields (`_shapeSystem3`,
         * `_styleSystem3`) whatever the theme override is, so "Inherited" buttons
         * accept them too.
         *
         * Unknown shape/style values warn but still write (matching the
         * framework's "invalid value falls back to theme default at resolve
         * time" semantics).
         *
         * @param opts.theme  "System 3.0" | "Inherited" (theme override).
         * @param opts.shape  "Rectangle" | "Round" | "Capsule".
         * @param opts.style  Style name defined by the theme, e.g. "Prism" |
         *                    "Primary" | "Secondary" | "Ghost".
         */
        setVariant(opts) {
            if (opts.theme !== undefined) {
                this.setThemeOverride(opts.theme);
            }
            const where = this.sceneObject.name;
            if (opts.shape !== undefined) {
                const validShapes = VALID_SHAPES[Theme_1.SYSTEM_3_NAME];
                if (!validShapes.includes(opts.shape)) {
                    log.w(`setVariant on ${where}: shape "${opts.shape}" is not a known shape. Valid: ${validShapes.join(", ")}.`);
                }
                this._shapeSystem3 = opts.shape;
            }
            if (opts.style !== undefined) {
                const theme = this.resolveTheme();
                const buttonStyles = theme.styles?.Button;
                if (buttonStyles && !(opts.style in buttonStyles)) {
                    log.w(`setVariant on ${where}: style "${opts.style}" is not defined for theme "${theme.name}". ` +
                        `Valid: ${Object.keys(buttonStyles).join(", ")}. ` +
                        `Invalid styles fall back to the theme default at resolve time.`);
                }
                this._styleSystem3 = opts.style;
            }
        }
        createDefaultVisual() {
            if (this._visual) {
                // A visual assigned before initialize keeps its own radius on a Rectangle unless one was set
                // here. A set radius, and Capsule's and Round's size-derived one, apply now, before the
                // shadow copies the body's radius.
                const shape = this.effectiveShape;
                if (this._cornerRadiusOverride !== null || shape === "Capsule" || shape === "Round") {
                    this.applyCornerRadius();
                }
                return;
            }
            const shape = this.effectiveShape;
            if (shape === "Round") {
                this._size = new vec3(this._size.x, this._size.x, 1);
            }
            const styleKey = {
                visualElementType: this.visualStyleType,
                style: this.effectiveStyle,
                themeName: this.normalizedThemeOverride !== "Inherited" ? this.normalizedThemeOverride : undefined
            };
            if (this.usesPrismVisual) {
                const prismVisual = new BeveledPrismVisual_1.BeveledPrismVisual({
                    sceneObject: this.sceneObject,
                    style: styleKey
                });
                if (this.shouldOverrideCornerRadius) {
                    prismVisual.cornerRadius = this.getCornerRadius();
                }
                prismVisual.opacity = this._opacity;
                this._visual = prismVisual;
                return;
            }
            const alwaysTransparent = this.isAlwaysTransparent;
            const defaultVisual = new RoundedRectangleVisual_1.RoundedRectangleVisual({
                sceneObject: this.sceneObject,
                style: styleKey,
                transparent: alwaysTransparent || this._opacity < 1.0
            });
            defaultVisual.cornerRadius = this.getCornerRadius();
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
        // Prism style uses the beveled prism shader stack instead of the flat
        // rounded rectangle. Only valid under System3 — earlier themes don't
        // ship the prism material.
        get usesPrismVisual() {
            if (this.resolveTheme().name !== Theme_1.SYSTEM_3_NAME) {
                return false;
            }
            const style = this.effectiveStyle;
            return style === "Prism" || style === "PrismGhost";
        }
        // Capsule and Round shapes need cornerRadius derived from size to be
        // geometrically correct, so Button always overrides those. Rectangle
        // Prism leaves the corner up to the theme so designers can tune it,
        // unless the consumer set a `cornerRadius` override.
        get shouldOverrideCornerRadius() {
            if (this.usesPrismVisual && this.effectiveShape === "Rectangle") {
                return this._cornerRadiusOverride !== null;
            }
            return true;
        }
        /**
         * Corner radius in cm a Rectangle button falls back to when no
         * `cornerRadius` is set. The Prism styles take the theme's radius instead.
         * Subclasses with their own default (VoiceInputButton) override this.
         */
        get defaultRectangleCornerRadius() {
            return exports.DEFAULT_BUTTON_CORNER_RADIUS;
        }
        // The radius Button writes when it owns the corner (see
        // shouldOverrideCornerRadius).
        getCornerRadius() {
            const shape = this.effectiveShape;
            switch (shape) {
                case "Capsule":
                    return Math.min(this._size.x, this._size.y) * 0.5;
                case "Round":
                    return this._size.x * 0.5;
                default:
                    return this._cornerRadiusOverride ?? this.defaultRectangleCornerRadius;
            }
        }
        // The Prism style's Rectangle radius, for the getter before the prism
        // visual exists. BeveledPrism's own default is also 0.5.
        get prismStyleCornerRadius() {
            const style = this.resolveTheme().styles[this.visualStyleType]?.[this.effectiveStyle];
            return style?.default?.cornerRadius ?? exports.DEFAULT_BUTTON_CORNER_RADIUS;
        }
        // Re-applies the corner radius outside a size write: an override change, a
        // reset, or a replaced visual. The size setter applies it itself.
        applyCornerRadius() {
            const rrVisual = this.getVisualAsRoundedRectVisual();
            if (rrVisual) {
                rrVisual.cornerRadius = this.getCornerRadius();
                // configureShadow copies the body radius only at initialize.
                if (this.shadowVisual) {
                    this.shadowVisual.cornerRadius = rrVisual.cornerRadius;
                }
                return;
            }
            const prismVisual = this.getVisualAsBeveledPrismVisual();
            if (prismVisual) {
                prismVisual.cornerRadius = this.shouldOverrideCornerRadius
                    ? this.getCornerRadius()
                    : prismVisual.styleCornerRadius;
            }
        }
        getVisualAsRoundedRectVisual() {
            if (!this._visual) {
                return undefined;
            }
            if (!(this._visual instanceof RoundedRectangleVisual_1.RoundedRectangleVisual)) {
                return undefined;
            }
            return this._visual;
        }
        getVisualAsBeveledPrismVisual() {
            if (!this._visual) {
                return undefined;
            }
            if (!(this._visual instanceof BeveledPrismVisual_1.BeveledPrismVisual)) {
                return undefined;
            }
            return this._visual;
        }
    };
    __setFunctionName(_classThis, "Button");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Button = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Button = _classThis;
})();
exports.Button = Button;
//# sourceMappingURL=Button.js.map