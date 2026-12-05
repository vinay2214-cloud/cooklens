"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolbarFactory = void 0;
const SceneUtilities_1 = require("../../../Utility/SceneUtilities");
const ToolbarButton_1 = require("../Items/ToolbarButton");
const ToolbarCustomItem_1 = require("../Items/ToolbarCustomItem");
const ToolbarSeparator_1 = require("../Items/ToolbarSeparator");
const ToolbarSlider_1 = require("../Items/ToolbarSlider");
const ToolbarTextField_1 = require("../Items/ToolbarTextField");
const ToolbarToggle_1 = require("../Items/ToolbarToggle");
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
// Local-Z of the Content child so canonical items sit ahead of the toolbar
// background plate. The flow layout writes the child's local x/y and preserves
// z, so this offset survives every layout pass (mirrors the legacy anchor
// ITEM_Z_OFFSET, which now lives on the Content child). Under the toolbar's
// Hierarchy Canvas tree order already draws items after the plate; this step
// (>= Z_LAYER_STEP) is what keeps a depth-tested item from being rejected
// against the plate, and what keeps the no-Canvas fallback correct by distance.
const CONTENT_Z_OFFSET = 0.1;
// Item types whose canonical component is an Element and therefore owns its own
// size through the Content-child ElementHandler. Separator (RoundedRectangleVisual)
// and Custom (consumer object, never scaled) keep no Content-child Element.
const CANONICAL_CONTENT_TYPES = new Set([
    ToolbarSchema_1.ToolbarItemType.BUTTON,
    ToolbarSchema_1.ToolbarItemType.TEXTFIELD,
    ToolbarSchema_1.ToolbarItemType.SLIDER,
    ToolbarSchema_1.ToolbarItemType.TOGGLE
]);
class ToolbarFactory {
    constructor(input) {
        this.createdItems = new Map();
        this.root = input.root;
        this.baseRenderOrder = input.baseRenderOrder ?? (() => 0);
    }
    createItem(config) {
        (0, ToolbarSchema_1.validateItemConfig)(config);
        const id = config.id;
        if (this.createdItems.has(id)) {
            throw new Error(`Toolbar item with id '${id}' already exists`);
        }
        // A created SceneObject lands on the default layer regardless of parent;
        // copy the toolbar's so the item renders with the bar.
        const itemObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)(`ToolbarItem_${id}`, this.root);
        let item;
        try {
            item = this.buildItem(itemObject, config);
        }
        catch (error) {
            // createdItems doesn't hold the object yet, so reset() would never reach it
            // and it would stay under the bar. Anything the item already adopted (a
            // custom item's object) is destroyed with it.
            itemObject.destroy();
            throw error;
        }
        this.createdItems.set(id, item);
        if (config.onCreated) {
            config.onCreated(item);
        }
        return item;
    }
    getItem(id) {
        return this.createdItems.get(id);
    }
    hasItem(id) {
        return this.createdItems.has(id);
    }
    destroyItem(id) {
        const item = this.createdItems.get(id);
        if (!item) {
            return false;
        }
        item.sceneObject.destroy();
        this.createdItems.delete(id);
        return true;
    }
    reset() {
        this.createdItems.forEach((item) => {
            item.sceneObject.destroy();
        });
        this.createdItems.clear();
    }
    getAllItems() {
        return Array.from(this.createdItems.values());
    }
    getItemsMap() {
        return this.createdItems;
    }
    buildItem(itemObject, config) {
        let item;
        switch (config.type) {
            case ToolbarSchema_1.ToolbarItemType.BUTTON:
                item = itemObject.createComponent(ToolbarButton_1.ToolbarButton.getTypeName());
                break;
            case ToolbarSchema_1.ToolbarItemType.SEPARATOR:
                item = itemObject.createComponent(ToolbarSeparator_1.ToolbarSeparator.getTypeName());
                break;
            case ToolbarSchema_1.ToolbarItemType.TEXTFIELD:
                item = itemObject.createComponent(ToolbarTextField_1.ToolbarTextField.getTypeName());
                break;
            case ToolbarSchema_1.ToolbarItemType.SLIDER:
                item = itemObject.createComponent(ToolbarSlider_1.ToolbarSlider.getTypeName());
                break;
            case ToolbarSchema_1.ToolbarItemType.TOGGLE:
                item = itemObject.createComponent(ToolbarToggle_1.ToolbarToggle.getTypeName());
                break;
            case ToolbarSchema_1.ToolbarItemType.CUSTOM:
                item = itemObject.createComponent(ToolbarCustomItem_1.ToolbarCustomItem.getTypeName());
                break;
            default:
                throw new Error(`Unknown toolbar item type: ${config.type}`);
        }
        // Canonical items host their Element on a Content child so its own
        // ElementHandler owns size/apply; the anchor stays pinned at origin. Created
        // before initializeWithConfig so the wrapper builds its component on it.
        if (CANONICAL_CONTENT_TYPES.has(config.type)) {
            const contentObject = (0, SceneUtilities_1.createChildSceneObjectWithParentLayer)("Content", itemObject);
            contentObject.getTransform().setLocalPosition(new vec3(0, 0, CONTENT_Z_OFFSET));
            item.setContentObject(contentObject);
        }
        // The flat base order lands before the wrapper builds its component, so the
        // component and its companions are created at that order (invariant 4).
        item.setBaseRenderOrder(this.baseRenderOrder());
        item.initializeWithConfig(config);
        return item;
    }
}
exports.ToolbarFactory = ToolbarFactory;
//# sourceMappingURL=ToolbarFactory.js.map