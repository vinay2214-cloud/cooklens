"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BeveledPrismVisual = exports.PRISM_IDLE_COLORS = exports.PRISM_HOVER_COLORS = exports.PRISM_ACTIVE_COLORS = void 0;
// @module BeveledPrism/BeveledPrismVisual — DO NOT REMOVE: prevents Lens Studio module collision
const Interactor_1 = require("InteractionKit.lspkg/Core/Interactor/Interactor");
const HandInputData_1 = require("InteractionKit.lspkg/Providers/HandInputData/HandInputData");
const MotionChannels = require("Motion.lspkg/Channels");
const Eases_1 = require("Motion.lspkg/Eases");
const Motion_1 = require("Motion.lspkg/Motion");
const Element_1 = require("../../Components/Element");
const StateMotion_1 = require("../../Motion/StateMotion");
const PrismPalette_1 = require("../../Themes/System-3.0/Gradients/PrismPalette");
Object.defineProperty(exports, "PRISM_ACTIVE_COLORS", { enumerable: true, get: function () { return PrismPalette_1.PRISM_ACTIVE_COLORS; } });
Object.defineProperty(exports, "PRISM_HOVER_COLORS", { enumerable: true, get: function () { return PrismPalette_1.PRISM_HOVER_COLORS; } });
Object.defineProperty(exports, "PRISM_IDLE_COLORS", { enumerable: true, get: function () { return PrismPalette_1.PRISM_IDLE_COLORS; } });
const UIKitUtilities_1 = require("../../Utility/UIKitUtilities");
const Visual_1 = require("../Visual");
const BeveledPrism_1 = require("./BeveledPrism");
// Spin rate of the bevel-edge highlight band, degrees/second.
const EDGE_HIGHLIGHT_SPIN_DEG_PER_SEC = 180;
// Easing for the prism's motion tweens: the hover pop (extrusion /
// bodyDepthScale, which compose into the same frontExtrusion shader uniform)
// and the per-state position/scale offsets (via Visual.motionEasing). Fast
// start, gentle settle — and because ease-out starts at full speed, a tween
// re-targeted mid-flight (quick hover exit) picks up without a hesitation.
const MOTION_EASING = "ease-out-cubic";
// Multiplier on animateDuration for the pop-forward tweens ONLY (extrusion +
// bodyDepthScale — the two that compose into the frontExtrusion uniform).
// 1 = the base 200 ms; 3 ≈ 600 ms full pop. Colors / opacity / matcap /
// position / scale keep the base duration.
const POP_DURATION_SCALE = 3;
// Multiplier on animateDuration for the bevel spin (matcapRotation) tween.
// The spin travels 4.5x further than it originally did (-90/-135 deg
// states), so it gets a long slow glide: 6 = ~1.2 s full spin at the
// 200 ms base.
const SPIN_DURATION_SCALE = 6;
// Euclidean RGB-space distance — used below to scale palette-tween
// duration by magnitude of change. Kept local instead of swapping to
// UIKitUtilities.colorDistance: the latter returns normalized hue
// distance ∈ [0, 1] and ignores saturation/value, which is the wrong
// shape for "how much did this 7-stop palette change overall."
function vec4Distance(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    const dw = a.w - b.w;
    return Math.sqrt(dx * dx + dy * dy + dz * dz + dw * dw);
}
function lerpPrismColors(a, b, t) {
    return {
        master0: (0, UIKitUtilities_1.colorLerp)(a.master0, b.master0, t),
        master1: (0, UIKitUtilities_1.colorLerp)(a.master1, b.master1, t),
        master2: (0, UIKitUtilities_1.colorLerp)(a.master2, b.master2, t),
        accent0: (0, UIKitUtilities_1.colorLerp)(a.accent0, b.accent0, t),
        accent1: (0, UIKitUtilities_1.colorLerp)(a.accent1, b.accent1, t),
        accent2: (0, UIKitUtilities_1.colorLerp)(a.accent2, b.accent2, t),
        accent3: (0, UIKitUtilities_1.colorLerp)(a.accent3, b.accent3, t)
    };
}
// Max component-wise vec4 distance across all seven stops. Used to scale
// transition duration so a small palette change tweens quickly and a big
// one takes the full animateDuration — same pattern as Visual.updateColors.
function prismColorsDistance(a, b) {
    return Math.max(vec4Distance(a.master0, b.master0), vec4Distance(a.master1, b.master1), vec4Distance(a.master2, b.master2), vec4Distance(a.accent0, b.accent0), vec4Distance(a.accent1, b.accent1), vec4Distance(a.accent2, b.accent2), vec4Distance(a.accent3, b.accent3));
}
/**
 * The `BeveledPrismVisual` class renders the iridescent prism button. It owns
 * a `BeveledPrism` Shape and tweens the seven palette uniforms (3 master + 4
 * accent stops) on state changes. Mirrors `RoundedRectangleVisual`'s pattern:
 * per-state stored values, animated lerp on `setState()`, theme-driven
 * defaults via `applyStyleParameters`.
 *
 * The vertex shader evaluates the gradients per vertex from `faceUV`-derived
 * inputs, so this class only needs to push the lerped stops as material
 * uniforms each frame during the transition.
 *
 * @extends Visual
 */
class BeveledPrismVisual extends Visual_1.Visual {
    onHoverEnter(event) {
        if (event.propagationPhase !== "Target") {
            return;
        }
        this._currentInteractors.add(event.interactor);
        if (this._rayUpdateEvent) {
            this._rayUpdateEvent.enabled = true;
        }
    }
    // Drop the exiting interactor. If others remain (two-hand hover), the
    // ray loop keeps following the next one in insertion order — we follow
    // whoever entered first until they exit. Once the set empties, the ray
    // center snaps off-face (RAY_OFF_CENTER) and the loop self-disables.
    onHoverExit(event) {
        if (event.propagationPhase !== "Target") {
            return;
        }
        this._currentInteractors.delete(event.interactor);
    }
    get visualStates() {
        return this._beveledPrismVisualStates;
    }
    // Ease the base class's position/scale tweens with the same curve as the
    // extrusion pop so all state-driven motion on the prism moves as one.
    get motionEasing() {
        return MOTION_EASING;
    }
    constructor(args) {
        super(args);
        // Per-state shader/animation config grouped into one object (was 35 separate
        // fields) to keep the instance's own-property count low. Pure storage
        // relocation behind unchanged accessors. Semantics unchanged:
        //  - extrusion (cm): forward pop; setters clamp <0 to 0 and propagate the
        //    worst-case max to the BeveledPrism AABB (see propagateMaxExtrusion).
        //  - bodyDepthScale [0,1]: body presence; composes with extrusion at the
        //    shader push site.
        //  - matcapRotation (deg): animated reflection sweep.
        //  - opacity [0,1]: per-state body opacity (powers PrismGhost fade).
        this._prismStates = {
            default: { prismColors: PrismPalette_1.PRISM_IDLE_COLORS, extrusion: 0, bodyDepthScale: 1, matcapRotation: 0, opacity: 1 },
            hovered: { prismColors: PrismPalette_1.PRISM_HOVER_COLORS, extrusion: 0, bodyDepthScale: 1, matcapRotation: 0, opacity: 1 },
            triggered: { prismColors: PrismPalette_1.PRISM_ACTIVE_COLORS, extrusion: 0, bodyDepthScale: 1, matcapRotation: 0, opacity: 1 },
            inactive: { prismColors: PrismPalette_1.PRISM_IDLE_COLORS, extrusion: 0, bodyDepthScale: 1, matcapRotation: 0, opacity: 1 },
            toggledDefault: {
                prismColors: PrismPalette_1.PRISM_SELECTED_COLORS,
                extrusion: 0,
                bodyDepthScale: 1,
                matcapRotation: 0,
                opacity: 1
            },
            toggledHovered: { prismColors: PrismPalette_1.PRISM_HOVER_COLORS, extrusion: 0, bodyDepthScale: 1, matcapRotation: 0, opacity: 1 },
            toggledTriggered: { prismColors: PrismPalette_1.PRISM_ACTIVE_COLORS, extrusion: 0, bodyDepthScale: 1, matcapRotation: 0, opacity: 1 }
        };
        this._currentPrismColors = PrismPalette_1.PRISM_IDLE_COLORS;
        this._currentExtrusion = 0;
        this._currentBodyDepthScale = 1;
        this._currentMatcapRotation = 0;
        this._currentOpacity = 1;
        // State transitions on Motion channels. Prism colors are a multi-uniform
        // struct (not an AnimatableValue), so they ride a scalar progress channel
        // whose write lerps the captured endpoints — Motion still owns the clock
        // and interruption.
        this._prismColorsTransition = null;
        this._prismColorsProgress = 1;
        this._prismColorsChannel = MotionChannels.custom("prism.colors", () => ({
            read: () => this._prismColorsProgress,
            write: (t) => {
                this._prismColorsProgress = t;
                const transition = this._prismColorsTransition;
                if (transition === null) {
                    return;
                }
                this._currentPrismColors = lerpPrismColors(transition.from, transition.to, t);
                this.pushPrismColors(this._currentPrismColors);
            }
        }));
        this._extrusionChannel = MotionChannels.custom("prism.extrusion", () => ({
            read: () => this._currentExtrusion,
            write: (value) => this.setCurrentExtrusion(value)
        }));
        this._bodyDepthScaleChannel = MotionChannels.custom("prism.bodyDepthScale", () => ({
            read: () => this._currentBodyDepthScale,
            write: (value) => this.setCurrentBodyDepthScale(value)
        }));
        this._matcapRotationChannel = MotionChannels.custom("prism.matcapRotation", () => ({
            read: () => this._currentMatcapRotation,
            write: (value) => {
                this._currentMatcapRotation = value;
                this.beveledPrism.setMatcapRotation(value);
            }
        }));
        this._opacityChannel = MotionChannels.custom("prism.opacity", () => ({
            read: () => this._currentOpacity,
            write: (value) => {
                this._currentOpacity = value;
                this.applyEffectiveOpacity();
            }
        }));
        // Set of all interactors currently hovering. The ray follows the first
        // one inserted (Set iteration in JS is insertion order); when that one
        // exits, the next one in the set takes over. Empties -> center snaps off
        // face and the loop self-disables.
        this._currentInteractors = new Set();
        // Ray center in face space ([-0.5, 0.5] per axis on the face). Starts far
        // off-face so the ray is hidden until the first hover.
        this._currentRayCenter = new vec2(BeveledPrismVisual.RAY_OFF_CENTER, BeveledPrismVisual.RAY_OFF_CENTER);
        this._targetRayCenter = new vec2(BeveledPrismVisual.RAY_OFF_CENTER, BeveledPrismVisual.RAY_OFF_CENTER);
        // True while the ray is actively following a hover. Used to snap the
        // center to the cursor on the hover-enter transition (so the ray appears
        // at the finger instead of sliding in from the off-face center).
        this._rayHovering = false;
        this._rayUpdateEvent = null;
        this._currentRayAxis = new vec2(0.93969, -0.34202);
        this._targetRayAxis = new vec2(0.93969, -0.34202);
        // Spinning bevel-edge highlight (e.g. voice "listening"). Hosted on the owned
        // BeveledPrism like the ray loop; angle spins while active.
        this._edgeHighlightUpdateEvent = null;
        this._edgeHighlightAngle = 0;
        this._edgeHighlightActive = false;
        this._breathUpdateEvent = null;
        this._breathTime = 0;
        this._state = undefined;
        this.prevState = undefined;
        // Stored only to satisfy the Visual.baseColor abstract contract. The prism
        // shader doesn't consume a single base color — body comes from the
        // master*/accent* state palettes evaluated per vertex.
        this._baseColorStorage = new vec4(1, 1, 1, 1);
        // External opacity multiplier (Button / Frame fade APIs). Composed with
        // the state-tweened `_currentOpacity` so a PrismGhost button that's
        // mid-fade for autoShowHide still respects its per-state opacity curve.
        this._externalOpacity = 1;
        this._sceneObject = args.sceneObject;
        this.beveledPrism = this._sceneObject.createComponent(BeveledPrism_1.BeveledPrism.getTypeName());
        this.managedComponents.push(this.beveledPrism);
        this.beveledPrism.initialize();
        this.beveledPrism.size = new vec2(this.size.x, this.size.y);
        this.beveledPrism.depth = this.size.z;
        this._transform = this._sceneObject.getTransform();
        // Push initial palette so the shader has valid uniforms before the first
        // frame renders (otherwise they'd be whatever the .mat has on disk).
        this.pushPrismColors(this._currentPrismColors);
        this.beveledPrism.setFrontExtrusion(this.composedFrontExtrusion);
        this.beveledPrism.setMatcapRotation(this._currentMatcapRotation);
        this.beveledPrism.setRayCenter(this._currentRayCenter);
        this.applyEffectiveOpacity();
        // Per-frame cursor-following-ray loop. Hosted on the owned BeveledPrism
        // (a BaseScriptComponent — Visual itself isn't one) so it gets torn down
        // with the rest of the Visual via managedComponents. Enabled only while
        // hovered; see onHoverEnter / onHoverExit / updateRay.
        this._rayUpdateEvent = this.beveledPrism.createEvent("LateUpdateEvent");
        this._rayUpdateEvent.bind(() => this.updateRay());
        this._rayUpdateEvent.enabled = false;
        // Force the edge highlight off on every prism at init (don't rely on the
        // material's saved default), so only the voice button ever turns it on.
        this.beveledPrism.setEdgeHighlightStrength(0);
        this._edgeHighlightUpdateEvent = this.beveledPrism.createEvent("LateUpdateEvent");
        this._edgeHighlightUpdateEvent.bind(() => this.updateEdgeHighlight());
        this._edgeHighlightUpdateEvent.enabled = false;
        // Toggled-idle breathing loop — enabled only while in toggledDefault
        // (see setState); idle/hover/etc. cost nothing.
        this._breathUpdateEvent = this.beveledPrism.createEvent("LateUpdateEvent");
        this._breathUpdateEvent.bind(() => this.updateBreathing());
        this._breathUpdateEvent.enabled = false;
        this.initialize();
        this._styleCornerRadius = this.beveledPrism.cornerRadius;
    }
    // Start/stop the spinning bevel-edge highlight (white->blue), e.g. while the
    // voice button is listening.
    setEdgeHighlightActive(active) {
        this._edgeHighlightActive = active;
        this.beveledPrism.setEdgeHighlightStrength(active ? 1 : 0);
        if (this._edgeHighlightUpdateEvent) {
            this._edgeHighlightUpdateEvent.enabled = active;
        }
    }
    updateEdgeHighlight() {
        if (!this._edgeHighlightActive) {
            if (this._edgeHighlightUpdateEvent) {
                this._edgeHighlightUpdateEvent.enabled = false;
            }
            return;
        }
        this._edgeHighlightAngle = (this._edgeHighlightAngle + EDGE_HIGHLIGHT_SPIN_DEG_PER_SEC * getDeltaTime()) % 360;
        this.beveledPrism.setEdgeHighlightAngle(this._edgeHighlightAngle);
    }
    destroy() {
        if (this._rayUpdateEvent) {
            this._rayUpdateEvent.enabled = false;
        }
        if (this._edgeHighlightUpdateEvent) {
            this._edgeHighlightUpdateEvent.enabled = false;
        }
        if (this._breathUpdateEvent) {
            this._breathUpdateEvent.enabled = false;
        }
        this._currentInteractors.clear();
        Motion_1.Motion.killTweensOf(this, "prism.colors");
        Motion_1.Motion.killTweensOf(this, "prism.extrusion");
        Motion_1.Motion.killTweensOf(this, "prism.bodyDepthScale");
        Motion_1.Motion.killTweensOf(this, "prism.matcapRotation");
        Motion_1.Motion.killTweensOf(this, "prism.opacity");
        super.destroy();
    }
    get size() {
        return super.size;
    }
    set size(size) {
        if (size === undefined) {
            return;
        }
        const previousContentZOffset = this.contentZOffset;
        super.size = size;
        if (this.initialized) {
            this.beveledPrism.size = new vec2(size.x, size.y);
            this.beveledPrism.depth = size.z;
        }
        const nextContentZOffset = this.contentZOffset;
        if (Math.abs(nextContentZOffset - previousContentZOffset) > 1e-6) {
            this.notifyContentZOffsetChanged(nextContentZOffset);
        }
    }
    get renderMeshVisual() {
        return this.beveledPrism.renderMeshVisual;
    }
    // Required by the Visual abstract contract. BeveledPrism doesn't have
    // a border feature (the analytical edge mask covers the rim look),
    // so these are constant — false / 0.
    get hasBorder() {
        return false;
    }
    get borderSize() {
        return 0;
    }
    get baseColor() {
        return this._baseColorStorage;
    }
    set baseColor(value) {
        this._baseColorStorage = value;
    }
    get opacity() {
        return this._externalOpacity;
    }
    set opacity(value) {
        this._externalOpacity = value;
        this.applyEffectiveOpacity();
    }
    applyEffectiveOpacity() {
        this.beveledPrism.opacity = this._currentOpacity * this._externalOpacity;
    }
    get cornerRadius() {
        return this.beveledPrism.cornerRadius;
    }
    set cornerRadius(value) {
        if (value === undefined) {
            return;
        }
        this.beveledPrism.cornerRadius = value;
    }
    /**
     * Corner radius in cm the style gave this visual at construction: the
     * style's `default.cornerRadius`, or the shape's own default when the style
     * sets none. Later `cornerRadius` writes leave it alone, so an owner that
     * overrides the radius can restore the themed one (see Button.cornerRadius).
     */
    get styleCornerRadius() {
        return this._styleCornerRadius;
    }
    get bevelRadius() {
        return this.beveledPrism.bevelRadius;
    }
    set bevelRadius(value) {
        if (value === undefined) {
            return;
        }
        this.beveledPrism.bevelRadius = value;
    }
    get currentPrismColors() {
        return this._currentPrismColors;
    }
    get defaultPrismColors() {
        return this._prismStates.default.prismColors;
    }
    set defaultPrismColors(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.default.prismColors = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get hoveredPrismColors() {
        return this._prismStates.hovered.prismColors;
    }
    set hoveredPrismColors(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.hovered.prismColors = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get triggeredPrismColors() {
        return this._prismStates.triggered.prismColors;
    }
    set triggeredPrismColors(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.triggered.prismColors = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get inactivePrismColors() {
        return this._prismStates.inactive.prismColors;
    }
    set inactivePrismColors(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.inactive.prismColors = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledDefaultPrismColors() {
        return this._prismStates.toggledDefault.prismColors;
    }
    set toggledDefaultPrismColors(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledDefault.prismColors = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledHoveredPrismColors() {
        return this._prismStates.toggledHovered.prismColors;
    }
    set toggledHoveredPrismColors(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledHovered.prismColors = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledTriggeredPrismColors() {
        return this._prismStates.toggledTriggered.prismColors;
    }
    set toggledTriggeredPrismColors(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledTriggered.prismColors = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get currentExtrusion() {
        return this._currentExtrusion;
    }
    // Content tracks the LIVE front face, but never retreats behind the visual's
    // own ORIGIN plane. Note where the clamp sits: around the whole face position,
    // not just the extrusion term.
    //
    // A PrismGhost body idles at bodyDepthScale 0, which collapses it to a sheet on
    // the back plane, so the live face is at -size.z * 0.5. Two failure modes
    // bracket this, and the clamp point is what separates them:
    //
    //   - Clamping the extrusion term alone (`size.z * 0.5 + max(0, composed)`,
    //     which an earlier version did) pins ghost content to the NATURAL front face, so
    //     it floats a full size.z above the collapsed sheet — a depth-1 button's
    //     icon hovers 1.1cm off the surface it looks seated on.
    //   - No clamp at all lets content follow the sheet down to -size.z * 0.5.
    //     That reads correctly ONLY when the author seated the button back-face-
    //     flush; a free-standing ghost button just pushes its icon backward into
    //     whatever scene geometry happens to be behind it, and the icon vanishes.
    //     Measured: with a panel ~0.5cm behind the origin, depths >= 1.4 disappear.
    //
    // Clamping at the origin plane satisfies both: ghost content sits EPS in front
    // of the plane the author positioned the button at (so it can never be occluded
    // by anything the button is placed in front of) instead of EPS in front of a
    // natural face that isn't there. Plain Prism is untouched — its bodyDepthScale
    // is always 1, so the clamp never binds.
    //
    // Residual, accepted: under strict back-face-flush seating the icon ends up
    // size.z * 0.5 proud of the surface rather than flat on it. A consumer that
    // wants it flatter can push it via ElementContent.zOffset, the same hook
    // VoiceInputButton uses to drive its icon down to the back plane.
    //
    // The collider getters below keep their own clamps for an unrelated reason.
    get contentZOffset() {
        return Math.max(0, this.size.z * 0.5 + this.composedFrontExtrusion) + BeveledPrismVisual.CONTENT_Z_EPSILON;
    }
    // The prism body is BlendMode.Glass, so it shares the transparent queue with
    // companion text/icons. At equal renderOrder and with no Canvas, LS sorts
    // that queue by camera distance — and the prism's sort key comes from the
    // mesh asset's BAKED bounds (z half-extent 1.0; the whole form is vertex-
    // shader displacement the sorter can't see, which is also why frustum
    // culling has to be hand-authored in BeveledPrism.updateSize). Content at
    // contentZOffset only reads as nearer once size.z * 0.5 + 0.15 > 1.0, i.e.
    // depth > 1.7cm; below that the body draws last and its glass blends over
    // the icon, which looks like the icon is sunk INSIDE the button. +1 puts
    // content above the body regardless of depth.
    get contentRenderOrderOffset() {
        return 1;
    }
    // Collider never shrinks below natural depth — PrismGhost's flat-at-idle
    // state still needs a full-size collider so the invisible button can
    // catch hover. Only positive composed extrusion widens it.
    get colliderSizeOffset() {
        return new vec3(0, 0, Math.max(0, this.composedFrontExtrusion));
    }
    get colliderCenterOffset() {
        return new vec3(0, 0, Math.max(0, this.composedFrontExtrusion) * 0.5);
    }
    // Single source of truth for the shader uniform: combine the per-state
    // cm-based pop with the per-state body-depth scale, then clamp so the
    // front face can never cross the anchored back face.
    get composedFrontExtrusion() {
        const composed = -this.size.z * (1 - this._currentBodyDepthScale) + this._currentExtrusion;
        return Math.max(-this.size.z, composed);
    }
    get defaultExtrusion() {
        return this._prismStates.default.extrusion;
    }
    set defaultExtrusion(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.default.extrusion = Math.max(0, value);
        this.propagateMaxExtrusion();
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get hoveredExtrusion() {
        return this._prismStates.hovered.extrusion;
    }
    set hoveredExtrusion(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.hovered.extrusion = Math.max(0, value);
        this.propagateMaxExtrusion();
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get triggeredExtrusion() {
        return this._prismStates.triggered.extrusion;
    }
    set triggeredExtrusion(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.triggered.extrusion = Math.max(0, value);
        this.propagateMaxExtrusion();
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get inactiveExtrusion() {
        return this._prismStates.inactive.extrusion;
    }
    set inactiveExtrusion(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.inactive.extrusion = Math.max(0, value);
        this.propagateMaxExtrusion();
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledDefaultExtrusion() {
        return this._prismStates.toggledDefault.extrusion;
    }
    set toggledDefaultExtrusion(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledDefault.extrusion = Math.max(0, value);
        this.propagateMaxExtrusion();
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledHoveredExtrusion() {
        return this._prismStates.toggledHovered.extrusion;
    }
    set toggledHoveredExtrusion(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledHovered.extrusion = Math.max(0, value);
        this.propagateMaxExtrusion();
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledTriggeredExtrusion() {
        return this._prismStates.toggledTriggered.extrusion;
    }
    set toggledTriggeredExtrusion(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledTriggered.extrusion = Math.max(0, value);
        this.propagateMaxExtrusion();
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get currentBodyDepthScale() {
        return this._currentBodyDepthScale;
    }
    get defaultBodyDepthScale() {
        return this._prismStates.default.bodyDepthScale;
    }
    set defaultBodyDepthScale(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.default.bodyDepthScale = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get hoveredBodyDepthScale() {
        return this._prismStates.hovered.bodyDepthScale;
    }
    set hoveredBodyDepthScale(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.hovered.bodyDepthScale = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get triggeredBodyDepthScale() {
        return this._prismStates.triggered.bodyDepthScale;
    }
    set triggeredBodyDepthScale(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.triggered.bodyDepthScale = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get inactiveBodyDepthScale() {
        return this._prismStates.inactive.bodyDepthScale;
    }
    set inactiveBodyDepthScale(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.inactive.bodyDepthScale = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledDefaultBodyDepthScale() {
        return this._prismStates.toggledDefault.bodyDepthScale;
    }
    set toggledDefaultBodyDepthScale(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledDefault.bodyDepthScale = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledHoveredBodyDepthScale() {
        return this._prismStates.toggledHovered.bodyDepthScale;
    }
    set toggledHoveredBodyDepthScale(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledHovered.bodyDepthScale = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledTriggeredBodyDepthScale() {
        return this._prismStates.toggledTriggered.bodyDepthScale;
    }
    set toggledTriggeredBodyDepthScale(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledTriggered.bodyDepthScale = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get currentMatcapRotation() {
        return this._currentMatcapRotation;
    }
    get defaultMatcapRotation() {
        return this._prismStates.default.matcapRotation;
    }
    set defaultMatcapRotation(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.default.matcapRotation = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get hoveredMatcapRotation() {
        return this._prismStates.hovered.matcapRotation;
    }
    set hoveredMatcapRotation(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.hovered.matcapRotation = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get triggeredMatcapRotation() {
        return this._prismStates.triggered.matcapRotation;
    }
    set triggeredMatcapRotation(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.triggered.matcapRotation = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get inactiveMatcapRotation() {
        return this._prismStates.inactive.matcapRotation;
    }
    set inactiveMatcapRotation(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.inactive.matcapRotation = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledDefaultMatcapRotation() {
        return this._prismStates.toggledDefault.matcapRotation;
    }
    set toggledDefaultMatcapRotation(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledDefault.matcapRotation = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledHoveredMatcapRotation() {
        return this._prismStates.toggledHovered.matcapRotation;
    }
    set toggledHoveredMatcapRotation(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledHovered.matcapRotation = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledTriggeredMatcapRotation() {
        return this._prismStates.toggledTriggered.matcapRotation;
    }
    set toggledTriggeredMatcapRotation(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledTriggered.matcapRotation = value;
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get currentOpacity() {
        return this._currentOpacity;
    }
    get defaultOpacity() {
        return this._prismStates.default.opacity;
    }
    set defaultOpacity(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.default.opacity = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get hoveredOpacity() {
        return this._prismStates.hovered.opacity;
    }
    set hoveredOpacity(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.hovered.opacity = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get triggeredOpacity() {
        return this._prismStates.triggered.opacity;
    }
    set triggeredOpacity(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.triggered.opacity = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get inactiveOpacity() {
        return this._prismStates.inactive.opacity;
    }
    set inactiveOpacity(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.inactive.opacity = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledDefaultOpacity() {
        return this._prismStates.toggledDefault.opacity;
    }
    set toggledDefaultOpacity(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledDefault.opacity = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledHoveredOpacity() {
        return this._prismStates.toggledHovered.opacity;
    }
    set toggledHoveredOpacity(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledHovered.opacity = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    get toggledTriggeredOpacity() {
        return this._prismStates.toggledTriggered.opacity;
    }
    set toggledTriggeredOpacity(value) {
        if (value === undefined) {
            return;
        }
        this._prismStates.toggledTriggered.opacity = Math.max(0, Math.min(1, value));
        if (this.initialized) {
            this.needsVisualStateUpdate = true;
        }
    }
    // Worst-case forward extrusion across all per-state values, propagated
    // to the owned BeveledPrism so its frustum-cull AABB widens once.
    // Avoids re-sizing the AABB every frame during a tween.
    propagateMaxExtrusion() {
        const max = Math.max(this._prismStates.default.extrusion, this._prismStates.hovered.extrusion, this._prismStates.triggered.extrusion, this._prismStates.inactive.extrusion, this._prismStates.toggledDefault.extrusion, this._prismStates.toggledHovered.extrusion, this._prismStates.toggledTriggered.extrusion);
        this.beveledPrism.maxFrontExtrusion = max;
    }
    // Synchronous first paint: applies the resolved state while prevState is still
    // undefined, so the update* appliers snap instead of tweening from field defaults.
    applyInitialVisualState() {
        if (!this._state) {
            return false;
        }
        this.applyCurrentVisualState();
        this.updatePrismColors(this._state.prismColors);
        this.updateExtrusion(this._state.extrusion);
        this.updateBodyDepthScale(this._state.bodyDepthScale);
        this.updateMatcapRotation(this._state.matcapRotation);
        this.updateOpacity(this._state.opacity);
        return true;
    }
    setState(stateName) {
        super.setState(stateName);
        if (this.initialized) {
            this.updatePrismColors(this._state.prismColors);
            this.updateExtrusion(this._state.extrusion);
            this.updateBodyDepthScale(this._state.bodyDepthScale);
            this.updateMatcapRotation(this._state.matcapRotation);
            this.updateOpacity(this._state.opacity);
            this.updateBreathingActive(stateName === Element_1.StateName.toggledDefault);
        }
    }
    // Enable/disable the toggled-idle breathing loop. Phase resets to 0 on
    // every (re)entry so the swing always starts gently from the authored
    // matcap position; on exit the uniform snaps back to 0 (authored) for
    // all other states.
    updateBreathingActive(active) {
        if (!this._breathUpdateEvent || this._breathUpdateEvent.enabled === active) {
            return;
        }
        this._breathUpdateEvent.enabled = active;
        if (active) {
            this._breathTime = 0;
        }
        else {
            this.beveledPrism.setFaceBreathRotation(0);
        }
    }
    updateBreathing() {
        this._breathTime += getDeltaTime();
        const phase = (2 * Math.PI * this._breathTime) / BeveledPrismVisual.BREATH_PERIOD_S;
        this.beveledPrism.setFaceBreathRotation(BeveledPrismVisual.BREATH_AMPLITUDE_DEG * Math.sin(phase));
    }
    updateColors(_targetColor) { }
    updatePrismColors(targetColors) {
        if (!targetColors || !this.shouldColorChange) {
            return;
        }
        // First apply (no prevState) or animation disabled: snap, don't fade in.
        if (this.prevState === undefined || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "prism.colors");
            this._currentPrismColors = targetColors;
            this.pushPrismColors(this._currentPrismColors);
            return;
        }
        const initial = this._currentPrismColors;
        const remaining = prismColorsDistance(targetColors, initial);
        const full = this.prevState?.prismColors ? prismColorsDistance(targetColors, this.prevState.prismColors) : remaining;
        const ratio = full > 1e-6 ? Math.min(Math.max(remaining / full, 0), 1) : remaining > 1e-6 ? 1 : 0;
        if (ratio === 0) {
            Motion_1.Motion.killTweensOf(this, "prism.colors");
            this._currentPrismColors = targetColors;
            this.pushPrismColors(this._currentPrismColors);
            return;
        }
        this._prismColorsTransition = { from: initial, to: targetColors };
        (0, StateMotion_1.animateState)({
            intent: "state.prism.colors",
            target: this,
            channel: this._prismColorsChannel,
            from: 0,
            value: 1,
            duration: ratio * this.animateDuration,
            ease: Eases_1.linear,
            onFinish: (forward) => {
                if (forward) {
                    this._currentPrismColors = targetColors;
                    this.pushPrismColors(this._currentPrismColors);
                }
            }
        });
    }
    pushPrismColors(c) {
        const pass = this.renderMeshVisual.mainPass;
        pass.master0 = c.master0;
        pass.master1 = c.master1;
        pass.master2 = c.master2;
        pass.accent0 = c.accent0;
        pass.accent1 = c.accent1;
        pass.accent2 = c.accent2;
        pass.accent3 = c.accent3;
    }
    setCurrentExtrusion(value) {
        const previousExtrusion = this._currentExtrusion;
        const previousContentZOffset = this.contentZOffset;
        this._currentExtrusion = Math.max(0, value);
        this.beveledPrism.setFrontExtrusion(this.composedFrontExtrusion);
        const nextContentZOffset = this.contentZOffset;
        if (Math.abs(nextContentZOffset - previousContentZOffset) > 1e-6) {
            this.notifyContentZOffsetChanged(nextContentZOffset);
        }
        if (Math.abs(this._currentExtrusion - previousExtrusion) > 1e-6) {
            this.notifyColliderBoundsChanged();
        }
    }
    // Mirrors setCurrentExtrusion: bodyDepthScale lives on the same shader
    // uniform via `composedFrontExtrusion`, so a change here recomputes the
    // composed value and pushes it. Content-Z follows the front face too,
    // so we fire the layout event on change. Collider never shrinks below
    // natural depth — bodyDepthScale changes do NOT trigger a collider
    // notify (clamp in colliderSizeOffset keeps it stable).
    setCurrentBodyDepthScale(value) {
        const previousContentZOffset = this.contentZOffset;
        this._currentBodyDepthScale = Math.max(0, Math.min(1, value));
        this.beveledPrism.setFrontExtrusion(this.composedFrontExtrusion);
        const nextContentZOffset = this.contentZOffset;
        if (Math.abs(nextContentZOffset - previousContentZOffset) > 1e-6) {
            this.notifyContentZOffsetChanged(nextContentZOffset);
        }
    }
    // Mirrors updatePrismColors: scales transition duration by remaining/full
    // distance so a partial tween that gets re-targeted finishes in proportional
    // time instead of restarting the full animateDuration. Treats undefined as 0.
    updateExtrusion(target) {
        const targetValue = Math.max(0, target ?? 0);
        // First apply (no prevState) or animation disabled: snap, don't animate.
        if (this.prevState === undefined || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "prism.extrusion");
            this.setCurrentExtrusion(targetValue);
            return;
        }
        const remaining = Math.abs(targetValue - this._currentExtrusion);
        const prevTarget = this.prevState?.extrusion ?? 0;
        const full = Math.abs(targetValue - prevTarget);
        const ratio = full > 1e-6 ? Math.min(Math.max(remaining / full, 0), 1) : remaining > 1e-6 ? 1 : 0;
        if (ratio === 0) {
            Motion_1.Motion.killTweensOf(this, "prism.extrusion");
            this.setCurrentExtrusion(targetValue);
            return;
        }
        (0, StateMotion_1.animateState)({
            intent: "state.prism.extrusion",
            target: this,
            channel: this._extrusionChannel,
            value: targetValue,
            duration: ratio * this.animateDuration * POP_DURATION_SCALE,
            ease: Eases_1.power2.out
        });
    }
    // Mirrors updateExtrusion: tweens the per-state body-depth scale (0..1)
    // and pushes the recomposed shader uniform via setCurrentBodyDepthScale.
    // Undefined target treated as 1 (natural depth) so styles that don't
    // set it keep their full body.
    updateBodyDepthScale(target) {
        const targetValue = Math.max(0, Math.min(1, target ?? 1));
        // First state application — snap so a freshly-spawned PrismGhost
        // button starts at bodyDepthScale 0 (flat) instead of tweening from
        // the field's initial-value default of 1.
        if (this.prevState === undefined || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "prism.bodyDepthScale");
            this.setCurrentBodyDepthScale(targetValue);
            return;
        }
        const remaining = Math.abs(targetValue - this._currentBodyDepthScale);
        const prevTarget = this.prevState.bodyDepthScale ?? 1;
        const full = Math.abs(targetValue - prevTarget);
        const ratio = full > 1e-6 ? Math.min(Math.max(remaining / full, 0), 1) : remaining > 1e-6 ? 1 : 0;
        if (ratio === 0) {
            Motion_1.Motion.killTweensOf(this, "prism.bodyDepthScale");
            this.setCurrentBodyDepthScale(targetValue);
            return;
        }
        (0, StateMotion_1.animateState)({
            intent: "state.prism.bodyDepthScale",
            target: this,
            channel: this._bodyDepthScaleChannel,
            value: targetValue,
            duration: ratio * this.animateDuration * POP_DURATION_SCALE,
            ease: Eases_1.power2.out
        });
    }
    // Mirrors updateExtrusion: scales transition duration by remaining/full
    // distance so a partial tween that gets re-targeted finishes in
    // proportional time. Treats undefined as 0.
    //
    // The spin is bevel-only in the shader now. MOTION_EASING (ease-out-cubic,
    // shared with the pop) at SPIN_DURATION_SCALE x the base duration reads as
    // a long decelerating glide around the chamfer.
    updateMatcapRotation(target) {
        const targetValue = target ?? 0;
        // First apply (no prevState) or animation disabled: snap, don't animate.
        if (this.prevState === undefined || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "prism.matcapRotation");
            this._currentMatcapRotation = targetValue;
            this.beveledPrism.setMatcapRotation(this._currentMatcapRotation);
            return;
        }
        const remaining = Math.abs(targetValue - this._currentMatcapRotation);
        const prevTarget = this.prevState?.matcapRotation ?? 0;
        const full = Math.abs(targetValue - prevTarget);
        const ratio = full > 1e-6 ? Math.min(Math.max(remaining / full, 0), 1) : remaining > 1e-6 ? 1 : 0;
        if (ratio === 0) {
            Motion_1.Motion.killTweensOf(this, "prism.matcapRotation");
            this._currentMatcapRotation = targetValue;
            this.beveledPrism.setMatcapRotation(this._currentMatcapRotation);
            return;
        }
        (0, StateMotion_1.animateState)({
            intent: "state.prism.matcapRotation",
            target: this,
            channel: this._matcapRotationChannel,
            value: targetValue,
            duration: ratio * this.animateDuration * SPIN_DURATION_SCALE,
            ease: Eases_1.power2.out
        });
    }
    // Mirrors updateExtrusion: scales transition duration by remaining/full
    // distance so a re-targeted tween finishes in proportional time.
    // Undefined target treated as 1 (fully opaque) so styles that don't
    // set opacity stay opaque.
    //
    // Asymmetric show/hide cadence so PrismGhost feels right:
    //   - Show: snappy fade-in (ease-out-quart) at the base animate
    //     duration — opacity climbs quickly at the start of hover.
    //   - Hide: lingering fade-out (ease-in-quart) at HIDE_DURATION_SCALE×
    //     the base duration — the ghost stays visible a beat after exit.
    // Extrusion keeps its own neutral tween, so geometry and opacity
    // intentionally desync.
    updateOpacity(target) {
        const targetValue = Math.max(0, Math.min(1, target ?? 1));
        // First state application — snap so a freshly-spawned PrismGhost
        // button starts at opacity 0 instead of tweening from the field's
        // initial-value default of 1.
        if (this.prevState === undefined || this.animateDuration <= 0) {
            Motion_1.Motion.killTweensOf(this, "prism.opacity");
            this._currentOpacity = targetValue;
            this.applyEffectiveOpacity();
            return;
        }
        const initial = this._currentOpacity;
        const remaining = Math.abs(targetValue - initial);
        const prevTarget = this.prevState.opacity ?? 1;
        const full = Math.abs(targetValue - prevTarget);
        const ratio = full > 1e-6 ? Math.min(Math.max(remaining / full, 0), 1) : remaining > 1e-6 ? 1 : 0;
        if (ratio === 0) {
            Motion_1.Motion.killTweensOf(this, "prism.opacity");
            this._currentOpacity = targetValue;
            this.applyEffectiveOpacity();
            return;
        }
        const isShow = targetValue >= initial;
        (0, StateMotion_1.animateState)({
            intent: "state.prism.opacity",
            target: this,
            channel: this._opacityChannel,
            value: targetValue,
            duration: ratio * (isShow ? this.animateDuration : this.animateDuration * BeveledPrismVisual.HIDE_DURATION_SCALE),
            ease: isShow ? Eases_1.power3.out : Eases_1.power3.in
        });
    }
    // Per-frame: read the active interactor's hit point, project to the
    // button's local face XY, and drive the cursor-following ray — the
    // center tracks the hit point, the strength eases toward 1 while hovered
    // and 0 otherwise. Frame-rate-aware lerp via `1 - exp(-dt/TC)` keeps the
    // smoothing half-life constant at any framerate. Once no interactor
    // remains and the strength has faded below epsilon, the loop disables
    // itself so idle buttons cost nothing (the shader skips the ray branch
    // at strength 0).
    updateRay() {
        // Set iteration is insertion order, so `.values().next().value` gives
        // us the first interactor that entered and is still hovering — stable
        // first-in/last-out tracking through multi-interactor scenarios.
        const interactor = this._currentInteractors.values().next().value;
        if (interactor) {
            const hitWS = interactor.targetHitPosition;
            // Wait for a valid hit before showing anything — avoids a one-frame
            // flash at face center if targetHitPosition isn't ready on the enter frame.
            if (!hitWS) {
                return;
            }
            const local = this._transform.getInvertedWorldTransform().multiplyPoint(hitWS);
            // sx/sy are the hit point in face space ([-0.5, 0.5]) — the same space
            // as the shader's facePos, so the ray centers right under the cursor.
            // Clamp guards against rare extrapolation past the edge.
            const sx = this.size.x > 1e-5 ? local.x / this.size.x : 0;
            const sy = this.size.y > 1e-5 ? local.y / this.size.y : 0;
            this._targetRayCenter.x = Math.max(-0.5, Math.min(0.5, sx));
            this._targetRayCenter.y = Math.max(-0.5, Math.min(0.5, sy));
            // Wrist-driven beam axis: the hand's knuckle line (index→pinky)
            // projected onto the face plane. Mouse/mobile → authored default.
            // A hand nearly perpendicular to the face (degenerate projection)
            // keeps the previous target rather than jumping.
            const hand = this.resolveHand(interactor);
            if (hand !== null && hand.isTracked()) {
                const dirWS = hand.indexKnuckle.position.sub(hand.pinkyKnuckle.position);
                const dirLocal = this._transform.getInvertedWorldTransform().multiplyDirection(dirWS);
                const planar = Math.sqrt(dirLocal.x * dirLocal.x + dirLocal.y * dirLocal.y);
                if (planar > 1e-3) {
                    this._targetRayAxis.x = dirLocal.x / planar;
                    this._targetRayAxis.y = dirLocal.y / planar;
                }
            }
            else if (hand === null) {
                this._targetRayAxis.x = BeveledPrismVisual.RAY_DEFAULT_AXIS.x;
                this._targetRayAxis.y = BeveledPrismVisual.RAY_DEFAULT_AXIS.y;
            }
            // The beam is symmetric around the cursor, so ±axis are the same
            // look — flip the target into the current hemisphere so the smoothing
            // lerp always takes the short path instead of swinging through zero.
            if (this._currentRayAxis.x * this._targetRayAxis.x + this._currentRayAxis.y * this._targetRayAxis.y < 0) {
                this._targetRayAxis.x = -this._targetRayAxis.x;
                this._targetRayAxis.y = -this._targetRayAxis.y;
            }
            if (this._rayHovering) {
                // Already hovering: ease the center toward the cursor for a smooth
                // follow. Frame-rate-aware lerp keeps the half-life constant.
                const dt = getDeltaTime();
                const t = 1 - Math.exp(-dt / BeveledPrismVisual.RAY_SMOOTHING_TC);
                this._currentRayCenter.x += (this._targetRayCenter.x - this._currentRayCenter.x) * t;
                this._currentRayCenter.y += (this._targetRayCenter.y - this._currentRayCenter.y) * t;
                // Axis follows the wrist with the same smoothing; renormalize after
                // the lerp (guarded — a degenerate mid-lerp vector keeps last frame).
                this._currentRayAxis.x += (this._targetRayAxis.x - this._currentRayAxis.x) * t;
                this._currentRayAxis.y += (this._targetRayAxis.y - this._currentRayAxis.y) * t;
                const axisLen = Math.sqrt(this._currentRayAxis.x * this._currentRayAxis.x + this._currentRayAxis.y * this._currentRayAxis.y);
                if (axisLen > 1e-3) {
                    this._currentRayAxis.x /= axisLen;
                    this._currentRayAxis.y /= axisLen;
                }
            }
            else {
                // Hover-enter: snap to the cursor so the ray appears at the finger
                // rather than sliding in from the off-face center. Axis snaps too.
                this._currentRayCenter.x = this._targetRayCenter.x;
                this._currentRayCenter.y = this._targetRayCenter.y;
                this._currentRayAxis.x = this._targetRayAxis.x;
                this._currentRayAxis.y = this._targetRayAxis.y;
                this._rayHovering = true;
            }
            this.beveledPrism.setRayCenter(this._currentRayCenter);
            this.beveledPrism.setRayAxis(this._currentRayAxis);
        }
        else {
            // Hover ended: snap the center off-face so the gaussian vanishes
            // (strength is hardcoded in the shader), then disable the loop so
            // idle buttons cost nothing.
            this._rayHovering = false;
            this._currentRayCenter.x = BeveledPrismVisual.RAY_OFF_CENTER;
            this._currentRayCenter.y = BeveledPrismVisual.RAY_OFF_CENTER;
            this.beveledPrism.setRayCenter(this._currentRayCenter);
            if (this._rayUpdateEvent) {
                this._rayUpdateEvent.enabled = false;
            }
        }
    }
    // TrackedHand for a hovering hand interactor, or null for mouse/mobile/
    // other input types (callers fall back to the authored beam axis).
    resolveHand(interactor) {
        if ((interactor.inputType & Interactor_1.InteractorInputType.LeftHand) === Interactor_1.InteractorInputType.LeftHand) {
            return HandInputData_1.HandInputData.getInstance().getHand("left");
        }
        if ((interactor.inputType & Interactor_1.InteractorInputType.RightHand) === Interactor_1.InteractorInputType.RightHand) {
            return HandInputData_1.HandInputData.getInstance().getHand("right");
        }
        return null;
    }
    applyStyleParameters(parameters) {
        super.applyStyleParameters(parameters);
        this.applyStyleProperty(parameters, "prismColors", {
            default: (value) => (this.defaultPrismColors = value),
            hovered: (value) => (this.hoveredPrismColors = value),
            triggered: (value) => (this.triggeredPrismColors = value),
            inactive: (value) => (this.inactivePrismColors = value),
            toggledDefault: (value) => (this.toggledDefaultPrismColors = value),
            toggledHovered: (value) => (this.toggledHoveredPrismColors = value),
            toggledTriggered: (value) => (this.toggledTriggeredPrismColors = value)
        });
        this.applyStyleProperty(parameters, "extrusion", {
            default: (value) => (this.defaultExtrusion = value),
            hovered: (value) => (this.hoveredExtrusion = value),
            triggered: (value) => (this.triggeredExtrusion = value),
            inactive: (value) => (this.inactiveExtrusion = value),
            toggledDefault: (value) => (this.toggledDefaultExtrusion = value),
            toggledHovered: (value) => (this.toggledHoveredExtrusion = value),
            toggledTriggered: (value) => (this.toggledTriggeredExtrusion = value)
        });
        this.applyStyleProperty(parameters, "bodyDepthScale", {
            default: (value) => (this.defaultBodyDepthScale = value),
            hovered: (value) => (this.hoveredBodyDepthScale = value),
            triggered: (value) => (this.triggeredBodyDepthScale = value),
            inactive: (value) => (this.inactiveBodyDepthScale = value),
            toggledDefault: (value) => (this.toggledDefaultBodyDepthScale = value),
            toggledHovered: (value) => (this.toggledHoveredBodyDepthScale = value),
            toggledTriggered: (value) => (this.toggledTriggeredBodyDepthScale = value)
        });
        this.applyStyleProperty(parameters, "matcapRotation", {
            default: (value) => (this.defaultMatcapRotation = value),
            hovered: (value) => (this.hoveredMatcapRotation = value),
            triggered: (value) => (this.triggeredMatcapRotation = value),
            inactive: (value) => (this.inactiveMatcapRotation = value),
            toggledDefault: (value) => (this.toggledDefaultMatcapRotation = value),
            toggledHovered: (value) => (this.toggledHoveredMatcapRotation = value),
            toggledTriggered: (value) => (this.toggledTriggeredMatcapRotation = value)
        });
        this.applyStyleProperty(parameters, "opacity", {
            default: (value) => (this.defaultOpacity = value),
            hovered: (value) => (this.hoveredOpacity = value),
            triggered: (value) => (this.triggeredOpacity = value),
            inactive: (value) => (this.inactiveOpacity = value),
            toggledDefault: (value) => (this.toggledDefaultOpacity = value),
            toggledHovered: (value) => (this.toggledHoveredOpacity = value),
            toggledTriggered: (value) => (this.toggledTriggeredOpacity = value)
        });
        // One-shot geometry: pull bevelRadius / cornerRadius from default. Not
        // state-driven — applied once at theme load and on subsequent style swaps.
        const bevel = parameters.default?.bevelRadius;
        if (bevel !== undefined) {
            this.bevelRadius = bevel;
        }
        const corner = parameters.default?.cornerRadius;
        if (corner !== undefined) {
            this.cornerRadius = corner;
        }
    }
    updateVisualStates() {
        this._beveledPrismVisualStates = new Map([
            [
                Element_1.StateName.default,
                {
                    baseColor: this.baseDefaultColor,
                    prismColors: this.defaultPrismColors,
                    extrusion: this._prismStates.default.extrusion,
                    bodyDepthScale: this._prismStates.default.bodyDepthScale,
                    matcapRotation: this._prismStates.default.matcapRotation,
                    opacity: this._prismStates.default.opacity,
                    shouldPosition: this.defaultShouldPosition,
                    shouldScale: this.defaultShouldScale,
                    localScale: this.defaultScale,
                    localPosition: this.defaultPosition
                }
            ],
            [
                Element_1.StateName.hovered,
                {
                    baseColor: this.baseHoveredColor,
                    prismColors: this.hoveredPrismColors,
                    extrusion: this._prismStates.hovered.extrusion,
                    bodyDepthScale: this._prismStates.hovered.bodyDepthScale,
                    matcapRotation: this._prismStates.hovered.matcapRotation,
                    opacity: this._prismStates.hovered.opacity,
                    shouldPosition: this.hoveredShouldPosition,
                    shouldScale: this.hoveredShouldScale,
                    localScale: this.hoveredScale,
                    localPosition: this.hoveredPosition
                }
            ],
            [
                Element_1.StateName.triggered,
                {
                    baseColor: this.baseTriggeredColor,
                    prismColors: this.triggeredPrismColors,
                    extrusion: this._prismStates.triggered.extrusion,
                    bodyDepthScale: this._prismStates.triggered.bodyDepthScale,
                    matcapRotation: this._prismStates.triggered.matcapRotation,
                    opacity: this._prismStates.triggered.opacity,
                    shouldPosition: this.triggeredShouldPosition,
                    shouldScale: this.triggeredShouldScale,
                    localScale: this.triggeredScale,
                    localPosition: this.triggeredPosition
                }
            ],
            [
                Element_1.StateName.toggledDefault,
                {
                    baseColor: this.baseToggledDefaultColor,
                    prismColors: this.toggledDefaultPrismColors,
                    extrusion: this._prismStates.toggledDefault.extrusion,
                    bodyDepthScale: this._prismStates.toggledDefault.bodyDepthScale,
                    matcapRotation: this._prismStates.toggledDefault.matcapRotation,
                    opacity: this._prismStates.toggledDefault.opacity,
                    shouldPosition: this.toggledDefaultShouldPosition,
                    shouldScale: this.toggledDefaultShouldScale,
                    localScale: this.toggledScale,
                    localPosition: this.toggledPosition
                }
            ],
            [
                Element_1.StateName.toggledHovered,
                {
                    baseColor: this.baseToggledHoveredColor,
                    prismColors: this.toggledHoveredPrismColors,
                    extrusion: this._prismStates.toggledHovered.extrusion,
                    bodyDepthScale: this._prismStates.toggledHovered.bodyDepthScale,
                    matcapRotation: this._prismStates.toggledHovered.matcapRotation,
                    opacity: this._prismStates.toggledHovered.opacity,
                    shouldPosition: this.toggledHoveredShouldPosition,
                    shouldScale: this.toggledHoveredShouldScale,
                    localScale: this.toggledHoveredScale,
                    localPosition: this.toggledHoveredPosition
                }
            ],
            [
                Element_1.StateName.toggledTriggered,
                {
                    baseColor: this.baseToggledTriggeredColor,
                    prismColors: this.toggledTriggeredPrismColors,
                    extrusion: this._prismStates.toggledTriggered.extrusion,
                    bodyDepthScale: this._prismStates.toggledTriggered.bodyDepthScale,
                    matcapRotation: this._prismStates.toggledTriggered.matcapRotation,
                    opacity: this._prismStates.toggledTriggered.opacity,
                    shouldPosition: this.toggledTriggeredShouldPosition,
                    shouldScale: this.toggledTriggeredShouldScale,
                    localScale: this.toggledTriggeredScale,
                    localPosition: this.toggledTriggeredPosition
                }
            ],
            [
                Element_1.StateName.error,
                {
                    baseColor: this.baseErrorColor,
                    prismColors: this.defaultPrismColors,
                    extrusion: this._prismStates.default.extrusion,
                    bodyDepthScale: this._prismStates.default.bodyDepthScale,
                    matcapRotation: this._prismStates.default.matcapRotation,
                    opacity: this._prismStates.default.opacity,
                    shouldPosition: this.defaultShouldPosition,
                    shouldScale: this.defaultShouldScale,
                    localScale: this.errorScale,
                    localPosition: this.errorPosition
                }
            ],
            [
                Element_1.StateName.errorHovered,
                {
                    baseColor: this.baseErrorColor,
                    prismColors: this.hoveredPrismColors,
                    extrusion: this._prismStates.hovered.extrusion,
                    bodyDepthScale: this._prismStates.hovered.bodyDepthScale,
                    matcapRotation: this._prismStates.hovered.matcapRotation,
                    opacity: this._prismStates.hovered.opacity,
                    shouldPosition: this.hoveredShouldPosition,
                    shouldScale: this.hoveredShouldScale,
                    localScale: this.hoveredScale,
                    localPosition: this.errorPosition
                }
            ],
            [
                Element_1.StateName.inactive,
                {
                    baseColor: this.baseInactiveColor,
                    prismColors: this.inactivePrismColors,
                    extrusion: this._prismStates.inactive.extrusion,
                    bodyDepthScale: this._prismStates.inactive.bodyDepthScale,
                    matcapRotation: this._prismStates.inactive.matcapRotation,
                    opacity: this._prismStates.inactive.opacity,
                    shouldPosition: this.inactiveShouldPosition,
                    shouldScale: this.inactiveShouldScale,
                    localScale: this.inactiveScale,
                    localPosition: this.inactivePosition
                }
            ]
        ]);
        super.updateVisualStates();
    }
    get beveledPrism() {
        return this._visualComponent;
    }
    set beveledPrism(value) {
        this._visualComponent = value;
    }
}
exports.BeveledPrismVisual = BeveledPrismVisual;
BeveledPrismVisual.CONTENT_Z_EPSILON = 0.1;
// Multiplier on animateDuration for opacity HIDE direction only.
// PrismGhost reads as "fade up fast / fade out slow" with ~1.75× the
// base duration on the way down.
BeveledPrismVisual.HIDE_DURATION_SCALE = 1.75;
// Cursor-following ray. Driven per-frame while hovered: the ray center
// tracks the interactor's hit point (projected into face space).
// Replaces the old matcap cursor-follow. Ray strength is hardcoded in
// the shader, so on/off is gated purely by the center — when no
// interactor hovers we push it far off-face (RAY_OFF_CENTER) and the
// shader's gaussian falloff makes the ray vanish. The world→local
// projection + follow smoothing live here so the shader stays cheap.
BeveledPrismVisual.RAY_OFF_CENTER = 100;
// Time-constant of the follow-smoothing lerp, in seconds. ~90 ms gives a
// smooth follow that actually smooths at 60-90 fps (0.04 was so tight it was
// near-snap and jittery at low fps); raise for slower, lower for snappier.
BeveledPrismVisual.RAY_SMOOTHING_TC = 0.09;
// Beam axis (face space, unit-ish). While a hand hovers it follows the
// hand's knuckle line (index→pinky) projected onto the face, so the
// streak's angle turns with the wrist; mouse/mobile keep the authored
// -20° default. Smoothed like the center; sign is irrelevant (the beam
// is symmetric around the cursor).
BeveledPrismVisual.RAY_DEFAULT_AXIS = new vec2(0.93969, -0.34202);
// Toggled-idle "breathing": while a toggle rests in its on state the FACE
// matcap (front/back flat faces only — the shader masks by faceRegion)
// slowly rotates back and forth. Sine from phase 0, so every entry into
// toggledDefault starts gently from the authored position; on exit the
// loop disables and pushes 0, snapping the matcap back to authored for
// every other state.
BeveledPrismVisual.BREATH_AMPLITUDE_DEG = 6;
BeveledPrismVisual.BREATH_PERIOD_S = 4;
//# sourceMappingURL=BeveledPrismVisual.js.map