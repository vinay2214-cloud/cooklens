// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input int _renderOrder
// @input vec2 _size = {3,3}
// @input float _cornerRadius = 1.5
// @input vec4 _color = "{.05,.05,.05,.35}" {"widget":"color"}
// @input float _spread = 0.5 {"widget":"slider", "min":0, "max":1}
// @input vec2 _offset = {0,0}
// @input float _blur = "0"
// @input float _spreadRadius
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/DropShadow");
Object.setPrototypeOf(script, Module.DropShadow.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
