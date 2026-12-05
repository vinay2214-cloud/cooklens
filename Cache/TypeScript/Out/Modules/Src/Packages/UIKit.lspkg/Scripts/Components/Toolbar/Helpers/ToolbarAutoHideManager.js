"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolbarAutoHideManager = void 0;
const Interactable_1 = require("InteractionKit.lspkg/Components/Interaction/Interactable/Interactable");
const animate_1 = require("InteractionKit.lspkg/Utils/animate");
class ToolbarAutoHideManager {
    constructor(_hoverTarget, setAlpha) {
        this._hoverTarget = _hoverTarget;
        this.setAlpha = setAlpha;
        this.OPACITY_TWEEN_DURATION = 0.4;
        this.AUTO_HIDE_ALPHA = 0;
        this.AUTO_SHOW_ALPHA = 1;
        this._currentAlpha = 1;
        this._alphaCancel = new animate_1.CancelSet();
        // The hover subscriptions live on the hover TARGET, and when the bar is docked
        // that target is the Frame's SceneObject, which can outlive the toolbar. They
        // are kept so dispose() can remove them: left in place, the next hover over a
        // surviving Frame would start a fresh fade against a destroyed toolbar.
        this._hoverUnsubscribes = [];
        this._disposed = false;
    }
    setup() {
        const interactable = this._hoverTarget.getComponent(Interactable_1.Interactable.getTypeName());
        if (!interactable) {
            return;
        }
        this._hoverUnsubscribes.push(interactable.onHoverEnter.add(() => {
            this.tweenAlpha(this._currentAlpha, this.AUTO_SHOW_ALPHA);
        }), interactable.onHoverExit.add(() => {
            this.tweenAlpha(this._currentAlpha, this.AUTO_HIDE_ALPHA);
        }));
    }
    getInitialAlpha() {
        return this.AUTO_HIDE_ALPHA;
    }
    tweenAlpha(fromAlpha, toAlpha) {
        if (this._disposed) {
            return;
        }
        this._alphaCancel.cancel();
        const duration = this.OPACITY_TWEEN_DURATION * Math.abs(toAlpha - fromAlpha);
        (0, animate_1.default)({
            duration: duration,
            update: (t) => {
                this._currentAlpha = fromAlpha + (toAlpha - fromAlpha) * t;
                this.setAlpha(this._currentAlpha);
            },
            ended: () => {
                this._currentAlpha = toAlpha;
                this.setAlpha(this._currentAlpha);
            },
            cancelSet: this._alphaCancel
        });
    }
    /**
     * Cancels the in-flight fade AND removes the hover subscriptions, for good.
     * Call this when the toolbar goes away, on every destroy path.
     *
     * It matters more than a stray write would suggest. IK's `animate()` runs every
     * animation in the lens from ONE shared update handler, which empties its queue
     * before looping and lets each animation re-queue itself only at the END of its
     * own frame, with no try/catch. So a fade whose `update` or `ended` throws on a
     * destroyed toolbar (both call setAlpha) loses itself and every animation queued
     * after it, and Lens Studio never calls a handler that threw again, so every
     * animation in the lens stops for good. Idempotent.
     */
    dispose() {
        this._disposed = true;
        this._alphaCancel.cancel();
        for (const unsubscribeHover of this._hoverUnsubscribes) {
            unsubscribeHover();
        }
        this._hoverUnsubscribes = [];
    }
}
exports.ToolbarAutoHideManager = ToolbarAutoHideManager;
//# sourceMappingURL=ToolbarAutoHideManager.js.map