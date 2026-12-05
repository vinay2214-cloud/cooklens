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
// @input bool _inactive {"hint":"Inactive Mode: set the element to ignore inputs"}
// @input bool _playAudio {"label":"Play Audio", "hint":"Enable interaction audio feedback"}
// @input bool _hasShadow
// @input vec3 _shadowPositionOffset = "{0.05,-0.05,-0.01}" {"showIf":"_hasShadow"}
// @input string _themeOverride = "Inherited" {"label":"Theme", "widget":"combobox", "values":[{"label":"Inherited", "value":"Inherited"}, {"label":"System 3.0", "value":"System3"}]}
// @input bool _toggleable
// @input bool _defaultToOn {"hint":"The default state of the Toggle", "showIf":"_toggleable"}
// @input bool addCallbacks {"hint":"Enable this to add functions from another script to this component's callbacks"}
// @ui {"widget":"group_start", "label":"Callbacks", "showIf":"addCallbacks"}
// @input Callback[] triggerUpCallbacks = {} {"label":"On Trigger Up Callbacks"}
// @input Callback[] triggerDownCallbacks = {} {"label":"On Trigger Down Callbacks"}
// @input Callback[] onValueChangeCallbacks = {} {"label":"On Value Changed Callbacks", "showIf":"_toggleable"}
// @input Callback[] onFinishedCallbacks = {} {"label":"On Finished Callbacks", "showIf":"_toggleable"}
// @ui {"widget":"group_end"}
// @input vec3 _size = {9,3.75,1} {"hint":"Size of the element in centimeters"}
// @input string _shapeSystem3 = "Rectangle" {"label":"Shape", "widget":"combobox", "values":[{"label":"Rectangle", "value":"Rectangle"}, {"label":"Capsule", "value":"Capsule"}, {"label":"Round", "value":"Round"}]}
// @input string _styleSystem3 = "Primary" {"label":"Style", "widget":"combobox", "values":[{"label":"Prism", "value":"Prism"}, {"label":"PrismGhost", "value":"PrismGhost"}, {"label":"Primary", "value":"Primary"}, {"label":"Secondary", "value":"Secondary"}, {"label":"Ghost", "value":"Ghost"}, {"label":"Tag", "value":"Tag"}, {"label":"Chip", "value":"Chip"}]}
// @input float _opacity = 1 {"widget":"slider", "min":0, "max":1}
// @input string _format = "default" {"widget":"combobox", "values":[{"label":"Default", "value":"default"}, {"label":"Search", "value":"search"}, {"label":"URL", "value":"url"}]}
// @input number _silenceUntilTerminationMs = "1500" {"label":"Silence Until Termination (ms)"}
// @input string[] _secondaryLanguages = {} {"label":"Secondary Languages", "hint":"Additional BCP-47 language tags speech may switch to alongside the device language, e.g. the languages typical of the place being navigated to."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Button/VoiceInputButton");
Object.setPrototypeOf(script, Module.VoiceInputButton.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script["_silenceUntilTerminationMs"] == undefined) { throw new Error("Input _silenceUntilTerminationMs was not provided for the object " + script.getSceneObject().name); }
    if (script.onAwake) {
       script.onAwake();
    }
});
