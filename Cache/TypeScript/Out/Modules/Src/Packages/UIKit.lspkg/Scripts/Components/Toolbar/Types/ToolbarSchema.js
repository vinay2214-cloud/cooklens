"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolbarHorizontalAlignment = exports.ToolbarAlignment = exports.ToolbarFramePositionEnum = exports.ToolbarAttachmentPosition = exports.ToolbarDirections = exports.ToolbarIconSizeMode = exports.ToolbarButtonBehavior = exports.ToolbarButtonType = exports.ToolbarItemType = exports.ToolbarItemSizeMode = void 0;
exports.generateToolbarItemId = generateToolbarItemId;
exports.isVec2Size = isVec2Size;
exports.isPerAxisSize = isPerAxisSize;
exports.isNumericAxisSize = isNumericAxisSize;
exports.getSizeModeFromSize = getSizeModeFromSize;
exports.getToolbarDirectionFromSceneObject = getToolbarDirectionFromSceneObject;
exports.getDefaultPadding = getDefaultPadding;
exports.mergePadding = mergePadding;
exports.getDefaultBackgroundConfig = getDefaultBackgroundConfig;
exports.validateToolbarConfig = validateToolbarConfig;
exports.validateItemConfig = validateItemConfig;
/** How an item gets its size: fill available space or manual (explicit size). Use when building config or setting ToolbarItemInput size mode. */
exports.ToolbarItemSizeMode = {
    FILL: "fill",
    MANUAL: "manual"
};
/** Item type for toolbar items (use in config.type and ToolbarItemInput). */
exports.ToolbarItemType = {
    BUTTON: "button",
    TEXTFIELD: "textfield",
    SLIDER: "slider",
    TOGGLE: "toggle",
    SEPARATOR: "separator",
    CUSTOM: "custom"
};
/** Button shape for button items (ToolbarButtonConfig.buttonType). */
exports.ToolbarButtonType = {
    RECTANGLE: "rectangle",
    CAPSULE: "capsule"
};
/**
 * What pressing a button item does (ToolbarButtonConfig.behavior). `tap` is the
 * plain Button; the others build a different Button subclass on the same item.
 */
exports.ToolbarButtonBehavior = {
    /** Fires onTriggerUp on release. The default. */
    TAP: "tap",
    /** Latches on and off through Button's toggle mode: `isOn`, `onToggled`. */
    TOGGLE: "toggle",
    /** A LongPressButton: fills while held and completes after `holdSeconds`. */
    HOLD: "hold",
    /** A VoiceInputButton: listens while on and reports transcripts. */
    VOICE: "voice"
};
const BUTTON_BEHAVIOR_VALUES = new Set(Object.values(exports.ToolbarButtonBehavior));
/** How icon size is determined on button/textfield (fixed size vs fill). */
exports.ToolbarIconSizeMode = {
    FIXED: "fixed",
    FILL: "fill"
};
const ID_RADIX = 36;
const ID_SUFFIX_START = 2;
const ID_SUFFIX_LENGTH = 9;
/**
 * Generates a unique id for a toolbar item (e.g. for use in addItem config).
 * @param baseName - Prefix for the id (default "item").
 */
function generateToolbarItemId(baseName = "item") {
    const s = Math.random().toString(ID_RADIX);
    const suffix = s.slice(ID_SUFFIX_START, ID_SUFFIX_START + ID_SUFFIX_LENGTH);
    return `${baseName}_${suffix}`;
}
/** Toolbar layout direction (Toolbar.direction, ToolbarConfig.direction). */
exports.ToolbarDirections = {
    HORIZONTAL: "horizontal",
    VERTICAL: "vertical"
};
/** Position of an attached item relative to its attachTo item (attachmentPosition). */
exports.ToolbarAttachmentPosition = {
    LEFT: "left",
    RIGHT: "right",
    TOP: "top",
    BOTTOM: "bottom",
    CENTER: "center"
};
/** Toolbar position relative to Frame (Toolbar.framePosition when frame is set). */
exports.ToolbarFramePositionEnum = {
    TOP: "top",
    BOTTOM: "bottom",
    LEFT: "left",
    RIGHT: "right"
};
/** Vertical or horizontal alignment of item content (e.g. alignment, textAlignment). */
exports.ToolbarAlignment = {
    LEFT: "left",
    CENTER: "center",
    RIGHT: "right"
};
/** Left/right/center alignment (e.g. iconAlignment). */
exports.ToolbarHorizontalAlignment = {
    LEFT: "left",
    CENTER: "center",
    RIGHT: "right"
};
function isVec2Size(size) {
    return size instanceof vec2;
}
function isPerAxisSize(size) {
    return typeof size === "object" && size !== null && !(size instanceof vec2) && "x" in size && "y" in size;
}
function isNumericAxisSize(size) {
    return typeof size === "number";
}
function getSizeModeFromSize(size) {
    if (!size)
        return exports.ToolbarItemSizeMode.FILL;
    if (size instanceof vec2)
        return exports.ToolbarItemSizeMode.MANUAL;
    if (size.x === exports.ToolbarItemSizeMode.FILL || size.y === exports.ToolbarItemSizeMode.FILL)
        return exports.ToolbarItemSizeMode.FILL;
    return exports.ToolbarItemSizeMode.MANUAL;
}
function getToolbarDirectionFromSceneObject(sceneObject) {
    let parent = sceneObject.getParent();
    while (parent) {
        const scripts = parent.getComponents("ScriptComponent");
        for (let i = 0; i < scripts.length; i++) {
            const direction = scripts[i].direction;
            if (direction === exports.ToolbarDirections.HORIZONTAL || direction === exports.ToolbarDirections.VERTICAL) {
                return direction;
            }
        }
        parent = parent.getParent();
    }
    return exports.ToolbarDirections.HORIZONTAL;
}
function getDefaultPadding() {
    return { left: 1, right: 1, top: 0.5, bottom: 0.5 };
}
function mergePadding(padding) {
    const defaults = getDefaultPadding();
    if (!padding)
        return defaults;
    return {
        left: padding.left ?? defaults.left,
        right: padding.right ?? defaults.right,
        top: padding.top ?? defaults.top,
        bottom: padding.bottom ?? defaults.bottom
    };
}
function getDefaultBackgroundConfig() {
    const alpha = 0.9;
    return {
        cornerRadius: 1.25,
        color: new vec4(0.173, 0.173, 0.173, alpha),
        alpha,
        enabled: true
    };
}
function isFiniteNonNegative(value) {
    return Number.isFinite(value) && value >= 0;
}
function isFinitePositive(value) {
    return Number.isFinite(value) && value > 0;
}
function validateToolbarConfig(config) {
    if (config.sizingMode === "fixed" && !config.size) {
        throw new Error("Toolbar: 'size' is required when sizingMode is 'fixed'");
    }
    if (config.size && (!isFinitePositive(config.size.x) || !isFinitePositive(config.size.y))) {
        throw new Error("Toolbar: 'size' must have finite positive dimensions");
    }
    if (config.spacing !== undefined && !isFiniteNonNegative(config.spacing)) {
        throw new Error("Toolbar: 'spacing' must be a finite non-negative number");
    }
    if (config.frameGap !== undefined && !isFiniteNonNegative(config.frameGap)) {
        throw new Error("Toolbar: 'frameGap' must be a finite non-negative number");
    }
}
function validateItemConfig(config) {
    if (!config.id || config.id.trim() === "") {
        config.id = generateToolbarItemId("item");
    }
    if (config.type === exports.ToolbarItemType.BUTTON) {
        const button = config;
        if (button.behavior !== undefined && !BUTTON_BEHAVIOR_VALUES.has(button.behavior)) {
            throw new Error(`Toolbar item '${config.id}': unknown button behavior '${button.behavior}'`);
        }
        for (const key of ["holdSeconds", "drainSeconds"]) {
            const seconds = button[key];
            if (seconds !== undefined && !isFiniteNonNegative(seconds)) {
                throw new Error(`Toolbar item '${config.id}': '${key}' must be finite and non-negative`);
            }
        }
    }
    if (config.minSize) {
        if (!isFiniteNonNegative(config.minSize.x) || !isFiniteNonNegative(config.minSize.y)) {
            throw new Error(`Toolbar item '${config.id}': 'minSize' must be finite and non-negative`);
        }
    }
    if (config.maxSize) {
        if (!isFiniteNonNegative(config.maxSize.x) || !isFiniteNonNegative(config.maxSize.y)) {
            throw new Error(`Toolbar item '${config.id}': 'maxSize' must be finite and non-negative`);
        }
    }
    if (config.minSize && config.maxSize) {
        if (config.minSize.x > config.maxSize.x || config.minSize.y > config.maxSize.y) {
            throw new Error(`Toolbar item '${config.id}': 'minSize' cannot be greater than 'maxSize'`);
        }
    }
}
//# sourceMappingURL=ToolbarSchema.js.map