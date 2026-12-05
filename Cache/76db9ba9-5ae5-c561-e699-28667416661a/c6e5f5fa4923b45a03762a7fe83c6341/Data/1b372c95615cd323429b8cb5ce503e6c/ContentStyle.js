"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONTENT_COLOR_DEFAULTS = void 0;
exports.resolveContentColors = resolveContentColors;
const ThemeService_1 = require("../../Themes/ThemeService");
/** Universal fallback content colors when no theme-specific entry exists. */
exports.CONTENT_COLOR_DEFAULTS = {
    default: { textColor: new vec4(0.85, 0.85, 0.85, 1), iconTint: new vec4(0.85, 0.85, 0.85, 1) },
    hovered: { textColor: new vec4(1, 1, 1, 1), iconTint: new vec4(1, 1, 1, 1) },
    triggered: { textColor: new vec4(0.75, 0.75, 0.75, 1), iconTint: new vec4(0.75, 0.75, 0.75, 1) },
    toggledDefault: { textColor: new vec4(1, 1, 1, 1), iconTint: new vec4(1, 1, 1, 1) },
    toggledHovered: { textColor: new vec4(1, 1, 1, 1), iconTint: new vec4(1, 1, 1, 1) },
    toggledTriggered: { textColor: new vec4(0.75, 0.75, 0.75, 1), iconTint: new vec4(0.75, 0.75, 0.75, 1) },
    inactive: { textColor: new vec4(1, 1, 1, 0.35), iconTint: new vec4(1, 1, 1, 0.35) }
};
/**
 * Resolve content colors for a given element type, style, and state.
 *
 * Resolution chain:
 * 1. Requested theme → component type → style → state
 * 2. Requested theme → component type → default style → state
 * 3. Universal defaults
 */
function resolveContentColors(key, stateName) {
    const mgr = ThemeService_1.ThemeService.getInstance();
    const requestedTheme = key.themeName ? mgr.getTheme(key.themeName) : undefined;
    const theme = requestedTheme ?? mgr.currentTheme;
    // Try requested theme
    const contentColors = theme.componentData?.["ContentColors"];
    if (contentColors) {
        const componentColors = contentColors[key.visualElementType];
        if (componentColors) {
            const styleColors = componentColors[key.style];
            if (styleColors?.[stateName])
                return styleColors[stateName];
            const defaultStyleColors = componentColors[theme.defaultStyleName];
            if (defaultStyleColors?.[stateName])
                return defaultStyleColors[stateName];
        }
    }
    return exports.CONTENT_COLOR_DEFAULTS[stateName] ?? exports.CONTENT_COLOR_DEFAULTS["default"];
}
//# sourceMappingURL=ContentStyle.js.map