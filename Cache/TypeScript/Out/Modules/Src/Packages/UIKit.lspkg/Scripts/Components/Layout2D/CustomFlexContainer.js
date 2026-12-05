"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomFlexContainer = void 0;
/**
 * Base class for custom components that want to participate in Layout2D as a
 * single measurable/appliable item without exposing their internal structure.
 *
 * Use this when you're building a *composite widget* — a thing that has its
 * own internal layout but participates in a parent flex/grid as one atomic
 * item with its own size contract. Examples: a labeled slider, a search
 * field with icon + input + clear button, a tab strip with custom underline.
 */
class CustomFlexContainer extends BaseScriptComponent {
    constructor() {
        super();
    }
    __initialize() {
        super.__initialize();
    }
}
exports.CustomFlexContainer = CustomFlexContainer;
//# sourceMappingURL=CustomFlexContainer.js.map