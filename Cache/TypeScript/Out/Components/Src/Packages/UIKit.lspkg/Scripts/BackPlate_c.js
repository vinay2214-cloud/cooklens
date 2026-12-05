// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input int _renderOrder
// @input vec2 _size = {10,10}
// @input string _style = "default" {"widget":"combobox", "values":[{"label":"Default", "value":"default"}, {"label":"Dark", "value":"dark"}, {"label":"Simple", "value":"simple"}]}
// @ui {"widget":"separator"}
// @ui {"hint":"Settings for an interaction plane that extends around the frame.", "widget":"group_start", "label":"Interaction Plane"}
// @input bool _enableInteractionPlane = true {"hint":"Enables an Interaction Plane that creates a near-field targeting zone around the frame that improves precision when interacting with buttons and UI elements using hand tracking."}
// @input vec3 _interactionPlaneOffset = {0,0,0} {"hint":"Offset position for the interaction plane relative to the frame center.", "showIf":"_enableInteractionPlane"}
// @input vec2 _interactionPlanePadding = {0,0} {"hint":"Padding that extends the InteractionPlane size.", "showIf":"_enableInteractionPlane"}
// @ui {"widget":"group_end"}
// @input float _targetingVisual {"hint":"Sets the preferred targeting visual. An enclosing InteractionPlane overrides this unless Ignore Interaction Plane is set.\n\n- 0: None\n- 1: Cursor (default)\n- 2: Ray", "widget":"combobox", "values":[{"label":"None", "value":0}, {"label":"Cursor", "value":1}, {"label":"Ray", "value":2}], "showIf":"_enableInteractionPlane"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/BackPlate");
Object.setPrototypeOf(script, Module.BackPlate.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
