// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Size</span>"}
// @input float _width = 28 {"label":"Width", "hint":"Width of the field row and the expanded popup panel, in centimeters."}
// @input float _fieldHeight {"label":"Field Height", "hint":"Height of the field-row backplate; the controls sit inset within it."}
// @input float _panelHeight = 36 {"label":"Panel Height", "hint":"Height of the expanded popup panel below the field row."}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Color</span>"}
// @input vec4 _defaultColor = {1,0,0,1} {"label":"Default Color", "widget":"color"}
// @input string _defaultFormat = "Hex" {"label":"Default Format", "hint":"Value-field format the picker opens with; the format dropdown switches it at runtime.", "widget":"combobox", "values":[{"label":"Hex", "value":"Hex"}, {"label":"RGB", "value":"RGB"}, {"label":"HSB", "value":"HSB"}, {"label":"CMYK", "value":"CMYK"}]}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/ColorPicker/ColorPicker");
Object.setPrototypeOf(script, Module.ColorPicker.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
