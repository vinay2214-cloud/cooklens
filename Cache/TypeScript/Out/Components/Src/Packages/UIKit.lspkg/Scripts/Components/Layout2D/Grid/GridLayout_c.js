// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Container Size</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Dimensions of the grid container in local space</span>"}
// @input float _width = 20 {"label":"Width", "hint":"Container width in cm. -1 = auto (shrink-to-fit content)."}
// @input float _height = 20 {"label":"Height", "hint":"Container height in cm. -1 = auto (shrink-to-fit content)."}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Template</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Track definitions, auto sizing, and named grid areas</span>"}
// @input string _templateColumns = "1fr 1fr" {"label":"Template Columns", "hint":"Column track definitions. E.g. '1fr 1fr', '3cm 1fr 2fr auto', 'repeat(3, 1fr)'"}
// @input string _templateRows = "1fr" {"label":"Template Rows", "hint":"Row track definitions. E.g. '1fr', '2cm auto 1fr', 'repeat(2, 1fr)'"}
// @input string _autoRows = "1fr" {"label":"Auto Rows", "hint":"Sizing for implicitly created row tracks. E.g. '1fr', 'auto', '2cm'"}
// @input string _autoColumns = "1fr" {"label":"Auto Columns", "hint":"Sizing for implicitly created column tracks. E.g. '1fr', 'auto', '2cm'"}
// @input string _templateAreas {"label":"Template Areas", "hint":"Named grid areas. Rows separated by '/'. E.g. 'header header / sidebar content / footer footer'", "widget":"text_area"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Auto Flow</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">How auto-placed items fill empty grid cells</span>"}
// @input string _autoFlow = "row" {"label":"Auto Flow", "hint":"How auto-placed items fill the grid.", "widget":"combobox", "values":[{"label":"Row", "value":"row"}, {"label":"Column", "value":"column"}, {"label":"Row Dense", "value":"rowDense"}, {"label":"Column Dense", "value":"columnDense"}]}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Gap</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Spacing between rows and columns</span>"}
// @input float _columnGap {"label":"Column Gap", "hint":"Gap between columns in cm."}
// @input float _rowGap {"label":"Row Gap", "hint":"Gap between rows in cm."}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Padding</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Inner spacing between container edges and content</span>"}
// @input float _paddingTop {"label":"Top", "hint":"Top padding in cm."}
// @input float _paddingRight {"label":"Right", "hint":"Right padding in cm."}
// @input float _paddingBottom {"label":"Bottom", "hint":"Bottom padding in cm."}
// @input float _paddingLeft {"label":"Left", "hint":"Left padding in cm."}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Alignment</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Default alignment for all items within their grid cells</span>"}
// @input string _justifyItems = "stretch" {"label":"Justify Items", "hint":"Default horizontal alignment for all items in their cells.", "widget":"combobox", "values":[{"label":"Start", "value":"start"}, {"label":"Center", "value":"center"}, {"label":"End", "value":"end"}, {"label":"Stretch", "value":"stretch"}]}
// @input string _alignItems = "stretch" {"label":"Align Items", "hint":"Default vertical alignment for all items in their cells.", "widget":"combobox", "values":[{"label":"Start", "value":"start"}, {"label":"Center", "value":"center"}, {"label":"End", "value":"end"}, {"label":"Stretch", "value":"stretch"}]}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Content Alignment</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Position of the grid content relative to the SceneObject center</span>"}
// @input string _horizontalAlignment = "center" {"label":"Horizontal", "hint":"Horizontal alignment of the grid content relative to the SceneObject center.", "widget":"combobox", "values":[{"label":"Left", "value":"left"}, {"label":"Center", "value":"center"}, {"label":"Right", "value":"right"}]}
// @input string _verticalAlignment = "center" {"label":"Vertical", "hint":"Vertical alignment of the grid content relative to the SceneObject center.", "widget":"combobox", "values":[{"label":"Top", "value":"top"}, {"label":"Center", "value":"center"}, {"label":"Bottom", "value":"bottom"}]}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Debug</span>"}
// @ui {"widget":"label", "label":"<span style=\"color: #94A3B8; font-size: 11px;\">Visual debugging tools for layout inspection</span>"}
// @input bool _debug {"label":"Debug Visualization", "hint":"Enable debug visualization (container and item bounds)."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/Layout2D/Grid/GridLayout");
Object.setPrototypeOf(script, Module.GridLayout.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
