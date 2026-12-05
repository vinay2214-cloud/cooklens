// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Flex Properties</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Controls how this item grows, shrinks, and aligns within the flex container</span>"}
// @input int _order {"label":"Order", "hint":"Visual reordering without changing hierarchy. Lower values appear first."}
// @input float _flexGrow {"label":"Flex Grow", "hint":"How much this item grows to fill available space (0 = don't grow)."}
// @input float _flexShrink = 1 {"label":"Flex Shrink", "hint":"How much this item shrinks when space is insufficient (0 = don't shrink)."}
// @input float _flexBasis = -1 {"label":"Flex Basis", "hint":"Initial main-axis size before grow/shrink. -1 = use intrinsic size."}
// @input string _alignSelf = "auto" {"label":"Align Self", "hint":"Override the container's cross-axis alignment for this item.", "widget":"combobox", "values":[{"label":"Auto (inherit)", "value":"auto"}, {"label":"Start", "value":"start"}, {"label":"Center", "value":"center"}, {"label":"End", "value":"end"}, {"label":"Stretch", "value":"stretch"}]}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Margin</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Outer spacing around this item</span>"}
// @input float _marginTop {"label":"Top", "hint":"Top margin in cm (>= 0)."}
// @input float _marginRight {"label":"Right", "hint":"Right margin in cm (>= 0)."}
// @input float _marginBottom {"label":"Bottom", "hint":"Bottom margin in cm (>= 0)."}
// @input float _marginLeft {"label":"Left", "hint":"Left margin in cm (>= 0)."}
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
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Aspect Ratio</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Width ÷ height. When active and the main axis is auto (flex-basis auto, no grow/shrink), the item derives its main size from its resolved cross size to hold this ratio. 0 = inherit content (e.g. an Image's texture aspect), -1 = disabled, &gt;0 = explicit.</span>"}
// @input float _aspectRatio {"label":"Aspect Ratio", "hint":"Width / height. 0 = inherit content (e.g. Image texture), -1 = disabled, >0 = explicit ratio."}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Dropdown Cell</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Wrapper-specific options for items inside a Dropdown</span>"}
// @input bool _stretchToFill = true {"hint":"When true, stretches the element to fill the cell (flexGrow=1). When false, the element keeps its own size."}
// @input string _alignment = "Left" {"hint":"Alignment of the element within the cell when stretchToFill is off.", "widget":"combobox", "values":[{"label":"Left", "value":"Left"}, {"label":"Center", "value":"Center"}, {"label":"Right", "value":"Right"}], "showIf":"_stretchToFill", "showIfValue":false}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Dropdown/DropdownItem");
Object.setPrototypeOf(script, Module.DropdownItem.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
