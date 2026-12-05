"use strict";
/**
 * The Motion driver core: retained tweens.
 *
 * A Tween is a retained record per (target, channel): normalized playhead,
 * directional durations and eases, lazily captured start/end values, and a
 * pre-compiled write path. Reversal flips direction from wherever the
 * playhead is — interruption is a direction change, never a restart, and no
 * caller ever writes compensation math.
 *
 * Tweens live in a target+property registry keyed by the channel's CLAIM
 * KEYS (`channel.claims`, defaulting to the channel id): activating a tween
 * whose keys collide with a live tween's kills the old one — two animations
 * never fight over one property. Claim keys are how overlapping built-ins
 * stay honest (`position` claims all three axes; every rotation channel
 * claims one shared family). One property has exactly ONE owner: a multi-step
 * move is keyframe data on a single tween (see `keyframes`), and a timeline
 * rejects a second child on the same property.
 * `killTweensOf` / `getTweensOf` / `isTweening` are the query surface.
 *
 * Tween-first, deliberately: interruption is C0 (continue from current value).
 * The shape reserves velocity for a spring future without API breakage.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tween = exports.registry = void 0;
exports.getTweensOf = getTweensOf;
exports.killTweensOf = killTweensOf;
exports.isTweening = isTweening;
const Eases_1 = require("./Eases");
const MotionTypes_1 = require("./MotionTypes");
const MotionValueMath_1 = require("./MotionValueMath");
const DEFAULT_DURATION_SECONDS = 0.333;
const MIN_SEGMENT_SECONDS = 1e-4;
/**
 * True when a directional value is the same whichever way the playhead runs —
 * either it was authored as one value, or as a pair that happens to match.
 */
function sameBothWays(value) {
    if (value === undefined) {
        return true;
    }
    if (Array.isArray(value)) {
        const pair = value;
        return pair[0] === pair[1];
    }
    return true;
}
class MotionRegistry {
    constructor() {
        this.byTarget = new Map();
    }
    coexists(entry, group) {
        return group !== null && entry.group === group;
    }
    claim(target, keys, tween, group) {
        let channels = this.byTarget.get(target);
        if (channels === undefined) {
            channels = new Map();
        }
        // Kill first, attach second: a kill cascades into release() and can
        // detach entries, so deciding and mutating in one pass would race itself.
        for (let i = 0; i < keys.length; i++) {
            const existing = channels.get(keys[i]);
            if (existing === undefined || this.coexists(existing, group)) {
                continue;
            }
            const doomed = existing.tweens.slice();
            for (let d = 0; d < doomed.length; d++) {
                if (doomed[d] !== tween) {
                    doomed[d].kill();
                }
            }
        }
        for (let i = 0; i < keys.length; i++) {
            const existing = channels.get(keys[i]);
            if (existing !== undefined && this.coexists(existing, group)) {
                if (existing.tweens.indexOf(tween) < 0) {
                    existing.tweens.push(tween);
                }
                continue;
            }
            channels.set(keys[i], { group, tweens: [tween] });
        }
        this.byTarget.set(target, channels);
    }
    release(target, keys, tween) {
        const channels = this.byTarget.get(target);
        if (channels === undefined) {
            return;
        }
        for (let i = 0; i < keys.length; i++) {
            const entry = channels.get(keys[i]);
            if (entry === undefined) {
                continue;
            }
            const index = entry.tweens.indexOf(tween);
            if (index >= 0) {
                entry.tweens.splice(index, 1);
            }
            if (entry.tweens.length === 0) {
                channels.delete(keys[i]);
            }
        }
        if (channels.size === 0) {
            this.byTarget.delete(target);
        }
    }
    getTweensOf(target) {
        const channels = this.byTarget.get(target);
        if (channels === undefined) {
            return [];
        }
        const seen = new Set();
        channels.forEach((entry) => {
            for (let i = 0; i < entry.tweens.length; i++) {
                seen.add(entry.tweens[i]);
            }
        });
        const result = [];
        seen.forEach((tween) => result.push(tween));
        return result;
    }
    /** `key` matches claim keys (a channel id for single-claim channels). */
    killTweensOf(target, key) {
        const channels = this.byTarget.get(target);
        if (channels === undefined) {
            return;
        }
        if (key !== undefined) {
            const entry = channels.get(key);
            if (entry !== undefined) {
                // Copy: killing mutates the entry through release().
                const doomed = entry.tweens.slice();
                for (let i = 0; i < doomed.length; i++) {
                    doomed[i].kill();
                }
            }
            return;
        }
        const all = this.getTweensOf(target);
        for (let i = 0; i < all.length; i++) {
            all[i].kill();
        }
    }
    isTweening(target) {
        const channels = this.byTarget.get(target);
        return channels !== undefined && channels.size > 0;
    }
}
exports.registry = new MotionRegistry();
class Tween {
    constructor(target, vars) {
        /**
         * Reserved for the spring future: velocity-preserving interruption (C1)
         * slots in here without changing the tween API. Unused in the tween pass.
         */
        this.velocity = null;
        /**
         * Children of one timeline share a group, so their claims coexist instead of
         * killing each other at the frame-zero pre-write — they animate DIFFERENT
         * properties of the same target (two children on one property are rejected).
         * null = standalone; overwrites and is overwritten normally.
         */
        this.claimGroup = null;
        this.binding = null;
        this.lerp = null;
        this.startValue = null;
        this.endValue = null;
        /** Keyframe path: the ordered stops, start value first. */
        this.stops = null;
        /**
         * Both directions compiled once at activation — legs, per-leg durations and
         * eases, and cumulative ends. Precompiled rather than rebuilt on every flip
         * so a direction change allocates nothing and so the continuity remap has
         * the other direction's schedule to solve against.
         */
        this.pathForward = null;
        this.pathReverse = null;
        /** Lazily computed: see `retraces`. */
        this.symmetric = null;
        /** Normalized playhead 0..1. */
        this.t = 0;
        this.forward = true;
        this.activated = false;
        this.started = false;
        this.killed = false;
        this.settled = false;
        this.claimed = false;
        this.delayRemaining = 0;
        this.cyclesRemaining = 0;
        this.target = target;
        this.vars = vars;
        this.delayRemaining = vars.delay ?? 0;
        this.cyclesRemaining = vars.repeat ?? 0;
        if (vars.scope !== undefined) {
            vars.scope.noteTween(this);
        }
    }
    get isKilled() {
        return this.killed;
    }
    get isSettled() {
        return this.settled;
    }
    get isForward() {
        return this.forward;
    }
    /** Raw time fraction (not eased). */
    get progress() {
        return this.t;
    }
    durationFor(forward) {
        const compiled = this.pathFor(forward);
        if (compiled !== null) {
            // The compiled total, not a re-sum of authored values: legs are floored
            // at MIN_SEGMENT_SECONDS, and scheduling must agree with interpolation.
            return compiled.total;
        }
        const keyframes = this.vars.keyframes;
        if (keyframes !== undefined && keyframes.length > 0) {
            // Pre-activation (windows resolve before the first write).
            let total = 0;
            for (let i = 0; i < keyframes.length; i++) {
                const authored = (0, MotionTypes_1.resolveDirectional)(keyframes[i].duration ?? this.vars.duration ?? DEFAULT_DURATION_SECONDS, forward);
                total += authored > MIN_SEGMENT_SECONDS ? authored : MIN_SEGMENT_SECONDS;
            }
            return total;
        }
        return (0, MotionTypes_1.resolveDirectional)(this.vars.duration ?? DEFAULT_DURATION_SECONDS, forward);
    }
    /**
     * Segments for the active direction. Reverse RETRACES: the stops are walked
     * back to front, each segment interpolating from the later stop toward the
     * earlier one, with that segment's reverse duration and curve. This is why a
     * keyframe path reverses correctly where sequenced sibling tweens could not.
     */
    buildPathTable(forward) {
        const stops = this.stops;
        const keyframes = this.vars.keyframes;
        if (stops === null || keyframes === undefined) {
            return null;
        }
        const segments = [];
        const count = keyframes.length;
        let cumulative = 0;
        for (let step = 0; step < count; step++) {
            // Forward: leg `step` runs stops[step] → stops[step+1]. Reverse: the
            // same legs back to front, each one flipped, so reverse RETRACES.
            const index = forward ? step : count - 1 - step;
            const frame = keyframes[index];
            const a = forward ? stops[index] : stops[index + 1];
            const b = forward ? stops[index + 1] : stops[index];
            const authored = (0, MotionTypes_1.resolveDirectional)(frame.duration ?? this.vars.duration ?? DEFAULT_DURATION_SECONDS, forward);
            if (!(isFinite(authored) && authored >= 0)) {
                // Reject here rather than clamping silently: scheduling sums the
                // authored values while interpolation clamps them, so an invalid one
                // makes the two disagree about where a leg ends.
                throw new Error(`Motion: keyframe ${index} has an invalid duration: ${authored}`);
            }
            const duration = authored > MIN_SEGMENT_SECONDS ? authored : MIN_SEGMENT_SECONDS;
            cumulative += duration;
            segments.push({
                index,
                lerp: (0, MotionValueMath_1.compileLerp)(a, b),
                duration,
                ease: (0, MotionTypes_1.resolveDirectional)(frame.ease ?? this.vars.ease ?? Eases_1.defaultEase, forward),
                endsAt: cumulative
            });
        }
        return { segments, total: cumulative };
    }
    pathFor(forward) {
        return forward ? this.pathForward : this.pathReverse;
    }
    /** The leg containing `travelled` seconds, plus progress along that leg. */
    locate(table, travelled) {
        const segments = table.segments;
        for (let i = 0; i < segments.length; i++) {
            const segment = segments[i];
            if (travelled <= segment.endsAt || i === segments.length - 1) {
                const startsAt = segment.endsAt - segment.duration;
                const local = (travelled - startsAt) / segment.duration;
                return { segment, local: local < 0 ? 0 : local > 1 ? 1 : local };
            }
        }
        const last = segments[segments.length - 1];
        return { segment: last, local: 1 };
    }
    segmentByIndex(table, index) {
        const segments = table.segments;
        for (let i = 0; i < segments.length; i++) {
            if (segments[i].index === index) {
                return segments[i];
            }
        }
        return segments[0];
    }
    /**
     * The raw progress under `toForward` that renders the SAME value currently
     * rendered at `rawT` under `fromForward` — the interruption contract.
     *
     * A two-point tween only needs its effective curve inverted. A keyframe path
     * needs the leg as well: each leg has its own endpoints, duration and ease
     * per direction, so inverting a single tween-level curve lands on a
     * different value (it did: reversing mid-leg used to jump). Solve inside the
     * leg instead — same canonical leg, endpoints swapped, so the interpolation
     * parameter becomes 1−p — then convert back through the other direction's
     * cumulative schedule.
     */
    remapRawProgress(rawT, fromForward, toForward) {
        if (this.retraces) {
            // Nothing to solve: the rendered value at `rawT` is the same number in
            // either direction, so the playhead stays exactly where it is.
            return rawT;
        }
        if (fromForward === toForward) {
            return rawT;
        }
        const clampedIn = rawT < 0 ? 0 : rawT > 1 ? 1 : rawT;
        const fromTable = this.pathFor(fromForward);
        const toTable = this.pathFor(toForward);
        if (fromTable === null || toTable === null) {
            const easedValue = this.easedValueAt(clampedIn, fromForward);
            return toForward
                ? (0, Eases_1.easeInverse)(this.easeFor(true), easedValue)
                : 1 - (0, Eases_1.easeInverse)(this.easeFor(false), 1 - easedValue);
        }
        const travelled = (fromForward ? clampedIn : 1 - clampedIn) * fromTable.total;
        const located = this.locate(fromTable, travelled);
        // Rendered interpolation parameter between this leg's oriented endpoints.
        const rendered = located.segment.ease(located.local);
        const target = this.segmentByIndex(toTable, located.segment.index);
        // Endpoints are swapped in the other direction, so the same value sits at
        // 1 − rendered along the flipped leg.
        const local = (0, Eases_1.easeInverse)(target.ease, 1 - rendered);
        const travelledTo = target.endsAt - target.duration + local * target.duration;
        const u = toTable.total > 0 ? travelledTo / toTable.total : 0;
        const clampedOut = u < 0 ? 0 : u > 1 ? 1 : u;
        return toForward ? clampedOut : 1 - clampedOut;
    }
    easeFor(forward) {
        return (0, MotionTypes_1.resolveDirectional)(this.vars.ease ?? Eases_1.defaultEase, forward);
    }
    /**
     * True when nothing about this tween is authored per-direction, so reverse
     * can be a literal RETRACE: the forward curve, walked backwards.
     *
     * That is the difference between the two reversal models. A retrace is
     * exactly continuous at any interruption for free — the value at a given
     * playhead is the same number whichever way the playhead is travelling — and
     * it is what "undo this move" means. A per-direction schedule cannot be:
     * flipping swaps the curve under the playhead, so the value moves. The spec
     * genuinely needs per-direction timing in places (collapse is not expand
     * backwards), so this is a property of each tween, not a global mode.
     */
    get retraces() {
        if (this.symmetric === null) {
            this.symmetric = this.computeSymmetry();
        }
        return this.symmetric;
    }
    computeSymmetry() {
        if (!sameBothWays(this.vars.duration) || !sameBothWays(this.vars.ease)) {
            return false;
        }
        const keyframes = this.vars.keyframes;
        if (keyframes !== undefined) {
            for (let i = 0; i < keyframes.length; i++) {
                if (!sameBothWays(keyframes[i].duration) || !sameBothWays(keyframes[i].ease)) {
                    return false;
                }
            }
        }
        return true;
    }
    /**
     * The effective eased progress at a raw playhead fraction. A reverse ease
     * describes the reverse MOTION's feel, so it applies to reverse progress
     * (1−t), mirrored back: `1 − ease(1 − t)`. Evaluating `ease(t)` backwards
     * would invert the curve's acceleration — an ease-in exit would decelerate.
     * Endpoints map to endpoints under both forms, so settle values are exact.
     */
    easedValueAt(rawT, forward) {
        const ease = this.easeFor(forward);
        return forward ? ease(rawT) : 1 - ease(1 - rawT);
    }
    /**
     * Binds the channel, captures whichever endpoint the vars left implicit,
     * claims the registry key (overwriting any live tween on it), and performs
     * the frame-zero write so there is never a flash of the wrong state.
     *
     * Capture reads the live target — the "layout is the reference" rule. On a
     * spawn frame this can observe pre-layout values (known risk #1); callers
     * animating freshly-created content force a layout pass first or defer one
     * frame. The test scene exercises exactly this.
     */
    activate(forward) {
        if (this.killed) {
            return;
        }
        this.forward = forward;
        if (this.activated) {
            return;
        }
        this.activated = true;
        this.binding = this.vars.channel.bind(this.target);
        if (this.vars.scope !== undefined) {
            this.vars.scope.noteRestValue(this.target, this.vars.channel.id, this.binding);
        }
        const from = this.vars.from !== undefined ? this.vars.from : (0, MotionValueMath_1.copyValue)(this.binding.read());
        const keyframes = this.vars.keyframes;
        if (keyframes !== undefined && keyframes.length === 0) {
            throw new Error("Motion: `keyframes` was empty — give it at least one stop, or use `to`");
        }
        if (keyframes !== undefined && keyframes.length > 0) {
            if (this.vars.to !== undefined) {
                // Ambiguous authoring: a path already ends at its last stop, so `to`
                // would be silently ignored. Say so instead of guessing.
                throw new Error("Motion: a tween takes either `to` or `keyframes`, not both");
            }
            const stops = [from];
            for (let i = 0; i < keyframes.length; i++) {
                stops.push((0, MotionValueMath_1.copyValue)(keyframes[i].value));
            }
            this.stops = stops;
            this.startValue = stops[0];
            this.endValue = stops[stops.length - 1];
            this.pathForward = this.buildPathTable(true);
            this.pathReverse = this.buildPathTable(false);
            this.lerp = (0, MotionValueMath_1.compileLerp)(stops[0], stops[stops.length - 1]);
        }
        else {
            const to = this.vars.to !== undefined ? this.vars.to : (0, MotionValueMath_1.copyValue)(this.binding.read());
            this.startValue = from;
            this.endValue = to;
            this.lerp = (0, MotionValueMath_1.compileLerp)(from, to);
        }
        this.ensureClaimed();
        this.t = forward ? 0 : 1;
        this.writeAt(this.t);
    }
    /**
     * Registry ownership is claim/release, separate from activation: a claimed
     * tween owns its (target, channel) key and shows up in isTweening; a settled
     * one releases the key but stays replayable — the claim is reacquired on the
     * next apply.
     */
    claimKeys() {
        return this.vars.channel.claims ?? [this.vars.channel.id];
    }
    ensureClaimed() {
        if (!this.claimed && !this.killed) {
            exports.registry.claim(this.target, this.claimKeys(), this, this.claimGroup);
            this.claimed = true;
        }
    }
    /**
     * Claims the registry key WITHOUT activating — no binding, no frame-zero
     * capture, no write. A timeline calls this on every child when it starts
     * playing so a chain member scheduled later still OWNS its property for the
     * whole run (see MotionRegistry): an external kill must reach it before its
     * window opens, or it would stomp the newer motion on activation.
     */
    claimWithoutActivating() {
        this.ensureClaimed();
    }
    /**
     * Releases the registry claim WITHOUT killing. A completed timeline calls
     * this on its children: they stop owning their channels (and stop reporting
     * through isTweening) but remain replayable.
     */
    releaseOwnership() {
        if (this.claimed) {
            exports.registry.release(this.target, this.claimKeys(), this);
            this.claimed = false;
        }
    }
    /**
     * Flushes captured endpoints so the next activation re-reads the live
     * target. Recorded values are a cache; recycling invalidates the cache.
     */
    invalidate() {
        this.activated = false;
        this.startValue = null;
        this.endValue = null;
        this.lerp = null;
        this.stops = null;
        this.pathForward = null;
        this.pathReverse = null;
        this.binding = null;
        return this;
    }
    setDirection(forward) {
        if (this.forward === forward) {
            return this;
        }
        const remapped = this.activated ? this.remapRawProgress(this.t, this.forward, forward) : this.t;
        this.forward = forward;
        this.settled = false;
        if (this.activated) {
            // Preserve the rendered VALUE, not the raw fraction: the two directions
            // have different effective curves (even one symmetric ease mirrors on
            // reverse), and a keyframe path also changes leg, so keeping t would
            // teleport the value.
            this.t = remapped;
        }
        return this;
    }
    reverse() {
        return this.setDirection(!this.forward);
    }
    /**
     * Standalone advance, called by the ticker. Returns false when this tween
     * is finished (killed or settled) and should leave the active list.
     */
    tick(dt) {
        if (this.killed) {
            return false;
        }
        if (!this.activated) {
            this.activate(this.forward);
        }
        if (this.delayRemaining > 0) {
            this.delayRemaining -= dt;
            if (this.delayRemaining > 0) {
                return true;
            }
            dt = -this.delayRemaining;
            this.delayRemaining = 0;
            if (dt <= 0) {
                return true;
            }
        }
        if (!this.started) {
            this.started = true;
            this.vars.onStart?.(this.forward);
        }
        const duration = Math.max(this.durationFor(this.forward), 1e-4);
        this.t += ((this.forward ? 1 : -1) * dt) / duration;
        const hitEnd = this.forward ? this.t >= 1 : this.t <= 0;
        if (!hitEnd) {
            this.writeAt(this.t);
            return true;
        }
        this.t = this.forward ? 1 : 0;
        this.writeAt(this.t);
        if (this.cyclesRemaining !== 0) {
            if (this.cyclesRemaining > 0) {
                this.cyclesRemaining--;
            }
            if (this.vars.yoyo === true) {
                this.forward = !this.forward;
            }
            else {
                this.t = this.forward ? 0 : 1;
            }
            return true;
        }
        this.settled = true;
        this.vars.onFinish?.(this.forward);
        this.releaseOwnership();
        return false;
    }
    /**
     * Timeline-driven apply: raw time fraction in, eased write out. Repeat and
     * yoyo are standalone-only; timelines own their children's scheduling.
     */
    applyProgress(rawT, forward) {
        if (this.killed) {
            return;
        }
        if (!this.activated) {
            this.activate(forward);
        }
        this.ensureClaimed();
        this.forward = forward;
        this.t = rawT < 0 ? 0 : rawT > 1 ? 1 : rawT;
        this.writeAt(this.t);
    }
    notifyStart(forward) {
        if (!this.started) {
            this.started = true;
            this.vars.onStart?.(forward);
        }
    }
    notifyFinish(forward) {
        this.vars.onFinish?.(forward);
    }
    /**
     * Snap straight to an endpoint (reduced motion, recycle, timeline scrub
     * past the whole window).
     */
    snapTo(end) {
        if (this.killed) {
            return this;
        }
        if (!this.activated) {
            this.activate(end);
        }
        this.t = end ? 1 : 0;
        this.writeAt(this.t);
        // The endpoint is written and nothing is running — don't hold the channel.
        this.releaseOwnership();
        return this;
    }
    /**
     * Retargets the destination in place — the retained-handle path. The live
     * value becomes the new start, the playhead resets, and ownership is
     * reacquired if this tween had settled. No new driver, binding, or scope
     * entry per call.
     */
    retarget(to) {
        if (this.killed) {
            return this;
        }
        if (!this.activated || this.binding === null) {
            this.vars.to = to;
            this.activate(true);
            return this;
        }
        // Retargeting a keyframe path COLLAPSES it: a redirect has no meaningful
        // set of intermediate stops, so it becomes a straight move from the live
        // value to the new destination.
        this.stops = null;
        this.pathForward = null;
        this.pathReverse = null;
        this.vars.keyframes = undefined;
        this.startValue = (0, MotionValueMath_1.copyValue)(this.binding.read());
        this.endValue = (0, MotionValueMath_1.copyValue)(to);
        this.lerp = (0, MotionValueMath_1.compileLerp)(this.startValue, this.endValue);
        this.forward = true;
        this.settled = false;
        this.t = 0;
        this.ensureClaimed();
        return this;
    }
    /** Stops and releases the registry key. Leaves the last-written value in place. */
    kill() {
        if (this.killed) {
            return this;
        }
        this.releaseOwnership();
        this.killed = true;
        this.vars.scope?.forgetTween(this);
        return this;
    }
    writeAt(t) {
        if (this.binding === null) {
            return;
        }
        // A retracing tween reads the FORWARD curve in both directions: same
        // playhead, same value, so a flip cannot move it. Only a tween with
        // per-direction authoring renders from its own direction's table, where
        // the curve does swap and the continuity remap has to earn it back.
        const retrace = this.retraces;
        const renderForward = retrace || this.forward;
        const table = this.pathFor(renderForward);
        if (table !== null) {
            // `t` is always FORWARD-normalized (1 = the last stop) and travels
            // toward 0 when reversing, so distance along the rendered path is t
            // when that path is the forward one and 1−t when it is the reverse one.
            const clamped = t < 0 ? 0 : t > 1 ? 1 : t;
            const travelled = (renderForward ? clamped : 1 - clamped) * table.total;
            const located = this.locate(table, travelled);
            // The leg's endpoints are already oriented along the direction of
            // travel and `local` is progress along that journey, so the leg's curve
            // applies directly.
            this.binding.write(located.segment.lerp(located.segment.ease(located.local)));
            return;
        }
        if (this.lerp === null) {
            return;
        }
        this.binding.write(this.lerp(this.easedValueAt(t, renderForward)));
    }
}
exports.Tween = Tween;
function getTweensOf(target) {
    return exports.registry.getTweensOf(target);
}
/**
 * Kills motion on a target — all of it, or just one property.
 *
 * Pass a CHANNEL to kill a property whose claim keys differ from its id:
 * `ch.position` is registered under three axis keys, `ch.rotationX` under the
 * shared rotation family, so the string form (which matches claim keys
 * directly) silently matches nothing for those. Custom channels claim their
 * own id, so a string is fine for them.
 */
function killTweensOf(target, channel) {
    if (channel === undefined) {
        exports.registry.killTweensOf(target);
        return;
    }
    if (typeof channel === "string") {
        exports.registry.killTweensOf(target, channel);
        return;
    }
    const keys = channel.claims ?? [channel.id];
    for (let i = 0; i < keys.length; i++) {
        exports.registry.killTweensOf(target, keys[i]);
    }
}
function isTweening(target) {
    return exports.registry.isTweening(target);
}
//# sourceMappingURL=Tween.js.map