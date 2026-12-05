// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input string itemType = "button" {"hint":"Type of toolbar item.", "widget":"combobox", "values":[{"label":"Button", "value":"button"}, {"label":"Separator", "value":"separator"}, {"label":"Text Field", "value":"textfield"}, {"label":"Slider", "value":"slider"}, {"label":"Toggle", "value":"toggle"}, {"label":"Custom", "value":"custom"}]}
// @input string id {"hint":"Unique identifier for this item. Auto-generated if empty."}
// @input string alignment {"hint":"Alignment along the toolbar's main axis. For horizontal toolbars: Left/Right. For vertical toolbars: Left = Bottom, Right = Top.", "widget":"combobox", "values":[{"label":"Left", "value":"left"}, {"label":"Center", "value":"center"}, {"label":"Right", "value":"right"}]}
// @ui {"widget":"group_start", "label":"Toolbar Item Settings"}
// @input SceneObject customObject {"hint":"SceneObject to attach as a custom toolbar item. The toolbar reserves its cell but does not scale the object; use ToolbarCustomItemConfig.onResize when programmatic content must fit the computed size.", "showIf":"itemType", "showIfValue":"custom"}
// @input string buttonType = "rectangle" {"hint":"Shape/style of the button.", "widget":"combobox", "values":[{"label":"Rectangle", "value":"rectangle"}, {"label":"Capsule", "value":"capsule"}], "showIf":"itemType", "showIfValue":"button"}
// @input Asset.Texture icon {"hint":"Icon texture for the button. Optional.", "showIf":"itemType", "showIfValue":"button"}
// @input string iconSizeMode {"hint":"Icon size mode: Fixed uses standard icon size, Fill makes icon fill the entire button.", "widget":"combobox", "values":[{"label":"Fixed", "value":"fixed"}, {"label":"Fill", "value":"fill"}], "showIf":"itemType", "showIfValue":"button"}
// @input string text {"hint":"Text label for the button. Optional.", "showIf":"itemType", "showIfValue":"button"}
// @input string iconAlignment {"hint":"Alignment of the icon relative to the text. Icon is centered when there is no text.", "widget":"combobox", "values":[{"label":"Left", "value":"left"}, {"label":"Center", "value":"center"}, {"label":"Right", "value":"right"}], "showIf":"itemType", "showIfValue":"button"}
// @input string textAlignment {"hint":"Alignment of the text within the button.", "widget":"combobox", "values":[{"label":"Left", "value":"left"}, {"label":"Center", "value":"center"}, {"label":"Right", "value":"right"}], "showIf":"itemType", "showIfValue":"button"}
// @input bool hideTextWhenTooSmall {"hint":"Hide text when button is too small to fit both icon and text. Only applies when an icon is set.", "showIf":"itemType", "showIfValue":"button"}
// @input string buttonTheme = "Inherited" {"hint":"Theme override for the button visual. Inherited uses the global ThemeService theme.", "widget":"combobox", "values":[{"label":"Inherited", "value":"Inherited"}, {"label":"System 3.0", "value":"System3"}], "showIf":"itemType", "showIfValue":"button"}
// @input string buttonStyle {"hint":"Style name for the chosen theme (e.g. \"Primary\", \"Secondary\", \"Ghost\"). Leave empty for the theme default.", "showIf":"itemType", "showIfValue":"button"}
// @input string buttonBehavior = "tap" {"hint":"What a press does. Toggle latches on and off. Hold to confirm completes after a continuous hold. Voice input listens while on, in VoiceInputButton's own look (icon and text are ignored).", "widget":"combobox", "values":[{"label":"Tap", "value":"tap"}, {"label":"Toggle", "value":"toggle"}, {"label":"Hold to confirm", "value":"hold"}, {"label":"Voice input", "value":"voice"}], "showIf":"itemType", "showIfValue":"button"}
// @input bool buttonIsOn {"hint":"Toggle: start in the on state.", "showIf":"buttonBehavior", "showIfValue":"toggle"}
// @input float holdSeconds {"label":"Hold Duration (s)", "hint":"Hold to confirm: seconds of continuous hold to complete. 0 uses the theme value (1 s).", "showIf":"buttonBehavior", "showIfValue":"hold"}
// @input float drainSeconds {"label":"Drain Duration (s)", "hint":"Hold to confirm: seconds for the fill to drain after an early release. 0 uses the theme value (0.25 s).", "showIf":"buttonBehavior", "showIfValue":"hold"}
// @input bool holdRepeatable {"hint":"Hold to confirm: re-arm when the trigger ends. Off, the button stays complete until reset() is called on it.", "showIf":"buttonBehavior", "showIfValue":"hold"}
// @input string voiceFormat = "default" {"hint":"Voice input: the transcription format.", "widget":"combobox", "values":[{"label":"Default", "value":"default"}, {"label":"Search", "value":"search"}, {"label":"URL", "value":"url"}], "showIf":"buttonBehavior", "showIfValue":"voice"}
// @input vec4 color = "{0.5,0.5,0.5,0.5}" {"hint":"Color of the separator (RGBA, 0-1 range).", "showIf":"itemType", "showIfValue":"separator"}
// @input string placeholder {"hint":"Text that is displayed before any text is entered", "showIf":"itemType", "showIfValue":"textfield"}
// @input string textFieldTextAlignment {"hint":"Alignment of the text within the text field.", "widget":"combobox", "values":[{"label":"Left", "value":"left"}, {"label":"Center", "value":"center"}, {"label":"Right", "value":"right"}], "showIf":"itemType", "showIfValue":"textfield"}
// @input Asset.Texture textFieldIcon {"hint":"Icon texture for the text field. Optional.", "showIf":"itemType", "showIfValue":"textfield"}
// @input number min = "0" {"hint":"Minimum slider value.", "showIf":"itemType", "showIfValue":"slider"}
// @input number max = "100" {"hint":"Maximum slider value.", "showIf":"itemType", "showIfValue":"slider"}
// @input number value = "50" {"hint":"Initial slider value.", "showIf":"itemType", "showIfValue":"slider"}
// @input number step = "1" {"hint":"Step size for slider increments.", "showIf":"itemType", "showIfValue":"slider"}
// @input bool segmented {"hint":"Make the slider segmented with discrete steps (like SegmentedSliderTest).", "showIf":"itemType", "showIfValue":"slider"}
// @input number numberOfSegments = "2" {"hint":"Number of segments when Segmented is enabled (at least 2).", "showIf":"itemType", "showIfValue":"slider"}
// @input bool isOn {"hint":"Initial toggle state (on/off).", "showIf":"itemType", "showIfValue":"toggle"}
// @ui {"widget":"group_end"}
// @ui {"widget":"group_start", "label":"Item Size"}
// @input string buttonSizeMode {"hint":"How the button sizes itself.", "widget":"combobox", "values":[{"label":"Fill Available Space", "value":"fill"}, {"label":"Manual", "value":"manual"}], "showIf":"itemType", "showIfValue":"button"}
// @input vec2 buttonManualSize = "{3,3}" {"hint":"Manual size in centimeters. Only used when Size Mode is set to Manual.", "showIf":"itemType", "showIfValue":"button"}
// @input number buttonCrossAxisSize = "3" {"hint":"Fixed size for the cross-axis in centimeters when Size Mode is Fill (height for horizontal toolbar, width for vertical toolbar).", "showIf":"itemType", "showIfValue":"button"}
// @input string customSizeMode {"hint":"How the custom item sizes itself.", "widget":"combobox", "values":[{"label":"Fill Available Space", "value":"fill"}, {"label":"Manual", "value":"manual"}], "showIf":"itemType", "showIfValue":"custom"}
// @input vec2 customManualSize = "{3,3}" {"hint":"Manual size in centimeters. Only used when Size Mode is set to Manual.", "showIf":"itemType", "showIfValue":"custom"}
// @input number customCrossAxisSize = "3" {"hint":"Fixed size for the cross-axis in centimeters when Size Mode is Fill (height for horizontal toolbar, width for vertical toolbar).", "showIf":"itemType", "showIfValue":"custom"}
// @input string textFieldSizeMode {"hint":"How the item sizes itself.", "widget":"combobox", "values":[{"label":"Fill Available Space", "value":"fill"}, {"label":"Manual", "value":"manual"}], "showIf":"itemType", "showIfValue":"textfield"}
// @input vec2 textFieldManualSize = "{12,3}" {"hint":"Manual size in centimeters. Only used when Size Mode is set to Manual.", "showIf":"itemType", "showIfValue":"textfield"}
// @input number textFieldCrossAxisSize = "3" {"hint":"Fixed height in centimeters when Size Mode is Fill.", "showIf":"itemType", "showIfValue":"textfield"}
// @input string sliderSizeMode {"hint":"How the item sizes itself.", "widget":"combobox", "values":[{"label":"Fill Available Space", "value":"fill"}, {"label":"Manual", "value":"manual"}], "showIf":"itemType", "showIfValue":"slider"}
// @input vec2 sliderManualSize = "{12,3}" {"hint":"Manual size in centimeters. Only used when Size Mode is set to Manual.", "showIf":"itemType", "showIfValue":"slider"}
// @input number sliderCrossAxisSize = "3" {"hint":"Fixed height in centimeters when Size Mode is Fill.", "showIf":"itemType", "showIfValue":"slider"}
// @input string toggleSizeMode {"hint":"How the item sizes itself.", "widget":"combobox", "values":[{"label":"Fill Available Space", "value":"fill"}, {"label":"Manual", "value":"manual"}], "showIf":"itemType", "showIfValue":"toggle"}
// @input vec2 toggleManualSize = "{6,3}" {"hint":"Manual size in centimeters. Only used when Size Mode is set to Manual.", "showIf":"itemType", "showIfValue":"toggle"}
// @input number toggleCrossAxisSize = "3" {"hint":"Fixed height in centimeters when Size Mode is Fill.", "showIf":"itemType", "showIfValue":"toggle"}
// @input number thickness = "0.1" {"hint":"Thickness of the separator in centimeters.", "showIf":"itemType", "showIfValue":"separator"}
// @input number height = "3.0" {"hint":"Height of the separator in centimeters.", "showIf":"itemType", "showIfValue":"separator"}
// @ui {"widget":"group_end"}
// @ui {"widget":"group_start", "label":"Attachment Settings"}
// @input bool isAttachedComponent {"hint":"Enable this to attach this item to another toolbar item."}
// @input AssignableType_1 attachTo {"hint":"Reference to another ToolbarItemInput component to attach this item to.", "showIf":"isAttachedComponent"}
// @input string attachmentPosition {"hint":"Position of this item relative to the attached item.", "widget":"combobox", "values":[{"label":"Left", "value":"left"}, {"label":"Right", "value":"right"}, {"label":"Top", "value":"top"}, {"label":"Bottom", "value":"bottom"}, {"label":"Center", "value":"center"}], "showIf":"isAttachedComponent"}
// @input vec2 attachmentOffset = "{0,0}" {"hint":"Fine-tuning offset from attachment position (x, y in centimeters).", "showIf":"isAttachedComponent"}
// @ui {"widget":"group_end"}
// @input bool inactive {"hint":"Initial disabled state. When disabled, item is visible but not interactive."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Toolbar/ToolbarItemInput");
Object.setPrototypeOf(script, Module.ToolbarItemInput.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script["itemType"] == "slider" && script["min"] == undefined) { throw new Error("Input min was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "slider" && script["max"] == undefined) { throw new Error("Input max was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "slider" && script["value"] == undefined) { throw new Error("Input value was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "slider" && script["step"] == undefined) { throw new Error("Input step was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "slider" && script["numberOfSegments"] == undefined) { throw new Error("Input numberOfSegments was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "button" && script["buttonCrossAxisSize"] == undefined) { throw new Error("Input buttonCrossAxisSize was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "custom" && script["customCrossAxisSize"] == undefined) { throw new Error("Input customCrossAxisSize was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "textfield" && script["textFieldCrossAxisSize"] == undefined) { throw new Error("Input textFieldCrossAxisSize was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "slider" && script["sliderCrossAxisSize"] == undefined) { throw new Error("Input sliderCrossAxisSize was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "toggle" && script["toggleCrossAxisSize"] == undefined) { throw new Error("Input toggleCrossAxisSize was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "separator" && script["thickness"] == undefined) { throw new Error("Input thickness was not provided for the object " + script.getSceneObject().name); }
    if (script["itemType"] == "separator" && script["height"] == undefined) { throw new Error("Input height was not provided for the object " + script.getSceneObject().name); }
    if (script.onAwake) {
       script.onAwake();
    }
});
