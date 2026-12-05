// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input vec3 _size = {6,0.12,1} {"hint":"Size of the bar in centimeters (x = swept width, y = bar height)"}
// @input string _variant = "Line" {"label":"Variant", "widget":"combobox", "values":[{"label":"Line", "value":"Line"}, {"label":"Comet", "value":"Comet"}]}
// @input bool _autoStart = true {"hint":"Start the indeterminate sweep automatically on start"}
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
var Module = require("../../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Loaders/LoadingBar/LoadingBar");
Object.setPrototypeOf(script, Module.LoadingBar.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
