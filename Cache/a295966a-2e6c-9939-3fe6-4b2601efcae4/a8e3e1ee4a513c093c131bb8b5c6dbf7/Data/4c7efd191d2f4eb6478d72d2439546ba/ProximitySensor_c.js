// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Sensor Configuration</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Configure the spherical detection volume for tracking nearby colliders</span>"}
// @input float radius = 1 {"label":"Radius", "hint":"The finite, positive radius of the spherical sensor in centimeters."}
// @input bool _trackDistances {"label":"Track Distances", "hint":"Refresh each overlapping collider's closest-point distance to the sensor center once per frame (Overlap.distance via getOverlaps())."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../Modules/Src/Packages/InteractionKit.lspkg/Components/Helpers/ProximitySensor");
Object.setPrototypeOf(script, Module.ProximitySensor.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
