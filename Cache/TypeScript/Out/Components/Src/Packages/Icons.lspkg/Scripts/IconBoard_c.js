// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input float overallScale = 1 {"label":"Overall Scale", "hint":"Uniform scale of the entire board."}
// @input float iconScale = 1 {"label":"Icon Scale", "hint":"Size of each icon relative to its grid cell. 1 = fills 60% of the cell."}
// @input float iconColumns = 10 {"label":"Grid Per Group (columns)", "hint":"Columns inside one directory panel. Rows are added as needed."}
// @input float groupColumns = 2 {"label":"Grid Overall (columns)", "hint":"Columns of directory panels. Rows are added as needed."}
// @input float cellSize = 4 {"label":"Cell Size (cm)", "hint":"Grid pitch — the spacing between icon centres."}
// @input float groupGap = 6 {"label":"Group Gap (cm)", "hint":"Gap between directory panels."}
// @input float panelPadding = 2 {"label":"Panel Padding (cm)", "hint":"Inset between a panel edge and its icon grid."}
// @input float titleTextHeight = 2.6 {"label":"Group Title Height (cm)"}
// @input float nameTextHeight = 0.6 {"label":"Icon Name Height (cm)", "hint":"Long names shrink to stay inside their cell."}
// @input bool showIconNames = true {"label":"Show Icon Names"}
// @input bool showPanels = true {"label":"Show Group Panels"}
// @input Asset.Material iconMaterial {"hint":"Image material for the icon mesh — \"Icon Mat\". Cloned once; its baseTex is pointed at the atlas."}
// @input Asset.Material panelMaterial {"hint":"Image material for the panel backgrounds — \"Panel Mat\". Cloned once; its baseTex is neutralised so panels render as flat baseColor."}
// @input Asset.Texture atlas {"hint":"The synced icon atlas — IconAtlas/icon-atlas.png. Its frame layout is described by the generated Scripts/IconFrames.ts."}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../Modules/Src/Packages/Icons.lspkg/Scripts/IconBoard");
Object.setPrototypeOf(script, Module.IconBoard.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script["iconMaterial"] == undefined) { throw new Error("Input iconMaterial was not provided for the object " + script.getSceneObject().name); }
    if (script["atlas"] == undefined) { throw new Error("Input atlas was not provided for the object " + script.getSceneObject().name); }
    if (script.onAwake) {
       script.onAwake();
    }
});
