// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input Component.ScriptComponent _interactor {"hint":"Reference to the component that this cursor will visualize. The cursor will update its position and appearance based on the interactor's state."}
// @input bool drawDebug {"hint":"Enable debug rendering for this cursor (cone collider, center ray, and closest-point helpers)"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/InteractionKit.lspkg/Components/Interaction/InteractorCursor/InteractorCursor");
Object.setPrototypeOf(script, Module.InteractorCursor.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
