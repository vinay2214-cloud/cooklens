// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input string _themeOverride = "Inherited" {"label":"Theme", "hint":"The theme used to style this tooltip. <code>Inherited</code> defers to the active global theme configured on a <code>ThemeManager</code> in the scene.", "widget":"combobox", "values":[{"label":"Inherited", "value":"Inherited"}, {"label":"System 3.0", "value":"System3"}]}
// @input int _renderOrder = 1000
// @input string _tip = "Helpful Hint" {"hint":"Tooltip body.", "widget":"text_area"}
// @input float _fadeInDelayMs = 50 {"label":"Fade-In Delay (ms)", "hint":"Milliseconds to wait before the fade-in animation starts."}
// @input float _fadeOutDelayMs {"label":"Fade-Out Delay (ms)", "hint":"Milliseconds to wait before the fade-out animation starts."}
// @input bool _tailEnabled {"label":"Tail", "hint":"Render a triangular connector hanging off one edge of the tooltip backing."}
// @input vec2 _tailSize = "{1.0,0.6}" {"label":"Tail Size", "hint":"Base width and apex-depth of the tail, in local-space centimeters.", "showIf":"_tailEnabled", "showIfValue":true}
// @input string _tailDirection {"label":"Tail Direction", "hint":"Which edge of the tooltip backing the tail hangs off.", "widget":"combobox", "values":[{"label":"Down", "value":"Down"}, {"label":"Up", "value":"Up"}, {"label":"Left", "value":"Left"}, {"label":"Right", "value":"Right"}], "showIf":"_tailEnabled", "showIfValue":true}
// @input float _tailOffsetAlongEdge = "0" {"label":"Tail Offset", "hint":"Shifts the tail along the edge it's anchored to (centimeters). Positive moves toward +X for top/bottom edges, +Y for left/right edges.", "showIf":"_tailEnabled", "showIfValue":true}
// @input bool _useIcon {"label":"Use Icon", "hint":"Display an icon alongside the tooltip text."}
// @input Asset.Texture _iconTexture {"label":"Icon", "hint":"Texture to display as the tooltip icon.", "showIf":"_useIcon", "showIfValue":true}
// @input float _iconSize = "1.0" {"label":"Icon Size", "hint":"Width and height of the icon in local-space centimeters.", "showIf":"_useIcon", "showIfValue":true}
// @input float _iconGap = "0.5" {"label":"Icon Gap", "hint":"Gap between the icon and the text in local-space centimeters.", "showIf":"_useIcon", "showIfValue":true}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Tooltip");
Object.setPrototypeOf(script, Module.Tooltip.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
