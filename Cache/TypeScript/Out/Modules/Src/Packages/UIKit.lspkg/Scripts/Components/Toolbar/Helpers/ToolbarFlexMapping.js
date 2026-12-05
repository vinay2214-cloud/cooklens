"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ATTACHMENT_PADDING = void 0;
exports.resolveToolbarItemSize = resolveToolbarItemSize;
exports.computeItemCellSize = computeItemCellSize;
exports.fitCellMinsToContentSpace = fitCellMinsToContentSpace;
exports.planArrangement = planArrangement;
exports.resolveAlignment = resolveAlignment;
exports.groupExtent = groupExtent;
exports.computeCenterGridSideReserve = computeCenterGridSideReserve;
exports.centerGridFitsSideGroups = centerGridFitsSideGroups;
exports.attachmentReservationSide = attachmentReservationSide;
exports.computeAttachmentReservations = computeAttachmentReservations;
exports.computeAttachmentReservationInput = computeAttachmentReservationInput;
exports.computeAttachmentPosition = computeAttachmentPosition;
exports.resolveAttachedItemSize = resolveAttachedItemSize;
exports.normalizeAttachmentTargetSize = normalizeAttachmentTargetSize;
exports.resolveNormalizedAttachedItemSize = resolveNormalizedAttachedItemSize;
exports.resolveInspectorItemSize = resolveInspectorItemSize;
const ToolbarLayoutTypes_1 = require("../Types/ToolbarLayoutTypes");
const ToolbarSchema_1 = require("../Types/ToolbarSchema");
function resolveToolbarItemSize(input) {
    const axisInfo = (0, ToolbarLayoutTypes_1.getAxisInfo)(input.direction);
    let sizeConfig = input.sizeConfig;
    if (!sizeConfig) {
        if (input.sizeMode === ToolbarSchema_1.ToolbarItemSizeMode.MANUAL) {
            sizeConfig = input.intrinsicSize;
        }
        else {
            sizeConfig = axisInfo.isHorizontal
                ? { x: ToolbarSchema_1.ToolbarItemSizeMode.FILL, y: input.defaultCrossAxisSize }
                : { x: input.defaultCrossAxisSize, y: ToolbarSchema_1.ToolbarItemSizeMode.FILL };
        }
    }
    let width = 0;
    let height = 0;
    let wantsFillPrimary = false;
    let wantsFillCross = false;
    if ((0, ToolbarSchema_1.isVec2Size)(sizeConfig)) {
        width = sizeConfig.x;
        height = sizeConfig.y;
    }
    else if ((0, ToolbarSchema_1.isPerAxisSize)(sizeConfig)) {
        if ((0, ToolbarSchema_1.isNumericAxisSize)(sizeConfig.x)) {
            width = sizeConfig.x;
        }
        else {
            width = input.fillSize.x;
            if (axisInfo.primary === "x")
                wantsFillPrimary = true;
            else
                wantsFillCross = true;
        }
        if ((0, ToolbarSchema_1.isNumericAxisSize)(sizeConfig.y)) {
            height = sizeConfig.y;
        }
        else {
            height = input.fillSize.y;
            if (axisInfo.primary === "y")
                wantsFillPrimary = true;
            else
                wantsFillCross = true;
        }
    }
    if (!wantsFillCross && axisInfo.cross === "x" && width === 0) {
        width = input.defaultCrossAxisSize;
    }
    if (!wantsFillCross && axisInfo.cross === "y" && height === 0) {
        height = input.defaultCrossAxisSize;
    }
    return {
        size: (0, ToolbarLayoutTypes_1.clampSizeWithConstraints)(new vec2(width, height), input.minSize, input.maxSize),
        wantsFillPrimary,
        wantsFillCross
    };
}
/**
 * Computes an item's layout cell: its preferred size (clamped by the item's
 * min/max and the available content space) and whether it fills the primary axis.
 */
function computeItemCellSize(input, direction, defaultCrossAxisSize, availableSpace) {
    const axisInfo = (0, ToolbarLayoutTypes_1.getAxisInfo)(direction);
    const resolved = resolveToolbarItemSize({
        ...input,
        fillSize: vec2.zero(),
        direction,
        defaultCrossAxisSize
    });
    let preferredSize = resolved.size;
    preferredSize = (0, ToolbarLayoutTypes_1.clampSizeWithConstraints)(preferredSize, undefined, availableSpace);
    let fillPrimaryMax = null;
    if (resolved.wantsFillPrimary && input.maxSize) {
        const primaryMax = (0, ToolbarLayoutTypes_1.getAxisSize)(input.maxSize, axisInfo.primary);
        fillPrimaryMax = primaryMax > 0 ? primaryMax : null;
    }
    const minPrimary = input.minSize ? Math.max(0, (0, ToolbarLayoutTypes_1.getAxisSize)(input.minSize, axisInfo.primary)) : 0;
    return { preferredSize, wantsFillPrimary: resolved.wantsFillPrimary, fillPrimaryMax, minPrimary };
}
/**
 * Scales declared primary-axis minimums down so their total plus the gaps
 * between them fits the content space. A user min is a hard floor in the flex
 * engine, so mins that together exceed the row would push items outside the
 * toolbar instead of shrinking; scaling preserves their relative weights and
 * keeps the always-fits guarantee.
 *
 * Exact for the single-row flex path. Under the grid arrangement each group is
 * laid out in its own column, so a per-row budget is only an upper bound there
 * and a group whose share is narrower than its mins can still overflow.
 */
function fitCellMinsToContentSpace(cells, availablePrimary, gapTotal) {
    const budget = availablePrimary - gapTotal;
    const total = cells.reduce((sum, cell) => sum + (cell.minPrimary ?? 0), 0);
    if (total <= 0) {
        return cells;
    }
    if (budget <= 0) {
        return cells.map((cell) => ({ ...cell, minPrimary: 0 }));
    }
    if (total <= budget) {
        return cells;
    }
    const scale = budget / total;
    return cells.map((cell) => ({ ...cell, minPrimary: (cell.minPrimary ?? 0) * scale }));
}
/**
 * Decides the container shape from the alignment groups. The spacer is needed
 * only when no FILL item will absorb the free space -- or when every FILL item
 * is capped by a numeric primary maxSize, which would otherwise strand the
 * leftover space mid-row and pull the right group off the right edge. A center
 * group routes to the grid only when {@link centerGridFitsSideGroups} confirms
 * the equal side tracks can seat the side content; otherwise it falls back to
 * the always-fits flex row so an over-stuffed side group stays legible.
 */
function planArrangement(groupCounts, cells, gridFit) {
    const wantsGrid = groupCounts.center > 0 && (groupCounts.left > 0 || groupCounts.right > 0);
    const gridFits = gridFit === undefined ||
        centerGridFitsSideGroups(cells, gridFit.leftIndices, gridFit.centerIndices, gridFit.rightIndices, gridFit.trackBudget, gridFit.isHorizontal, gridFit.spacing, gridFit.marginByIndex);
    const useGrid = wantsGrid && gridFits;
    const fills = cells.filter((cell) => cell.wantsFillPrimary);
    const hasUncappedFill = fills.some((cell) => cell.fillPrimaryMax === null);
    const centerOnly = groupCounts.center > 0 && groupCounts.left === 0 && groupCounts.right === 0;
    const needsSpacer = !useGrid && groupCounts.right > 0 && groupCounts.left > 0 && !hasUncappedFill;
    let justify = "start";
    if (centerOnly) {
        justify = "center";
    }
    else if (groupCounts.right > 0 && groupCounts.left === 0 && groupCounts.center === 0 && !hasUncappedFill) {
        justify = "end";
    }
    return { useGrid, justify, needsSpacer };
}
/** Resolves an item's alignment group, defaulting to LEFT like the legacy layout. */
function resolveAlignment(alignment) {
    return alignment ?? ToolbarSchema_1.ToolbarAlignment.LEFT;
}
/**
 * Summed primary-axis preferred sizes of the given cells plus the gaps between
 * them (cm), including each item's non-shrinkable attachment margin when
 * marginByIndex is supplied. Zero for an empty group.
 */
function groupExtent(cells, indices, isHorizontal, spacing, marginByIndex) {
    if (indices.length === 0)
        return 0;
    let total = 0;
    for (const index of indices) {
        const size = cells[index]?.preferredSize;
        if (size)
            total += isHorizontal ? size.x : size.y;
        if (marginByIndex)
            total += marginByIndex[index] ?? 0;
    }
    return total + spacing * (indices.length - 1);
}
/**
 * Equal side-track reserve for the center-grid path: the larger of the two side
 * groups' content extents (summed primary-axis preferred sizes plus the gaps
 * between them), capped so the two equal side tracks plus the center still fit
 * the track budget. Flooring both side tracks at this via minmax(reserve, 1fr)
 * keeps the center group on the true midline (equal tracks) while neither side
 * is starved by a plain equal-share 1fr split; the cap lets a genuinely narrow
 * bar shrink the sides to fit instead of overflowing.
 */
function computeCenterGridSideReserve(cells, leftIndices, centerIndices, rightIndices, trackBudget, isHorizontal, spacing, marginByIndex) {
    const contentReserve = Math.max(groupExtent(cells, leftIndices, isHorizontal, spacing, marginByIndex), groupExtent(cells, rightIndices, isHorizontal, spacing, marginByIndex));
    const cap = Math.max(0, (trackBudget - groupExtent(cells, centerIndices, isHorizontal, spacing, marginByIndex)) / 2);
    return Math.min(contentReserve, cap);
}
/**
 * Whether the center-grid can seat the center and both side groups without
 * crushing. The center track (auto) must fit the budget on its own, and the
 * equal side tracks give each side (trackBudget - centerExtent) / 2; when either
 * the center overflows the budget or the heavier side's content (with its
 * attachment margins) exceeds its equal share, the Toolbar falls back to the
 * always-fits flex row instead of crushing content to honour centering.
 */
function centerGridFitsSideGroups(cells, leftIndices, centerIndices, rightIndices, trackBudget, isHorizontal, spacing, marginByIndex) {
    const centerExtent = groupExtent(cells, centerIndices, isHorizontal, spacing, marginByIndex);
    if (centerExtent > trackBudget + 1e-4)
        return false;
    const contentReserve = Math.max(groupExtent(cells, leftIndices, isHorizontal, spacing, marginByIndex), groupExtent(cells, rightIndices, isHorizontal, spacing, marginByIndex));
    const cap = Math.max(0, (trackBudget - centerExtent) / 2);
    return contentReserve <= cap + 1e-4;
}
/** Small outward gap (cm) between an attached item and its target's edge. */
exports.ATTACHMENT_PADDING = 0.3;
/**
 * The physical margin edge a primary-axis attachment reserves flow space on, or
 * null when it is a pure overlay. A horizontal toolbar reserves for LEFT/RIGHT
 * attachments (its primary axis); a vertical toolbar for TOP/BOTTOM. Cross-axis
 * attachments (e.g. TOP on a horizontal bar) and CENTER never collide with flow
 * siblings, so they stay overlays and reserve nothing.
 */
function attachmentReservationSide(position, isHorizontal) {
    if (isHorizontal) {
        if (position === ToolbarSchema_1.ToolbarAttachmentPosition.RIGHT)
            return "right";
        if (position === ToolbarSchema_1.ToolbarAttachmentPosition.LEFT)
            return "left";
        return null;
    }
    if (position === ToolbarSchema_1.ToolbarAttachmentPosition.TOP)
        return "top";
    if (position === ToolbarSchema_1.ToolbarAttachmentPosition.BOTTOM)
        return "bottom";
    return null;
}
/**
 * Per-target flow-space reservation for primary-axis attached items. A LEFT/
 * RIGHT (horizontal) or TOP/BOTTOM (vertical) attachment is drawn flush past its
 * target's edge by {@link ATTACHMENT_PADDING}; reserving that footprint as a
 * target margin keeps the next flow sibling from packing into the same space --
 * which is what makes an attached side button overlap its neighbour. Multiple
 * attachments on the same side accumulate. Overlay attachments contribute
 * nothing (they are filtered out by {@link attachmentReservationSide}).
 */
function computeAttachmentReservations(attachments) {
    const reservations = new Map();
    for (const attachment of attachments) {
        const margins = reservations.get(attachment.targetId) ?? { left: 0, right: 0, top: 0, bottom: 0 };
        margins[attachment.side] += attachment.primarySize + exports.ATTACHMENT_PADDING;
        reservations.set(attachment.targetId, margins);
    }
    return reservations;
}
/**
 * Builds one attached item's flow-space reservation, or null when it reserves
 * nothing (a cross-axis or CENTER overlay, per {@link attachmentReservationSide}).
 * The reserved primary extent is the primary-axis component of `attachedSize` --
 * the single per-rebuild size {@link resolveNormalizedAttachedItemSize} produced
 * and the Toolbar stored -- so reservation and the {@link
 * ToolbarAttachedItemPositioner} render/apply from the exact same vec2. This is a
 * pure projection: it does not re-resolve size, so equality with the rendered
 * size holds by construction, even if the target later shrinks. Pure so the
 * shared contract is unit-testable headlessly.
 */
function computeAttachmentReservationInput(item, attachedSize, direction) {
    const axisInfo = (0, ToolbarLayoutTypes_1.getAxisInfo)(direction);
    const side = attachmentReservationSide(item.position, axisInfo.isHorizontal);
    if (!side) {
        return null;
    }
    return {
        targetId: item.targetId,
        side,
        primarySize: axisInfo.isHorizontal ? attachedSize.x : attachedSize.y
    };
}
/**
 * Computes an attached item's local position relative to its target: pushed
 * outward past the target's edge by its own half-size plus {@link
 * ATTACHMENT_PADDING}, shifted by attachmentOffset, and 0.1 cm ahead in z.
 * CENTER overlays the target (offset only). Pure so the placement stays
 * unit-testable headlessly.
 */
function computeAttachmentPosition(targetPosition, targetSize, itemSize, attachmentPosition, attachmentOffset) {
    const position = new vec3(targetPosition.x, targetPosition.y, targetPosition.z + 0.1);
    const halfItemWidth = itemSize.x / 2;
    const halfItemHeight = itemSize.y / 2;
    const halfTargetWidth = targetSize.x / 2;
    const halfTargetHeight = targetSize.y / 2;
    switch (attachmentPosition) {
        case ToolbarSchema_1.ToolbarAttachmentPosition.LEFT:
            position.x = targetPosition.x - halfTargetWidth - halfItemWidth - exports.ATTACHMENT_PADDING + attachmentOffset.x;
            position.y = targetPosition.y + attachmentOffset.y;
            break;
        case ToolbarSchema_1.ToolbarAttachmentPosition.RIGHT:
            position.x = targetPosition.x + halfTargetWidth + halfItemWidth + exports.ATTACHMENT_PADDING + attachmentOffset.x;
            position.y = targetPosition.y + attachmentOffset.y;
            break;
        case ToolbarSchema_1.ToolbarAttachmentPosition.TOP:
            position.x = targetPosition.x + attachmentOffset.x;
            position.y = targetPosition.y + halfTargetHeight + halfItemHeight + exports.ATTACHMENT_PADDING + attachmentOffset.y;
            break;
        case ToolbarSchema_1.ToolbarAttachmentPosition.BOTTOM:
            position.x = targetPosition.x + attachmentOffset.x;
            position.y = targetPosition.y - halfTargetHeight - halfItemHeight - exports.ATTACHMENT_PADDING + attachmentOffset.y;
            break;
        case ToolbarSchema_1.ToolbarAttachmentPosition.CENTER:
            position.x = targetPosition.x + attachmentOffset.x;
            position.y = targetPosition.y + attachmentOffset.y;
            break;
    }
    return position;
}
/**
 * Resolves an attached item's cell size: a numeric axis is used verbatim, a FILL
 * axis takes the target's dimension, and an unset config falls back to the
 * direction default (FILL on the primary axis, a 3 cm cross axis). The resolved
 * size is then clamped to the item's `minSize` / `maxSize` via
 * {@link clampSizeWithConstraints}, so attached manual, per-axis, and FILL sizes
 * share the same constraint contract a non-attached item gets from
 * {@link computeItemCellSize}. Pure so the attached-sizing contract is
 * unit-testable.
 */
function resolveAttachedItemSize(input) {
    return resolveToolbarItemSize({
        sizeConfig: input.sizeConfig,
        sizeMode: ToolbarSchema_1.ToolbarItemSizeMode.FILL,
        intrinsicSize: input.targetSize,
        fillSize: input.targetSize,
        direction: input.direction,
        defaultCrossAxisSize: 3,
        minSize: input.minSize,
        maxSize: input.maxSize
    }).size;
}
/**
 * A stable, nonzero target reference for sizing an attached FILL item. Each axis
 * takes the target's flow `preferred` size when positive, else its `intrinsic`
 * size, else `fallback`. A primary-axis FILL target has a preferred primary of 0
 * (it grows via flex, so its final width is unknown pre-layout); normalizing to
 * the intrinsic gives an attached FILL item a real width to match instead of
 * collapsing to zero. This mirrors the positioner's existing intrinsic fallback
 * for a zero-sized target, so the reference is continuous with prior behavior.
 * Pure so the normalization is unit-testable headlessly.
 */
function normalizeAttachmentTargetSize(preferred, intrinsic, fallback = 3) {
    const pick = (p, i) => (p > 0 ? p : i > 0 ? i : fallback);
    return new vec2(pick(preferred.x, intrinsic.x), pick(preferred.y, intrinsic.y));
}
/**
 * Resolves an attached item's size once per rebuild against a stable, nonzero
 * target reference ({@link normalizeAttachmentTargetSize}), then through the same
 * {@link resolveAttachedItemSize} contract a manual/per-axis/FILL attachment uses.
 * The Toolbar stores this single vec2 and feeds it to both the reservation
 * ({@link computeAttachmentReservationInput}) and the {@link
 * ToolbarAttachedItemPositioner}, so reserved and rendered sizes are identical by
 * construction and never chase the target's post-layout size. Pure so the
 * one-size contract is unit-testable headlessly.
 */
function resolveNormalizedAttachedItemSize(input) {
    const targetSize = normalizeAttachmentTargetSize(input.targetPreferredSize, input.targetIntrinsicSize);
    return resolveAttachedItemSize({
        sizeConfig: input.sizeConfig,
        targetSize,
        direction: input.direction,
        minSize: input.minSize,
        maxSize: input.maxSize
    });
}
/**
 * Resolves the size a ToolbarItemInput inspector emits into config: a MANUAL
 * item takes its manual vec2 (falling back to the per-type default when unset),
 * and a FILL item fills the primary axis with a fixed cross-axis size (the
 * cross default 3 cm when the field is non-positive), primary/cross assigned by
 * toolbar direction. Pure so the inspector-to-config size contract is
 * unit-testable headlessly; the LS-bound direction lookup stays in the caller.
 */
function resolveInspectorItemSize(sizeMode, manualSize, crossAxisSize, defaultManualSize, isHorizontal) {
    if (sizeMode === ToolbarSchema_1.ToolbarItemSizeMode.MANUAL) {
        return manualSize ?? defaultManualSize;
    }
    const effectiveCrossAxisSize = crossAxisSize > 0 ? crossAxisSize : 3;
    return isHorizontal
        ? { x: ToolbarSchema_1.ToolbarItemSizeMode.FILL, y: effectiveCrossAxisSize }
        : { x: effectiveCrossAxisSize, y: ToolbarSchema_1.ToolbarItemSizeMode.FILL };
}
//# sourceMappingURL=ToolbarFlexMapping.js.map