"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SliderKnobHoverBorderPurple = exports.SliderKnobHoverCyan = exports.SliderKnobHoverPurple = exports.SliderKnobBorderCyan = exports.SliderKnobBorderPurple = exports.SliderKnobCyan = exports.SliderKnobPurple = exports.SliderKnobTriggeredBorderMid = exports.TextInputFieldVoiceEdge = exports.TextInputFieldVoiceSweepDarkTeal = exports.TextInputFieldVoiceSweepTeal = exports.TextInputFieldVoiceSweepBlue = exports.TextInputFieldVoiceSweepViolet = exports.PalmPressedFillTeal = exports.PalmPressedFillBlue = exports.PalmPressedFillPurple = exports.PalmButtonIdle = exports.AccentPurpleLight = exports.PanelLevel2 = exports.PanelLevel0 = exports.UIlevel2 = exports.UIlevel1 = exports.UIlevel0 = exports.Transparent = exports.LightPurple = exports.MediumLightPurple = exports.MediumPurple = exports.MediumDarkPurple = exports.DarkWarmPurple = exports.DarkPurple = exports.DarkestPurple = exports.MediumCoolGray = exports.DarkCoolGray = exports.BrightCyan = exports.BrightCoolBlue = exports.MediumBlue = exports.DarkMediumBlue = exports.DarkerMediumBlue = exports.DarkBlue = exports.DarkerBlue = exports.DarkestBlue = exports.TriggeredBorderClearGray = exports.TriggeredBorderCyanDim = exports.TriggeredBorderCyan = exports.MediumGray = exports.MediumDarkGray = exports.DarkGray = exports.DarkerLessGray = exports.DarkerGray = exports.DarkestGray = void 0;
exports.AccentBlueOnHovered = exports.AccentPurpleOnHovered = exports.AccentTealSelected = exports.AccentBlueSelected = exports.AccentPurpleSelected = exports.AccentTealBright = exports.AccentTealDimLight = exports.AccentTealDim = exports.AccentTeal = exports.AccentBlueBright = exports.AccentBlueDimLight = exports.AccentBlueDim = exports.AccentBlue = exports.AccentPurpleBright = exports.AccentPurpleDimLight = exports.AccentPurpleDim = exports.AccentPurple = exports.OutlineBrightness = exports.DarkInsideLight = exports.InactiveSecondary = exports.InactivePrimary = exports.WarmDarkGray = exports.DarkInside = exports.WarmLightGray = exports.ContentLinkDisabled = exports.ContentLinkTriggered = exports.ContentLinkHovered = exports.ContentLinkDefault = exports.ButtonContentPressed = exports.ButtonContentHovered = exports.ButtonContentIdle = exports.ContentAccentBlueDim = exports.ContentAccentBlue = exports.ContentInactiveWhite = exports.ContentPressedGray = exports.ContentWhite = exports.ContentIdleGray = exports.LoadingBarCometPurple = exports.LoadingBarTeal = exports.SpinnerArcTeal = exports.ProgressBarFillGreen = exports.ProgressBarTrackGray = exports.SliderHoverFillCyan = exports.SliderHoverFillGrayBlue = exports.SliderHoverFillPurple = exports.SliderFillHoverCyan = exports.SliderFillHoverPurple = exports.SliderFillCyan = exports.SliderFillPurple = exports.SliderKnobHoverBorderCyan = void 0;
exports.SwitchNeutralGray35 = exports.SwitchNeutralGray30 = exports.SwitchFloatBorderTeal = exports.SwitchFloatBorderGreen = exports.SwitchFloatBorderGray = exports.SwitchFlatTrackGray = exports.SwitchFlatHoverBackground = exports.NumberPickerDraggedSelectedOptionTextColor = exports.NumberPickerSelectionBandPressedColor = exports.NumberPickerSelectionBandHoveredColor = exports.NumberPickerSelectionBandDefaultColor = exports.NumberPickerBackgroundColor = exports.DropdownDrawerGray = exports.DropdownBackgroundGray = exports.RadioAccentViolet = exports.RadioBorderGray = exports.RadioFillGray = exports.ColorPickerBackplateStateColors = exports.ColorPickerLabelTextColor = exports.ColorPickerPanelColor = exports.ColorPickerFormatTriggerRestingColor = exports.ColorPickerFormatTriggerToggledColor = exports.ColorPickerFormatTriggerTriggeredColor = exports.ColorPickerFormatTriggerHoveredColor = exports.ColorPickerBackplateToggledColor = exports.ColorPickerBackplateHoveredColor = exports.ColorPickerBackplateRestingColor = exports.DatePickerFieldStatePlateColors = exports.DatePickerTransparentColor = exports.DatePickerFieldTextColor = exports.DatePickerFieldBackplateColor = exports.CalendarCellButtonTextColor = exports.CalendarWeekendHeaderTextColor = exports.CalendarDayHeaderTextColor = exports.CalendarRectangleButtonTextColor = exports.CalendarTodayIndicatorColor = exports.CalendarBackgroundColor = exports.InputInactiveText = exports.InputTextWarm = exports.InputText = exports.InputInactiveBackground = exports.InputToggledBackground = exports.InputHoverBackground = exports.InputIdleBackground = exports.FramePanelBackgroundGray = exports.GhostOnHoveredGray = exports.GhostSelectedGray = exports.GhostPressedGray = exports.GhostHoverGray = exports.AccentTealOnHovered = void 0;
exports.HighlightDefaultColor = exports.SliderFillIdle = exports.ListCheckboxBaseBackground = exports.CheckboxBaseInactiveBorder = exports.CheckboxToggledInactive = exports.CheckboxToggledBorder = exports.CheckboxBaseBorder = exports.CheckboxBaseBackground = exports.TooltipTextGray = exports.TooltipFillGray = exports.SwitchDeepMagenta = exports.SwitchDarkMagenta = exports.SwitchDeepPurple = exports.SwitchDarkPurple = exports.SwitchDimPurpleBlue = exports.SwitchDarkViolet = exports.SwitchMediumViolet = exports.SwitchDimViolet = exports.SwitchDimPurple = exports.SwitchDimBlueGray = exports.SwitchMediumBlue = exports.SwitchDarkNavy = exports.SwitchBrightBlue = exports.SwitchDimBlue = exports.SwitchPaleWhiteCyan = exports.SwitchMediumCyanBlue = exports.SwitchDimCyanBlue = exports.SwitchPaleCyan = exports.SwitchDarkCyanGray = exports.SwitchDimCyan = exports.SwitchMediumCyan = exports.SwitchBrightCyan = exports.SwitchDarkCyan = exports.SwitchDarkCyanTeal = exports.SwitchMediumCyanTeal = exports.SwitchDimCyanTeal = exports.SwitchTealGray50 = exports.SwitchTealGray = exports.SwitchDarkTealGray = exports.SwitchMediumTealGray = exports.SwitchDimTealGray = exports.SwitchMutedTeal = exports.SwitchDarkTeal = exports.SwitchDimTeal = exports.SwitchMutedGreen = exports.SwitchDimGreen = exports.SwitchDarkGreen = exports.SwitchNeutralDarkGray20 = exports.SwitchNeutralDarkGray12 = exports.SwitchNeutralDarkGray10 = void 0;
// @module System-3.0/Colors — DO NOT REMOVE: prevents Lens Studio module collision
const UIKitUtilities_1 = require("../../Utility/UIKitUtilities");
const DesignSystemColors_1 = require("./DesignSystemColors");
// System 3.0 palette. Values are sourced from the System 3.0 design tokens.
exports.DarkestGray = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.15, 0.15, 1);
exports.DarkerGray = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.15, 0.18, 1);
exports.DarkerLessGray = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.15, 0.2, 1);
exports.DarkGray = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.2, 0.25, 1);
exports.MediumDarkGray = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.2, 0.35, 1);
exports.MediumGray = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.2, 0.5, 1);
exports.TriggeredBorderCyan = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.8, 0.95, 1);
exports.TriggeredBorderCyanDim = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.7, 0.7, 1);
exports.TriggeredBorderClearGray = (0, UIKitUtilities_1.HSVtoRGB)(210, 0, 0.16, 0);
exports.DarkestBlue = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.7, 0.25, 1);
exports.DarkerBlue = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.65, 0.35, 1);
exports.DarkBlue = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.7, 0.4, 1);
exports.DarkerMediumBlue = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.7, 0.45, 1);
exports.DarkMediumBlue = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.75, 0.55, 1);
exports.MediumBlue = (0, UIKitUtilities_1.HSVtoRGB)(210, 0.7, 0.6, 1);
exports.BrightCoolBlue = (0, UIKitUtilities_1.HSVtoRGB)(200, 0.8, 0.65, 1);
exports.BrightCyan = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.85, 0.9, 1);
exports.DarkCoolGray = (0, UIKitUtilities_1.HSVtoRGB)(220, 0.15, 0.25, 1);
exports.MediumCoolGray = (0, UIKitUtilities_1.HSVtoRGB)(220, 0.2, 0.4, 1);
exports.DarkestPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.7, 0.25, 1);
exports.DarkPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.75, 0.4, 1);
exports.DarkWarmPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.8, 0.5, 1);
exports.MediumDarkPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.65, 0.5, 1);
exports.MediumPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.8, 0.55, 1);
exports.MediumLightPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.65, 0.6, 1);
exports.LightPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.6, 0.7, 1);
exports.Transparent = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0, 0);
// --- System 3.0 reference surfaces (exact sRGB 8-bit) ---
// Raw vec4 (not HSVtoRGB) to preserve the reference's exact values, matching the
// existing `new vec4(n/255,...)` precedent in this file. TODO(visdev): fold into the
// production System3 palette during the Colors.ts cleanup.
exports.UIlevel0 = DesignSystemColors_1.DSColorHierarchyUILevel0;
exports.UIlevel1 = DesignSystemColors_1.DSColorHierarchyUILevel1;
exports.UIlevel2 = DesignSystemColors_1.DSColorHierarchyUILevel2;
exports.PanelLevel0 = DesignSystemColors_1.DSColorHierarchyPanelLevel0;
// In the Figma color library but not used by any component yet; exported so Colors.ts
// covers the library's styles.
exports.PanelLevel2 = DesignSystemColors_1.DSColorHierarchyPanelLevel2;
exports.AccentPurpleLight = DesignSystemColors_1.DSColorHierarchyUIAccentPurpleLight;
// Palm button idle ring. Figma Button Outline/Secondary/Idle.
exports.PalmButtonIdle = DesignSystemColors_1.DSButtonOutlineSecondaryIdle;
// Pressed PalmButton: a transparent purple->teal center fill matching the accent
// ring hues (AccentPurple/Blue/Teal) at low alpha, so the otherwise-transparent
// center reads as a lit gradient while held. Consumed by the Palm style.
exports.PalmPressedFillPurple = (0, UIKitUtilities_1.HSVtoRGB)(251, 0.42, 0.643, 0.4); // AccentPurple @ 40%
exports.PalmPressedFillBlue = (0, UIKitUtilities_1.HSVtoRGB)(200, 0.342, 0.596, 0.4); // AccentBlue @ 40%
exports.PalmPressedFillTeal = (0, UIKitUtilities_1.HSVtoRGB)(169, 0.539, 0.722, 0.4); // AccentTeal @ 40%
// TextInputField voice-input sweep tokens — the 4-stop gradient from the DS3.0
// "TextInput_bg 5" material (color1-4 with the shader's -13 lightness applied),
// at stops 0 / 0.43 / 0.66 / 1 along a ~170deg axis. The teal stop is Figma
// UI/Accent Green; the other three stay the material colors.
exports.TextInputFieldVoiceSweepViolet = new vec4(0.411768, 0.372108, 0.610017, 1); // #695F9C
exports.TextInputFieldVoiceSweepBlue = new vec4(0.306631, 0.413951, 0.466078, 1); // #4E6A77
exports.TextInputFieldVoiceSweepTeal = DesignSystemColors_1.DSColorHierarchyUIAccentGreen;
exports.TextInputFieldVoiceSweepDarkTeal = new vec4(0.241177, 0.376844, 0.363275, 1); // #3E605D
// Animated bottom-edge ("Bottom Line") scan color from the same material (#A5E7FF).
exports.TextInputFieldVoiceEdge = new vec4(0.645685, 0.905516, 1, 1); // #A5E7FF
// Slider-specific colors
exports.SliderKnobTriggeredBorderMid = (0, UIKitUtilities_1.HSVtoRGB)(195, 0.75, 0.35, 0.5);
exports.SliderKnobPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.7, 0.35, 1);
exports.SliderKnobCyan = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.75, 0.5, 1);
exports.SliderKnobBorderPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.6, 0.5, 1);
exports.SliderKnobBorderCyan = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.65, 0.65, 1);
exports.SliderKnobHoverPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.65, 0.45, 1);
exports.SliderKnobHoverCyan = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.7, 0.6, 1);
exports.SliderKnobHoverBorderPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.55, 0.6, 1);
exports.SliderKnobHoverBorderCyan = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.6, 0.75, 1);
exports.SliderFillPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.6, 0.4, 1);
exports.SliderFillCyan = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.65, 0.55, 1);
exports.SliderFillHoverPurple = (0, UIKitUtilities_1.HSVtoRGB)(270, 0.55, 0.5, 1);
exports.SliderFillHoverCyan = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.6, 0.65, 1);
exports.SliderHoverFillPurple = DesignSystemColors_1.DSColorHierarchyUIAccentViolet;
exports.SliderHoverFillGrayBlue = (0, UIKitUtilities_1.HSVtoRGB)(228, 0.26, 0.58, 1);
exports.SliderHoverFillCyan = (0, UIKitUtilities_1.HSVtoRGB)(169, 0.54, 0.72, 1);
// ProgressBar-specific colors. Figma uses both Accent Green and Accent Green
// Light for progress bar fills; UIKit's fill is Accent Green.
exports.ProgressBarTrackGray = DesignSystemColors_1.DSColorHierarchyUILevel1;
exports.ProgressBarFillGreen = DesignSystemColors_1.DSColorHierarchyUIAccentGreen;
// Spinner-specific colors (Figma "UI/Accent Green Light").
exports.SpinnerArcTeal = DesignSystemColors_1.DSColorHierarchyUIAccentGreenLight;
// Loading Bar colors. Head is the Spinner teal (Figma UI/Accent Green Light);
// comet tail is Figma UI/Accent Purple Light.
exports.LoadingBarTeal = DesignSystemColors_1.DSColorHierarchyUIAccentGreenLight;
exports.LoadingBarCometPurple = DesignSystemColors_1.DSColorHierarchyUIAccentPurpleLight;
// Content text/icon colors. Figma input fields use the Caption style, whose fill
// is Text Fill/Body, so the shared input text is that color.
exports.ContentIdleGray = DesignSystemColors_1.DSTextFillBody;
exports.ContentWhite = DesignSystemColors_1.DSTextFillTitleHeadline;
exports.ContentPressedGray = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.75, 1);
exports.ContentInactiveWhite = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 1, 0.35);
exports.ContentAccentBlue = (0, UIKitUtilities_1.HSVtoRGB)(214, 0.62, 1.0, 1);
exports.ContentAccentBlueDim = (0, UIKitUtilities_1.HSVtoRGB)(214, 0.62, 1.0, 0.35);
// Button text/icon colors (Figma "Button/Icon+Text/*")
exports.ButtonContentIdle = DesignSystemColors_1.DSButtonIconTextIdle;
exports.ButtonContentHovered = DesignSystemColors_1.DSButtonIconTextHovered;
exports.ButtonContentPressed = DesignSystemColors_1.DSButtonIconTextPressed;
// Link text colors (System 3.0) — Figma "Text Color/Link/*". A desaturated
// sage/teal family; the underline tracks the text color per state. Figma has
// no disabled link style: Disabled uses the Pressed style.
exports.ContentLinkDefault = DesignSystemColors_1.DSTextColorLinkIdle;
exports.ContentLinkHovered = DesignSystemColors_1.DSTextColorLinkHovered;
exports.ContentLinkTriggered = DesignSystemColors_1.DSTextColorLinkPressed;
exports.ContentLinkDisabled = DesignSystemColors_1.DSTextColorLinkPressed;
// 3.0 button colors
// buttons
exports.WarmLightGray = DesignSystemColors_1.DSButtonFillCTAIdle;
exports.DarkInside = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.1, 1);
exports.WarmDarkGray = DesignSystemColors_1.DSButtonOutlineSecondaryIdle;
exports.InactivePrimary = (0, UIKitUtilities_1.HSVtoRGB)(150, 0.032, 0.251, 1);
exports.InactiveSecondary = exports.InactivePrimary.mult(exports.DarkInside);
exports.DarkInsideLight = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.2, 1);
exports.OutlineBrightness = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.102, 0);
exports.AccentPurple = (0, UIKitUtilities_1.HSVtoRGB)(251, 0.42, 0.643, 1);
exports.AccentPurpleDim = exports.AccentPurple.mult(exports.DarkInside);
exports.AccentPurpleDimLight = exports.AccentPurple.mult(exports.DarkInsideLight);
exports.AccentPurpleBright = exports.AccentPurple.add(exports.OutlineBrightness);
exports.AccentBlue = (0, UIKitUtilities_1.HSVtoRGB)(200, 0.342, 0.596, 1);
exports.AccentBlueDim = exports.AccentBlue.mult(exports.DarkInside);
exports.AccentBlueDimLight = exports.AccentBlue.mult(exports.DarkInsideLight);
exports.AccentBlueBright = exports.AccentBlue.add(exports.OutlineBrightness);
exports.AccentTeal = (0, UIKitUtilities_1.HSVtoRGB)(169, 0.539, 0.722, 1);
exports.AccentTealDim = exports.AccentTeal.mult(exports.DarkInside);
exports.AccentTealDimLight = exports.AccentTeal.mult(exports.DarkInsideLight);
exports.AccentTealBright = exports.AccentTeal.add(exports.OutlineBrightness);
exports.AccentPurpleSelected = (0, UIKitUtilities_1.HSVtoRGB)(251, 0.36, 0.48, 1);
exports.AccentBlueSelected = (0, UIKitUtilities_1.HSVtoRGB)(200, 0.29, 0.45, 1);
exports.AccentTealSelected = (0, UIKitUtilities_1.HSVtoRGB)(169, 0.46, 0.54, 1);
exports.AccentPurpleOnHovered = (0, UIKitUtilities_1.HSVtoRGB)(251, 0.42, 0.8, 1);
exports.AccentBlueOnHovered = (0, UIKitUtilities_1.HSVtoRGB)(200, 0.342, 0.75, 1);
exports.AccentTealOnHovered = (0, UIKitUtilities_1.HSVtoRGB)(169, 0.539, 0.9, 1);
exports.GhostHoverGray = DesignSystemColors_1.DSColorHierarchyUILevel3;
exports.GhostPressedGray = DesignSystemColors_1.DSColorHierarchyUILevel2;
exports.GhostSelectedGray = DesignSystemColors_1.DSColorHierarchyUILevel1;
exports.GhostOnHoveredGray = (0, UIKitUtilities_1.HSVtoRGB)(173, 0.097, 0.36, 1);
// Frame (System 3.0 panel) body fill — #202020
exports.FramePanelBackgroundGray = DesignSystemColors_1.DSColorHierarchyPanelLevel0;
// Input-specific colors
exports.InputIdleBackground = DesignSystemColors_1.DSColorHierarchyUILevel1;
exports.InputHoverBackground = exports.GhostHoverGray;
exports.InputToggledBackground = DesignSystemColors_1.DSColorHierarchyUILevel0;
exports.InputInactiveBackground = DesignSystemColors_1.DSColorHierarchyPanelLevel0;
exports.InputText = exports.ContentIdleGray;
// Text input default. Same Caption fill as InputText (Text Fill/Body).
exports.InputTextWarm = DesignSystemColors_1.DSTextFillBody;
exports.InputInactiveText = exports.ContentInactiveWhite;
// Calendar-specific colors
exports.CalendarBackgroundColor = exports.InputInactiveBackground;
exports.CalendarTodayIndicatorColor = exports.AccentPurple;
exports.CalendarRectangleButtonTextColor = exports.InputText;
exports.CalendarDayHeaderTextColor = DesignSystemColors_1.DSTextFillBody;
exports.CalendarWeekendHeaderTextColor = (0, UIKitUtilities_1.colorFrom255)(186, 183, 174, 0.5);
exports.CalendarCellButtonTextColor = exports.InputText;
// DatePicker-specific colors
exports.DatePickerFieldBackplateColor = exports.InputIdleBackground;
exports.DatePickerFieldTextColor = exports.InputText;
exports.DatePickerTransparentColor = exports.Transparent;
// Plate half tint per field-button state, aligned with shared input colors.
// Unmapped states fall back to the resting plate color.
exports.DatePickerFieldStatePlateColors = {
    default: exports.InputIdleBackground,
    hovered: exports.InputHoverBackground,
    triggered: exports.InputToggledBackground,
    toggledDefault: exports.InputToggledBackground,
    toggledHovered: exports.InputHoverBackground,
    toggledTriggered: exports.InputToggledBackground
};
// ColorPicker-specific colors
exports.ColorPickerBackplateRestingColor = DesignSystemColors_1.DSColorHierarchyPanelLevel1;
exports.ColorPickerBackplateHoveredColor = DesignSystemColors_1.DSColorHierarchyUILevel3;
exports.ColorPickerBackplateToggledColor = exports.UIlevel2; // #454D4B
// Format-dropdown trigger: borderless in every state and fully transparent
// at rest, so the row backplate shows through. Hover and press fill with the
// shared input-surface tints (the row backplate tracks the SWATCH button, not
// this one, so the plate is the trigger's only state feedback), and the plate
// holds #3D4242 while the drawer is open.
exports.ColorPickerFormatTriggerHoveredColor = exports.InputHoverBackground; // #404746
exports.ColorPickerFormatTriggerTriggeredColor = exports.InputToggledBackground; // #2F3231
exports.ColorPickerFormatTriggerToggledColor = exports.InputIdleBackground; // #3D4242
// Invisible (alpha 0) like a plain Transparent, but carrying the hover
// tint's RGB. The visual cross-fades state colors in straight alpha, so a
// transparent BLACK resting color drags the plate's RGB down through black
// while alpha ramps up: mid-fade it composites darker than BOTH endpoints.
// Against the dark collapsed backplate that is invisible, but while the
// popup is open the plate sits on #454D4B and the dip reads as a flash of
// the wrong color before the right one. Hover is the worst case — its
// endpoints are nearly equal in brightness, so the excursion is the entire
// visible effect. Matching the RGB makes the fade a pure alpha ramp.
exports.ColorPickerFormatTriggerRestingColor = new vec4(exports.ColorPickerFormatTriggerHoveredColor.r, exports.ColorPickerFormatTriggerHoveredColor.g, exports.ColorPickerFormatTriggerHoveredColor.b, 0);
// The expanded popup panel shares the row backplate's resting tint.
exports.ColorPickerPanelColor = exports.ColorPickerBackplateRestingColor;
exports.ColorPickerLabelTextColor = exports.InputText;
// Field-row backplate tint per swatch-button state: hovering the swatch
// lifts the plate to #545957, pressing settles it to #2F3231, and while
// the popup is open (toggledDefault) the plate holds one step above the
// #262626 resting base at #454D4B (UIlevel2). Unmapped states fall back
// to the resting color.
exports.ColorPickerBackplateStateColors = {
    default: exports.ColorPickerBackplateRestingColor,
    hovered: exports.ColorPickerBackplateHoveredColor,
    triggered: exports.InputToggledBackground,
    toggledDefault: exports.ColorPickerBackplateToggledColor,
    toggledHovered: exports.ColorPickerBackplateHoveredColor,
    toggledTriggered: exports.InputToggledBackground
};
// RadioButton-specific colors
exports.RadioFillGray = DesignSystemColors_1.DSColorHierarchyPanelLevel1;
exports.RadioBorderGray = DesignSystemColors_1.DSColorHierarchyUILevel1;
exports.RadioAccentViolet = DesignSystemColors_1.DSColorHierarchyUIAccentViolet;
// Dropdown colors
exports.DropdownBackgroundGray = DesignSystemColors_1.DSColorHierarchyPanelLevel2;
exports.DropdownDrawerGray = DesignSystemColors_1.DSColorHierarchyPanelLevel1;
exports.NumberPickerBackgroundColor = DesignSystemColors_1.DSColorHierarchyPanelLevel1;
exports.NumberPickerSelectionBandDefaultColor = DesignSystemColors_1.DSColorHierarchyPanelLevel2;
exports.NumberPickerSelectionBandHoveredColor = exports.InputHoverBackground;
exports.NumberPickerSelectionBandPressedColor = exports.InputToggledBackground;
exports.NumberPickerDraggedSelectedOptionTextColor = exports.InputInactiveText;
// Switch-specific colors
exports.SwitchFlatHoverBackground = DesignSystemColors_1.DSColorHierarchyUILevel1;
// Slider + flat/"System" switch track background. Design feedback (2026-08):
// these components rendered the wrong background — the correct surface color
// is UIlevel0 (#2F3231), not the old #353837.
exports.SwitchFlatTrackGray = exports.UIlevel0;
exports.SwitchFloatBorderGray = DesignSystemColors_1.DSColorHierarchyUILevel1;
exports.SwitchFloatBorderGreen = DesignSystemColors_1.DSColorHierarchyUIAccentGreen;
// Pressed border of the Prism pill switch. Figma UI/Level 1, same as the other Prism pill borders.
exports.SwitchFloatBorderTeal = DesignSystemColors_1.DSColorHierarchyUILevel1;
exports.SwitchNeutralGray30 = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.3, 1);
exports.SwitchNeutralGray35 = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.35, 1);
exports.SwitchNeutralDarkGray10 = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.1, 1);
exports.SwitchNeutralDarkGray12 = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.12, 1);
exports.SwitchNeutralDarkGray20 = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.2, 1);
exports.SwitchDarkGreen = (0, UIKitUtilities_1.HSVtoRGB)(155, 0.5, 0.3, 1);
exports.SwitchDimGreen = (0, UIKitUtilities_1.HSVtoRGB)(150, 0.2, 0.22, 1);
exports.SwitchMutedGreen = (0, UIKitUtilities_1.HSVtoRGB)(120, 0.08, 0.6, 1);
exports.SwitchDimTeal = (0, UIKitUtilities_1.HSVtoRGB)(169, 0.539, 0.36, 1);
exports.SwitchDarkTeal = (0, UIKitUtilities_1.HSVtoRGB)(173, 0.684, 0.373, 1);
exports.SwitchMutedTeal = (0, UIKitUtilities_1.HSVtoRGB)(172, 0.388, 0.314, 1);
exports.SwitchDimTealGray = (0, UIKitUtilities_1.HSVtoRGB)(180, 0.156, 0.302, 1);
exports.SwitchMediumTealGray = (0, UIKitUtilities_1.HSVtoRGB)(180, 0.12, 0.68, 1);
exports.SwitchDarkTealGray = (0, UIKitUtilities_1.HSVtoRGB)(183, 0.5, 0.4, 1);
exports.SwitchTealGray = (0, UIKitUtilities_1.HSVtoRGB)(184, 0.19, 0.58, 1);
exports.SwitchTealGray50 = (0, UIKitUtilities_1.HSVtoRGB)(184, 0.371, 0.5, 1);
exports.SwitchDimCyanTeal = (0, UIKitUtilities_1.HSVtoRGB)(187, 0.609, 0.4, 1);
exports.SwitchMediumCyanTeal = (0, UIKitUtilities_1.HSVtoRGB)(187, 0.385, 0.357, 1);
exports.SwitchDarkCyanTeal = (0, UIKitUtilities_1.HSVtoRGB)(188, 0.3, 0.314, 1);
exports.SwitchDarkCyan = (0, UIKitUtilities_1.HSVtoRGB)(189, 0.498, 0.243, 1);
exports.SwitchBrightCyan = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.5, 0.95, 1);
exports.SwitchMediumCyan = (0, UIKitUtilities_1.HSVtoRGB)(190, 0.47, 0.55, 1);
exports.SwitchDimCyan = (0, UIKitUtilities_1.HSVtoRGB)(191, 0.45, 0.48, 1);
exports.SwitchDarkCyanGray = (0, UIKitUtilities_1.HSVtoRGB)(191, 0.41, 0.31, 1);
exports.SwitchPaleCyan = (0, UIKitUtilities_1.HSVtoRGB)(192, 0.13, 0.753, 1);
exports.SwitchDimCyanBlue = (0, UIKitUtilities_1.HSVtoRGB)(193, 0.42, 0.45, 1);
exports.SwitchMediumCyanBlue = (0, UIKitUtilities_1.HSVtoRGB)(195, 0.38, 0.42, 1);
exports.SwitchPaleWhiteCyan = (0, UIKitUtilities_1.HSVtoRGB)(196, 0.19, 1, 1);
exports.SwitchDimBlue = (0, UIKitUtilities_1.HSVtoRGB)(200, 0.342, 0.3, 1);
exports.SwitchBrightBlue = (0, UIKitUtilities_1.HSVtoRGB)(201, 0.624, 0.835, 1);
exports.SwitchDarkNavy = (0, UIKitUtilities_1.HSVtoRGB)(207, 0.6, 0.15, 1);
exports.SwitchMediumBlue = (0, UIKitUtilities_1.HSVtoRGB)(212, 0.644, 0.469, 1);
exports.SwitchDimBlueGray = (0, UIKitUtilities_1.HSVtoRGB)(213, 0.592, 0.425, 1);
exports.SwitchDimPurple = (0, UIKitUtilities_1.HSVtoRGB)(238, 0.575, 0.45, 1);
exports.SwitchDimViolet = (0, UIKitUtilities_1.HSVtoRGB)(249, 0.14, 0.365, 1);
exports.SwitchMediumViolet = (0, UIKitUtilities_1.HSVtoRGB)(250, 0.604, 0.565, 1);
exports.SwitchDarkViolet = (0, UIKitUtilities_1.HSVtoRGB)(250, 0.4, 0.4, 1);
exports.SwitchDimPurpleBlue = (0, UIKitUtilities_1.HSVtoRGB)(251, 0.42, 0.32, 1);
exports.SwitchDarkPurple = (0, UIKitUtilities_1.HSVtoRGB)(251, 0.538, 0.35, 1);
exports.SwitchDeepPurple = (0, UIKitUtilities_1.HSVtoRGB)(262, 0.59, 0.436, 1);
exports.SwitchDarkMagenta = (0, UIKitUtilities_1.HSVtoRGB)(264, 0.5, 0.25, 1);
exports.SwitchDeepMagenta = (0, UIKitUtilities_1.HSVtoRGB)(273, 0.577, 0.306, 1);
// Tooltip colors (System 3.0)
exports.TooltipFillGray = DesignSystemColors_1.DSColorHierarchyUILevel0;
// Tooltip text uses the Caption style, whose fill is Text Fill/Body.
exports.TooltipTextGray = DesignSystemColors_1.DSTextFillBody;
// Checkbox-specific colors
exports.CheckboxBaseBackground = DesignSystemColors_1.DSColorHierarchyPanelLevel1;
exports.CheckboxBaseBorder = DesignSystemColors_1.DSColorHierarchyUILevel1;
exports.CheckboxToggledBorder = (0, UIKitUtilities_1.HSVtoRGB)(0, 0, 0.251, 1);
exports.CheckboxToggledInactive = DesignSystemColors_1.DSColorHierarchyUILevel0;
exports.CheckboxBaseInactiveBorder = DesignSystemColors_1.DSColorHierarchyGeneralLevel0;
exports.ListCheckboxBaseBackground = DesignSystemColors_1.DSColorHierarchyPanelLevel1;
exports.SliderFillIdle = DesignSystemColors_1.DSButtonFillCTAIdle;
exports.HighlightDefaultColor = new vec4(0.317998, 0.450004, 0.396002, 0.4);
//# sourceMappingURL=Colors.js.map