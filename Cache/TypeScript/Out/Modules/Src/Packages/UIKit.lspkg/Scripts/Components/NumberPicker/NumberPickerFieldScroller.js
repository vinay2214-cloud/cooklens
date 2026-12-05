"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NumberPickerFieldScroller = void 0;
const mathUtils_1 = require("InteractionKit.lspkg/Utils/mathUtils");
const UIKitUtilities_1 = require("../../../Scripts/Utility/UIKitUtilities");
const BaseScroller_1 = require("../BaseScroller");
const ScrollerPresets_1 = require("../ScrollerPresets");
const ScrollUtilities_1 = require("../ScrollUtilities");
// Physics tuning lives in the "crisp" feel bundle (ScrollerPresets.ts); the values
// below are re-derived from the generated config for the inline read sites.
const NUMBER_PICKER_SCROLLER = (0, ScrollerPresets_1.makeScroller)(ScrollerPresets_1.NUMBER_PICKER_DETENT_PRESET);
const NUMBER_PICKER_SCROLLER_CONFIG = NUMBER_PICKER_SCROLLER.config;
// Non-null by construction: the detent preset always emits snap-policy params.
const NUMBER_PICKER_SNAP_POLICY = NUMBER_PICKER_SCROLLER.snapPolicy;
const SCROLL_EPSILON = NUMBER_PICKER_SCROLLER_CONFIG.epsilon;
const VELOCITY_BASE_FRAME_TIME = NUMBER_PICKER_SCROLLER_CONFIG.velocityBaseFrameTime;
const MINIMUM_SCROLLING_VELOCITY = NUMBER_PICKER_SCROLLER_CONFIG.minimumScrollingVelocity;
const SNAP_POSITION_SETTLE_THRESHOLD = SCROLL_EPSILON;
const SNAP_VELOCITY_SETTLE_THRESHOLD = MINIMUM_SCROLLING_VELOCITY * 0.05;
const MAX_OVERSHOOT_FACTOR = ScrollerPresets_1.NUMBER_PICKER_DETENT_PRESET.maxOverscrollFraction;
// Geometry-dependent wrap cap (scaled by logicalOptionCount at the use site) — stays consumer-side.
const MAX_WRAP_FLING_CYCLES = 3;
class NumberPickerFieldScroller extends BaseScroller_1.BaseScroller {
    constructor(contentTransform, initialSelectedIndex = 0) {
        super(NUMBER_PICKER_SCROLLER_CONFIG);
        this.contentTransform = contentTransform;
        this.contentPosition = vec3.zero();
        this.rowHeight = 1;
        this.windowHeight = 0;
        this.contentHeight = 0;
        this.optionCount = 0;
        this.logicalOptionCount = 0;
        this.visibleRowCount = 1;
        this.wrapAround = false;
        this.scrollPositionY = 0;
        // Snap latch + drag-start page anchor live in the policy collaborator; the
        // rendered-index twin of the latch stays here (selection semantics).
        this.snapPolicy = new ScrollUtilities_1.SnapScrollPolicy(NUMBER_PICKER_SNAP_POLICY.snapVelocityHandoffScale);
        this.snapSettleResult = {
            position: 0,
            settled: true,
            alreadyAtTarget: true,
            velocity: 0
        };
        this.normalizeSnapPosition = (position) => this.normalizeWrappedSnapPosition(position);
        this.snapSettleOptions = {
            normalizePosition: this.normalizeSnapPosition
        };
        this.committedSnapTargetIndex = null;
        this._selectedIndex = 0;
        this._selectedIndex = Number.isFinite(initialSelectedIndex) ? Math.max(0, Math.floor(initialSelectedIndex)) : 0;
        this.contentPosition.copyFrom(this.contentTransform.getLocalPosition());
    }
    get selectedIndex() {
        return this._selectedIndex;
    }
    get contentPositionY() {
        return this.scrollPositionY;
    }
    get selectedRenderedIndex() {
        if (this.optionCount <= 0) {
            return -1;
        }
        return this.normalizePageIndex(this.getPageIndexFromPosition(this.scrollPositionY));
    }
    get isSettled() {
        if (this.isDragging) {
            return false;
        }
        if (!this.canScroll) {
            return Math.abs(this.scrollPositionY) <= SCROLL_EPSILON;
        }
        if (this.isScrollOutOfBounds(this.scrollPositionY)) {
            return false;
        }
        return this.isSettledOnSelectedIndex();
    }
    setSelectedIndex(index, animate = false) {
        if (!Number.isFinite(index)) {
            return false;
        }
        const previousSelectedIndex = this._selectedIndex;
        const selectedIndex = this.normalizeSelectedIndex(Math.floor(index));
        this.cancelMotion();
        if (this.optionCount <= 0) {
            this._selectedIndex = 0;
            this.clearCommittedSnapTarget();
            const didMove = this.setScrollPosition(0);
            this.startPosition = this.scrollPositionY;
            this.lastPosition = this.scrollPositionY;
            this.snapPolicy.startingPageIndex = 0;
            return previousSelectedIndex !== this._selectedIndex || didMove;
        }
        const currentPageIndex = this.getPageIndexFromPosition(this.scrollPositionY);
        const targetRenderedIndex = this.getNearestRenderedIndexForSelectedIndex(selectedIndex, currentPageIndex);
        this._selectedIndex = selectedIndex;
        this.startPosition = this.scrollPositionY;
        this.lastPosition = this.scrollPositionY;
        this.snapPolicy.startingPageIndex = currentPageIndex;
        if (animate && this.canScroll) {
            this.resetSpring();
            if (this.isWrapping) {
                this.setWrappedCommittedSnapTarget(targetRenderedIndex);
            }
            else {
                this.setCommittedSnapTarget(targetRenderedIndex);
            }
            return previousSelectedIndex !== this._selectedIndex;
        }
        this.clearCommittedSnapTarget();
        this.resetSpring();
        const didMove = this.setScrollPosition(this.getScrollPositionForIndex(targetRenderedIndex));
        this.startPosition = this.scrollPositionY;
        this.lastPosition = this.scrollPositionY;
        this.snapPolicy.startingPageIndex = targetRenderedIndex;
        return previousSelectedIndex !== this._selectedIndex || didMove;
    }
    configure(geometry) {
        const oldRowHeight = this.rowHeight;
        const oldTopEdge = this.topEdge;
        const oldOptionCount = this.optionCount;
        const oldLogicalOptionCount = this.logicalOptionCount;
        const oldIsWrapping = this.isWrapping;
        const oldCanScroll = this.canScroll;
        const oldFractionalRowPosition = (this.scrollPositionY - oldTopEdge) / oldRowHeight;
        const oldStartFractionalRowPosition = (this.startPosition - oldTopEdge) / oldRowHeight;
        const oldCommittedTargetIndex = this.committedSnapTargetIndex !== null && oldOptionCount > 0
            ? (0, mathUtils_1.clamp)(this.committedSnapTargetIndex, 0, oldOptionCount - 1)
            : null;
        const oldSnapVelocityY = this.springVelocity;
        const shouldPreserveGestureAnchor = this.isDragging || this.hasPendingFlingVelocity || oldCommittedTargetIndex !== null;
        this.rowHeight = Math.max(SCROLL_EPSILON, geometry.rowHeight);
        this.windowHeight = Math.max(0, geometry.windowHeight);
        this.optionCount = Math.max(0, geometry.optionCount);
        this.visibleRowCount = Number.isFinite(geometry.visibleRowCount)
            ? Math.max(1, Math.floor(geometry.visibleRowCount))
            : (0, UIKitUtilities_1.getNumberPickerVisibleRowCount)(this.windowHeight, geometry.rowHeight);
        const requestedLogicalOptionCount = Number.isFinite(geometry.logicalOptionCount)
            ? Math.max(0, Math.floor(geometry.logicalOptionCount))
            : this.optionCount;
        this.wrapAround =
            geometry.wrapAround === true && requestedLogicalOptionCount > 1 && this.optionCount > requestedLogicalOptionCount;
        this.logicalOptionCount = this.wrapAround ? requestedLogicalOptionCount : this.optionCount;
        this.contentHeight = this.optionCount > 0 ? Math.max(this.windowHeight, geometry.contentHeight) : this.windowHeight;
        this._selectedIndex = this.normalizeSelectedIndex(this._selectedIndex);
        const shouldResetForWrapGeometry = oldIsWrapping !== this.isWrapping ||
            (this.isWrapping && (oldOptionCount !== this.optionCount || oldLogicalOptionCount !== this.logicalOptionCount));
        if (!this.canScroll) {
            this.resetMotionState();
            this.setScrollPosition(0);
            this.startPosition = this.scrollPositionY;
            this.lastPosition = this.scrollPositionY;
            return;
        }
        if (!oldCanScroll || oldRowHeight <= SCROLL_EPSILON || shouldResetForWrapGeometry) {
            this.resetMotionState();
            this.setScrollPosition(this.getScrollPositionForIndex(this.getRenderedIndexForSelectedIndex(this._selectedIndex)));
            this.startPosition = this.scrollPositionY;
            this.lastPosition = this.scrollPositionY;
            return;
        }
        const rowHeightScale = this.rowHeight / oldRowHeight;
        const preservedFractionalRowPosition = this.normalizeFractionalRowPosition(oldFractionalRowPosition);
        const preservedStartFractionalRowPosition = this.normalizeFractionalRowPosition(oldStartFractionalRowPosition);
        if (oldCommittedTargetIndex !== null) {
            this.setCommittedSnapTarget(oldCommittedTargetIndex);
            this.springVelocity = oldSnapVelocityY * rowHeightScale;
        }
        else {
            this.clearCommittedSnapTarget();
            this.resetSpring();
        }
        if (this.hasPendingFlingVelocity) {
            this.scaleFlingVelocity(rowHeightScale);
        }
        this.setScrollPosition(this.getScrollPositionForFractionalRow(preservedFractionalRowPosition));
        this.startPosition = shouldPreserveGestureAnchor
            ? this.getScrollPositionForFractionalRow(preservedStartFractionalRowPosition)
            : this.scrollPositionY;
        this.snapPolicy.startingPageIndex = shouldPreserveGestureAnchor
            ? this.normalizePageIndex(this.snapPolicy.startingPageIndex)
            : this.getRenderedIndexForSelectedIndex(this._selectedIndex);
        this.lastPosition = this.scrollPositionY;
    }
    beginDrag(localY) {
        if (!this.canScroll) {
            return;
        }
        super.beginDrag(this.scrollPositionY, localY);
        this.clearCommittedSnapTarget();
        this.snapPolicy.startingPageIndex = this.getPageIndexFromPosition(this.startPosition);
    }
    updateDrag(localY) {
        if (!this.isDragging || !this.canScroll) {
            return false;
        }
        const dragPosition = this.getDragPosition(localY);
        const rawNextPosition = this.isWrapping ? dragPosition : this.applyOverscrollIfNeeded(dragPosition);
        const nextPosition = this.normalizeWrappedScrollPosition(rawNextPosition);
        const normalizationDelta = nextPosition - rawNextPosition;
        if (Math.abs(normalizationDelta) > SCROLL_EPSILON) {
            this.offsetGestureAnchor(normalizationDelta);
            this.snapPolicy.startingPageIndex = this.getPageIndexFromPosition(this.startPosition);
        }
        const didMove = this.setScrollPosition(nextPosition);
        this.updateVelocityFromPosition(nextPosition);
        return didMove;
    }
    endDrag() {
        if (!this.isDragging) {
            return;
        }
        super.endDrag();
    }
    update() {
        if (this.isDragging) {
            return false;
        }
        if (!this.canScroll) {
            if (Math.abs(this.scrollPositionY) > SCROLL_EPSILON) {
                return this.setScrollPosition(0);
            }
            return false;
        }
        if (this.isScrollOutOfBounds(this.scrollPositionY)) {
            return this.processSnapScrolling();
        }
        if (this.isSettledOnSelectedIndex()) {
            return false;
        }
        return this.processSnapScrolling();
    }
    processSnapScrolling() {
        if (!this.snapPolicy.hasCommittedTarget) {
            let targetPosition;
            if (!this.hasPendingFlingVelocity) {
                targetPosition = this.setCommittedSnapTarget(this.getPageIndexFromPosition(this.scrollPositionY));
            }
            else {
                const targetPageIndex = (0, ScrollUtilities_1.projectSnapPageFromStart)({
                    startPageIndex: this.snapPolicy.startingPageIndex,
                    releasePageIndex: this.getPageIndexFromPosition(this.scrollPositionY),
                    currentPosition: this.scrollPositionY,
                    startPosition: this.startPosition,
                    velocity: this.flingVelocity,
                    minFlingVelocity: MINIMUM_SCROLLING_VELOCITY,
                    projectedDistance: this.getProjectedFlingDistance(Math.abs(this.flingVelocity)),
                    pitch: this.rowHeight,
                    deadzone: this.rowHeight * NUMBER_PICKER_SNAP_POLICY.deadzoneFraction,
                    maxProjectedPages: this.isWrapping
                        ? this.logicalOptionCount * MAX_WRAP_FLING_CYCLES
                        : Number.POSITIVE_INFINITY
                });
                targetPosition = this.isWrapping
                    ? this.setWrappedCommittedSnapTarget(targetPageIndex)
                    : this.setCommittedSnapTarget(targetPageIndex);
            }
            this.resetSpring();
            this.seedSnapSpringVelocity(targetPosition);
        }
        const step = this.snapPolicy.stepSettleInto(this, this.scrollPositionY, SNAP_POSITION_SETTLE_THRESHOLD, SNAP_VELOCITY_SETTLE_THRESHOLD, this.snapSettleResult, this.snapSettleOptions);
        if (step.settled) {
            return this.finishSnapScrolling(step.position);
        }
        return this.setScrollPosition(step.position);
    }
    isSettledOnSelectedIndex() {
        if (this.snapPolicy.hasCommittedTarget || this.hasPendingFlingVelocity) {
            return false;
        }
        const currentPageIndex = this.getPageIndexFromPosition(this.scrollPositionY);
        const targetPosition = this.getScrollPositionForIndex(this.getNearestRenderedIndexForSelectedIndex(this._selectedIndex, currentPageIndex));
        return this.isSpringSettled(this.scrollPositionY, targetPosition, SNAP_POSITION_SETTLE_THRESHOLD, SNAP_VELOCITY_SETTLE_THRESHOLD);
    }
    setScrollPosition(y) {
        if (y === this.scrollPositionY) {
            return false;
        }
        this.scrollPositionY = y;
        this.contentPosition.y = y;
        this.contentTransform.setLocalPosition(this.contentPosition);
        this.updateSelectedIndexFromPosition();
        return true;
    }
    updateSelectedIndexFromPosition() {
        if (this.optionCount <= 0) {
            this._selectedIndex = 0;
            return;
        }
        if (this.committedSnapTargetIndex !== null) {
            this._selectedIndex = this.getSelectedIndexForRenderedIndex(this.committedSnapTargetIndex);
            return;
        }
        this._selectedIndex = this.getSelectedIndexForRenderedIndex(this.getPageIndexFromPosition(this.scrollPositionY));
    }
    getPageIndexFromPosition(position) {
        return Math.round((position - this.topEdge) / this.rowHeight);
    }
    getScrollPositionForIndex(index) {
        return this.topEdge + (0, mathUtils_1.clamp)(index, 0, Math.max(0, this.optionCount - 1)) * this.rowHeight;
    }
    getScrollPositionForFractionalRow(fractionalRow) {
        return this.topEdge + fractionalRow * this.rowHeight;
    }
    getClampedScrollPosition(position) {
        if (!this.canScroll) {
            return 0;
        }
        if (this.isWrapping) {
            return position;
        }
        return (0, mathUtils_1.clamp)(position, this.topEdge, this.bottomEdge);
    }
    isScrollOutOfBounds(position) {
        return Math.abs(position - this.getClampedScrollPosition(position)) > SCROLL_EPSILON;
    }
    applyOverscrollIfNeeded(position) {
        return this.applyOverscroll(position, { min: this.topEdge, max: this.bottomEdge }, this.maxOverscroll);
    }
    seedSnapSpringVelocity(targetPosition) {
        const maxHandoffVelocity = this.rowHeight / VELOCITY_BASE_FRAME_TIME;
        this.springVelocity = this.snapPolicy.consumeSnapVelocityHandoff(this, targetPosition, this.scrollPositionY, maxHandoffVelocity);
    }
    finishSnapScrolling(targetPosition) {
        let didMove = this.setScrollPosition(targetPosition);
        const normalizedPosition = this.normalizeWrappedScrollPosition(this.scrollPositionY);
        if (Math.abs(normalizedPosition - this.scrollPositionY) > SCROLL_EPSILON) {
            didMove = this.setScrollPosition(normalizedPosition) || didMove;
        }
        this.clearCommittedSnapTarget();
        this.resetSpring();
        this.clearPendingFlingVelocity();
        return didMove;
    }
    resetMotionState() {
        this.cancelMotion();
        this.clearCommittedSnapTarget();
        this.snapPolicy.startingPageIndex = this.getRenderedIndexForSelectedIndex(this._selectedIndex);
    }
    setCommittedSnapTarget(index) {
        const committedIndex = this.normalizePageIndex(index);
        const committedPosition = this.getScrollPositionForIndex(committedIndex);
        this._selectedIndex = this.getSelectedIndexForRenderedIndex(committedIndex);
        this.committedSnapTargetIndex = committedIndex;
        return this.snapPolicy.commitTarget(committedPosition);
    }
    setWrappedCommittedSnapTarget(index) {
        const selectedIndex = this.getSelectedIndexForRenderedIndex(index);
        const committedIndex = this.getNearestRenderedIndexForSelectedIndex(selectedIndex, index);
        const committedPosition = this.getScrollPositionForFractionalRow(index);
        this._selectedIndex = selectedIndex;
        this.committedSnapTargetIndex = committedIndex;
        return this.snapPolicy.commitTarget(committedPosition);
    }
    clearCommittedSnapTarget() {
        this.snapPolicy.clearTarget();
        this.committedSnapTargetIndex = null;
    }
    get topEdge() {
        return this.contentHeight * -0.5 + this.windowHeight * 0.5;
    }
    get bottomEdge() {
        return this.contentHeight * 0.5 - this.windowHeight * 0.5;
    }
    get maxOverscroll() {
        return this.windowHeight * MAX_OVERSHOOT_FACTOR;
    }
    get canScroll() {
        return this.optionCount > 1 && this.contentHeight > this.windowHeight + SCROLL_EPSILON;
    }
    get isWrapping() {
        return this.wrapAround;
    }
    get renderedOptionOffset() {
        return this.isWrapping ? Math.floor((this.optionCount - this.logicalOptionCount) / 2) : 0;
    }
    normalizeSelectedIndex(index) {
        const selectableCount = this.isWrapping ? this.logicalOptionCount : this.optionCount;
        if (selectableCount <= 0) {
            return 0;
        }
        return (0, mathUtils_1.clamp)(index, 0, selectableCount - 1);
    }
    getRenderedIndexForSelectedIndex(index) {
        if (!this.isWrapping) {
            return (0, mathUtils_1.clamp)(index, 0, Math.max(0, this.optionCount - 1));
        }
        return this.renderedOptionOffset + (0, UIKitUtilities_1.positiveModulo)(index, this.logicalOptionCount);
    }
    getSelectedIndexForRenderedIndex(index) {
        if (!this.isWrapping) {
            return (0, mathUtils_1.clamp)(index, 0, Math.max(0, this.optionCount - 1));
        }
        return (0, UIKitUtilities_1.positiveModulo)(index - this.renderedOptionOffset, this.logicalOptionCount);
    }
    getNearestRenderedIndexForSelectedIndex(selectedIndex, targetPageIndex) {
        if (!this.isWrapping) {
            return (0, mathUtils_1.clamp)(selectedIndex, 0, Math.max(0, this.optionCount - 1));
        }
        const baseRenderedIndex = this.getRenderedIndexForSelectedIndex(selectedIndex);
        const safeMinPage = this.hasWrapSafeRange ? this.wrapSafeMinPage : 0;
        const safeMaxPage = this.hasWrapSafeRange ? this.wrapSafeMaxPage : this.optionCount - 1;
        const minCycle = Math.ceil((safeMinPage - baseRenderedIndex) / this.logicalOptionCount);
        const maxCycle = Math.floor((safeMaxPage - baseRenderedIndex) / this.logicalOptionCount);
        const targetCycle = (0, mathUtils_1.clamp)(Math.round((targetPageIndex - baseRenderedIndex) / this.logicalOptionCount), minCycle, maxCycle);
        return baseRenderedIndex + targetCycle * this.logicalOptionCount;
    }
    normalizePageIndex(index) {
        if (!this.isWrapping) {
            return (0, mathUtils_1.clamp)(index, 0, Math.max(0, this.optionCount - 1));
        }
        return this.getNearestRenderedIndexForSelectedIndex(this.getSelectedIndexForRenderedIndex(index), index);
    }
    normalizeFractionalRowPosition(fractionalRowPosition) {
        if (!this.isWrapping) {
            return (0, mathUtils_1.clamp)(fractionalRowPosition, 0, this.optionCount - 1);
        }
        const minVisiblePage = this.wrapSafeMinPage;
        const maxVisiblePage = this.wrapSafeMaxPage;
        if (!this.hasWrapSafeRange) {
            return this.normalizePageIndex(Math.round(fractionalRowPosition));
        }
        let normalizedPage = fractionalRowPosition;
        if (normalizedPage < minVisiblePage) {
            normalizedPage += Math.ceil((minVisiblePage - normalizedPage) / this.logicalOptionCount) * this.logicalOptionCount;
        }
        else if (normalizedPage > maxVisiblePage) {
            normalizedPage -= Math.ceil((normalizedPage - maxVisiblePage) / this.logicalOptionCount) * this.logicalOptionCount;
        }
        return normalizedPage;
    }
    normalizeWrappedScrollPosition(position) {
        if (!this.isWrapping) {
            return position;
        }
        const fractionalRowPosition = (position - this.topEdge) / this.rowHeight;
        return this.getScrollPositionForFractionalRow(this.normalizeFractionalRowPosition(fractionalRowPosition));
    }
    normalizeWrappedSnapPosition(position) {
        if (!this.isWrapping) {
            return position;
        }
        const normalizedResult = this.normalizeWrappedScrollPosition(position);
        const normalizationDelta = normalizedResult - position;
        if (Math.abs(normalizationDelta) <= SCROLL_EPSILON) {
            return position;
        }
        return normalizedResult;
    }
    get wrapSafeMinPage() {
        return this.visibleRowCount;
    }
    get wrapSafeMaxPage() {
        return this.optionCount - 1 - this.visibleRowCount;
    }
    get hasWrapSafeRange() {
        return this.wrapSafeMinPage <= this.wrapSafeMaxPage;
    }
}
exports.NumberPickerFieldScroller = NumberPickerFieldScroller;
//# sourceMappingURL=NumberPickerFieldScroller.js.map