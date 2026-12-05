// @component
if (script.onAwake) {
    script.onAwake();
    return;
}
// @input bool _playAudioOnTriggerStart {"hint":"Controls whether sound feedback plays when a user starts interacting with this Interactable."}
// @input Asset.AudioTrackAsset _triggerStartAudioTrack {"hint":"The sound that plays when interaction with this Interactable begins.", "showIf":"_playAudioOnTriggerStart", "showIfValue":true}
// @input bool _playAudioOnTriggerEnd = true {"hint":"Controls whether sound feedback plays when a user stops interacting with this Interactable."}
// @input Asset.AudioTrackAsset _triggerEndAudioTrack {"hint":"The sound that plays when interaction with this Interactable ends.", "showIf":"_playAudioOnTriggerEnd", "showIfValue":true}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../../../Modules/Src/Packages/InteractionKit.lspkg/Components/Helpers/InteractableAudioFeedback");
Object.setPrototypeOf(script, Module.InteractableAudioFeedback.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    if (script.onAwake) {
       script.onAwake();
    }
});
