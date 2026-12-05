// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input number _renderOrder = "0"
// @input vec2 _size = "{1,1}" {"hint":"Size of Shape In Local Space Centimeters"}
// @input float _depth = 1
// @input vec4 _colorTail = "{0.25,0.95,0.85,0}" {"hint":"Sweep color at the trailing end.", "widget":"color"}
// @input vec4 _colorHead = "{0.25,0.95,0.85,1}" {"hint":"Sweep color at the head (leading) end.", "widget":"color"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Visuals/LoadingBar/LoadingBarVisual");
Object.setPrototypeOf(script, Module.LoadingBarVisual.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script["_renderOrder"] == undefined) { throw new Error("Input _renderOrder was not provided for the object " + script.getSceneObject().name); }
    if (script.onAwake) {
       script.onAwake();
    }
});
