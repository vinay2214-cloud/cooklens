// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Size</span>"}
// @input float _width {"label":"Width"}
// @input float _height {"label":"Height"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Maximum height — the calendar shrinks to fit months spanning fewer than six week rows</span>"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Default Date</span>"}
// @input bool _defaultToCurrentDate = true {"label":"Current Date", "hint":"Open the calendar on the device's current month and year."}
// @input int _defaultYear = 2011 {"label":"Default Year", "showIf":"_defaultToCurrentDate", "showIfValue":false}
// @input float _defaultMonth = 9 {"label":"Default Month", "widget":"combobox", "values":[{"label":"January", "value":1}, {"label":"February", "value":2}, {"label":"March", "value":3}, {"label":"April", "value":4}, {"label":"May", "value":5}, {"label":"June", "value":6}, {"label":"July", "value":7}, {"label":"August", "value":8}, {"label":"September", "value":9}, {"label":"October", "value":10}, {"label":"November", "value":11}, {"label":"December", "value":12}], "showIf":"_defaultToCurrentDate", "showIfValue":false}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Selection</span>"}
// @input string _selectionMode {"label":"Selection Mode", "hint":"None: dates are not selectable. Single: one date at a time. Range: a start and end date.", "widget":"combobox", "values":[{"label":"None", "value":"None"}, {"label":"Single", "value":"Single"}, {"label":"Range", "value":"Range"}]}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Calendar/Calendar");
Object.setPrototypeOf(script, Module.Calendar.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
