// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input int _renderOrder = "0"
// @input vec2 _size = {20,1.8}
// @input string orientation = "Vertical" {"widget":"combobox", "values":[{"label":"Horizontal", "value":"Horizontal"}, {"label":"Vertical", "value":"Vertical"}]}
// @input string _themeOverride = "Inherited" {"label":"Theme", "hint":"Inherited follows the global theme. System 3.0 = magenta→cyan gradient thumb with scroll auto-hide.", "widget":"combobox", "values":[{"label":"Inherited", "value":"Inherited"}, {"label":"System 3.0", "value":"System3"}]}
// @input AssignableType_1 scrollWindow
// @input bool _playAudio
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/ScrollBar");
Object.setPrototypeOf(script, Module.ScrollBar.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
