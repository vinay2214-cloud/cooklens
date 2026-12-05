"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HighlightRenderer = void 0;
const Colors_1 = require("../../../../Themes/System-3.0/Colors");
const Assets_1 = require("../../../../Utility/Assets");
const TextManipulationUtils_1 = require("../../../../Utility/TextManipulationUtils");
const HIGHLIGHT_MATERIAL = requireAsset("../../../../../Materials/HighlightMat.mat");
// Constants
// Backmost of the text-manipulation visuals (see CaretRenderer for the ladder).
const HIGHLIGHT_Z_OFFSET = 0.005;
const EPSILON = 0.001;
/**
 * Handles text selection highlight visual rendering.
 * Supports multi-line selections via object pooling.
 */
class HighlightRenderer {
    constructor(textComponent, onCursorPositionsUpdated, color = Colors_1.HighlightDefaultColor) {
        this.textComponent = textComponent;
        this.highlightPool = [];
        this.rectsPool = [];
        this.activeRects = [];
        // Scratch for resolveCharRange, so a query allocates nothing.
        this._charRange = { start: 0, end: 0 };
        this.textScreenTransform = null;
        this.cursorPositions = null;
        this.highlightMaterial = HIGHLIGHT_MATERIAL.clone();
        this._highlightPosition = vec3.zero();
        this._highlightScale = vec3.one();
        this.unsubscribes = [];
        const textSceneObject = textComponent.getSceneObject();
        this.textScreenTransform = textSceneObject.getComponent("ScreenTransform");
        this._renderOrder = textComponent.getRenderOrder();
        this.highlightLayer = global.scene.createSceneObject("HighlightLayer");
        this.highlightLayer.layer = textSceneObject.layer;
        this.highlightLayer.setParent(textSceneObject);
        this.setColor(color);
        // Shared by every pooled quad: transparent chrome over the glyphs, so
        // depth-test but never depth-write (see CaretRenderer). HighlightMat.mat
        // already ships these flags; set here so the invariant does not depend on the asset.
        this.highlightMaterial.mainPass.depthTest = true;
        this.highlightMaterial.mainPass.depthWrite = false;
        this.unsubscribes.push(onCursorPositionsUpdated.add((cursorPositions) => {
            this.cursorPositions = cursorPositions;
        }));
    }
    get color() {
        return this.highlightMaterial.mainPass.baseColor;
    }
    set color(color) {
        if (color === undefined)
            return;
        this.setColor(color);
    }
    /** Keeps every pooled highlight in the text input's shared render-order band. */
    set renderOrder(renderOrder) {
        this._renderOrder = renderOrder;
        for (const highlight of this.highlightPool) {
            highlight.rmv.setRenderOrder(renderOrder);
        }
    }
    /**
     * Updates the highlight position and size based on selection range.
     * Handles multi-line selections by creating multiple highlight segments.
     *
     * @param startIndex - The start index of the selection
     * @param endIndex - The end index of the selection
     * @returns The rendered local-space bounds for each active highlight rectangle, or `null` when the Text
     * component's rate-limited geometry query was unavailable this frame. In that case the previously rendered
     * rectangles are left untouched and the caller should retry on a later frame.
     */
    updateHighlight(startIndex, endIndex) {
        if (startIndex === endIndex) {
            this.hide();
            return this.activeRects;
        }
        if (!this.cursorPositions || this.cursorPositions.length === 0) {
            this.hide();
            return this.activeRects;
        }
        const minIndex = Math.min(startIndex, endIndex);
        const maxIndex = Math.max(startIndex, endIndex);
        const maxCursorIndex = this.cursorPositions.length - 1;
        const validStart = Math.max(0, Math.min(minIndex, maxCursorIndex));
        const validEnd = Math.max(0, Math.min(maxIndex, maxCursorIndex));
        if (validStart >= validEnd) {
            this.hide();
            return this.activeRects;
        }
        // Calculate highlight rectangles
        const numRects = this.calculateSelectionRects(validStart, validEnd);
        if (numRects === null)
            return null;
        this.activeRects.length = 0;
        // Render rects
        for (let i = 0; i < numRects; i++) {
            const rect = this.rectsPool[i];
            const highlight = this.getHighlightFromPool(i);
            this.applyRectToTransform(rect, highlight.transform);
            this.activeRects.push(rect);
            if (!highlight.active) {
                highlight.sceneObject.enabled = true;
                highlight.rmv.enabled = true;
                highlight.active = true;
            }
        }
        // Disable unused rects
        for (let i = numRects; i < this.highlightPool.length; i++) {
            const unusedHighlight = this.highlightPool[i];
            if (!unusedHighlight.active)
                break;
            unusedHighlight.sceneObject.enabled = false;
            unusedHighlight.rmv.enabled = false;
            unusedHighlight.active = false;
        }
        return this.activeRects;
    }
    /**
     * Measures the first rendered rectangle of a cursor range without touching the rendered highlight.
     * Used to grow the caret into the word under it while a long press is held, so the caret lands on
     * the first rectangle {@link updateHighlight} will draw once the press fires.
     *
     * @param startIndex - The start cursor index of the range
     * @param endIndex - The end cursor index of the range
     * @param out - Receives the rect's local-space center and size
     * @returns `"measured"` when `out` was filled; `"retry"` when nothing could be read this frame and the
     * caller should ask again later; `"none"` when the host reported no visible rect, so the caller should
     * stop asking. See {@link MeasureRangeResult}.
     */
    measureRange(startIndex, endIndex, out) {
        if (!this.resolveCharRange(startIndex, endIndex, this._charRange))
            return "retry";
        const highlightRects = this.getHighlightRectsGuarded(this._charRange);
        if (highlightRects === null)
            return "retry";
        for (const highlightRect of highlightRects) {
            const size = highlightRect.getSize();
            if (size.x <= EPSILON || size.y <= EPSILON)
                continue;
            const center = highlightRect.getCenter();
            out.centerX = center.x - this.textOffsetX;
            out.centerY = center.y - this.textOffsetY;
            out.width = size.x;
            out.height = size.y;
            return "measured";
        }
        return "none";
    }
    /**
     * Calculates the geometric rectangles for the selection.
     * Uses the Text component's native highlight rects so each visual run is handled by Lens.
     *
     * @param start - The start index of the selection
     * @param end - The end index of the selection
     * @returns The number of active highlight rectangles, or `null` when `Text.getHighlightRects` was
     * rate-limited this frame and no geometry could be read
     */
    calculateSelectionRects(start, end) {
        if (!this.resolveCharRange(start, end, this._charRange))
            return 0;
        const highlightRects = this.getHighlightRectsGuarded(this._charRange);
        if (highlightRects === null)
            return null;
        let rectCount = 0;
        for (const highlightRect of highlightRects) {
            const size = highlightRect.getSize();
            if (size.x <= EPSILON || size.y <= EPSILON)
                continue;
            const center = highlightRect.getCenter();
            this.saveRectToPool(rectCount++, center.x - this.textOffsetX, center.y - this.textOffsetY, size.x, size.y);
        }
        return rectCount;
    }
    /**
     * Resolves a cursor range to the UTF-16 character range `Text.getHighlightRects` expects. Nothing is
     * queried here, so a `false` result costs nothing to retry.
     *
     * @param out - Receives the ordered character range
     * @returns `false` when the range cannot be resolved: no cursor positions yet, an index outside them,
     * or a collapsed range
     */
    resolveCharRange(startIndex, endIndex, out) {
        const text = this.textComponent.text;
        const cursorPositions = this.cursorPositions;
        if (!cursorPositions || cursorPositions.length === 0)
            return false;
        const startCharIndex = (0, TextManipulationUtils_1.getUtf16IndexFromCursorIndex)(startIndex, cursorPositions, text);
        const endCharIndex = (0, TextManipulationUtils_1.getUtf16IndexFromCursorIndex)(endIndex, cursorPositions, text);
        if (startCharIndex === undefined || endCharIndex === undefined)
            return false;
        const minCharIndex = Math.min(startCharIndex, endCharIndex);
        const maxCharIndex = Math.max(startCharIndex, endCharIndex);
        if (minCharIndex >= maxCharIndex)
            return false;
        out.start = minCharIndex;
        out.end = maxCharIndex;
        return true;
    }
    /**
     * Calls `Text.getHighlightRects` for a resolved character range. This is the only host call in the
     * renderer and it draws on the per-frame Text geometry budget, so callers query at most once per frame.
     *
     * @returns The native rects, or `null` when the call was rate-limited this frame
     */
    getHighlightRectsGuarded(range) {
        try {
            return this.textComponent.getHighlightRects(range.start, range.end);
        }
        catch {
            // getHighlightRects has a per-frame rate limit and throws when it is exceeded; an uncaught throw
            // here aborts the hosting Lens app. Callers keep their previous state and retry on a later frame.
            return null;
        }
    }
    saveRectToPool(index, centerX, centerY, width, height) {
        const leftX = centerX - width / 2;
        const rightX = centerX + width / 2;
        const handleAnchorY = centerY - height * TextManipulationUtils_1.LINE_CENTER_OFFSET_RATIO;
        const rect = this.rectsPool[index];
        if (!rect) {
            this.rectsPool[index] = { centerX, centerY, width, leftX, rightX, handleAnchorY, height };
        }
        else {
            rect.centerX = centerX;
            rect.centerY = centerY;
            rect.width = width;
            rect.leftX = leftX;
            rect.rightX = rightX;
            rect.handleAnchorY = handleAnchorY;
            rect.height = height;
        }
    }
    applyRectToTransform(rect, transform) {
        this._highlightPosition.x = rect.centerX;
        this._highlightPosition.y = rect.centerY;
        this._highlightPosition.z = HIGHLIGHT_Z_OFFSET;
        this._highlightScale.x = rect.width;
        this._highlightScale.y = rect.height;
        this._highlightScale.z = 1;
        transform.setLocalPosition(this._highlightPosition);
        transform.setLocalScale(this._highlightScale);
    }
    /**
     * Retrieves a highlight object from the pool, creating a new one if necessary.
     *
     * @param index - The index of the highlight to retrieve
     * @returns The pooled highlight object
     */
    getHighlightFromPool(index) {
        // Expand pool if needed
        while (this.highlightPool.length <= index) {
            const obj = global.scene.createSceneObject(`Highlight_${this.highlightPool.length}`);
            obj.layer = this.highlightLayer.layer;
            obj.setParent(this.highlightLayer);
            const rmv = obj.createComponent("RenderMeshVisual");
            rmv.mesh = Assets_1.UNIT_PLANE_MESH_ASSET;
            if (this.highlightMaterial) {
                rmv.mainMaterial = this.highlightMaterial;
            }
            rmv.setRenderOrder(this._renderOrder);
            obj.enabled = false;
            rmv.enabled = false;
            this.highlightPool.push({
                sceneObject: obj,
                transform: obj.getTransform(),
                rmv,
                active: false
            });
        }
        return this.highlightPool[index];
    }
    /**
     * Resets all highlight objects in the pool by disabling them.
     */
    resetPool() {
        for (const obj of this.highlightPool) {
            if (obj.active) {
                if (!isNull(obj.sceneObject)) {
                    obj.sceneObject.enabled = false;
                    obj.rmv.enabled = false;
                }
                obj.active = false;
            }
        }
    }
    /**
     * Hides the highlight.
     */
    hide() {
        this.activeRects.length = 0;
        this.resetPool();
    }
    /**
     * Destroys the highlight renderer and cleans up resources.
     */
    destroy() {
        this.unsubscribes.forEach((unsub) => unsub());
        this.unsubscribes = [];
        this.hide();
        if (!isNull(this.highlightLayer)) {
            this.highlightLayer.destroy();
        }
        this.highlightPool = [];
    }
    get textOffsetX() {
        const offsets = this.textScreenTransform?.offsets;
        if (!offsets)
            return 0;
        return (offsets.left + offsets.right) / 2;
    }
    get textOffsetY() {
        const offsets = this.textScreenTransform?.offsets;
        if (!offsets)
            return 0;
        return (offsets.top + offsets.bottom) / 2;
    }
    setColor(color) {
        this.highlightMaterial.mainPass.baseColor = color;
    }
}
exports.HighlightRenderer = HighlightRenderer;
//# sourceMappingURL=HighlightRenderer.js.map