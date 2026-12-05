"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextInputArea = void 0;
var __selfType = requireType("./TextInputArea");
function component(target) {
    target.getTypeName = function () { return __selfType; };
    if (target.prototype.hasOwnProperty("getTypeName"))
        return;
    Object.defineProperty(target.prototype, "getTypeName", {
        value: function () { return __selfType; },
        configurable: true,
        writable: true
    });
}
const TextManipulationUtils_1 = require("../../Utility/TextManipulationUtils");
const UIKitUtilities_1 = require("../../Utility/UIKitUtilities");
const BaseTextInputComponent_1 = require("../TextInput/BaseTextInputComponent");
const TextInputConsts_1 = require("../TextInput/TextInputConsts");
const SCREEN_RECT_CORNERS = [new vec2(-1, -1), new vec2(-1, 1), new vec2(1, -1), new vec2(1, 1)];
/**
 * A multiline text input component that wraps text and supports
 * configurable overflow behavior.
 *
 * TextInputArea extends {@link BaseTextInputComponent} with multiline-specific features:
 * - **Overflow modes**: Choose how text that exceeds the visible area is handled
 *   - `Scroll` — vertically scrolls to keep the latest text visible, masking only when it overflows
 *   - `Truncate` — clips text that overflows both horizontally and vertically
 *   - `AutoSize` — automatically expands the component height to fit all text content
 * - **Text alignment**: Configure left or right horizontal alignment
 * - **Auto Size anchor**: Choose whether height changes keep the top, center, or bottom fixed
 *
 * @example
 * ```typescript
 * const textArea = sceneObject.getComponent(TextInputArea.getTypeName());
 * textArea.overflowMode = OverflowMode.AutoSize;
 * textArea.horizontalTextAlignment = TextAlignment.Left;
 * textArea.placeholderText = "Enter your message...";
 *
 * textArea.onTextChanged.add((text) => {
 *   print("User typed: " + text);
 * });
 * ```
 *
 * @see {@link BaseTextInputComponent} - The abstract base class providing shared text input behavior
 * @see {@link TextInputField} - Single-line text input variant
 */
let TextInputArea = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseTextInputComponent_1.BaseTextInputComponent;
    var TextInputArea = _classThis = class extends _classSuper {
        constructor() {
            super();
            // ─── Text Properties ──────────────────────────────────────────────────
            this._placeholderText = this._placeholderText;
            this._overflowMode = this._overflowMode;
            this._autoSizeAnchor = this._autoSizeAnchor;
            this._maxHeight = this._maxHeight;
            // ─── Padding ─────────────────────────────────────────────────────────
            this._paddingLeft = this._paddingLeft;
            this._paddingRight = this._paddingRight;
            this._paddingTop = this._paddingTop;
            this._paddingBottom = this._paddingBottom;
            // ─── Voice Input ────────────────────────────────────────────────────
            this.voiceInputButton = this.voiceInputButton;
            this._overflowModeDirty = false;
            this._restoreHeightDirty = false;
            this._autoSizeScrollActive = false;
            this._scrollOffsetY = 0;
            this._restoreHeightAnchor = null;
            this._autoSizeTargetSize = vec3.zero();
            this._autoSizeLocalAnchorOffset = vec3.zero();
            this._autoSizeTargetPosition = vec3.zero();
        }
        __initialize() {
            super.__initialize();
            // ─── Text Properties ──────────────────────────────────────────────────
            this._placeholderText = this._placeholderText;
            this._overflowMode = this._overflowMode;
            this._autoSizeAnchor = this._autoSizeAnchor;
            this._maxHeight = this._maxHeight;
            // ─── Padding ─────────────────────────────────────────────────────────
            this._paddingLeft = this._paddingLeft;
            this._paddingRight = this._paddingRight;
            this._paddingTop = this._paddingTop;
            this._paddingBottom = this._paddingBottom;
            // ─── Voice Input ────────────────────────────────────────────────────
            this.voiceInputButton = this.voiceInputButton;
            this._overflowModeDirty = false;
            this._restoreHeightDirty = false;
            this._autoSizeScrollActive = false;
            this._scrollOffsetY = 0;
            this._restoreHeightAnchor = null;
            this._autoSizeTargetSize = vec3.zero();
            this._autoSizeLocalAnchorOffset = vec3.zero();
            this._autoSizeTargetPosition = vec3.zero();
        }
        /**
         * Gets the current overflow mode that controls how text exceeding the visible area is handled.
         * @returns The current overflow mode.
         */
        get overflowMode() {
            return this._overflowMode;
        }
        /**
         * Sets the overflow mode that controls how text exceeding the visible area is handled.
         * Triggers a batched update that reconfigures overflow settings, masking, and text overflow
         * at the end of the frame.
         * @param value - The desired overflow mode.
         */
        set overflowMode(value) {
            if (value === undefined || (0, UIKitUtilities_1.isEqual)(value, this._overflowMode))
                return;
            const oldOverflowMode = this._overflowMode;
            this._overflowMode = value;
            this.markOverflowModeDirty();
            if (oldOverflowMode === TextInputConsts_1.OverflowMode.AutoSize) {
                this._restoreHeightAnchor = this._autoSizeAnchor;
                this.markRestoreHeightDirty();
            }
        }
        /**
         * Gets the anchor used when Auto Size changes the component height.
         * @returns The configured Auto Size anchor.
         */
        get autoSizeAnchor() {
            return this._autoSizeAnchor;
        }
        /**
         * Sets the anchor used when Auto Size changes the component height.
         * @param value - The desired Auto Size anchor.
         */
        set autoSizeAnchor(value) {
            if (value === undefined || (0, UIKitUtilities_1.isEqual)(value, this._autoSizeAnchor))
                return;
            if (this._initialized && this._overflowMode === TextInputConsts_1.OverflowMode.AutoSize) {
                this.repositionForAutoSizeAnchorChange(this._autoSizeAnchor, value);
            }
            this._autoSizeAnchor = value;
        }
        /**
         * Gets the Auto Size height cap. Values at or below the field height keep Auto Size uncapped.
         * @returns The configured maximum height.
         */
        get maxHeight() {
            return this._maxHeight;
        }
        /**
         * Sets the Auto Size height cap. When greater than the field height, Auto Size grows to this
         * height and then scrolls internally without changing {@link overflowMode}.
         * @param value - The maximum height in centimeters.
         */
        set maxHeight(value) {
            if (value === undefined)
                return;
            if ((0, UIKitUtilities_1.isEqual)(value, this._maxHeight))
                return;
            this._maxHeight = value;
            this.markTextLayoutDirty();
        }
        /**
         * Gets the left padding between the area boundary and text content.
         * @returns The left padding in centimeters.
         */
        get paddingLeft() {
            return this._paddingLeft;
        }
        /**
         * Sets the left padding between the area boundary and text content.
         * Triggers batched size and text layout updates.
         * @param value - The left padding in centimeters.
         */
        set paddingLeft(value) {
            if (value === undefined || (0, UIKitUtilities_1.isEqual)(value, this._paddingLeft))
                return;
            this._paddingLeft = value;
            this.markSizeDirty();
            this.markTextLayoutDirty();
        }
        /**
         * Gets the right padding between the area boundary and text content.
         * @returns The right padding in centimeters.
         */
        get paddingRight() {
            return this._paddingRight;
        }
        /**
         * Sets the right padding between the area boundary and text content.
         * Triggers batched size and text layout updates.
         * @param value - The right padding in centimeters.
         */
        set paddingRight(value) {
            if (value === undefined || (0, UIKitUtilities_1.isEqual)(value, this._paddingRight))
                return;
            this._paddingRight = value;
            this.markSizeDirty();
            this.markTextLayoutDirty();
        }
        /**
         * Gets the top padding between the area boundary and text content.
         * @returns The top padding in centimeters.
         */
        get paddingTop() {
            return this._paddingTop;
        }
        /**
         * Sets the top padding between the area boundary and text content.
         * Triggers batched size and text layout updates.
         * @param value - The top padding in centimeters.
         */
        set paddingTop(value) {
            if (value === undefined || (0, UIKitUtilities_1.isEqual)(value, this._paddingTop))
                return;
            this._paddingTop = value;
            this.markSizeDirty();
            this.markTextLayoutDirty();
        }
        /**
         * Gets the bottom padding between the area boundary and text content.
         * @returns The bottom padding in centimeters.
         */
        get paddingBottom() {
            return this._paddingBottom;
        }
        /**
         * Sets the bottom padding between the area boundary and text content.
         * Triggers batched size and text layout updates.
         * @param value - The bottom padding in centimeters.
         */
        set paddingBottom(value) {
            if (value === undefined || (0, UIKitUtilities_1.isEqual)(value, this._paddingBottom))
                return;
            this._paddingBottom = value;
            this.markSizeDirty();
            this.markTextLayoutDirty();
        }
        /**
         * Initializes multiline text area state and voice input registration.
         */
        initialize() {
            if (this.initialized) {
                return false;
            }
            this._originalSize = new vec3(this._size.x, this._size.y, this._size.z);
            if (!super.initialize()) {
                return false;
            }
            if (this.voiceInputButton) {
                // This (externally-assigned) button drives the area's voice animation, so
                // it's embedded — render it as the BeveledPrism, not the standalone grey
                // body. Effective only if the area initializes before the button does.
                this.voiceInputButton.markEmbeddedInField();
                this.registerVoiceInputButton(this.voiceInputButton);
            }
            return true;
        }
        get returnKeyType() {
            return TextInputSystem.ReturnKeyType.Return;
        }
        initializeTextComponent() {
            this.textObjectScreenTransform.offsets.left = 1;
            this.textObjectScreenTransform.offsets.right = -1;
            this.applyScrollOffset();
            this.textComponent.verticalAlignment = VerticalAlignment.Top;
            this.applyTextAlignment();
            this.applyOverflow();
        }
        updateVisibleText(text) {
            this.textComponent.text = text;
        }
        computeFontSize() {
            if (this._fontSize > 0) {
                return this._fontSize;
            }
            return TextInputConsts_1.DEFAULT_FONT_SIZE;
        }
        applyOverflow() {
            switch (this._overflowMode) {
                case TextInputConsts_1.OverflowMode.Scroll:
                case TextInputConsts_1.OverflowMode.AutoSize:
                    this.textComponent.verticalOverflow = VerticalOverflow.Overflow;
                    this.textComponent.horizontalOverflow = HorizontalOverflow.Wrap;
                    break;
                case TextInputConsts_1.OverflowMode.Truncate:
                    this.textComponent.verticalOverflow = VerticalOverflow.Truncate;
                    this.textComponent.horizontalOverflow = HorizontalOverflow.Wrap;
                    break;
            }
        }
        restoreHeight() {
            if (this._overflowMode === TextInputConsts_1.OverflowMode.AutoSize) {
                this._restoreHeightAnchor = null;
                return;
            }
            const restoreAnchor = this._restoreHeightAnchor ?? this._autoSizeAnchor;
            this._restoreHeightAnchor = null;
            if (Math.abs(this._size.y - this._originalSize.y) <= TextInputConsts_1.RESIZE_THRESHOLD)
                return;
            this.applyHeight(this._originalSize.y, restoreAnchor);
        }
        applyHeight(targetHeight, anchor = this._autoSizeAnchor) {
            const deltaHeight = targetHeight - this._size.y;
            this._autoSizeTargetSize.x = this._size.x;
            this._autoSizeTargetSize.y = targetHeight;
            this._autoSizeTargetSize.z = this._size.z;
            this.applySizeImmediately(this._autoSizeTargetSize);
            this.applyAutoSizeAnchorOffset(deltaHeight, anchor);
        }
        applyAutoSizeAnchorOffset(deltaHeight, anchor) {
            if (Math.abs(deltaHeight) <= TextInputConsts_1.RESIZE_THRESHOLD)
                return;
            const offsetY = this.getAutoSizeAnchorOffsetY(deltaHeight, anchor);
            if (offsetY === 0)
                return;
            this.applyLocalAnchorOffsetY(offsetY);
        }
        repositionForAutoSizeAnchorChange(previousAnchor, nextAnchor) {
            const deltaHeight = this._size.y - this._originalSize.y;
            if (Math.abs(deltaHeight) <= TextInputConsts_1.RESIZE_THRESHOLD)
                return;
            const previousOffsetY = this.getAutoSizeAnchorOffsetY(deltaHeight, previousAnchor);
            const nextOffsetY = this.getAutoSizeAnchorOffsetY(deltaHeight, nextAnchor);
            this.applyLocalAnchorOffsetY(nextOffsetY - previousOffsetY);
        }
        getAutoSizeAnchorOffsetY(deltaHeight, anchor) {
            let offsetY = 0;
            switch (anchor) {
                case TextInputConsts_1.AutoSizeAnchor.Top:
                    offsetY = -deltaHeight * 0.5;
                    break;
                case TextInputConsts_1.AutoSizeAnchor.Bottom:
                    offsetY = deltaHeight * 0.5;
                    break;
                case TextInputConsts_1.AutoSizeAnchor.Center:
                default:
                    break;
            }
            return offsetY;
        }
        applyLocalAnchorOffsetY(offsetY) {
            const position = this.transform.getLocalPosition();
            const scale = this.transform.getLocalScale();
            const rotation = this.transform.getLocalRotation();
            this._autoSizeLocalAnchorOffset.x = 0;
            this._autoSizeLocalAnchorOffset.y = offsetY * scale.y;
            this._autoSizeLocalAnchorOffset.z = 0;
            const parentSpaceOffset = rotation.multiplyVec3(this._autoSizeLocalAnchorOffset);
            this._autoSizeTargetPosition.x = position.x + parentSpaceOffset.x;
            this._autoSizeTargetPosition.y = position.y + parentSpaceOffset.y;
            this._autoSizeTargetPosition.z = position.z + parentSpaceOffset.z;
            this.transform.setLocalPosition(this._autoSizeTargetPosition);
        }
        applyScrollOffset() {
            if (!this.textObjectScreenTransform)
                return;
            // Move the text rect without resizing it; changing only top alters ScreenTransform height.
            this.textObjectScreenTransform.offsets.top = this._scrollOffsetY;
            this.textObjectScreenTransform.offsets.bottom = this._scrollOffsetY;
        }
        resetScrollOffset() {
            this._scrollOffsetY = 0;
            this.applyScrollOffset();
        }
        clampScrollOffset(maxOffset) {
            this._scrollOffsetY = Math.max(0, Math.min(maxOffset, this._scrollOffsetY));
        }
        setAutoSizeScrollActive(active) {
            if (this._autoSizeScrollActive === active)
                return;
            this._autoSizeScrollActive = active;
        }
        shouldKeepMaskingEnabledWhileTextLayoutPending() {
            return (this._overflowMode !== TextInputConsts_1.OverflowMode.Truncate &&
                (this.hasPendingBatchedUpdates() || this.textManipulationModule?.isBoundingBoxUpdatePending === true));
        }
        prepareTextManipulationEditMode(editing) {
            // Truncate intentionally exposes only visible native cursor positions. Keep the full logical
            // caret/selection authoritative, but let manipulation settle on the nearest renderable cursor
            // instead of polling for geometry that this overflow mode can never publish.
            this.textManipulationModule.setCursorGeometryMayRemainPartial(editing && this._overflowMode === TextInputConsts_1.OverflowMode.Truncate);
            if (!editing) {
                // Exit can replace an empty editing value with a placeholder after Base first evaluates mask
                // demand. Keep masking until that new visible text has been measured and laid out.
                this.markTextLayoutDirty();
            }
        }
        isTargetOnFirstLine(targetIndex) {
            const cursorPositions = this.textManipulationModule.cursorPositions;
            const targetPosition = cursorPositions?.[targetIndex]?.position;
            const firstPosition = cursorPositions?.[0]?.position;
            if (!targetPosition || !firstPosition)
                return false;
            return Math.abs(targetPosition.y - firstPosition.y) <= 0.1;
        }
        updateTextLayout() {
            if (this._overflowMode === TextInputConsts_1.OverflowMode.Truncate) {
                this.setAutoSizeScrollActive(false);
                this.setTextOverflowRequiresMask(false);
                this.resetScrollOffset();
                return;
            }
            // A failed getBoundingBox() leaves the previous bounds cached. Preserve the last concrete
            // demand; pending-state retention keeps only an already-enabled mask active, so unknown fitting
            // content neither enables a new mask nor re-enables an idle mask.
            if (this.textManipulationModule.isBoundingBoxUpdatePending) {
                return;
            }
            const textBoundingBox = this.textManipulationModule.boundingBox;
            const textBounds = textBoundingBox.getSize();
            const viewportSize = this.textViewportBounds.getSize();
            const anchorHeight = viewportSize.y;
            if (this._overflowMode === TextInputConsts_1.OverflowMode.Scroll) {
                this.setAutoSizeScrollActive(false);
                const hasHorizontalOverflow = this.hasHorizontalMaskOverflow(textBoundingBox);
                const hasVerticalOverflow = textBounds.y > anchorHeight + TextInputConsts_1.RESIZE_THRESHOLD;
                this.setTextOverflowRequiresMask(hasHorizontalOverflow || hasVerticalOverflow);
                if (hasVerticalOverflow) {
                    const overflow = textBounds.y - anchorHeight;
                    this.clampScrollOffset(overflow);
                }
                else {
                    this._scrollOffsetY = 0;
                }
                this.applyScrollOffset();
            }
            else if (this._overflowMode === TextInputConsts_1.OverflowMode.AutoSize) {
                if (anchorHeight < TextInputConsts_1.RESIZE_THRESHOLD) {
                    this.setAutoSizeScrollActive(false);
                    this.setTextOverflowRequiresMask(false);
                    this.resetScrollOffset();
                    return;
                }
                const verticalInset = this.visual.borderSize * 2 + this._paddingTop + this._paddingBottom;
                const contentHeight = Math.max(this._originalSize.y, textBounds.y + verticalInset);
                const hasHeightCap = this._maxHeight > this._originalSize.y + TextInputConsts_1.RESIZE_THRESHOLD;
                const targetHeight = hasHeightCap ? Math.min(contentHeight, this._maxHeight) : contentHeight;
                const scrollActive = hasHeightCap && contentHeight > this._maxHeight + TextInputConsts_1.RESIZE_THRESHOLD;
                const hasHorizontalOverflow = this.hasHorizontalMaskOverflow(textBoundingBox);
                const wasAutoSizeScrollActive = this._autoSizeScrollActive;
                const heightChanged = Math.abs(targetHeight - this._size.y) > TextInputConsts_1.RESIZE_THRESHOLD;
                if (heightChanged) {
                    this.applyHeight(targetHeight);
                }
                this.setAutoSizeScrollActive(scrollActive);
                this.setTextOverflowRequiresMask(hasHorizontalOverflow || scrollActive);
                if (scrollActive) {
                    const currentAnchorHeight = this.textViewportBounds.getSize().y;
                    this.clampScrollOffset(Math.max(0, textBounds.y - currentAnchorHeight));
                    this.applyScrollOffset();
                    if (!wasAutoSizeScrollActive || heightChanged) {
                        this.updateScrollOffset(this.textManipulationModule.caretIndex);
                    }
                }
                else {
                    this.resetScrollOffset();
                }
            }
        }
        hasHorizontalMaskOverflow(textBounds) {
            const worldToTextLocal = this.textComponent.getTransform().getInvertedWorldTransform();
            let maskLeft = Infinity;
            let maskRight = -Infinity;
            for (const corner of SCREEN_RECT_CORNERS) {
                const textLocalCorner = worldToTextLocal.multiplyPoint(this.maskScreenTransform.localPointToWorldPoint(corner));
                maskLeft = Math.min(maskLeft, textLocalCorner.x);
                maskRight = Math.max(maskRight, textLocalCorner.x);
            }
            return textBounds.left < maskLeft - TextInputConsts_1.RESIZE_THRESHOLD || textBounds.right > maskRight + TextInputConsts_1.RESIZE_THRESHOLD;
        }
        updateScrollOffset(targetIndex) {
            if (!this.isEditing || !(this._overflowMode === TextInputConsts_1.OverflowMode.Scroll || this._autoSizeScrollActive))
                return false;
            const cursorPositionData = this.textManipulationModule.cursorPositions?.[targetIndex];
            if (!cursorPositionData)
                return false;
            const anchors = this.textViewportBounds;
            const areaTop = anchors.top;
            const areaBottom = anchors.bottom;
            const caretPosition = cursorPositionData.position.y;
            const textBounds = this.textManipulationModule.boundingBox.getSize();
            const anchorHeight = anchors.getSize().y;
            const maxOffset = Math.max(0, textBounds.y - anchorHeight);
            const previousOffset = this._scrollOffsetY;
            if (maxOffset === 0) {
                this._scrollOffsetY = 0;
                if (this._scrollOffsetY === previousOffset)
                    return false;
                this.applyScrollOffset();
                return true;
            }
            if (previousOffset > 0 && this.isTargetOnFirstLine(targetIndex)) {
                this._scrollOffsetY = 0;
                this.applyScrollOffset();
                return true;
            }
            const cursorHeight = this.textManipulationModule.cursorHeight;
            const halfLine = cursorHeight / 2;
            // Scroll to the caret as drawn, which is centered above cursor Y.
            const caretCenter = caretPosition + cursorHeight * TextManipulationUtils_1.LINE_CENTER_OFFSET_RATIO;
            const caretTop = caretCenter + halfLine;
            const caretBottom = caretCenter - halfLine;
            if (caretTop > areaTop) {
                this._scrollOffsetY -= caretTop - areaTop;
            }
            else if (caretBottom < areaBottom) {
                this._scrollOffsetY += areaBottom - caretBottom;
            }
            else {
                return false;
            }
            this.clampScrollOffset(maxOffset);
            if (this._scrollOffsetY === previousOffset)
                return false;
            this.applyScrollOffset();
            return true;
        }
        flushBatchedUpdates() {
            const sizeDirty = this._sizeDirty;
            const fontDirty = this._fontDirty;
            const fontSizeDirty = this._fontSizeDirty;
            super.flushBatchedUpdates();
            const overflowModeDirty = this._overflowModeDirty;
            const restoreHeightDirty = this._restoreHeightDirty;
            const textLayoutDirty = this._textLayoutDirty;
            const alignmentDirty = this._alignmentDirty;
            this._overflowModeDirty = false;
            this._restoreHeightDirty = false;
            this._textLayoutDirty = false;
            this._alignmentDirty = false;
            if (overflowModeDirty) {
                this.applyOverflow();
                this.textManipulationModule.setCursorGeometryMayRemainPartial(this.isEditing && this._overflowMode === TextInputConsts_1.OverflowMode.Truncate);
            }
            if (restoreHeightDirty) {
                this.restoreHeight();
            }
            if (alignmentDirty) {
                this.applyTextAlignment();
            }
            this.refreshTextGeometryAndLayout({
                fromFont: fontDirty,
                fromFontSize: fontSizeDirty,
                fromAnchors: sizeDirty || restoreHeightDirty,
                fromAlignment: alignmentDirty,
                fromOverflow: overflowModeDirty,
                updateTextLayout: sizeDirty || overflowModeDirty || restoreHeightDirty || textLayoutDirty
            });
        }
        hasPendingBatchedUpdates() {
            return super.hasPendingBatchedUpdates() || this._overflowModeDirty || this._restoreHeightDirty;
        }
        markOverflowModeDirty() {
            if (!this._initialized)
                return;
            this._overflowModeDirty = true;
            this.batchUpdate();
        }
        markRestoreHeightDirty() {
            if (!this._initialized)
                return;
            this._restoreHeightDirty = true;
            this.batchUpdate();
        }
        updateSize() {
            this.syncCanvasSize();
            this.textComponent.size = this.computeFontSize();
            this.setTextViewportBounds(this._size.x * -0.5 + this.visual.borderSize + this._paddingLeft, this._size.x * 0.5 - this.visual.borderSize - this._paddingRight, this._size.y * -0.5 + this.visual.borderSize + this._paddingBottom, this._size.y * 0.5 - this.visual.borderSize - this._paddingTop);
        }
    };
    __setFunctionName(_classThis, "TextInputArea");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        TextInputArea = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return TextInputArea = _classThis;
})();
exports.TextInputArea = TextInputArea;
//# sourceMappingURL=TextInputArea.js.map