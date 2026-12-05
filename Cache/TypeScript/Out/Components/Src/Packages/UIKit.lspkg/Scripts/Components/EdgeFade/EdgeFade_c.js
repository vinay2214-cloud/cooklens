// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input bool _fadeLeft {"label":"Fade Left"}
// @input bool _fadeRight = true {"label":"Fade Right"}
// @input bool _fadeTop {"label":"Fade Top"}
// @input bool _fadeBottom {"label":"Fade Bottom"}
// @input vec4 _fadeColor {"label":"Fade Color", "hint":"The color each enabled edge fades to (usually the list-item background).", "widget":"color"}
// @input bool _matchElementColor {"label":"Match Element Color", "hint":"Track the nearest ancestor element's live background color (e.g. the list-item button) instead of the static Fade Color, following hover/press states and their animations. Solid-color styles only."}
// @input float _fadeDistance = 2 {"label":"Fade Distance (cm)", "hint":"How far the ramp extends in from each enabled edge, in centimeters."}
// @input float _cornerRadius {"label":"Corner Radius (cm)", "hint":"Match the content's corner radius so the fade respects rounded corners. Clamped to the fade strip's half-extent — radii larger than the fade distance can't be represented by the strip."}
// @input bool _inheritRenderOrder = true {"label":"Inherit Render Order", "hint":"Use the host content's render order (hierarchy sort then draws the fade above it)."}
// @input float _renderOrder {"label":"Render Order", "showIf":"_inheritRenderOrder", "showIfValue":false}
// @input vec2 _sizeOverride = {0,0} {"label":"Size Override", "hint":"Width/height in cm, used only when there is no sibling FlexItem to size to."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../../Modules/Src/Packages/UIKit.lspkg/Scripts/Components/EdgeFade/EdgeFade");
Object.setPrototypeOf(script, Module.EdgeFade.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
