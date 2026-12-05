// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
/*
@typedef Callback
@property {Component.ScriptComponent} scriptComponent
@property {string} functionName
*/
// @input int _renderOrder
// @input bool _inactive {"hint":"Inactive Mode: set the element to ignore inputs"}
// @input bool _playAudio {"label":"Play Audio", "hint":"Enable interaction audio feedback"}
// @input bool _hasShadow
// @input vec3 _shadowPositionOffset = "{0.05,-0.05,-0.01}" {"showIf":"_hasShadow"}
// @input string _themeOverride = "Inherited" {"label":"Theme", "widget":"combobox", "values":[{"label":"Inherited", "value":"Inherited"}, {"label":"System 3.0", "value":"System3"}]}
// @input bool _toggleable
// @input bool _defaultToOn {"hint":"The default state of the Toggle", "showIf":"_toggleable"}
// @input bool addCallbacks {"hint":"Enable this to add functions from another script to this component's callbacks"}
// @ui {"widget":"group_start", "label":"Callbacks", "showIf":"addCallbacks"}
// @input Callback[] triggerUpCallbacks = {} {"label":"On Trigger Up Callbacks"}
// @input Callback[] triggerDownCallbacks = {} {"label":"On Trigger Down Callbacks"}
// @input Callback[] onValueChangeCallbacks = {} {"label":"On Value Changed Callbacks", "showIf":"_toggleable"}
// @input Callback[] onFinishedCallbacks = {} {"label":"On Finished Callbacks", "showIf":"_toggleable"}
// @ui {"widget":"group_end"}
// @input vec3 _size = {9,3.75,1} {"hint":"Size of the element in centimeters"}
// @input string _shapeSystem3 = "Rectangle" {"label":"Shape", "widget":"combobox", "values":[{"label":"Rectangle", "value":"Rectangle"}, {"label":"Capsule", "value":"Capsule"}, {"label":"Round", "value":"Round"}]}
// @input string _styleSystem3 = "Primary" {"label":"Style", "widget":"combobox", "values":[{"label":"Prism", "value":"Prism"}, {"label":"PrismGhost", "value":"PrismGhost"}, {"label":"Primary", "value":"Primary"}, {"label":"Secondary", "value":"Secondary"}, {"label":"Ghost", "value":"Ghost"}, {"label":"Tag", "value":"Tag"}, {"label":"Chip", "value":"Chip"}]}
// @input float _opacity = 1 {"widget":"slider", "min":0, "max":1}
// @input float _holdSecondsOverride {"label":"Hold Duration (s)", "hint":"Seconds of continuous hold to fill and complete. 0 uses the theme value (1.0s)."}
// @input float _drainSecondsOverride {"label":"Drain Duration (s)", "hint":"Seconds for the fill to empty after an early release. 0 uses the theme value (0.25s)."}
// @input bool _repeatable {"label":"Repeatable", "hint":"Off (default): stays filled once completed until reset() is called. On: re-arms when the trigger ends."}
// @input bool _cancelOnPointerLeave {"label":"Cancel When Pointer Leaves", "hint":"Off (default): the hold survives the hand drifting off, as long as the pinch holds. On: moving off aborts."}
// @input bool _emitProgressEvents {"label":"Emit Progress Events", "hint":"Fire onHoldProgress every frame while filling. Off by default — it is a per-frame event."}
// @input bool addLongPressCallbacks {"hint":"Enable this to add functions from another script to this component's long-press callbacks"}
// @ui {"widget":"group_start", "label":"Long Press Callbacks", "showIf":"addLongPressCallbacks"}
// @input Callback[] holdCompleteCallbacks = {} {"label":"On Hold Complete Callbacks"}
// @input Callback[] holdCanceledCallbacks = {} {"label":"On Hold Canceled Callbacks"}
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
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Button/LongPressButton");
Object.setPrototypeOf(script, Module.LongPressButton.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
