"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextHighlightTracker = void 0;
const TextManipulationUtils_1 = require("../../../../Scripts/Utility/TextManipulationUtils");
/**
 * Manages text highlight state and word detection for text input fields.
 * Handles highlight ranges, word boundary detection, and highlight clearing.
 */
class TextHighlightTracker {
    constructor(textComponent, onCursorPositionsUpdated = null) {
        this.textComponent = textComponent;
        this._isHighlighted = false;
        this.highlightStartIndex = -1;
        this.highlightEndIndex = -1;
        this._charIndicesDirty = false;
        this.cursorPositions = null;
        this.unsubscribes = [];
        if (onCursorPositionsUpdated) {
            this.unsubscribes.push(onCursorPositionsUpdated.add((cursorPositions) => {
                this.cursorPositions = cursorPositions;
                this._charIndicesDirty = true;
            }));
        }
    }
    destroy() {
        this.unsubscribes.forEach((unsub) => unsub());
        this.unsubscribes = [];
    }
    /**
     * Gets the word boundaries at the given index without modifying highlight state.
     * @param cursorIndex - Cursor position index to find word at
     * @returns Word range {cursorStart, cursorEnd} of the cursor positions or null if index is on a separator
     */
    getWordAt(cursorIndex) {
        const text = this.textComponent.text;
        const cursorPositions = this.cursorPositions;
        if (!text || text.length === 0 || !cursorPositions || cursorPositions.length === 0)
            return null;
        const utf16Index = (0, TextManipulationUtils_1.getUtf16IndexFromCursorIndex)(cursorIndex, cursorPositions, text);
        if (utf16Index === undefined)
            return null;
        const charIndex = utf16Index - 1; // The character preceding the caret
        if (charIndex < -1 || charIndex >= text.length)
            return null;
        // The caret sits between text[charIndex] and text[charIndex + 1].
        // Anchor to whichever adjacent character is a word character,
        // preferring the left side (the character just typed).
        // If the cursor is at the start of a visual line wrap, we prefer the right side.
        const preferRight = cursorPositions[cursorIndex].index === 0;
        let anchorIndex;
        if (preferRight) {
            if (charIndex + 1 < text.length && !(0, TextManipulationUtils_1.isSeparator)(text[charIndex + 1])) {
                anchorIndex = charIndex + 1;
            }
            else if (charIndex >= 0 && !(0, TextManipulationUtils_1.isSeparator)(text[charIndex])) {
                anchorIndex = charIndex;
            }
            else {
                return null;
            }
        }
        else {
            if (charIndex >= 0 && !(0, TextManipulationUtils_1.isSeparator)(text[charIndex])) {
                anchorIndex = charIndex;
            }
            else if (charIndex + 1 < text.length && !(0, TextManipulationUtils_1.isSeparator)(text[charIndex + 1])) {
                anchorIndex = charIndex + 1;
            }
            else {
                return null;
            }
        }
        // Find word boundaries in char-index space
        let start = anchorIndex;
        while (start > 0 && !(0, TextManipulationUtils_1.isSeparator)(text[start - 1]))
            start--;
        let end = anchorIndex;
        while (end < text.length - 1 && !(0, TextManipulationUtils_1.isSeparator)(text[end + 1]))
            end++;
        const cursorForStart = (0, TextManipulationUtils_1.getCursorIndexFromUtf16Index)(start, cursorPositions, text, true);
        const cursorForEnd = (0, TextManipulationUtils_1.getCursorIndexFromUtf16Index)(end + 1, cursorPositions, text, false);
        if (cursorForStart === undefined || cursorForEnd === undefined)
            return null;
        return { cursorStart: cursorForStart, cursorEnd: cursorForEnd };
    }
    /**
     * Highlights the word at the given index.
     * @param cursorIndex - Cursor position index to find word at
     */
    updateHighlightByCursorIndex(cursorIndex) {
        const wordRange = this.getWordAt(cursorIndex);
        if (!wordRange)
            return;
        this._isHighlighted = true;
        this.highlightStartIndex = wordRange.cursorStart;
        this.highlightEndIndex = wordRange.cursorEnd;
        this._charIndicesDirty = true;
    }
    /**
     * Updates the highlight range.
     * @param start - Start index of highlight
     * @param end - End index of highlight
     */
    updateHighlightByRange(start, end) {
        this._isHighlighted = true;
        this.highlightStartIndex = start;
        this.highlightEndIndex = end;
        this._charIndicesDirty = true;
    }
    /**
     * Clears the current highlight.
     */
    clearHighlight() {
        this._isHighlighted = false;
        this.highlightStartIndex = -1;
        this.highlightEndIndex = -1;
        this._charIndicesDirty = true;
    }
    /**
     * Gets the current highlight range.
     * @returns Highlight range {start, end} or null if no highlight
     */
    getHighlight() {
        if (!this._isHighlighted || this.highlightStartIndex === -1) {
            return null;
        }
        return {
            cursorStart: this.highlightStartIndex,
            cursorEnd: this.highlightEndIndex
        };
    }
    /**
     * Gets whether there is currently a highlight.
     */
    get isHighlighted() {
        return this._isHighlighted;
    }
    /**
     * Gets the start index of the highlight.
     */
    get startCursorIndex() {
        return this.highlightStartIndex;
    }
    /**
     * Gets the end index of the highlight.
     */
    get endCursorIndex() {
        return this.highlightEndIndex;
    }
    /**
     * Gets the cached start character index of the highlight.
     */
    get startCharIndex() {
        if (!this._isHighlighted)
            return undefined;
        if (this._charIndicesDirty)
            this.updateCharIndices();
        return this._startCharIndex;
    }
    /**
     * Gets the cached end character index of the highlight.
     */
    get endCharIndex() {
        if (!this._isHighlighted)
            return undefined;
        if (this._charIndicesDirty)
            this.updateCharIndices();
        return this._endCharIndex;
    }
    updateCharIndices() {
        if (!this.cursorPositions || !this.textComponent.text) {
            this._startCharIndex = undefined;
            this._endCharIndex = undefined;
            return;
        }
        this._startCharIndex = (0, TextManipulationUtils_1.getUtf16IndexFromCursorIndex)(this.highlightStartIndex, this.cursorPositions, this.textComponent.text);
        this._endCharIndex = (0, TextManipulationUtils_1.getUtf16IndexFromCursorIndex)(this.highlightEndIndex, this.cursorPositions, this.textComponent.text);
        this._charIndicesDirty = false;
    }
}
exports.TextHighlightTracker = TextHighlightTracker;
//# sourceMappingURL=TextHighlightTracker.js.map