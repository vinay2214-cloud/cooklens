"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAxisInfo = getAxisInfo;
exports.getAxisSize = getAxisSize;
exports.clampSizeWithConstraints = clampSizeWithConstraints;
function getAxisInfo(direction) {
    const isHorizontal = direction === "horizontal";
    return {
        primary: isHorizontal ? "x" : "y",
        cross: isHorizontal ? "y" : "x",
        isHorizontal
    };
}
function getAxisSize(size, axis) {
    return axis === "x" ? size.x : size.y;
}
function clampSizeWithConstraints(size, minSize, maxSize) {
    const minX = minSize?.x ?? 0;
    const minY = minSize?.y ?? 0;
    const maxX = maxSize?.x ?? Number.MAX_VALUE;
    const maxY = maxSize?.y ?? Number.MAX_VALUE;
    return new vec2(MathUtils.clamp(size.x, minX, maxX), MathUtils.clamp(size.y, minY, maxY));
}
//# sourceMappingURL=ToolbarLayoutTypes.js.map