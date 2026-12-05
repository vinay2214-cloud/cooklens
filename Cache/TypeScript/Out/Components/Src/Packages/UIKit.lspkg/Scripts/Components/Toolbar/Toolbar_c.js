// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @ui {"widget":"group_start", "label":"Toolbar Settings"}
// @input AssignableType_1 frame {"hint":"Optional: Frame component to attach the toolbar to. Leave empty for standalone toolbar."}
// @input bool autoHideWhenFrameNotTargeted {"hint":"When enabled, toolbar fades when not targeted. With a Frame attached, targeting the Frame shows it; otherwise targeting the toolbar shows it."}
// @input string direction {"hint":"Direction items are laid out in the toolbar.", "widget":"combobox", "values":[{"label":"Horizontal", "value":"horizontal"}, {"label":"Vertical", "value":"vertical"}]}
// @ui {"widget":"group_end"}
// @ui {"widget":"group_start", "label":"Size Settings"}
// @input vec2 size = "{25,5}" {"hint":"Size of the toolbar in centimeters (width, height)."}
// @input string framePosition {"hint":"Position of the toolbar relative to the Frame.", "widget":"combobox", "values":[{"label":"Bottom", "value":"bottom"}, {"label":"Top", "value":"top"}, {"label":"Left", "value":"left"}, {"label":"Right", "value":"right"}]}
// @input number frameGap = "1" {"hint":"Gap between the toolbar and the Frame in centimeters."}
// @input bool isToolbarInsideFrame {"hint":"Place toolbar inside frame (inner area) or outside. Gap applies in both cases."}
// @input bool fitToFrame {"hint":"Match toolbar size to Frame (scale factors below). Uses inner size when inside frame."}
// @input number frameSizeScaleX = "1" {"hint":"Width scale relative to Frame (1.0 = same width, 0.5 = half width). Only for horizontal fit-to-frame mode.", "showIf":"fitToFrame"}
// @input number frameSizeScaleY = "1" {"hint":"Height scale relative to Frame (1.0 = same height, 0.5 = half height). Only for vertical fit-to-frame mode.", "showIf":"fitToFrame"}
// @ui {"widget":"group_end"}
// @ui {"widget":"group_start", "label":"Layout Settings"}
// @input number spacing = "0.5" {"hint":"Spacing between items in centimeters."}
// @input number paddingLeft = "1" {"hint":"Left padding in centimeters."}
// @input number paddingRight = "1" {"hint":"Right padding in centimeters."}
// @input number paddingTop = "0.5" {"hint":"Top padding in centimeters."}
// @input number paddingBottom = "0.5" {"hint":"Bottom padding in centimeters."}
// @ui {"widget":"group_end"}
// @ui {"widget":"group_start", "label":"Background"}
// @input vec4 backgroundColor = "{0.173,0.173,0.173,1}" {"hint":"Toolbar background color (RGBA, 0-1).", "widget":"color"}
// @ui {"widget":"group_end"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Toolbar/Toolbar");
Object.setPrototypeOf(script, Module.Toolbar.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script["frameGap"] == undefined) { throw new Error("Input frameGap was not provided for the object " + script.getSceneObject().name); }
    if (script["fitToFrame"] == true && script["frameSizeScaleX"] == undefined) { throw new Error("Input frameSizeScaleX was not provided for the object " + script.getSceneObject().name); }
    if (script["fitToFrame"] == true && script["frameSizeScaleY"] == undefined) { throw new Error("Input frameSizeScaleY was not provided for the object " + script.getSceneObject().name); }
    if (script["spacing"] == undefined) { throw new Error("Input spacing was not provided for the object " + script.getSceneObject().name); }
    if (script["paddingLeft"] == undefined) { throw new Error("Input paddingLeft was not provided for the object " + script.getSceneObject().name); }
    if (script["paddingRight"] == undefined) { throw new Error("Input paddingRight was not provided for the object " + script.getSceneObject().name); }
    if (script["paddingTop"] == undefined) { throw new Error("Input paddingTop was not provided for the object " + script.getSceneObject().name); }
    if (script["paddingBottom"] == undefined) { throw new Error("Input paddingBottom was not provided for the object " + script.getSceneObject().name); }
    if (script.onAwake) {
       script.onAwake();
    }
});
