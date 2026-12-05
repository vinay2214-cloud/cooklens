"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CursorMode = void 0;
exports.isCursorMode = isCursorMode;
/**
 * The rendering mode of an {@link InteractorCursor}. Auto / Disabled / Custom
 * render the pointer family; Translate / ScaleTopLeft / ScaleTopRight render
 * the manipulation family.
 *
 * Lives in its own module (rather than InteractorCursor.ts, which re-exports it
 * for API compatibility) so that CursorVisual can consume it at module scope
 * without an InteractorCursor / CursorVisual import cycle — mid-cycle, the
 * enum would be undefined while the importing module evaluates.
 */
var CursorMode;
(function (CursorMode) {
    CursorMode["Auto"] = "Auto";
    CursorMode["Translate"] = "Translate";
    CursorMode["ScaleTopLeft"] = "ScaleTopLeft";
    CursorMode["ScaleTopRight"] = "ScaleTopRight";
    CursorMode["Disabled"] = "Disabled";
    CursorMode["Custom"] = "Custom";
})(CursorMode || (exports.CursorMode = CursorMode = {}));
/** Runtime guard for values crossing JavaScript or serialized API boundaries. */
function isCursorMode(value) {
    switch (value) {
        case CursorMode.Auto:
        case CursorMode.Translate:
        case CursorMode.ScaleTopLeft:
        case CursorMode.ScaleTopRight:
        case CursorMode.Disabled:
        case CursorMode.Custom:
            return true;
        default:
            return false;
    }
}
//# sourceMappingURL=CursorMode.js.map