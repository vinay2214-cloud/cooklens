"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectCursorPresentation = selectCursorPresentation;
exports.cursorHandForInput = cursorHandForInput;
exports.containsHandInput = containsHandInput;
const Interactor_1 = require("../../../Core/Interactor/Interactor");
/**
 * Selects the only cursor implementation an interactor may construct. Module presentation is
 * reserved for SpecsInteractionModule-backed hands; legacy hands, Preview, and non-hand inputs
 * render locally.
 *
 * @internal
 */
function selectCursorPresentation(profile, hand) {
    return profile.kind === "specs" && hand !== null ? "module-hand" : "local";
}
/**
 * Returns a module-addressable hand only for an unambiguous, exact hand input type.
 * @internal
 */
function cursorHandForInput(inputType) {
    switch (inputType) {
        case Interactor_1.InteractorInputType.LeftHand:
            return "left";
        case Interactor_1.InteractorInputType.RightHand:
            return "right";
        default:
            return null;
    }
}
/**
 * Whether an input mask contains either hand, including ambiguous or combined masks.
 * @internal
 */
function containsHandInput(inputType) {
    return (inputType & Interactor_1.InteractorInputType.BothHands) !== 0;
}
//# sourceMappingURL=CursorPresentationStrategy.js.map