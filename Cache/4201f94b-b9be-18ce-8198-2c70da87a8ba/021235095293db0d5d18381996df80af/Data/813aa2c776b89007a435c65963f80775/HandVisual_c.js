// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Hand Configuration</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Core settings that control how the user's hand appears</span>"}
// @input string handType {"label":"Hand Type", "hint":"Specifies which hand (Left or Right) this visual representation tracks and renders.", "widget":"combobox", "values":[{"label":"Left", "value":"left"}, {"label":"Right", "value":"right"}]}
// @input string _meshType = "None" {"label":"Mesh Type", "hint":"Specifies the hand mesh to display. 'None' (default) shows no hand mesh and loads no hand model assets. 'Full' lazily instantiates the full skinned hand mesh. Can be changed at runtime.", "widget":"combobox", "values":[{"label":"None", "value":"None"}, {"label":"Full", "value":"Full"}]}
// @input Asset.Material _fullHandMaterial {"label":"Full Hand Material", "hint":"Optional material override for the Full hand mesh. Leave empty to use the bundled hand-occluder material. Applied as a per-hand clone; the source material asset is never modified."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/InteractionKit.lspkg/Components/Interaction/HandVisual/HandVisual");
Object.setPrototypeOf(script, Module.HandVisual.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
