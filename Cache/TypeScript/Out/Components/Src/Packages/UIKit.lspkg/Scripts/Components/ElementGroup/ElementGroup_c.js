// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input string _direction = "Horizontal" {"label":"Direction", "hint":"Init-only. Cannot be changed after start. In horizontal mode, child Dropdown drawers expand independently with their own drawer backgrounds (no background segmentation).", "widget":"combobox", "values":[{"label":"Horizontal", "value":"Horizontal"}, {"label":"Vertical", "value":"Vertical"}]}
// @input float _width = 9.5 {"hint":"Init-only. Width applied to all items in vertical mode (centimeters)", "showIf":"_direction", "showIfValue":"Vertical"}
// @input float _height = 3 {"hint":"Init-only. Height applied to all items in horizontal mode (centimeters)", "showIf":"_direction", "showIfValue":"Horizontal"}
// @input float _spacing = 0.5 {"hint":"Init-only. Gap between items in centimeters"}
// @input vec2 _padding = "{0.5, 0.5}" {"hint":"Per-side padding (horizontal, vertical) in centimeters"}
// @input bool _backgroundEnabled = true
// @input AssignableType_1 _scrollWindow {"label":"Scroll Window", "hint":"Optional. When set, the group becomes the window's scrolling content: it fits its locked axis to the viewport (minus padding), pins its leading edge to the viewport's leading edge, and drives the window's scrollDimensions from its own content size. The group owns its SceneObject's local position in this mode."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/ElementGroup/ElementGroup");
Object.setPrototypeOf(script, Module.ElementGroup.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
