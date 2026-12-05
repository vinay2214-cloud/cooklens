"use strict";
// ═══════════════════════════════════════════════════════════════════════════
// FlexTypes.ts — Pure enums + data interfaces. Zero imports.
// Shared vocabulary for the standalone 2D Flex layout module.
// ═══════════════════════════════════════════════════════════════════════════
Object.defineProperty(exports, "__esModule", { value: true });
exports.FLEX_BASIS_MAX_CONTENT = exports.FLEX_BASIS_MIN_CONTENT = exports.FLEX_BASIS_AUTO = exports.FlexAlignContent = exports.FlexAlignSelf = exports.FlexAlign = exports.FlexJustify = exports.FlexWrap = exports.FlexDirection = exports.FlexContentVerticalAlignment = exports.FlexContentHorizontalAlignment = void 0;
// Re-export shared types under flex-specific aliases for convenience
var LayoutTypes_1 = require("../LayoutTypes");
Object.defineProperty(exports, "FlexContentHorizontalAlignment", { enumerable: true, get: function () { return LayoutTypes_1.ContentHorizontalAlignment; } });
Object.defineProperty(exports, "FlexContentVerticalAlignment", { enumerable: true, get: function () { return LayoutTypes_1.ContentVerticalAlignment; } });
// ─── Enums ───────────────────────────────────────────────────────────────
// CSS spells these values `flex-start` / `flex-end`, and every other flexbox port
// (React Native, Yoga, Unity UI Toolkit) exposes them as FlexStart / FlexEnd. The
// short `Start` / `End` members are canonical in UIKit; the `Flex*` members are
// accepted aliases with identical string values, so code written against the CSS
// names compiles and lays out identically. UIKit source should keep using the
// short names; `switch` cases on `Start` / `End` already match the aliases.
// The duplicate values are deliberate, so the lint rule is off for this section.
/* eslint-disable @typescript-eslint/no-duplicate-enum-values */
/** Main axis direction for flex layout. Maps to CSS `flex-direction`. */
var FlexDirection;
(function (FlexDirection) {
    /** Items flow left-to-right (default). */
    FlexDirection["Row"] = "row";
    /** Items flow right-to-left. */
    FlexDirection["RowReverse"] = "rowReverse";
    /** Items flow top-to-bottom. */
    FlexDirection["Column"] = "column";
    /** Items flow bottom-to-top. */
    FlexDirection["ColumnReverse"] = "columnReverse";
})(FlexDirection || (exports.FlexDirection = FlexDirection = {}));
/** Controls whether flex items wrap onto multiple lines. Maps to CSS `flex-wrap`. */
var FlexWrap;
(function (FlexWrap) {
    /** All items stay on a single line (may overflow). */
    FlexWrap["NoWrap"] = "nowrap";
    /** Items wrap onto additional lines as needed. */
    FlexWrap["Wrap"] = "wrap";
    /** Items wrap, but new lines are added above/before instead of below/after. */
    FlexWrap["WrapReverse"] = "wrapReverse";
})(FlexWrap || (exports.FlexWrap = FlexWrap = {}));
/** Distribution of items along the main axis. Maps to CSS `justify-content`. */
var FlexJustify;
(function (FlexJustify) {
    /** Items packed toward the start. */
    FlexJustify["Start"] = "start";
    /** Alias of `Start` (CSS `flex-start`). Items packed toward the start. */
    FlexJustify["FlexStart"] = "start";
    /** Items centered along the main axis. */
    FlexJustify["Center"] = "center";
    /** Items packed toward the end. */
    FlexJustify["End"] = "end";
    /** Alias of `End` (CSS `flex-end`). Items packed toward the end. */
    FlexJustify["FlexEnd"] = "end";
    /** Equal space between items, no space at edges. */
    FlexJustify["SpaceBetween"] = "spaceBetween";
    /** Equal space around each item (half-size spaces at edges). */
    FlexJustify["SpaceAround"] = "spaceAround";
    /** Equal space between and around items. */
    FlexJustify["SpaceEvenly"] = "spaceEvenly";
})(FlexJustify || (exports.FlexJustify = FlexJustify = {}));
/** Cross-axis alignment for all items in a container. Maps to CSS `align-items`. */
var FlexAlign;
(function (FlexAlign) {
    /** Items aligned to the cross-axis start. */
    FlexAlign["Start"] = "start";
    /** Alias of `Start` (CSS `flex-start`). Items aligned to the cross-axis start. */
    FlexAlign["FlexStart"] = "start";
    /** Items centered on the cross axis. */
    FlexAlign["Center"] = "center";
    /** Items aligned to the cross-axis end. */
    FlexAlign["End"] = "end";
    /** Alias of `End` (CSS `flex-end`). Items aligned to the cross-axis end. */
    FlexAlign["FlexEnd"] = "end";
    /** Items stretched to fill the cross-axis extent. */
    FlexAlign["Stretch"] = "stretch";
})(FlexAlign || (exports.FlexAlign = FlexAlign = {}));
/** Per-item cross-axis alignment override. Maps to CSS `align-self`. */
var FlexAlignSelf;
(function (FlexAlignSelf) {
    /** Inherit alignment from the container's `alignItems`. */
    FlexAlignSelf["Auto"] = "auto";
    /** Align to the cross-axis start. */
    FlexAlignSelf["Start"] = "start";
    /** Alias of `Start` (CSS `flex-start`). Align to the cross-axis start. */
    FlexAlignSelf["FlexStart"] = "start";
    /** Center on the cross axis. */
    FlexAlignSelf["Center"] = "center";
    /** Align to the cross-axis end. */
    FlexAlignSelf["End"] = "end";
    /** Alias of `End` (CSS `flex-end`). Align to the cross-axis end. */
    FlexAlignSelf["FlexEnd"] = "end";
    /** Stretch to fill the cross-axis extent. */
    FlexAlignSelf["Stretch"] = "stretch";
})(FlexAlignSelf || (exports.FlexAlignSelf = FlexAlignSelf = {}));
/** Distribution of wrapped lines along the cross axis. Maps to CSS `align-content`. */
var FlexAlignContent;
(function (FlexAlignContent) {
    /** Lines packed toward the start. */
    FlexAlignContent["Start"] = "start";
    /** Alias of `Start` (CSS `flex-start`). Lines packed toward the start. */
    FlexAlignContent["FlexStart"] = "start";
    /** Lines centered on the cross axis. */
    FlexAlignContent["Center"] = "center";
    /** Lines packed toward the end. */
    FlexAlignContent["End"] = "end";
    /** Alias of `End` (CSS `flex-end`). Lines packed toward the end. */
    FlexAlignContent["FlexEnd"] = "end";
    /** Equal space between lines, no space at edges. */
    FlexAlignContent["SpaceBetween"] = "spaceBetween";
    /** Equal space around each line. */
    FlexAlignContent["SpaceAround"] = "spaceAround";
    /** Equal space between and around lines. */
    FlexAlignContent["SpaceEvenly"] = "spaceEvenly";
    /** Lines stretched to fill remaining cross-axis space. */
    FlexAlignContent["Stretch"] = "stretch";
})(FlexAlignContent || (exports.FlexAlignContent = FlexAlignContent = {}));
/* eslint-enable @typescript-eslint/no-duplicate-enum-values */
// ─── Data Interfaces ─────────────────────────────────────────────────────
/**
 * Engine-side flexBasis sentinels.
 *
 * The public `FlexItem.flexBasis` setter accepts a tagged union
 * (`number | "auto" | "min-content" | "max-content"`) and normalizes it
 * to one of these values before reaching the pure engine.
 */
exports.FLEX_BASIS_AUTO = -1;
exports.FLEX_BASIS_MIN_CONTENT = -2;
exports.FLEX_BASIS_MAX_CONTENT = -3;
//# sourceMappingURL=FlexTypes.js.map