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
// @input float _radius = 1 {"hint":"Radius of Sphere In Local Space Units"}
// @input float _zBackScale = 1 {"hint":"Scale of the back of the Sphere in Local Space Units. A value closer to 0.0 makes the back of the sphere flatter, while a value closer to 1.0 retains its original shape.", "widget":"slider", "min":0, "max":1}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Example/Sphere/SphereButton");
Object.setPrototypeOf(script, Module.SphereButton.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
