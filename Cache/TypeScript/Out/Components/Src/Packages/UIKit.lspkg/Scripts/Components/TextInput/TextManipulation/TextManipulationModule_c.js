// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input Component.Text _textComponent {"hint":"The Text component to manipulate"}
// @input AssignableType_1 _interactable
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Optional interaction target. If not provided, one is generated internally.</span>"}
// @ui {"widget":"separator"}
// @input bool _isEditable
// @ui {"hint":"Whether the text can be edited", "widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Controls caret visibility for editable text interactions</span>"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Color Properties</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Text manipulation visual colors</span>"}
// @input vec4 _caretColor = "{0.317006,0.450004,0.4,1}" {"hint":"Color of the caret.", "widget":"color", "showIf":"_isEditable", "showIfValue":true}
// @input vec4 _highlightColor = "{0.317998,0.450004,0.396002,0.4}" {"hint":"Color of selected text highlights.", "widget":"color"}
// @input vec4 _grabHandleColor = "{0.333333,0.45098,0.396078,0.4}" {"hint":"Default color of selection grab handles.", "widget":"color"}
// @input vec4 _grabHandleActiveColor = "{1,1,1,0.4}" {"hint":"Active hover and drag color of selection grab handles.", "widget":"color"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/TextInput/TextManipulation/TextManipulationModule");
Object.setPrototypeOf(script, Module.TextManipulationModule.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
