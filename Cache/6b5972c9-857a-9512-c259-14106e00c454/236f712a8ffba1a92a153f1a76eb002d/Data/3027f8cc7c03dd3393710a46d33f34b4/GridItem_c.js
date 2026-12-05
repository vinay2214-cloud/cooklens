// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Placement</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Grid cell position, spanning, and named area assignment</span>"}
// @input bool _autoPlacement = true {"label":"Auto Placement", "hint":"If true, the grid auto-places this item. If false, use gridRow/gridColumn."}
// @input int _gridRow {"label":"Row", "hint":"0-based row index for explicit placement.", "showIf":"_autoPlacement", "showIfValue":false}
// @input int _gridColumn {"label":"Column", "hint":"0-based column index for explicit placement.", "showIf":"_autoPlacement", "showIfValue":false}
// @input int _gridRowSpan = 1 {"label":"Row Span", "hint":"Number of rows this item spans (>= 1).", "showIf":"_autoPlacement", "showIfValue":false}
// @input int _gridColumnSpan = 1 {"label":"Column Span", "hint":"Number of columns this item spans (>= 1).", "showIf":"_autoPlacement", "showIfValue":false}
// @input string _gridArea {"label":"Grid Area", "hint":"Named grid area (from templateAreas). Empty = no area assignment."}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Alignment</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Per-item alignment overrides within the grid cell</span>"}
// @input string _justifySelf = "auto" {"label":"Justify Self", "hint":"Horizontal alignment of this item within its grid cell.", "widget":"combobox", "values":[{"label":"Auto (inherit)", "value":"auto"}, {"label":"Start", "value":"start"}, {"label":"Center", "value":"center"}, {"label":"End", "value":"end"}, {"label":"Stretch", "value":"stretch"}]}
// @input string _alignSelf = "auto" {"label":"Align Self", "hint":"Vertical alignment of this item within its grid cell.", "widget":"combobox", "values":[{"label":"Auto (inherit)", "value":"auto"}, {"label":"Start", "value":"start"}, {"label":"Center", "value":"center"}, {"label":"End", "value":"end"}, {"label":"Stretch", "value":"stretch"}]}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Size Override</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Explicit intrinsic size — use for items without a recognized content type (e.g. prefab roots with no renderer). 0 = auto-detect from content.</span>"}
// @input float _overrideWidth {"label":"Override Width", "hint":"Explicit intrinsic width in cm. 0 = auto-detect from content handler."}
// @input float _overrideHeight {"label":"Override Height", "hint":"Explicit intrinsic height in cm. 0 = auto-detect from content handler."}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Size Constraints</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Minimum and maximum size limits for this item</span>"}
// @input float _minWidth {"label":"Min Width", "hint":"Minimum width (0 = no minimum)."}
// @input float _maxWidth {"label":"Max Width", "hint":"Maximum width (0 = no maximum)."}
// @input float _minHeight {"label":"Min Height", "hint":"Minimum height (0 = no minimum)."}
// @input float _maxHeight {"label":"Max Height", "hint":"Maximum height (0 = no maximum)."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Layout2D/Grid/GridItem");
Object.setPrototypeOf(script, Module.GridItem.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
