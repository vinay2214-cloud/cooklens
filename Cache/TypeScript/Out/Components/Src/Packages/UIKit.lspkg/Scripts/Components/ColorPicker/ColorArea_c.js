// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input int _renderOrder
// @input bool _inactive {"hint":"Inactive Mode: set the element to ignore inputs"}
// @input bool _playAudio {"label":"Play Audio", "hint":"Enable interaction audio feedback"}
// @input bool _hasShadow
// @input vec3 _shadowPositionOffset = "{0.05,-0.05,-0.01}" {"showIf":"_hasShadow"}
// @input string _themeOverride = "Inherited" {"label":"Theme", "widget":"combobox", "values":[{"label":"Inherited", "value":"Inherited"}, {"label":"System 3.0", "value":"System3"}]}
// @input vec3 _size = {25,25,1} {"hint":"Size of the element in centimeters"}
// @input float _defaultHue {"hint":"The default hue in degrees (0-360) rendered by the saturation gradient", "widget":"slider", "min":0, "max":360, "step":1}
// @input float _defaultSaturation = 1 {"hint":"The default saturation, should be between 0 and 1", "widget":"slider", "min":0, "max":1, "step":0.01}
// @input float _defaultValue = 1 {"hint":"The default value (brightness), should be between 0 and 1", "widget":"slider", "min":0, "max":1, "step":0.01}
// @input bool snapToTriggerPosition = true {"hint":"Enable triggering anywhere on the area to snap the knob to that position"}
// @input vec2 _knobSize = {1.5,1.5} {"hint":"Size of the knob in centimeters"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/ColorPicker/ColorArea");
Object.setPrototypeOf(script, Module.ColorArea.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
