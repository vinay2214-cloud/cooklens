"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.System3ContentColors = exports.System3ContentColorParameters = void 0;
const Colors_1 = require("../Colors");
const standardLight = {
    default: { textColor: Colors_1.ContentIdleGray, iconTint: Colors_1.ContentIdleGray },
    hovered: { textColor: Colors_1.ContentWhite, iconTint: Colors_1.ContentWhite },
    triggered: { textColor: Colors_1.ContentPressedGray, iconTint: Colors_1.ContentPressedGray },
    toggledDefault: { textColor: Colors_1.ContentWhite, iconTint: Colors_1.ContentWhite },
    toggledHovered: { textColor: Colors_1.ContentWhite, iconTint: Colors_1.ContentWhite },
    toggledTriggered: { textColor: Colors_1.ContentPressedGray, iconTint: Colors_1.ContentPressedGray },
    inactive: { textColor: Colors_1.ContentInactiveWhite, iconTint: Colors_1.ContentInactiveWhite }
};
const transparentStyle = {
    default: { textColor: Colors_1.ContentAccentBlue, iconTint: Colors_1.ContentAccentBlue },
    hovered: { textColor: Colors_1.ContentWhite, iconTint: Colors_1.ContentWhite },
    triggered: { textColor: Colors_1.ContentPressedGray, iconTint: Colors_1.ContentPressedGray },
    toggledDefault: { textColor: Colors_1.ContentAccentBlue, iconTint: Colors_1.ContentAccentBlue },
    toggledHovered: { textColor: Colors_1.ContentWhite, iconTint: Colors_1.ContentWhite },
    toggledTriggered: { textColor: Colors_1.ContentPressedGray, iconTint: Colors_1.ContentPressedGray },
    inactive: { textColor: Colors_1.ContentAccentBlueDim, iconTint: Colors_1.ContentAccentBlueDim }
};
// Button text/icons (Figma "Button/Icon+Text/*"). Hovered and pressed use the
// Figma styles whether or not the button is toggled. Figma has no toggled-idle
// or inactive style: those two keep the CONTENT_COLOR_DEFAULTS values.
const buttonContentStyle = {
    default: { textColor: Colors_1.ButtonContentIdle, iconTint: Colors_1.ButtonContentIdle },
    hovered: { textColor: Colors_1.ButtonContentHovered, iconTint: Colors_1.ButtonContentHovered },
    triggered: { textColor: Colors_1.ButtonContentPressed, iconTint: Colors_1.ButtonContentPressed },
    toggledDefault: { textColor: Colors_1.ContentWhite, iconTint: Colors_1.ContentWhite },
    toggledHovered: { textColor: Colors_1.ButtonContentHovered, iconTint: Colors_1.ButtonContentHovered },
    toggledTriggered: { textColor: Colors_1.ButtonContentPressed, iconTint: Colors_1.ButtonContentPressed },
    inactive: { textColor: Colors_1.ContentInactiveWhite, iconTint: Colors_1.ContentInactiveWhite }
};
// Every System3 button variant uses the same Button/Icon+Text palette on
// purpose: Prism, PrismGhost, Primary, Secondary, Ghost, Tag, Chip and Palm.
// This also covers PrismGhost buttons in Calendar, the TextInputField action
// slot, and standalone ElementContent (which resolveThemeColors treats as
// "Button"). Listed explicitly so a new System3Styles value won't silently
// inherit through the resolver's fallback.
const buttonContent = {
    Prism: buttonContentStyle,
    PrismGhost: buttonContentStyle,
    Primary: buttonContentStyle,
    Secondary: buttonContentStyle,
    Ghost: buttonContentStyle,
    Tag: buttonContentStyle,
    Chip: buttonContentStyle,
    Palm: buttonContentStyle
};
// Hyperlink-style text: brightens on hover, dims when pressed, darker still when
// disabled. Underline (ElementContent) tracks these colors per state.
const linkStyle = {
    default: { textColor: Colors_1.ContentLinkDefault, iconTint: Colors_1.ContentLinkDefault },
    hovered: { textColor: Colors_1.ContentLinkHovered, iconTint: Colors_1.ContentLinkHovered },
    triggered: { textColor: Colors_1.ContentLinkTriggered, iconTint: Colors_1.ContentLinkTriggered },
    inactive: { textColor: Colors_1.ContentLinkDisabled, iconTint: Colors_1.ContentLinkDisabled }
};
exports.System3ContentColorParameters = {
    Button: {
        Prism: standardLight,
        Primary: standardLight,
        Secondary: standardLight,
        Ghost: transparentStyle
    },
    RectangleButton: {
        Prism: standardLight,
        Primary: standardLight,
        Secondary: standardLight,
        Ghost: transparentStyle
    },
    RoundButton: {
        Prism: standardLight,
        Primary: standardLight,
        Secondary: standardLight,
        Ghost: transparentStyle
    },
    CapsuleButton: {
        Prism: standardLight,
        Primary: standardLight,
        Secondary: standardLight,
        Ghost: transparentStyle
    },
    Checkbox: {
        Primary: standardLight
    },
    RadioButton: {
        Primary: standardLight
    },
    Slider: {
        Primary: standardLight
    },
    Switch: {
        Primary: standardLight
    },
    Frame: {
        Primary: standardLight
    }
};
// Wired into System3 `componentData["ContentColors"]` (see System3.ts). Scoped
// to Link and the buttons ONLY on purpose: System3ContentColorParameters above
// is not wired in, so every other component still falls back to
// CONTENT_COLOR_DEFAULTS. Wiring the whole map would repaint those components.
// Keys are class names (ElementContent resolves by `typeString`), so a Button
// subclass needs its own entry.
exports.System3ContentColors = {
    Link: {
        Primary: linkStyle
    },
    Button: buttonContent,
    LongPressButton: buttonContent,
    VoiceInputButton: buttonContent,
    RectangleButton: buttonContent,
    RoundButton: buttonContent,
    CapsuleButton: buttonContent
};
//# sourceMappingURL=System3ContentColorParameters.js.map