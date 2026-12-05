// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
/*
@typedef Callback
@property {Component.ScriptComponent} scriptComponent
@property {string} functionName
*/
// @input int _renderOrder
// @input vec3 _size = {6,3,3} {"hint":"Size of the element in centimeters"}
// @input bool _inactive {"hint":"Inactive Mode: set the element to ignore inputs"}
// @input bool _playAudio {"label":"Play Audio", "hint":"Enable interaction audio feedback"}
// @input bool _hasShadow
// @input vec3 _shadowPositionOffset = "{0.05,-0.05,-0.01}" {"showIf":"_hasShadow"}
// @input string _themeOverride = "Inherited" {"label":"Theme", "widget":"combobox", "values":[{"label":"Inherited", "value":"Inherited"}, {"label":"System 3.0", "value":"System3"}]}
// @input float _opacity = "1" {"hint":"Opacity multiplier applied to the background, text, and manipulation visuals.", "widget":"slider", "min":0, "max":1}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Text Properties</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Font and placeholder configuration</span>"}
// @input int _fontSize {"hint":"Custom font size. If not set, it will automatically scale from size.y"}
// @input Asset.Font _fontFamily {"hint":"Font Family"}
// @input string _placeholderText {"hint":"Text that is displayed before any text is entered"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Event Callbacks</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Optional script functions to trigger on component events</span>"}
// @input bool addCallbacks {"hint":"Enable this to add functions from another script to this component's callbacks"}
// @input Callback[] onTextChangedCallbacks = {} {"label":"On Text Changed Callbacks", "showIf":"addCallbacks"}
// @input Callback[] onKeyboardStateChangedCallbacks = {} {"label":"On Keyboard State Changed Callbacks", "showIf":"addCallbacks"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Focus Frame</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Move this field (or its panel) next to the keyboard while editing</span>"}
// @input bool enableFocusFrame = true {"hint":"When enabled, this field docks to the system keyboard's focus-frame anchor while it is being edited, then returns to rest when editing ends. Requires the platform focus-frame source to be active; inert otherwise."}
// @input SceneObject focusFrameTarget {"label":"Focus Frame Target", "hint":"Object that moves toward the keyboard. Leave empty to move the nearest ancestor Frame (the whole panel), or this field itself if it has no Frame ancestor.", "showIf":"enableFocusFrame"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Alignment</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Horizontal text alignment</span>"}
// @input string _horizontalTextAlignment = "left" {"hint":"Alignment of the text within the text field.", "widget":"combobox", "values":[{"label":"Left", "value":"left"}, {"label":"Right", "value":"right"}]}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Input Type</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Validation and keyboard behavior</span>"}
// @input string inputType = "default" {"widget":"combobox", "values":[{"label":"Default", "value":"default"}, {"label":"Numeric", "value":"numeric"}, {"label":"Password", "value":"password"}, {"label":"Pin", "value":"pin"}, {"label":"URL", "value":"url"}, {"label":"Email", "value":"email"}]}
// @input string _dragAdjustAxis = "none" {"label":"Drag Adjust Axis", "hint":"Drag the field along this axis to step the number by its displayed precision (2.50 steps by 0.01); a unit after the number (50%) is kept. Ignored while the keyboard or voice input is active.", "widget":"combobox", "values":[{"label":"None", "value":"none"}, {"label":"Horizontal", "value":"horizontal"}, {"label":"Vertical", "value":"vertical"}], "showIf":"inputType", "showIfValue":"numeric"}
// @input bool contentRequiredOnDeactivate {"hint":"Throw error if unfocused with no input"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Action Slot</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Action slot follows horizontal text alignment. `password` input type overrides this with an eye-icon toggle.</span>"}
// @input string _actionSlot = "voiceInput" {"widget":"combobox", "values":[{"label":"None", "value":"none"}, {"label":"Voice Input", "value":"voiceInput"}, {"label":"Icon Change", "value":"iconChange"}]}
// @input Asset.Texture icon {"hint":"Icon Texture", "showIf":"_actionSlot", "showIfValue":"iconChange"}
// @input bool changeIconOnFocus {"hint":"Switch to a different icon on focus", "showIf":"_actionSlot", "showIfValue":"iconChange"}
// @input Asset.Texture alternateIcon {"hint":"Alternate icon used on focus", "showIf":"changeIconOnFocus", "showIfValue":true}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Clear Button</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Show a clear button when text has been entered</span>"}
// @input bool _showClearButton = true {"label":"Show Clear Button", "hint":"Show a clear button when text has been entered"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/TextInputField/TextInputField");
Object.setPrototypeOf(script, Module.TextInputField.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
