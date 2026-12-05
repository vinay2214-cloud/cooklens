// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input AssignableType_1 selectAllButton
// @input AssignableType_2 copyTextButton
// @input AssignableType_3 replaceTextButton
// @input AssignableType_4 cutTextButton
// @input Component.Text pasteLabel
// @input AssignableType_5[] textInputComponents
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../Modules/Src/Packages/UIKit.lspkg/Prefabs/Scripts/MockContextMenu");
Object.setPrototypeOf(script, Module.MockContextMenu.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script["selectAllButton"] == undefined) { throw new Error("Input selectAllButton was not provided for the object " + script.getSceneObject().name); }
    if (script["copyTextButton"] == undefined) { throw new Error("Input copyTextButton was not provided for the object " + script.getSceneObject().name); }
    if (script["replaceTextButton"] == undefined) { throw new Error("Input replaceTextButton was not provided for the object " + script.getSceneObject().name); }
    if (script["cutTextButton"] == undefined) { throw new Error("Input cutTextButton was not provided for the object " + script.getSceneObject().name); }
    if (script["pasteLabel"] == undefined) { throw new Error("Input pasteLabel was not provided for the object " + script.getSceneObject().name); }
    if (script.onAwake) {
       script.onAwake();
    }
});
