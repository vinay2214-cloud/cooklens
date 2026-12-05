"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NUMBER_PICKER_DETENT_PRESET = exports.SCROLL_WINDOW_PAGING_PRESET = exports.SCROLL_WINDOW_FREE_PRESET = exports.DEFAULT_MAX_SNAP_STEPS_PER_FLING = exports.DEFAULT_DEADZONE_FRACTION = void 0;
exports.makeScroller = makeScroller;
exports.DEFAULT_DEADZONE_FRACTION = 0.25;
exports.DEFAULT_MAX_SNAP_STEPS_PER_FLING = Number.POSITIVE_INFINITY;
const VELOCITY_BASE_FRAME_TIME = 1 / 60;
// Fields identical across both legacy constant sets — engine-invariant.
// epsilon deliberately matches NUMBER_PICKER_ROW_HEIGHT_EPSILON (UIKitUtilities);
const ENGINE_INVARIANTS = {
    epsilon: 0.0025,
    velocityBaseFrameTime: VELOCITY_BASE_FRAME_TIME,
    minVelocitySampleDeltaTime: 1 / 240,
    flingMultiplier: 1,
    flingIdleTimeoutMs: 100
};
// Verbatim from the pre-refactor ScrollWindow.ts SCROLL_WINDOW_SCROLLER_CONFIG.
// Keep the expressions unfolded (e.g. 0.08 / VELOCITY_BASE_FRAME_TIME, never 4.8) —
// the pinning tests assert bit-for-bit equality with the legacy values.
const SMOOTH_FEEL = {
    config: {
        ...ENGINE_INVARIANTS,
        significantVelocityThreshold: 0.08 / VELOCITY_BASE_FRAME_TIME,
        velocityDecayFactor: 0.55,
        frictionFactor: 0.965,
        minimumScrollingVelocity: 0.08 / VELOCITY_BASE_FRAME_TIME,
        // 0-1, lower = smoother but more lag
        velocitySmoothing: 0.45,
        // Most-recent-first weights; sum to 1.0.
        velocityHistoryWeights: [0.45, 0.25, 0.15, 0.1, 0.05],
        gestureAccumulationTimeMs: 220,
        edgeBounceStrength: 0.6,
        springDuration: 0.32
    },
    snapVelocityHandoffScale: 0.4
};
// Verbatim from the pre-refactor NumberPickerFieldScroller.ts NUMBER_PICKER_SCROLLER_CONFIG.
const CRISP_FEEL = {
    config: {
        ...ENGINE_INVARIANTS,
        significantVelocityThreshold: 0.1 / VELOCITY_BASE_FRAME_TIME,
        velocityDecayFactor: 0.7,
        frictionFactor: 0.95,
        minimumScrollingVelocity: 0.15 / VELOCITY_BASE_FRAME_TIME,
        velocitySmoothing: 0.3,
        velocityHistoryWeights: [0.35, 0.25, 0.2, 0.12, 0.08],
        gestureAccumulationTimeMs: 300,
        edgeBounceStrength: 1.0,
        springDuration: 0.35
    },
    snapVelocityHandoffScale: 0.5
};
const FEEL_BUNDLES = {
    smooth: SMOOTH_FEEL,
    crisp: CRISP_FEEL
};
/**
 * Expands a declarative behavior spec into the artifacts a scroller needs:
 * the flat physics config for {@link BaseScroller} and the snap-policy data
 * (null when snapMode is "none"). Returns fresh objects on every call.
 */
function makeScroller(spec) {
    const feel = FEEL_BUNDLES[spec.feel];
    // Merge first, slice last — an override-supplied weights array must not be
    // returned by reference (fresh-objects contract).
    const merged = { ...feel.config, ...spec.overrides };
    const config = {
        ...merged,
        velocityHistoryWeights: merged.velocityHistoryWeights.slice()
    };
    const snapPolicy = spec.snapMode === "none"
        ? null
        : {
            snapMode: spec.snapMode,
            snapPitch: spec.snapPitch ?? null,
            deadzoneFraction: spec.deadzoneFraction ?? exports.DEFAULT_DEADZONE_FRACTION,
            maxSnapStepsPerFling: spec.maxSnapStepsPerFling ?? exports.DEFAULT_MAX_SNAP_STEPS_PER_FLING,
            snapVelocityHandoffScale: feel.snapVelocityHandoffScale
        };
    return { config, snapPolicy };
}
/** ScrollWindow free/momentum scrolling: coast anywhere, elastic edge bounce. */
exports.SCROLL_WINDOW_FREE_PRESET = Object.freeze({
    snapMode: "none",
    edgeMode: "elastic",
    feel: "smooth",
    maxOverscrollFraction: 0.25,
    deadzoneFraction: exports.DEFAULT_DEADZONE_FRACTION
});
/**
 * ScrollWindow page-snap scrolling. Same feel (and therefore identical physics
 * config) as the free preset — snapPitch comes from the runtime snapRegion and
 * the runtime maxSnapStepsPerFling property caps projection. ScrollWindow's
 * pagingSnapCapMode chooses whether that finite cap is anchored at gesture
 * start (legacy default) or the page nearest release (so the cap itself does
 * not truncate drag travel; an opposing fling may still move backward).
 */
exports.SCROLL_WINDOW_PAGING_PRESET = Object.freeze({
    snapMode: "paging",
    edgeMode: "elastic",
    feel: "smooth",
    maxOverscrollFraction: 0.25,
    deadzoneFraction: exports.DEFAULT_DEADZONE_FRACTION
});
/**
 * NumberPicker wheel: mandatory detent per row, crisp feel. Per-field wrapAround
 * switches the effective edge to "wrapped" at runtime; snapPitch is the runtime rowHeight.
 */
exports.NUMBER_PICKER_DETENT_PRESET = Object.freeze({
    snapMode: "detent",
    edgeMode: "elastic",
    feel: "crisp",
    maxOverscrollFraction: 0.45,
    deadzoneFraction: exports.DEFAULT_DEADZONE_FRACTION
});
//# sourceMappingURL=ScrollerPresets.js.map