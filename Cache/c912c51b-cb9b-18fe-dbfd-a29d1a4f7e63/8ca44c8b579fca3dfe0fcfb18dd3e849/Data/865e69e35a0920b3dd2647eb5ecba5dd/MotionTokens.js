"use strict";
/**
 * The Motion token library — first-class and Motion-owned.
 *
 * All motion numbers live here (and in registered profiles), nowhere else.
 * A MotionProfile is PURE DATA — durations, eases, staggers. Design systems
 * contribute rather than own: register a profile at startup and switching
 * profiles switches the feel; no profile registered means these library
 * defaults. (Deliberately NOT the theme componentData pattern — Motion works
 * without ThemeService, is typed end to end, and doesn't collide with
 * Themes/ work. Precedent: TextStylePresets.)
 *
 * The founding values are the System 3.0 motion properties (spec slide 3) and
 * the spec's per-intent choreography (recipes). Intent implementations live
 * in the typed catalog (SpecIntents.ts) and receive the profile explicitly;
 * the comfort/reduced-motion policy sits on every intent invocation — one
 * switch, system-wide. Resolution is intent-construction-time: retained
 * timelines keep the values they were built with.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.cubicBezier = exports.defaultMotionProfile = exports.MIN_LOOP_LEG_SECONDS = void 0;
exports.ensureProfileValidated = ensureProfileValidated;
exports.makeMotionProfile = makeMotionProfile;
exports.registerMotionProfile = registerMotionProfile;
exports.setActiveMotionProfile = setActiveMotionProfile;
exports.getActiveMotionProfile = getActiveMotionProfile;
exports.setMotionPolicy = setMotionPolicy;
exports.applyMotionPolicy = applyMotionPolicy;
const Eases_1 = require("Motion.lspkg/Eases");
Object.defineProperty(exports, "cubicBezier", { enumerable: true, get: function () { return Eases_1.cubicBezier; } });
/** The floor the intent builders put under a derived keyframe leg (a
 * zero-length segment would divide by zero). Validation rejects recipes
 * whose derived legs would need it — on a looping multi-driver build the
 * floor changes one driver's total and desyncs the set. */
exports.MIN_LOOP_LEG_SECONDS = 0.001;
/** Recursively freezes a profile — registered profiles are readonly snapshots. */
function freezeProfile(profile) {
    Object.freeze(profile.durations);
    Object.freeze(profile.eases);
    Object.freeze(profile.staggers.tight);
    Object.freeze(profile.staggers.base);
    Object.freeze(profile.staggers);
    Object.freeze(profile.recipes.expand);
    Object.freeze(profile.recipes.expand.itemFade);
    Object.freeze(profile.recipes.notificationExpand);
    Object.freeze(profile.recipes.drawerSlide);
    Object.freeze(profile.recipes.dialogEnter);
    Object.freeze(profile.recipes.horizonReveal);
    Object.freeze(profile.recipes.cardMorph);
    Object.freeze(profile.recipes.lateralPage);
    Object.freeze(profile.recipes.breadcrumb);
    Object.freeze(profile.recipes.carousel.segmentEases);
    Object.freeze(profile.recipes.carousel);
    Object.freeze(profile.recipes.loadingBar);
    Object.freeze(profile.recipes.skeletonPulse);
    Object.freeze(profile.recipes);
    return Object.freeze(profile);
}
function assertFiniteNonNegative(value, what, profileName) {
    if (value !== undefined && !(isFinite(value) && value >= 0)) {
        throw new Error(`Motion: profile "${profileName}" has an invalid ${what}: ${value}`);
    }
}
/**
 * For SIGNED choreography values — offsets, pushes, angles. Their sign is
 * meaningful (a Z push recedes one way in a camera-child scene and the other
 * in world space; carousel offsets travel left or right), so only finiteness
 * is a correctness question here.
 */
function assertFinite(value, what, profileName) {
    if (value !== undefined && !isFinite(value)) {
        throw new Error(`Motion: profile "${profileName}" has an invalid ${what}: ${value}`);
    }
}
function assertUnitRange(value, what, profileName) {
    if (value !== undefined && !(isFinite(value) && value >= 0 && value <= 1)) {
        throw new Error(`Motion: profile "${profileName}" needs ${what} within 0..1: ${value}`);
    }
}
/** An ease, or a [reverse, forward] / [segmentA, segmentB] pair of eases. */
function assertEases(value, what, profileName) {
    if (value === undefined) {
        return;
    }
    if (Array.isArray(value)) {
        const pair = value;
        if (pair.length !== 2 || typeof pair[0] !== "function" || typeof pair[1] !== "function") {
            throw new Error(`Motion: profile "${profileName}" needs ${what} to be two ease functions`);
        }
        return;
    }
    if (typeof value !== "function") {
        throw new Error(`Motion: profile "${profileName}" needs ${what} to be an ease function`);
    }
}
function validateProfile(profile) {
    const d = profile.durations;
    const durationKeys = ["enter", "exit", "base", "quick", "spawn", "sweep"];
    for (const key of durationKeys) {
        assertFiniteNonNegative(d[key], `durations.${key}`, profile.name);
    }
    const staggerKeys = ["tight", "base"];
    for (const key of staggerKeys) {
        const s = profile.staggers[key];
        assertFiniteNonNegative(s.each, `staggers.${key}.each`, profile.name);
        assertFiniteNonNegative(s.amount, `staggers.${key}.amount`, profile.name);
        assertFiniteNonNegative(s.base, `staggers.${key}.base`, profile.name);
    }
    const r = profile.recipes;
    assertFiniteNonNegative(r.expand.itemFade[0], "recipes.expand.itemFade[0]", profile.name);
    assertFiniteNonNegative(r.expand.itemFade[1], "recipes.expand.itemFade[1]", profile.name);
    assertFiniteNonNegative(r.expand.revealDelay, "recipes.expand.revealDelay", profile.name);
    assertFiniteNonNegative(r.expand.collapseStageOverlap, "recipes.expand.collapseStageOverlap", profile.name);
    assertFiniteNonNegative(r.notificationExpand.revealFade, "recipes.notificationExpand.revealFade", profile.name);
    assertFiniteNonNegative(r.notificationExpand.revealDelay, "recipes.notificationExpand.revealDelay", profile.name);
    assertFiniteNonNegative(r.dialogEnter.popScale, "recipes.dialogEnter.popScale", profile.name);
    assertFiniteNonNegative(r.horizonReveal.scaleFrom, "recipes.horizonReveal.scaleFrom", profile.name);
    assertFiniteNonNegative(r.horizonReveal.fade, "recipes.horizonReveal.fade", profile.name);
    assertFiniteNonNegative(r.horizonReveal.closeFade, "recipes.horizonReveal.closeFade", profile.name);
    assertFiniteNonNegative(r.horizonReveal.closeFadeDelay, "recipes.horizonReveal.closeFadeDelay", profile.name);
    assertFiniteNonNegative(r.horizonReveal.closeDuration, "recipes.horizonReveal.closeDuration", profile.name);
    assertFiniteNonNegative(r.cardMorph.crossfade, "recipes.cardMorph.crossfade", profile.name);
    assertFiniteNonNegative(r.cardMorph.revealDelay, "recipes.cardMorph.revealDelay", profile.name);
    assertFiniteNonNegative(r.cardMorph.closeCrossfade, "recipes.cardMorph.closeCrossfade", profile.name);
    assertFiniteNonNegative(r.cardMorph.closeRestoreDelay, "recipes.cardMorph.closeRestoreDelay", profile.name);
    assertFiniteNonNegative(r.lateralPage.fade, "recipes.lateralPage.fade", profile.name);
    assertFiniteNonNegative(r.breadcrumb.stepFade, "recipes.breadcrumb.stepFade", profile.name);
    assertFiniteNonNegative(r.breadcrumb.stepFadeDelay, "recipes.breadcrumb.stepFadeDelay", profile.name);
    assertFiniteNonNegative(r.carousel.segment, "recipes.carousel.segment", profile.name);
    assertFiniteNonNegative(r.carousel.fade, "recipes.carousel.fade", profile.name);
    assertFiniteNonNegative(r.carousel.fadeDelay, "recipes.carousel.fadeDelay", profile.name);
    assertFiniteNonNegative(r.loadingBar.period, "recipes.loadingBar.period", profile.name);
    assertFiniteNonNegative(r.loadingBar.headTravel, "recipes.loadingBar.headTravel", profile.name);
    assertFiniteNonNegative(r.loadingBar.lagRise, "recipes.loadingBar.lagRise", profile.name);
    assertFiniteNonNegative(r.loadingBar.entryFade, "recipes.loadingBar.entryFade", profile.name);
    assertFiniteNonNegative(r.loadingBar.exitFade, "recipes.loadingBar.exitFade", profile.name);
    assertFiniteNonNegative(r.loadingBar.fillSmoothing, "recipes.loadingBar.fillSmoothing", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.wavePeriod, "recipes.skeletonPulse.wavePeriod", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.waveDuration, "recipes.skeletonPulse.waveDuration", profile.name);
    // Choreography values a design system can retune. Signed offsets and angles
    // get finiteness only — their sign carries meaning. `hingeDegrees` is
    // deliberately unbounded: how rotation beyond 180° should behave is an open
    // spec question, so a range check here would invent policy.
    assertFinite(r.horizonReveal.hingeDegrees, "recipes.horizonReveal.hingeDegrees", profile.name);
    assertFinite(r.cardMorph.gridZPush, "recipes.cardMorph.gridZPush", profile.name);
    assertFinite(r.breadcrumb.enterSlide, "recipes.breadcrumb.enterSlide", profile.name);
    assertFinite(r.breadcrumb.stepSlide, "recipes.breadcrumb.stepSlide", profile.name);
    assertFinite(r.carousel.exitMidX, "recipes.carousel.exitMidX", profile.name);
    assertFinite(r.carousel.exitMidZ, "recipes.carousel.exitMidZ", profile.name);
    assertFinite(r.carousel.enterStartX, "recipes.carousel.enterStartX", profile.name);
    assertFinite(r.carousel.enterStartZ, "recipes.carousel.enterStartZ", profile.name);
    assertFinite(r.carousel.exitTilt, "recipes.carousel.exitTilt", profile.name);
    assertFinite(r.carousel.entryTilt, "recipes.carousel.entryTilt", profile.name);
    assertFinite(r.carousel.hoverShift, "recipes.carousel.hoverShift", profile.name);
    // A wave direction is an angle like the others — any heading is legal.
    assertFinite(r.skeletonPulse.waveAngleDegrees, "recipes.skeletonPulse.waveAngleDegrees", profile.name);
    // An additive sheen boost has no ceiling to invent (a hot shimmer may
    // exceed 1), so it gets finiteness and a floor only.
    assertFiniteNonNegative(r.skeletonPulse.waveBoost, "recipes.skeletonPulse.waveBoost", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.depthDelay, "recipes.skeletonPulse.depthDelay", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.emberBoost, "recipes.skeletonPulse.emberBoost", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.emberFade, "recipes.skeletonPulse.emberFade", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.handoffFadeOut, "recipes.skeletonPulse.handoffFadeOut", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.handoffFadeIn, "recipes.skeletonPulse.handoffFadeIn", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.handoffScaleFrom, "recipes.skeletonPulse.handoffScaleFrom", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.handoffScaleIn, "recipes.skeletonPulse.handoffScaleIn", profile.name);
    assertEases(r.skeletonPulse.handoffScaleEase, "recipes.skeletonPulse.handoffScaleEase", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.handoffStagger, "recipes.skeletonPulse.handoffStagger", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.handoffGroupStagger, "recipes.skeletonPulse.handoffGroupStagger", profile.name);
    assertFiniteNonNegative(r.skeletonPulse.handoffSiblingStagger, "recipes.skeletonPulse.handoffSiblingStagger", profile.name);
    // Opacity and scale factors are genuinely bounded.
    // Opacity is genuinely bounded. Scale FRACTIONS are not: a dialog popping
    // from 104% or a reveal shrinking in are both legitimate, and bounding them
    // would invent policy the same way a hingeDegrees range would.
    assertUnitRange(r.carousel.dimmed, "recipes.carousel.dimmed", profile.name);
    // Band width is a fraction of the swept span; the pulse floor/peak are opacities.
    // Lag lengths are fractions of the bar; the shader clamps them anyway, but
    // a lag over 1 or under 0 means the recipe no longer says what it means.
    assertUnitRange(r.loadingBar.lagPeak, "recipes.loadingBar.lagPeak", profile.name);
    assertUnitRange(r.loadingBar.lagResidual, "recipes.loadingBar.lagResidual", profile.name);
    assertUnitRange(r.loadingBar.lagCloseAtHead, "recipes.loadingBar.lagCloseAtHead", profile.name);
    assertFiniteNonNegative(r.loadingBar.lagFall, "recipes.loadingBar.lagFall", profile.name);
    // The sweep is THREE standalone repeat:-1 drivers (head / lag / alpha)
    // that stay in phase only because their keyframe totals are all exactly
    // `period`. The builder floors each derived leg at 1 ms independently, so
    // a recipe that leaves a leg without room would desync one driver's total
    // from the others — a drift that compounds every cycle, forever. Reject
    // those recipes here instead of letting the loop quietly fall apart.
    {
        const lb = r.loadingBar;
        const closeTime = lb.headTravel * (0, Eases_1.easeInverse)(lb.headEase, lb.lagCloseAtHead);
        const legs = [
            [lb.period - lb.headTravel, "period - headTravel (the head's parked rest)"],
            [lb.headTravel - lb.entryFade - lb.exitFade, "headTravel - entryFade - exitFade (the lit hold)"],
            [closeTime - lb.lagRise - lb.lagFall, "lagRise + lagFall inside the solved close time (the stretch hold)"]
        ];
        for (const [seconds, meaning] of legs) {
            if (!(seconds >= exports.MIN_LOOP_LEG_SECONDS)) {
                throw new Error(`Motion profile "${profile.name}": recipes.loadingBar leaves no room for ${meaning} — ` +
                    `${seconds.toFixed(4)}s < ${exports.MIN_LOOP_LEG_SECONDS}s would desync the sweep's three looping drivers.`);
            }
        }
    }
    assertUnitRange(r.skeletonPulse.bandWidth, "recipes.skeletonPulse.bandWidth", profile.name);
    assertUnitRange(r.skeletonPulse.pulseMinAlpha, "recipes.skeletonPulse.pulseMinAlpha", profile.name);
    assertUnitRange(r.skeletonPulse.pulseMaxAlpha, "recipes.skeletonPulse.pulseMaxAlpha", profile.name);
    assertEases(r.carousel.segmentEases, "recipes.carousel.segmentEases", profile.name);
    assertEases(r.drawerSlide.ease, "recipes.drawerSlide.ease", profile.name);
    assertEases(r.loadingBar.headEase, "recipes.loadingBar.headEase", profile.name);
    assertEases(r.loadingBar.lagRiseEase, "recipes.loadingBar.lagRiseEase", profile.name);
    assertEases(r.loadingBar.lagFallEase, "recipes.loadingBar.lagFallEase", profile.name);
    const easeKeys = ["enter", "exit", "precise", "linear", "fallback"];
    for (const key of easeKeys) {
        assertEases(profile.eases[key], `eases.${key}`, profile.name);
    }
}
/**
 * Profiles this library froze, and therefore the only ones whose validation
 * can be memoized: a frozen profile cannot change after it is checked.
 *
 * A hand-authored profile handed straight to `options.profile` is NOT frozen,
 * so it is deliberately absent here — memoizing it would let a caller pass a
 * valid object once, mutate a duration to NaN, and have every later call skip
 * the check. Those get re-validated on each construction, which is a cold
 * path (building an intent), never per-frame work.
 */
const libraryFrozenProfiles = new WeakSet();
/** Records a profile as frozen-by-us, so its validation can be memoized. */
function markLibraryFrozen(profile) {
    libraryFrozenProfiles.add(profile);
    return profile;
}
/**
 * Validates a profile, whatever path it arrived by. Frozen library profiles
 * are checked once; anything mutable is checked every time it is used, because
 * it can have changed since the last look.
 */
function ensureProfileValidated(profile) {
    if (libraryFrozenProfiles.has(profile)) {
        return;
    }
    validateProfile(profile);
}
/**
 * Library defaults: the System 3.0 motion properties (shared scales) and the
 * spec's per-intent choreography (recipes). A design-system profile derives
 * from these via {@link makeMotionProfile}.
 */
exports.defaultMotionProfile = markLibraryFrozen(freezeProfile({
    name: "MotionDefaults",
    durations: {
        enter: 0.667,
        exit: 0.5,
        base: 0.333,
        quick: 0.25,
        spawn: 1.0,
        sweep: 2.0
    },
    eases: {
        enter: Eases_1.spec.enter,
        exit: Eases_1.spec.exit,
        precise: Eases_1.spec.precise,
        linear: Eases_1.linear,
        fallback: Eases_1.defaultEase
    },
    staggers: {
        tight: { each: 0.083 },
        base: { each: 0.1 }
    },
    recipes: {
        expand: { itemFade: [0.183, 0.333], revealDelay: 0.333, collapseStageOverlap: 0.117 },
        notificationExpand: { revealFade: 0.333, revealDelay: 0.333 },
        drawerSlide: { ease: [Eases_1.power2.in, Eases_1.power2.out] },
        dialogEnter: { popScale: 0.96 },
        horizonReveal: {
            hingeDegrees: 83,
            scaleFrom: 0.5,
            fade: 0.667,
            closeFade: 0.333,
            closeFadeDelay: 0.333,
            closeDuration: 0.667
        },
        cardMorph: { crossfade: 0.333, revealDelay: 0.333, closeCrossfade: 0.25, closeRestoreDelay: 0.25, gridZPush: 150 },
        lateralPage: { fade: 0.333 },
        breadcrumb: { enterSlide: 60, stepSlide: 30, stepFade: 0.2, stepFadeDelay: 0.167 },
        carousel: {
            segment: 0.333,
            // The spec's split-bezier pair — one continuous ease cut at its midpoint.
            segmentEases: [(0, Eases_1.cubicBezier)(0.33, 0, 0.5, 1), (0, Eases_1.cubicBezier)(0.5, 0, 0.67, 1)],
            exitMidX: -185,
            exitMidZ: -70,
            enterStartX: 50,
            enterStartZ: 50,
            exitTilt: -45,
            entryTilt: 45,
            dimmed: 0.5,
            fade: 0.333,
            fadeDelay: 0.333,
            hoverShift: -80
        },
        loadingBar: {
            period: 2.5,
            headTravel: 2.0,
            // Linear, so "halfway" means the same thing in time and in space: with
            // a front-loaded curve the head crossed mid-bar 8 frames in, which
            // left the reformed streak crawling the second half for 32.
            headEase: Eases_1.linear,
            lagPeak: 0.6,
            lagRise: 0.08,
            lagRiseEase: Eases_1.power2.out,
            lagCloseAtHead: 0.93,
            lagFall: 0.46,
            // Sine in-out: starts and ends at rest, and of the in-out curves it
            // has the flattest velocity peak (π/2 ≈ 1.57× its own average, where
            // a cubic in-out spikes to 3×), so the catch-up never lurches.
            lagFallEase: Eases_1.sine.inOut,
            lagResidual: 0.1,
            entryFade: 0.12,
            exitFade: 0.12,
            fillSmoothing: 0.15
        },
        skeletonPulse: {
            // 3.5 s fits three 0.9 s beats plus the band's crossing without
            // wrapping: 1.8 + 0.9 × pass window ≈ 2.7 < 3.5, with rest to spare.
            wavePeriod: 3.5,
            waveDuration: 1.1,
            waveAngleDegrees: -60,
            // 0.38 of the group span, with the shader holding full brightness
            // across the band's middle half (flat-top profile) — a broad sheen
            // that SITS at its crest. Transit at a point is now ~0.48 s against
            // the 0.45 s depth beat, so cascade levels overlap deliberately.
            bandWidth: 0.38,
            pulseMinAlpha: 0.75,
            pulseMaxAlpha: 1.0,
            // Reference ceiling +8% headroom (art direction 2026-08-24): the
            // spec video's brightest block pixel is #2B2B2B (0.168); ours peaks
            // at 0.168·1.08 ≈ 0.181. Base #242424 (0.141) + waveBoost at the
            // crest + half the ember (its crest-time ramp value) =
            // 0.141+0.034+0.006 = 0.181 — still a sheen, not a flash.
            waveBoost: 0.034,
            depthDelay: 0.45,
            emberBoost: 0.012,
            emberFade: 0.9,
            handoffFadeOut: 0.25,
            handoffFadeIn: 0.333,
            handoffScaleFrom: 0.85,
            handoffScaleIn: 0.9,
            handoffScaleEase: (0, Eases_1.back)(1.0).out,
            // Halved from 0.12/0.15/0.1 (art direction 2026-08-24): the reveal
            // reads as one rolling arrival with heavy overlap — pieces still
            // land in order, the queue just doesn't wait. Per-piece fade and
            // pop durations are untouched.
            handoffGroupStagger: 0.06,
            handoffStagger: 0.08,
            handoffSiblingStagger: 0.05
        }
    }
}));
/**
 * Derives a complete profile from a base (default: the library defaults) plus
 * partial overrides — a design system declares only what it changes.
 */
function makeMotionProfile(overrides, base = exports.defaultMotionProfile) {
    const merged = {
        name: overrides.name,
        durations: { ...base.durations, ...overrides.durations },
        eases: { ...base.eases, ...overrides.eases },
        staggers: { ...base.staggers, ...overrides.staggers },
        recipes: {
            expand: { ...base.recipes.expand, ...overrides.recipes?.expand },
            notificationExpand: { ...base.recipes.notificationExpand, ...overrides.recipes?.notificationExpand },
            drawerSlide: { ...base.recipes.drawerSlide, ...overrides.recipes?.drawerSlide },
            dialogEnter: { ...base.recipes.dialogEnter, ...overrides.recipes?.dialogEnter },
            horizonReveal: { ...base.recipes.horizonReveal, ...overrides.recipes?.horizonReveal },
            cardMorph: { ...base.recipes.cardMorph, ...overrides.recipes?.cardMorph },
            lateralPage: { ...base.recipes.lateralPage, ...overrides.recipes?.lateralPage },
            breadcrumb: { ...base.recipes.breadcrumb, ...overrides.recipes?.breadcrumb },
            carousel: { ...base.recipes.carousel, ...overrides.recipes?.carousel },
            loadingBar: { ...base.recipes.loadingBar, ...overrides.recipes?.loadingBar },
            skeletonPulse: { ...base.recipes.skeletonPulse, ...overrides.recipes?.skeletonPulse }
        }
    };
    // Fail fast where the bad value was authored, not frames later inside a
    // transform write. Registration validates too; so does the intent layer for
    // profiles handed straight to an intent (each object is checked once).
    validateProfile(merged);
    return markLibraryFrozen(freezeProfile(merged));
}
const profiles = new Map();
let activeProfile = exports.defaultMotionProfile;
// The default profile is always registered, so it can always be restored by name.
profiles.set(exports.defaultMotionProfile.name, exports.defaultMotionProfile);
/**
 * Registers (and optionally activates) a profile. Profiles are validated and
 * frozen; registering an existing name explicitly replaces it (with a console
 * note). Profile resolution is INTENT-CONSTRUCTION-TIME: a retained timeline
 * or handle keeps the values it was built with — switching the active profile
 * affects only subsequently created motion. Live rebuild is not a v1 feature.
 */
function registerMotionProfile(profile, activate = false) {
    // Always re-validate here even if this object was memoized: an unfrozen
    // hand-authored profile can have been mutated since it was last seen.
    validateProfile(profile);
    if (profiles.has(profile.name) && profiles.get(profile.name) !== profile) {
        print(`Motion: replacing registered profile "${profile.name}"`);
    }
    profiles.set(profile.name, markLibraryFrozen(freezeProfile(profile)));
    if (activate) {
        activeProfile = profile;
    }
}
function setActiveMotionProfile(name) {
    const profile = profiles.get(name);
    if (profile === undefined) {
        print(`Motion: no profile named "${name}" is registered; keeping "${activeProfile.name}"`);
        return;
    }
    activeProfile = profile;
}
function getActiveMotionProfile() {
    return activeProfile;
}
const ANIMATE = { action: "animate" };
let policy = () => ANIMATE;
function setMotionPolicy(newPolicy) {
    policy = newPolicy;
}
function applyMotionPolicy(context) {
    return policy(context);
}
//# sourceMappingURL=MotionTokens.js.map