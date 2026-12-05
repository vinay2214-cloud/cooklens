// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input number _renderOrder = "0"
// @input vec2 _size = "{8,4}" {"hint":"Size of Shape In Local Space Centimeters"}
// @input float _depth = 2.2
// @input float _cornerRadius = "0.5" {"hint":"Corner radius applied uniformly to all corners"}
// @input float _bevelRadius = "0.5" {"hint":"Bevel curve radius"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Visuals/BeveledPrism/BeveledPrism");
Object.setPrototypeOf(script, Module.BeveledPrism.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script["_renderOrder"] == undefined) { throw new Error("Input _renderOrder was not provided for the object " + script.getSceneObject().name); }
    if (script.onAwake) {
       script.onAwake();
    }
});
