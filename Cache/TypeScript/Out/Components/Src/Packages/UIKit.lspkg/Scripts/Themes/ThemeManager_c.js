// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input string _theme = "System3" {"widget":"combobox", "values":[{"label":"System 3.0", "value":"System3"}]}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Themes/ThemeManager");
Object.setPrototypeOf(script, Module.ThemeManager.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
