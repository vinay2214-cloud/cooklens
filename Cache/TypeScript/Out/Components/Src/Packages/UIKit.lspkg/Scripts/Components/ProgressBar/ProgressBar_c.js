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
// @input vec3 _size = {6,1,1} {"hint":"Size of the progress bar in centimeters"}
// @input float _defaultValue {"hint":"The default value of the progress bar, between 0 and 1", "widget":"slider", "min":0, "max":1, "step":0.01}
// @input string _themeOverride = "Inherited" {"label":"Theme", "widget":"combobox", "values":[{"label":"Inherited", "value":"Inherited"}, {"label":"System 3.0", "value":"System3"}]}
// @input bool addCallbacks {"hint":"Enable this to add functions from another script to this component's callbacks"}
// @input Callback[] onValueChangeCallbacks = {} {"label":"On Value Changed Callbacks", "showIf":"addCallbacks"}
// @input Callback[] onProgressFinishedCallbacks = {} {"label":"On Progress Finished Callbacks", "showIf":"addCallbacks"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/ProgressBar/ProgressBar");
Object.setPrototypeOf(script, Module.ProgressBar.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
