"use strict";
/**
 * Motion — the engine's public verbs.
 *
 * Two layers, both public:
 *  - Verbs (this file): to / from / fromTo / set, timelines, retained handles.
 *    For apps, bespoke work, and everything under the hood.
 *  - The typed intent catalog (`Intents.expand(refs)` in SpecIntents.ts): the
 *    only layer UIKit components use — the hard "motion is data" rule.
 *    Numbers live in the token library and in registered MotionProfiles,
 *    never in component code.
 *
 * The engine layer is deliberately self-contained: no profile or intent
 * imports — the catalog builds ON the verbs, never the other way around.
 *
 * `from()` is the enter idiom: layout settles the real end state, the
 * animation reads it off the live target and animates back to it from an
 * offset. Destinations are never stored, so they can never go stale.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Motion = void 0;
const MotionTicker_1 = require("./MotionTicker");
const Timeline_1 = require("./Timeline");
const Tween_1 = require("./Tween");
function startTween(target, vars) {
    const tween = new Tween_1.Tween(target, vars);
    // Frame-zero semantics: bind, capture, claim the registry key, and write
    // the initial value on the calling frame — never a one-frame flash.
    tween.activate(true);
    MotionTicker_1.MotionTicker.getInstance().add(tween);
    return tween;
}
/** Animate current → value. */
function to(target, vars) {
    return startTween(target, {
        channel: vars.channel,
        to: vars.value,
        duration: vars.duration,
        ease: vars.ease,
        delay: vars.delay,
        repeat: vars.repeat,
        yoyo: vars.yoyo,
        scope: vars.scope,
        onStart: vars.onStart,
        onFinish: vars.onFinish
    });
}
/**
 * Animate value → current (the enter idiom). The destination is captured from
 * the live target at activation — after layout has settled it. For content
 * created THIS frame, force a layout pass first (`forceLayout()` at any
 * container level) so the capture doesn't read pre-layout values.
 */
function from(target, vars) {
    return startTween(target, {
        channel: vars.channel,
        from: vars.value,
        duration: vars.duration,
        ease: vars.ease,
        delay: vars.delay,
        repeat: vars.repeat,
        yoyo: vars.yoyo,
        scope: vars.scope,
        onStart: vars.onStart,
        onFinish: vars.onFinish
    });
}
/** Animate from → value, both explicit. */
function fromTo(target, vars) {
    return startTween(target, {
        channel: vars.channel,
        from: vars.from,
        to: vars.value,
        duration: vars.duration,
        ease: vars.ease,
        delay: vars.delay,
        repeat: vars.repeat,
        yoyo: vars.yoyo,
        scope: vars.scope,
        onStart: vars.onStart,
        onFinish: vars.onFinish
    });
}
/**
 * Multi-step motion as data on a STANDALONE tween — the stops walk in order,
 * and one tween owns the property for the whole move.
 *
 * Its own verb rather than a field on `to`/`from`/`fromTo`, because a tween
 * takes either a destination or keyframes and never both. Needed for any loop
 * with internal structure: a repeating cycle that travels, holds, then rests
 * is not one from→to pair, and `delay` applies once rather than per cycle.
 * (Inside a timeline, pass keyframes to `Timeline.add` instead.)
 */
function keyframes(target, vars) {
    return startTween(target, {
        channel: vars.channel,
        keyframes: vars.keyframes,
        from: vars.from,
        duration: vars.duration,
        ease: vars.ease,
        delay: vars.delay,
        repeat: vars.repeat,
        yoyo: vars.yoyo,
        scope: vars.scope,
        onStart: vars.onStart,
        onFinish: vars.onFinish
    });
}
/**
 * Zero-duration write: kills the live tweens on the channel's claim keys,
 * writes once. The reduced-motion and recycle path.
 */
function set(target, vars) {
    const keys = vars.channel.claims ?? [vars.channel.id];
    for (let i = 0; i < keys.length; i++) {
        (0, Tween_1.killTweensOf)(target, keys[i]);
    }
    vars.channel.bind(target).write(vars.value);
}
/**
 * Retained, retargetable per-channel handle (quickTo semantics): call it with
 * a new destination and the property re-tweens from wherever it currently is.
 *
 * Genuinely retained: the handle owns ONE persistent driver and retargets it
 * in place — no per-call tween, binding, registry, or scope-entry churn, so
 * it is safe at pointer/slider frequency. If the driver is killed externally
 * (killTweensOf, an overwriting tween, scope revert), the next call rebuilds
 * it.
 */
function handle(target, channel, base = {}) {
    let driver = null;
    return (value) => {
        if (driver === null || driver.isKilled) {
            driver = new Tween_1.Tween(target, {
                channel,
                to: value,
                duration: base.duration,
                ease: base.ease,
                scope: base.scope
            });
            driver.activate(true);
        }
        else {
            driver.retarget(value);
        }
        // Idempotent: re-adds the driver if it settled and left the ticker.
        MotionTicker_1.MotionTicker.getInstance().add(driver);
        return driver;
    };
}
function timeline(vars = {}) {
    return new Timeline_1.Timeline(vars);
}
exports.Motion = {
    to,
    from,
    fromTo,
    keyframes,
    set,
    handle,
    timeline,
    killTweensOf: Tween_1.killTweensOf,
    getTweensOf: Tween_1.getTweensOf,
    isTweening: Tween_1.isTweening,
    /** Global clock multiplier — slow-motion debugging, reduced-motion lever. */
    get timeScale() {
        return MotionTicker_1.MotionTicker.getInstance().timeScale;
    },
    set timeScale(value) {
        MotionTicker_1.MotionTicker.getInstance().timeScale = value;
    }
};
//# sourceMappingURL=Motion.js.map