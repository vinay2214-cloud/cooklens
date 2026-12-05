"use strict";
// ═══════════════════════════════════════════════════════════════════════════
// GridTypes.ts — Grid-specific vocabulary. Zero Lens Studio imports.
// Defines track definitions, placement, alignment, and I/O interfaces
// for the pure CSS Grid engine.
// ═══════════════════════════════════════════════════════════════════════════
Object.defineProperty(exports, "__esModule", { value: true });
exports.GridAlign = exports.GridAutoFlow = exports.GridTrackUnit = void 0;
// ─── Track Definition ───────────────────────────────────────────────────
/** Unit type for a grid track definition. */
var GridTrackUnit;
(function (GridTrackUnit) {
    /** Fixed size in centimeters. */
    GridTrackUnit["Cm"] = "cm";
    /** Fractional unit — distributes remaining space proportionally. */
    GridTrackUnit["Fr"] = "fr";
    /**
     * Auto-sized from items' preferred (intrinsic) sizes.
     * The track grows to fit the widest preferred item.
     */
    GridTrackUnit["Auto"] = "auto";
    /**
     * Sized to the largest min-content of the items in the track.
     * For text items this is the widest unbreakable run (per CSS Sizing 3 §5.1);
     * for rigid content it degenerates to the preferred size.
     */
    GridTrackUnit["MinContent"] = "min-content";
    /**
     * Sized to the largest max-content of the items in the track.
     * For text items this is the no-wrap width; for unbounded content
     * (`contentMax = Infinity`) it falls back to preferred.
     */
    GridTrackUnit["MaxContent"] = "max-content";
    /** Range with explicit min and max (e.g. `minmax(2cm, 1fr)`, `minmax(min-content, 1fr)`). */
    GridTrackUnit["MinMax"] = "minmax";
})(GridTrackUnit || (exports.GridTrackUnit = GridTrackUnit = {}));
// ─── Auto-flow ──────────────────────────────────────────────────────────
/** Controls how auto-placed items fill the grid. Maps to CSS `grid-auto-flow`. */
var GridAutoFlow;
(function (GridAutoFlow) {
    /** Fill rows left-to-right, then move to the next row. */
    GridAutoFlow["Row"] = "row";
    /** Fill columns top-to-bottom, then move to the next column. */
    GridAutoFlow["Column"] = "column";
    /** Row flow with dense packing (fills earlier gaps). */
    GridAutoFlow["RowDense"] = "rowDense";
    /** Column flow with dense packing (fills earlier gaps). */
    GridAutoFlow["ColumnDense"] = "columnDense";
})(GridAutoFlow || (exports.GridAutoFlow = GridAutoFlow = {}));
// ─── Item Alignment ─────────────────────────────────────────────────────
/** Alignment for a grid item within its cell. Maps to CSS `justify-self` / `align-self`. */
var GridAlign;
(function (GridAlign) {
    /** Inherit alignment from the container's `justifyItems` / `alignItems`. */
    GridAlign["Auto"] = "auto";
    /** Align to the start of the cell. */
    GridAlign["Start"] = "start";
    /** Center within the cell. */
    GridAlign["Center"] = "center";
    /** Align to the end of the cell. */
    GridAlign["End"] = "end";
    /** Stretch to fill the entire cell. */
    GridAlign["Stretch"] = "stretch";
})(GridAlign || (exports.GridAlign = GridAlign = {}));
//# sourceMappingURL=GridTypes.js.map