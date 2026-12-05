"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolbarSizeCalculator = void 0;
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
class ToolbarSizeCalculator {
    constructor(config, defaultSize, fitToFrame, frameSizeScaleX, frameSizeScaleY, frame) {
        this.config = config;
        this.defaultSize = defaultSize;
        this.fitToFrame = fitToFrame;
        this.frameSizeScaleX = frameSizeScaleX;
        this.frameSizeScaleY = frameSizeScaleY;
        this.frame = frame;
    }
    calculateToolbarSize() {
        if (!this.fitToFrame || !this.frame) {
            const size = this.config.size ?? this.defaultSize;
            return size;
        }
        const referenceSize = this.config.isToolbarInsideFrame
            ? this.frame.innerSize
            : new vec2(this.frame.innerSize.x + this.frame.margin * 2, this.frame.innerSize.y + this.frame.margin * 2);
        let size;
        if (this.config.direction === ToolbarSchema_1.ToolbarDirections.HORIZONTAL) {
            size = new vec2(referenceSize.x * this.frameSizeScaleX, this.defaultSize.y);
        }
        else {
            size = new vec2(this.defaultSize.x, referenceSize.y * this.frameSizeScaleY);
        }
        return size;
    }
    calculateAvailableContentSpace() {
        const toolbarSize = this.calculateToolbarSize();
        const padding = (0, ToolbarSchema_1.mergePadding)(this.config.padding);
        const contentWidth = toolbarSize.x - padding.left - padding.right;
        const contentHeight = toolbarSize.y - padding.top - padding.bottom;
        return new vec2(Math.max(0, contentWidth), Math.max(0, contentHeight));
    }
}
exports.ToolbarSizeCalculator = ToolbarSizeCalculator;
//# sourceMappingURL=ToolbarSizeCalculator.js.map