// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input number _renderOrder = "0"
// @input vec2 _size = "{1,1}" {"hint":"Size of Shape In Local Space Centimeters"}
// @input float _depth = 1
// @input vec4 _backgroundColor = "{.8,.8,.8,1.}" {"widget":"color"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Example/Capsule3D/Visual/Capsule3D");
Object.setPrototypeOf(script, Module.Capsule3D.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script["_renderOrder"] == undefined) { throw new Error("Input _renderOrder was not provided for the object " + script.getSceneObject().name); }
    if (script.onAwake) {
       script.onAwake();
    }
});
