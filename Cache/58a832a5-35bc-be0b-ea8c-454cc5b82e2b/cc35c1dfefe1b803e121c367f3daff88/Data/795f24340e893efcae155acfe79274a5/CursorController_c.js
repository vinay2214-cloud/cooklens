// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input bool drawDebug {"hint":"Enable debug rendering for cursors (cone collider, center ray, and closest-point helpers)"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/InteractionKit.lspkg/Components/Interaction/InteractorCursor/CursorController");
Object.setPrototypeOf(script, Module.CursorController.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
