"use strict";
// ═══════════════════════════════════════════════════════════════════════════
// LayoutTypes.ts — Shared vocabulary for the Layout2D system.
// Zero Lens Studio imports. Used by both Flex and Grid orchestrators.
// ═══════════════════════════════════════════════════════════════════════════
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentVerticalAlignment = exports.ContentHorizontalAlignment = exports.FIT_CONTENT_RETRY_FRAMES = void 0;
// ─── Content Alignment (shared by Flex and Grid orchestrators) ──────────
/** Horizontal alignment of layout content relative to the SceneObject origin. */
/**
 * Fit-content retry budget: how many LateUpdate frames, after the frame on
 * which a pass first came back pending, a container keeps re-running layout
 * waiting for a rate-limited `measureHeightForWidth` answer. Counted on
 * distinct frames — nested probes and `forceLayout()` inside one frame spend
 * one opportunity. On exhaustion the container memoizes the result it has
 * (measured heights where available, intrinsic fallback where not) and goes
 * idle until the next external `markDirty()`.
 *
 * A starting policy: a fresh wrapped Text needs three host measurements and
 * the host allows roughly one per frame, so ordinary content settles in two
 * to three frames. Not an inspector setting; revisit if a consumer shows a
 * real need.
 */
exports.FIT_CONTENT_RETRY_FRAMES = 8;
var ContentHorizontalAlignment;
(function (ContentHorizontalAlignment) {
    ContentHorizontalAlignment["Left"] = "left";
    ContentHorizontalAlignment["Center"] = "center";
    ContentHorizontalAlignment["Right"] = "right";
})(ContentHorizontalAlignment || (exports.ContentHorizontalAlignment = ContentHorizontalAlignment = {}));
/** Vertical alignment of layout content relative to the SceneObject origin. */
var ContentVerticalAlignment;
(function (ContentVerticalAlignment) {
    ContentVerticalAlignment["Top"] = "top";
    ContentVerticalAlignment["Center"] = "center";
    ContentVerticalAlignment["Bottom"] = "bottom";
})(ContentVerticalAlignment || (exports.ContentVerticalAlignment = ContentVerticalAlignment = {}));
//# sourceMappingURL=LayoutTypes.js.map