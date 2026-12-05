"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolbarFramePositioner = void 0;
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
class ToolbarFramePositioner {
    constructor(frame, config, calculateToolbarSize) {
        this.frame = frame;
        this.config = config;
        this.calculateToolbarSize = calculateToolbarSize;
    }
    updateToolbarLocalPositionRelativeToFrame(transform) {
        const position = this.config.framePosition ?? ToolbarSchema_1.ToolbarFramePositionEnum.BOTTOM;
        const gap = this.config.frameGap ?? 1;
        const toolbarSize = this.calculateToolbarSize();
        const toolbarZ = 1;
        let localPosition;
        if (this.config.isToolbarInsideFrame) {
            const inner = this.frame.innerSize;
            switch (position) {
                case ToolbarSchema_1.ToolbarFramePositionEnum.BOTTOM:
                    localPosition = new vec3(0, -0.5 * inner.y + gap + 0.5 * toolbarSize.y, toolbarZ);
                    break;
                case ToolbarSchema_1.ToolbarFramePositionEnum.TOP:
                    localPosition = new vec3(0, 0.5 * inner.y - gap - 0.5 * toolbarSize.y, toolbarZ);
                    break;
                case ToolbarSchema_1.ToolbarFramePositionEnum.LEFT:
                    localPosition = new vec3(-0.5 * inner.x + gap + 0.5 * toolbarSize.x, 0, toolbarZ);
                    break;
                case ToolbarSchema_1.ToolbarFramePositionEnum.RIGHT:
                    localPosition = new vec3(0.5 * inner.x - gap - 0.5 * toolbarSize.x, 0, toolbarZ);
                    break;
                default:
                    localPosition = new vec3(0, -0.5 * inner.y + gap + 0.5 * toolbarSize.y, toolbarZ);
            }
        }
        else {
            const inner = this.frame.innerSize;
            const margin = this.frame.margin;
            switch (position) {
                case ToolbarSchema_1.ToolbarFramePositionEnum.BOTTOM: {
                    const offset = 0.5 * inner.y + margin + gap + 0.5 * toolbarSize.y;
                    localPosition = new vec3(0, -offset, toolbarZ);
                    break;
                }
                case ToolbarSchema_1.ToolbarFramePositionEnum.TOP: {
                    const offset = 0.5 * inner.y + margin + gap + 0.5 * toolbarSize.y;
                    localPosition = new vec3(0, offset, toolbarZ);
                    break;
                }
                case ToolbarSchema_1.ToolbarFramePositionEnum.LEFT: {
                    const offset = 0.5 * inner.x + margin + gap + 0.5 * toolbarSize.x;
                    localPosition = new vec3(-offset, 0, toolbarZ);
                    break;
                }
                case ToolbarSchema_1.ToolbarFramePositionEnum.RIGHT: {
                    const offset = 0.5 * inner.x + margin + gap + 0.5 * toolbarSize.x;
                    localPosition = new vec3(offset, 0, toolbarZ);
                    break;
                }
                default: {
                    const offset = 0.5 * inner.y + margin + gap + 0.5 * toolbarSize.y;
                    localPosition = new vec3(0, -offset, toolbarZ);
                    break;
                }
            }
        }
        transform.setLocalPosition(localPosition);
    }
}
exports.ToolbarFramePositioner = ToolbarFramePositioner;
//# sourceMappingURL=ToolbarFramePositioner.js.map