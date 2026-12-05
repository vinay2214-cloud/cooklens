// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Axis Configuration</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Select which axes the object rotates around to face the camera</span>"}
// @input bool _xAxisEnabled {"label":"X Axis Enabled", "hint":"Enables pitch rotation of the object to face the camera. When enabled, the object rotates around its X-axis to maintain camera orientation."}
// @input bool _yAxisEnabled = true {"label":"Y Axis Enabled", "hint":"Enables yaw rotation of the object to face the camera. When enabled, the object rotates around its Y-axis to track camera position."}
// @input bool _zAxisEnabled {"label":"Z Axis Enabled", "hint":"Enables roll rotation of the object to align with camera orientation. When enabled, the object rotates around its Z-axis to match camera's up direction."}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Rotation Behavior</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Fine-tune the smoothness and responsiveness of the billboard rotation</span>"}
// @input vec3 _axisBufferDegrees = {0,0,0} {"label":"Axis Buffer Degrees", "hint":"Defines a threshold in degrees before rotation is applied for each axis. The object only rotates when the angle between its orientation and the camera exceeds this buffer, preventing small unwanted movements. Larger values create more stable objects that rotate less frequently."}
// @input vec3 _axisEasing = {1,1,1} {"label":"Axis Easing", "hint":"Controls how fast the object rotates around each axis to follow camera movement. Configurable per axis (X,Y,Z) where higher values (1.0) create instant following, while lower values (0.1) create a delayed, smoother follow effect."}
// @input bool _uprightBandEnabled {"label":"Upright Band Enabled", "hint":"When enabled, pitch (X-axis) rotation targets a vertical pill (capsule) around the object instead of the camera point. While the camera is within a vertical band around the object's height, the object stays upright; beyond the band's caps it pitches toward the camera. Requires X Axis Enabled.", "showIf":"_xAxisEnabled"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/InteractionKit.lspkg/Components/Interaction/Billboard/Billboard");
Object.setPrototypeOf(script, Module.Billboard.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
