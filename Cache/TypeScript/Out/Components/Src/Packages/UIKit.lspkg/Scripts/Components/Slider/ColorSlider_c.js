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
// @input vec3 _size = {6,3,1} {"hint":"Size of the element in centimeters"}
// @input float _defaultValue {"hint":"The default value of the slider, should be between 0 and 1", "widget":"slider", "min":0, "max":1, "step":0.01}
// @input bool snapToTriggerPosition {"hint":"Enable triggering anywhere on the slider track to snap the knob to that position"}
// @input bool _segmented {"hint":"Enable this to make the slider segmented, with a fixed number of segments"}
// @input float _numberOfSegments = 5 {"hint":"The number of segments for the segmented slider, must be at least 2", "showIf":"_segmented"}
// @input bool customKnobSize {"hint":"Enable this to customize the knob size"}
// @input vec2 _knobSize = {3,3} {"showIf":"customKnobSize"}
// @input Asset.Texture _knobIcon {"hint":"Optional icon rendered on the knob (moves with it). Leave empty for no knob icon."}
// @input bool addCallbacks {"hint":"Enable this to add functions from another script to this component's callbacks"}
// @input Callback[] onValueChangeCallbacks = {} {"label":"On Value Changed Callbacks", "showIf":"addCallbacks"}
// @input string _mode {"hint":"Slider mode: Hue for full rainbow, Value for a black-to-color gradient, Alpha for a transparent-to-color gradient", "widget":"combobox", "values":[{"label":"Hue", "value":"Hue"}, {"label":"Value", "value":"Value"}, {"label":"Alpha", "value":"Alpha"}]}
// @input float _hueRangeDegrees = 360 {"hint":"Hue span in degrees mapped across the slider (Hue mode only). 360 completes the wrap back to red; lower values end the ramp early so the two ends select distinct hues.", "widget":"slider", "min":1, "max":360, "step":1, "showIf":"_mode", "showIfValue":"Hue"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Slider/ColorSlider");
Object.setPrototypeOf(script, Module.ColorSlider.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
