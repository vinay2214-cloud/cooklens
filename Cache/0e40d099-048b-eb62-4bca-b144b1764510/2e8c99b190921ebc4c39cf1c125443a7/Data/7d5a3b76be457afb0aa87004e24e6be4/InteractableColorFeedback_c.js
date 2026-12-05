// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input vec4 defaultColor = "{0.28, 0.28, 0.28, 1}" {"hint":"The color applied when the Interactables are in their default state (not being interacted with).", "widget":"color"}
// @input vec4 hoverColor = "{0.28, 0.28, 0.28, 1}" {"hint":"The color applied to Interactables when an Interactor is hovering over it.", "widget":"color"}
// @input vec4 pinchedColor = "{0.46, 0.46, 0.46, 1}" {"hint":"The color applied to Interactables when they are being actively pinched.", "widget":"color"}
// @input vec4 disabledColor = "{1, 1, 1, 0}" {"hint":"The color applied to Interactables when they are disabled.", "widget":"color"}
// @input Component.RenderMeshVisual[] meshVisuals = {} {"hint":"The meshes which will have their baseColor changed on pinch/hover/enable/disable events."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../Modules/Src/Packages/InteractionKit.lspkg/Components/Helpers/InteractableColorFeedback");
Object.setPrototypeOf(script, Module.InteractableColorFeedback.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
