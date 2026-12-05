// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input vec3 _size = {3,3,1} {"hint":"Size of the spinner in centimeters; the ring diameter is min(x, y)"}
// @input float _thickness = 0.15 {"hint":"Ring thickness in centimeters"}
// @input bool _autoStart = true {"hint":"Start the indeterminate spin automatically on start"}
// @input string _themeOverride = "Inherited" {"label":"Theme", "widget":"combobox", "values":[{"label":"Inherited", "value":"Inherited"}, {"label":"System 3.0", "value":"System3"}]}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Loaders/Spinner/Spinner");
Object.setPrototypeOf(script, Module.Spinner.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
