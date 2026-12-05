// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input number _renderOrder = "0"
// @input vec2 _size = "{1,1}" {"hint":"Size of Shape In Local Space Centimeters"}
// @input float _depth = 1
// @input vec4 _baseColor = "{1,1,1,1}" {"hint":"Solid fill color of the triangle.", "widget":"color"}
// @input float _opacity = "1" {"hint":"Opacity multiplier applied to the material.", "widget":"slider", "min":0, "max":1, "step":0.01}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Visuals/Triangle/Triangle");
Object.setPrototypeOf(script, Module.Triangle.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script["_renderOrder"] == undefined) { throw new Error("Input _renderOrder was not provided for the object " + script.getSceneObject().name); }
    if (script.onAwake) {
       script.onAwake();
    }
});
