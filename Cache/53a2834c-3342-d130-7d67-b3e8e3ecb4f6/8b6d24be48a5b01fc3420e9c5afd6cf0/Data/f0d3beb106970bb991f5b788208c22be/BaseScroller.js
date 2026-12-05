"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseScroller = void 0;
const springAnimate_1 = require("InteractionKit.lspkg/Utils/springAnimate");
/**
 * Pure 1D scroll-physics kernel — one instance per axis, no snap knowledge.
 * Owns weighted velocity sampling/smoothing, friction coasting, the settle
 * spring, and elastic overscroll resistance. Positions are consumer units,
 * velocities units/second, timestamps milliseconds. ScrollWindow composes one
 * instance per axis; NumberPickerFieldScroller extends it. Snap-target
 * selection sits beside it in SnapScrollPolicy (ScrollUtilities.ts).
 */
class BaseScroller {
    constructor(config) {
        this.config = config;
        this.startPositionValue = 0;
        this.inputOffsetValue = 0;
        this.lastPositionValue = 0;
        this.velocitySamplingBaselineValid = true;
        this.velocityValue = 0;
        this.accumulatedVelocityValue = 0;
        this.flingVelocityValue = 0;
        this.hasPendingFlingVelocityValue = false;
        this.velocityHistoryHead = 0;
        this.velocityHistoryLength = 0;
        this.lastSignificantVelocitySampleTimeMs = 0;
        this.lastGestureEndTimeMs = 0;
        this.dragging = false;
        this.velocityHistoryWeights = config.velocityHistoryWeights.slice();
        this.velocityHistory = new Float32Array(this.velocityHistoryWeights.length);
        this.velocityHistoryWeightSums = new Float32Array(this.velocityHistoryWeights.length);
        let total = 0;
        for (let i = 0; i < this.velocityHistoryWeights.length; i++) {
            total += this.velocityHistoryWeights[i] || 0;
            this.velocityHistoryWeightSums[i] = total;
        }
        if (Number.isFinite(config.springDuration)) {
            this.spring = springAnimate_1.SpringAnimate1D.smooth(config.springDuration);
        }
        else {
            this.spring = new springAnimate_1.SpringAnimate1D(config.springK ?? 150, config.springDamp ?? 21, config.springMass ?? 1);
        }
    }
    get startPosition() {
        return this.startPositionValue;
    }
    set startPosition(position) {
        this.startPositionValue = position;
    }
    get lastPosition() {
        return this.lastPositionValue;
    }
    set lastPosition(position) {
        this.lastPositionValue = position;
        this.velocitySamplingBaselineValid = true;
    }
    get inputOffset() {
        return this.inputOffsetValue;
    }
    get isDragging() {
        return this.dragging;
    }
    get velocity() {
        return this.velocityValue;
    }
    get accumulatedVelocity() {
        return this.accumulatedVelocityValue;
    }
    get flingVelocity() {
        return this.flingVelocityValue;
    }
    /** True from release until the fling/snap decision consumes it — latched even for zero-velocity releases. */
    get hasPendingFlingVelocity() {
        return this.hasPendingFlingVelocityValue;
    }
    get springVelocity() {
        return this.spring.velocity;
    }
    set springVelocity(velocity) {
        this.spring.velocity = velocity;
    }
    beginDrag(position, inputPosition) {
        this.startPositionValue = position;
        this.lastPositionValue = position;
        this.velocitySamplingBaselineValid = true;
        this.inputOffsetValue = inputPosition;
        this.velocityValue = 0;
        this.clearPendingFlingVelocity();
        this.dragging = true;
        this.clearVelocityHistory();
        this.resetSpring();
    }
    getDragPosition(inputPosition) {
        return this.startPositionValue + inputPosition - this.inputOffsetValue;
    }
    /**
     * Reference-frame-shift primitive: translates the gesture anchor AND the velocity
     * sampling baseline by the same delta, so shifting the coordinate frame mid-drag
     * produces no velocity spike. Deliberately does NOT touch inputOffset (interactor
     * input space), the accumulated/fling/spring velocities (translation-invariant),
     * or any spring state.
     */
    offsetGestureAnchor(delta) {
        this.startPositionValue += delta;
        this.lastPositionValue += delta;
    }
    endDrag(currentTimeMs = getTime() * 1000) {
        if (!this.dragging) {
            return;
        }
        this.dragging = false;
        this.applyAccumulatedVelocity(currentTimeMs);
    }
    cancelMotion() {
        this.dragging = false;
        this.velocityValue = 0;
        this.accumulatedVelocityValue = 0;
        this.lastGestureEndTimeMs = 0;
        // A full cancellation ends the current sampling session. BaseScroller does
        // not know the consumer's authoritative pose, so the next position sample
        // must establish a new baseline instead of measuring from this stale one.
        this.velocitySamplingBaselineValid = false;
        this.clearPendingFlingVelocity();
        this.clearVelocityHistory();
        this.resetSpring();
    }
    clearVelocityHistory() {
        // A new history/EMA session must not blend with the prior samples. This
        // narrower reset deliberately preserves the continuous position baseline;
        // cancelMotion invalidates that baseline separately, while beginDrag and
        // external-controller setup explicitly re-seed it.
        this.velocityValue = 0;
        this.velocityHistoryHead = 0;
        this.velocityHistoryLength = 0;
        this.lastSignificantVelocitySampleTimeMs = 0;
    }
    clearPendingFlingVelocity() {
        this.flingVelocityValue = 0;
        this.hasPendingFlingVelocityValue = false;
    }
    /**
     * Directly sets the fling velocity (non-finite coerces to 0). `pending`
     * latches only for a NONZERO resulting velocity — unlike endDrag's
     * applyAccumulatedVelocity, which latches even zero-velocity releases. Use
     * scaleFlingVelocity for coordinate-space changes that must preserve the
     * existing release latch.
     */
    setFlingVelocity(velocity, pending = false) {
        this.flingVelocityValue = Number.isFinite(velocity) ? velocity : 0;
        this.hasPendingFlingVelocityValue = pending && Math.abs(this.flingVelocityValue) > 0;
    }
    /**
     * Rescales only the fling velocity while preserving the pending-release
     * latch. A zero-velocity release still carries positional snap intent, so a
     * geometry rescale must not turn it into an ordinary nearest-page settle.
     */
    scaleFlingVelocity(factor) {
        if (!Number.isFinite(factor)) {
            return;
        }
        this.flingVelocityValue *= factor;
    }
    scaleVelocity(factor) {
        if (!Number.isFinite(factor)) {
            return;
        }
        this.velocityValue *= factor;
        this.accumulatedVelocityValue *= factor;
        this.flingVelocityValue *= factor;
        this.spring.velocity *= factor;
    }
    resetSpring() {
        this.spring.reset();
    }
    updateVelocityFromPosition(newPosition, deltaTime = getDeltaTime(), currentTimeMs = getTime() * 1000, velocityScale = 1) {
        if (!this.velocitySamplingBaselineValid) {
            this.lastPositionValue = newPosition;
            this.velocitySamplingBaselineValid = true;
            return;
        }
        const sampleDeltaTime = Math.max(deltaTime, this.config.minVelocitySampleDeltaTime);
        const safeVelocityScale = Number.isFinite(velocityScale) && velocityScale >= 0 ? velocityScale : 0;
        // Normalize before every velocity-derived decision. Scaling only at
        // release would leave EMA/history and, critically, freshness thresholds in
        // the external controller's amplified coordinate space.
        const newVelocity = ((newPosition - this.lastPositionValue) / sampleDeltaTime) * safeVelocityScale;
        const smoothing = this.getVelocitySmoothingFactor(sampleDeltaTime);
        this.velocityValue = this.velocityValue * (1 - smoothing) + newVelocity * smoothing;
        this.addVelocityToHistory(this.velocityValue);
        if (Math.abs(newVelocity) > this.config.significantVelocityThreshold) {
            this.lastSignificantVelocitySampleTimeMs = currentTimeMs;
        }
        this.lastPositionValue = newPosition;
    }
    getWeightedAverageVelocity() {
        const length = this.velocityHistoryLength;
        if (length === 0) {
            return 0;
        }
        let weightedVelocity = 0;
        for (let i = 0; i < length; i++) {
            const weight = this.velocityHistoryWeights[i] || 0;
            const index = (this.velocityHistoryHead + i) % this.velocityHistory.length;
            weightedVelocity += this.velocityHistory[index] * weight;
        }
        const totalWeight = this.velocityHistoryWeightSums[length - 1];
        return totalWeight > 0 ? weightedVelocity / totalWeight : 0;
    }
    /**
     * Converts a release into a fling: samples the weighted average velocity
     * (zero when the last significant sample is older than flingIdleTimeoutMs),
     * chains it onto recent same-direction releases, and latches the pending fling.
     */
    applyAccumulatedVelocity(currentTimeMs = getTime() * 1000) {
        const weightedVelocity = this.isReleaseVelocityFresh(currentTimeMs) ? this.getWeightedAverageVelocity() : 0;
        this.accumulateVelocity(weightedVelocity, currentTimeMs);
        this.flingVelocityValue = this.accumulatedVelocityValue * this.config.flingMultiplier;
        this.hasPendingFlingVelocityValue = true;
    }
    /**
     * Idealized coast distance for |velocity|: the full geometric series
     * (sum of v * f^n * dt from n = 0). Slightly overestimates the discrete
     * stepFriction integration (~4.5% at 60 fps on the smooth feel) — stepping
     * advances by the post-decay velocity and the coast truncates below
     * minimumScrollingVelocity — so consumers must treat it as a page-count
     * heuristic, never as exact.
     */
    getProjectedFlingDistance(velocity = Math.abs(this.flingVelocityValue)) {
        if (this.config.frictionFactor >= 1) {
            return Number.POSITIVE_INFINITY;
        }
        return (Math.abs(velocity) * this.config.velocityBaseFrameTime) / (1 - this.config.frictionFactor);
    }
    /**
     * Advances one coasting frame: decays the fling velocity by frictionFactor.
     * Below minimumScrollingVelocity the motion ends by settling to clampedPosition;
     * shouldUpdate false means there was no fling to step.
     */
    stepFriction(currentPosition, clampedPosition, deltaTime = getDeltaTime()) {
        const velocity = this.flingVelocityValue;
        const stepDeltaTime = Math.max(deltaTime, 0);
        if (Math.abs(velocity) > this.config.minimumScrollingVelocity) {
            if (stepDeltaTime === 0) {
                return {
                    position: currentPosition,
                    shouldUpdate: false,
                    velocity
                };
            }
            const decay = Math.pow(this.config.frictionFactor, stepDeltaTime / this.config.velocityBaseFrameTime);
            const newVelocity = velocity * decay;
            this.flingVelocityValue = newVelocity;
            this.hasPendingFlingVelocityValue = false;
            return {
                position: currentPosition + newVelocity * stepDeltaTime,
                shouldUpdate: true,
                velocity: newVelocity
            };
        }
        if (Math.abs(velocity) > 0) {
            this.clearPendingFlingVelocity();
            return {
                position: clampedPosition,
                shouldUpdate: true,
                velocity: 0
            };
        }
        if (this.hasPendingFlingVelocityValue) {
            this.clearPendingFlingVelocity();
        }
        return {
            position: currentPosition,
            shouldUpdate: false,
            velocity: 0
        };
    }
    /**
     * Advances the settle spring and returns only its scalar position.
     * Use this on hot paths that perform their own settle check and do not need
     * the allocating {@link BaseScrollerSpringStepResult} convenience wrapper.
     */
    evaluateSpringPosition(currentPosition, targetPosition) {
        return this.spring.evaluate(currentPosition, targetPosition);
    }
    evaluateSpring(currentPosition, targetPosition, positionThreshold = this.config.epsilon, velocityThreshold = this.config.minimumScrollingVelocity * 0.05) {
        const position = this.evaluateSpringPosition(currentPosition, targetPosition);
        return {
            position,
            settled: this.spring.isSettled(position, targetPosition, positionThreshold, velocityThreshold),
            velocity: this.spring.velocity
        };
    }
    isSpringSettled(currentPosition, targetPosition, positionThreshold = this.config.epsilon, velocityThreshold = this.config.minimumScrollingVelocity * 0.05) {
        return this.spring.isSettled(currentPosition, targetPosition, positionThreshold, velocityThreshold);
    }
    getClampedPosition(position, bounds) {
        if (bounds.unbounded === true) {
            return position;
        }
        const min = Math.min(bounds.min, bounds.max);
        const max = Math.max(bounds.min, bounds.max);
        return BaseScroller.clamp(position, min, max);
    }
    isOutOfBounds(position, bounds) {
        return Math.abs(position - this.getClampedPosition(position, bounds)) > this.config.epsilon;
    }
    applyOverscroll(position, bounds, maxOverscroll) {
        const clampedPosition = this.getClampedPosition(position, bounds);
        if (Math.abs(position - clampedPosition) <= this.config.epsilon) {
            return position;
        }
        return clampedPosition + this.calculateResistance(position - clampedPosition, maxOverscroll);
    }
    calculateResistance(displacement, maxOverscroll) {
        if (Math.abs(displacement) <= this.config.epsilon || maxOverscroll <= 0) {
            return 0;
        }
        const normalized = Math.abs(displacement) / maxOverscroll;
        const curveExponent = 0.5 + this.config.edgeBounceStrength * 0.2;
        const resistanceFactor = Math.pow(1 - Math.min(normalized, 1), curveExponent);
        return Math.sign(displacement) * maxOverscroll * (1 - resistanceFactor);
    }
    /**
     * Recover raw drag displacement from the displayed resistance displacement.
     * For finite inputs and a positive curve exponent, this inverts the curve
     * outside the epsilon dead zone and below saturation. Saturation loses the raw distance:
     * values at or beyond the display limit return the signed limit instead.
     * Preserve near-zero displacement and disabled limits for drag-pose rebasing.
     */
    calculateUnresistedDisplacement(displacement, maxOverscroll) {
        if (Math.abs(displacement) <= this.config.epsilon || maxOverscroll <= 0) {
            return displacement;
        }
        const normalized = Math.min(Math.abs(displacement) / maxOverscroll, 1);
        const curveExponent = 0.5 + this.config.edgeBounceStrength * 0.2;
        return Math.sign(displacement) * maxOverscroll * (1 - Math.pow(1 - normalized, 1 / curveExponent));
    }
    hasMotion(velocityThreshold = this.config.epsilon) {
        return (this.dragging ||
            this.hasPendingFlingVelocityValue ||
            Math.abs(this.flingVelocityValue) > velocityThreshold ||
            Math.abs(this.spring.velocity) > velocityThreshold);
    }
    getVelocitySmoothingFactor(deltaTime) {
        return 1 - Math.pow(1 - this.config.velocitySmoothing, deltaTime / this.config.velocityBaseFrameTime);
    }
    addVelocityToHistory(velocity) {
        if (this.velocityHistory.length === 0) {
            return;
        }
        this.velocityHistoryHead =
            (this.velocityHistoryHead + this.velocityHistory.length - 1) % this.velocityHistory.length;
        this.velocityHistory[this.velocityHistoryHead] = velocity;
        if (this.velocityHistoryLength < this.velocityHistory.length) {
            this.velocityHistoryLength++;
        }
    }
    isReleaseVelocityFresh(currentTimeMs) {
        if (this.velocityHistoryLength === 0 || this.lastSignificantVelocitySampleTimeMs === 0) {
            return false;
        }
        return currentTimeMs - this.lastSignificantVelocitySampleTimeMs <= this.config.flingIdleTimeoutMs;
    }
    accumulateVelocity(currentVelocity, currentTimeMs) {
        const timeSinceLastGesture = currentTimeMs - this.lastGestureEndTimeMs;
        if (timeSinceLastGesture > this.config.gestureAccumulationTimeMs) {
            this.accumulatedVelocityValue = currentVelocity;
            this.lastGestureEndTimeMs = currentTimeMs;
            return;
        }
        const timeFactor = 1 - timeSinceLastGesture / this.config.gestureAccumulationTimeMs;
        const decayFactor = this.config.velocityDecayFactor * timeFactor;
        this.accumulatedVelocityValue = this.shouldAccumulate(this.accumulatedVelocityValue, currentVelocity)
            ? this.accumulatedVelocityValue * decayFactor + currentVelocity
            : currentVelocity;
        this.lastGestureEndTimeMs = currentTimeMs;
    }
    shouldAccumulate(accumulated, current) {
        return accumulated === 0 || Math.sign(current) === Math.sign(accumulated);
    }
    static clamp(value, min, max) {
        return Math.min(max, Math.max(min, value));
    }
}
exports.BaseScroller = BaseScroller;
//# sourceMappingURL=BaseScroller.js.map