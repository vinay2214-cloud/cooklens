// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
/*
@typedef NumberPickerFieldInput
@property {string} fieldType = "range" {"widget":"combobox", "values":[{"label":"Range", "value":"range"}, {"label":"Custom", "value":"custom"}]}
@property {int} minRange {"showIf":"fieldType", "showIfValue":"range"}
@property {int} maxRange = 9 {"showIf":"fieldType", "showIfValue":"range"}
@property {int} step = 1 {"showIf":"fieldType", "showIfValue":"range"}
@property {int} minNumberDigits = 1 {"showIf":"fieldType", "showIfValue":"range"}
@property {string[]} customValues = {} {"showIf":"fieldType", "showIfValue":"custom"}
@property {bool} wrapAround
@property {int} defaultNumber {"showIf":"fieldType", "showIfValue":"range"}
@property {string} defaultValue {"showIf":"fieldType", "showIfValue":"custom"}
*/
// @input int _renderOrder
// @input vec3 _size = {6,3,3} {"hint":"Size of the element in centimeters"}
// @input bool _inactive {"hint":"Inactive Mode: set the element to ignore inputs"}
// @input bool _playAudio {"label":"Play Audio", "hint":"Enable interaction audio feedback"}
// @input bool _hasShadow
// @input vec3 _shadowPositionOffset = "{0.05,-0.05,-0.01}" {"showIf":"_hasShadow"}
// @input string _themeOverride = "Inherited" {"label":"Theme", "widget":"combobox", "values":[{"label":"Inherited", "value":"Inherited"}, {"label":"System 3.0", "value":"System3"}]}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Layout</span>"}
// @input int _numberOfRowsShown = 5 {"widget":"slider", "min":1, "max":10, "step":1}
// @input bool _alwaysExpanded
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Fields</span>"}
// @input NumberPickerFieldInput[] _fields
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/NumberPicker/NumberPicker");
Object.setPrototypeOf(script, Module.NumberPicker.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
