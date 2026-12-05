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
// @input string _horizontalTextAlignment = "left" {"hint":"Horizontal text alignment", "widget":"combobox", "values":[{"label":"Left", "value":"left"}, {"label":"Center", "value":"center"}, {"label":"Right", "value":"right"}]}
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
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Text Properties</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Multiline text configuration and alignment</span>"}
// @input string _placeholderText {"hint":"Text that is displayed before any text is entered", "widget":"text_area"}
// @input string _overflowMode = "scroll" {"hint":"How text overflow is handled: scroll vertically, truncate, or auto-expand height", "widget":"combobox", "values":[{"label":"Scroll", "value":"scroll"}, {"label":"Truncate", "value":"truncate"}, {"label":"Auto Size Height", "value":"autoSize"}]}
// @input string _autoSizeAnchor = "center" {"label":"Auto Size Anchor", "hint":"Which edge stays fixed when Auto Size changes the field height", "widget":"combobox", "values":[{"label":"Top", "value":"top"}, {"label":"Center", "value":"center"}, {"label":"Bottom", "value":"bottom"}], "showIf":"_overflowMode", "showIfValue":"autoSize"}
// @input float _maxHeight {"label":"Max Height", "showIf":"_overflowMode", "showIfValue":"autoSize"}
// @ui {"hint":"Maximum height used before Auto Size switches to scrolling.", "widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Values at or below field height keep Auto Size uncapped.</span>"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Padding</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Inner spacing between the field boundary and text</span>"}
// @input float _paddingLeft
// @input float _paddingRight
// @input float _paddingTop
// @input float _paddingBottom
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Voice Input</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Optional external voice input button</span>"}
// @input AssignableType_1 voiceInputButton {"hint":"External VoiceInputButton that drives listening animation and speech-to-text updates."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/TextInputArea/TextInputArea");
Object.setPrototypeOf(script, Module.TextInputArea.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
