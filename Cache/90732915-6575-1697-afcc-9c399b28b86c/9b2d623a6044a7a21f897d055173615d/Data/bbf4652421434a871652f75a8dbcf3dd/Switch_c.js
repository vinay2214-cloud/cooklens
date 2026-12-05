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
// @input bool hasTrackVisual = true {"hint":"Enable this to show a fill on the track up to the knob position"}
// @input bool customKnobSize {"hint":"Enable this to customize the knob size"}
// @input vec2 _knobSize = {3,3} {"showIf":"customKnobSize"}
// @input Asset.Texture _knobIcon {"hint":"Optional icon rendered on the knob (moves with it). Leave empty for no knob icon."}
// @input bool addCallbacks {"hint":"Enable this to add functions from another script to this component's callbacks"}
// @input Callback[] onValueChangeCallbacks = {} {"label":"On Value Changed Callbacks", "showIf":"addCallbacks"}
// @input vec3 _size = {4.5,2.5,1} {"hint":"Size of the element in centimeters"}
// @input string _styleSystem3 = "Flat" {"label":"Style", "widget":"combobox", "values":[{"label":"Flat", "value":"Flat"}, {"label":"Prism", "value":"Prism"}, {"label":"PrismWide", "value":"PrismWide"}, {"label":"PrismSquare", "value":"PrismSquare"}]}
// @input Callback[] onFinishedCallbacks = {} {"label":"On Interaction Finished Callbacks", "showIf":"addCallbacks"}
// @input int _defaultValue {"hint":"The default state of the switch", "widget":"combobox", "values":[{"label":"Off", "value":0}, {"label":"On", "value":1}]}
// @input bool _leftIsText {"label":"Left Marker Is Text", "hint":"Show text on the left half of the track instead of an icon image."}
// @input Asset.Texture _leftIcon {"hint":"Optional icon pinned to the left half of the track (stays above the knob).", "showIf":"_leftIsText", "showIfValue":false}
// @input string _leftText {"label":"Left Text", "hint":"Short label/glyph pinned to the left half of the track (stays above the knob).", "showIf":"_leftIsText", "showIfValue":true}
// @input bool _rightIsText {"label":"Right Marker Is Text", "hint":"Show text on the right half of the track instead of an icon image."}
// @input Asset.Texture _rightIcon {"hint":"Optional icon pinned to the right half of the track (stays above the knob).", "showIf":"_rightIsText", "showIfValue":false}
// @input string _rightText {"label":"Right Text", "hint":"Short label/glyph pinned to the right half of the track (stays above the knob).", "showIf":"_rightIsText", "showIfValue":true}
// @input float _trackIconSize = 1.5 {"hint":"Width/height (cm) of the left/right track markers. Text markers derive their font size from this."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Switch/Switch");
Object.setPrototypeOf(script, Module.Switch.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
