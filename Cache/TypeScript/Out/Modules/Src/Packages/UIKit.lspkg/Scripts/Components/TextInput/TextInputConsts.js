"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TEXT_INPUT_VISUAL_STYLE = exports.AutoSizeAnchor = exports.OverflowMode = exports.TextAlignment = exports.IconState = exports.KEYBOARD_DELAY_DEFAULT = exports.KEYBOARD_DELAY_DESELECT = exports.RESIZE_THRESHOLD = exports.MASK_Z_OFFSET = exports.STATE_ANIMATION_DURATION = exports.HOVER_SCALE_FACTOR = exports.DEFAULT_FONT_SIZE = exports.FONT_SIZE_SCALE = exports.INSET_FACTOR_SINGLE_LINE = exports.DEBUG_RENDER = exports.DEFAULT_BEHAVIOR = exports.CORNER_RADIUS = exports.DEFAULT_TEXT_COLOR = exports.PLACEHOLDER_TEXT_COLOR = void 0;
exports.createTextInputStateMap = createTextInputStateMap;
const Colors_1 = require("../../Themes/System-3.0/Colors");
const Element_1 = require("../Element");
exports.PLACEHOLDER_TEXT_COLOR = new vec4(0.6, 0.6, 0.6, 1);
// Uses the warm input-text token and a 0.6 corner radius per DS3.0.
exports.DEFAULT_TEXT_COLOR = Colors_1.InputTextWarm;
exports.CORNER_RADIUS = 0.6;
exports.DEFAULT_BEHAVIOR = true;
exports.DEBUG_RENDER = false;
exports.INSET_FACTOR_SINGLE_LINE = 0.3;
exports.FONT_SIZE_SCALE = 11;
exports.DEFAULT_FONT_SIZE = 96;
exports.HOVER_SCALE_FACTOR = 1.05;
exports.STATE_ANIMATION_DURATION = 0.333;
exports.MASK_Z_OFFSET = 0.01;
exports.RESIZE_THRESHOLD = 0.001;
exports.KEYBOARD_DELAY_DESELECT = 750;
exports.KEYBOARD_DELAY_DEFAULT = 16;
var IconState;
(function (IconState) {
    IconState[IconState["default"] = 0] = "default";
    IconState[IconState["alternate"] = 1] = "alternate";
})(IconState || (exports.IconState = IconState = {}));
var TextAlignment;
(function (TextAlignment) {
    TextAlignment["Left"] = "left";
    TextAlignment["Center"] = "center";
    TextAlignment["Right"] = "right";
})(TextAlignment || (exports.TextAlignment = TextAlignment = {}));
var OverflowMode;
(function (OverflowMode) {
    OverflowMode["Scroll"] = "scroll";
    OverflowMode["Truncate"] = "truncate";
    OverflowMode["AutoSize"] = "autoSize";
})(OverflowMode || (exports.OverflowMode = OverflowMode = {}));
var AutoSizeAnchor;
(function (AutoSizeAnchor) {
    AutoSizeAnchor["Top"] = "top";
    AutoSizeAnchor["Center"] = "center";
    AutoSizeAnchor["Bottom"] = "bottom";
})(AutoSizeAnchor || (exports.AutoSizeAnchor = AutoSizeAnchor = {}));
const TEXT_INPUT_GRADIENT_START = new vec2(-1, 0);
const TEXT_INPUT_GRADIENT_END = new vec2(1, 0);
function createSolidTextInputGradient(color) {
    return {
        enabled: true,
        type: "Linear",
        start: TEXT_INPUT_GRADIENT_START,
        end: TEXT_INPUT_GRADIENT_END,
        stop0: { enabled: true, percent: 0, color: color },
        stop1: { enabled: true, percent: 1, color: color }
    };
}
const BACKGROUND_GRADIENT_PARAMETERS = {
    default: createSolidTextInputGradient(Colors_1.InputIdleBackground),
    hovered: createSolidTextInputGradient(Colors_1.InputHoverBackground),
    toggled: createSolidTextInputGradient(Colors_1.InputToggledBackground),
    toggledHovered: createSolidTextInputGradient(Colors_1.InputHoverBackground),
    inactive: createSolidTextInputGradient(Colors_1.InputInactiveBackground)
};
// DS3.0 text surfaces stay flush — state is conveyed by the fill level only,
// so no shouldPosition / per-state localPosition z offsets here.
exports.TEXT_INPUT_VISUAL_STYLE = {
    default: {
        baseType: "Gradient",
        baseGradient: BACKGROUND_GRADIENT_PARAMETERS.default,
        hasBorder: false,
        borderSize: 0,
        borderType: "Gradient"
    },
    hovered: {
        baseGradient: BACKGROUND_GRADIENT_PARAMETERS.hovered
    },
    triggered: {
        baseGradient: BACKGROUND_GRADIENT_PARAMETERS.toggled
    },
    toggledDefault: {
        baseGradient: BACKGROUND_GRADIENT_PARAMETERS.toggled
    },
    toggledHovered: {
        baseGradient: BACKGROUND_GRADIENT_PARAMETERS.toggledHovered
    },
    toggledTriggered: {
        baseGradient: BACKGROUND_GRADIENT_PARAMETERS.toggled
    },
    inactive: {
        baseGradient: BACKGROUND_GRADIENT_PARAMETERS.inactive
    }
};
function createTextInputStateMap(getOriginalSize, calculateHoverScale) {
    return new Map([
        [Element_1.StateName.default, { textColor: exports.DEFAULT_TEXT_COLOR, icon: IconState.default, size: getOriginalSize }],
        [Element_1.StateName.hovered, { textColor: exports.DEFAULT_TEXT_COLOR, icon: IconState.default, size: calculateHoverScale }],
        [Element_1.StateName.triggered, { textColor: exports.DEFAULT_TEXT_COLOR, icon: IconState.default, size: calculateHoverScale }],
        [Element_1.StateName.toggledDefault, { textColor: exports.DEFAULT_TEXT_COLOR, icon: IconState.alternate }],
        [Element_1.StateName.toggledHovered, { textColor: exports.DEFAULT_TEXT_COLOR, icon: IconState.alternate, size: calculateHoverScale }],
        [Element_1.StateName.error, { textColor: exports.DEFAULT_TEXT_COLOR, icon: IconState.default }],
        [Element_1.StateName.errorHovered, { textColor: exports.DEFAULT_TEXT_COLOR, icon: IconState.default, size: calculateHoverScale }],
        [Element_1.StateName.inactive, { textColor: Colors_1.InputInactiveText, icon: IconState.default }]
    ]);
}
//# sourceMappingURL=TextInputConsts.js.map