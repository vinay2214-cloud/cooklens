// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
/*
@typedef DateInput
@property {int} year = 2026 {"label":"Year"}
@property {float} month = 10 {"label":"Month", "widget":"combobox", "values":[{"label":"January", "value":1}, {"label":"February", "value":2}, {"label":"March", "value":3}, {"label":"April", "value":4}, {"label":"May", "value":5}, {"label":"June", "value":6}, {"label":"July", "value":7}, {"label":"August", "value":8}, {"label":"September", "value":9}, {"label":"October", "value":10}, {"label":"November", "value":11}, {"label":"December", "value":12}]}
*/
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Size</span>"}
// @input float _width = 28 {"label":"Width", "hint":"Width of the field row and the calendar popup, in centimeters."}
// @input float _fieldHeight = 4 {"label":"Field Height"}
// @input float _calendarMaxHeight = 30 {"label":"Calendar Max Height", "hint":"Maximum popup height — the calendar shrinks to fit shorter months."}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Selection</span>"}
// @input string _mode {"label":"Selection Mode", "hint":"Single: one date field. Range: start and end date fields.", "widget":"combobox", "values":[{"label":"Single", "value":"Single"}, {"label":"Range", "value":"Range"}]}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Default Date</span>"}
// @input bool _defaultToCurrentDate = true {"label":"Current Date", "hint":"Open the calendar on the device's current month and year."}
// @input DateInput _defaultDate {"label":"Default Date", "showIf":"_defaultToCurrentDate", "showIfValue":false}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Calendar/DatePicker");
Object.setPrototypeOf(script, Module.DatePicker.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
