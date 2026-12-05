"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalCursorCoordinator = void 0;
exports.createLocalCursorVisual = createLocalCursorVisual;
const BaseInteractor_1 = require("../../../Core/Interactor/BaseInteractor");
const Interactor_1 = require("../../../Core/Interactor/Interactor");
const WorldCameraFinderProvider_1 = require("../../../Providers/CameraProvider/WorldCameraFinderProvider");
const CursorControllerProvider_1 = require("../../../Providers/CursorControllerProvider/CursorControllerProvider");
const HandInputData_1 = require("../../../Providers/HandInputData/HandInputData");
const springAnimate_1 = require("../../../Utils/springAnimate");
const CursorAnimator_1 = require("./CursorAnimator");
const CursorPresentationStrategy_1 = require("./CursorPresentationStrategy");
const CursorViewModel_1 = require("./CursorViewModel");
const CursorVisual_1 = require("./CursorVisual");
const VISIBILITY_THRESHOLD = 0.01;
const POSITION_EPSILON_SQ = 1e-4;
const SCALE_EPSILON = 1e-2;
const ALPHA_EPSILON = 1e-2;
// Skip billboard rotation when the unit direction has moved less than about 0.06 degrees.
const BILLBOARD_DIR_EPSILON_SQ = 1e-6;
const MIN_LENGTH_SQ = 1e-8;
/**
 * Creates the mesh host shared by early legacy setup and the local cursor coordinator.
 * @internal
 */
function createLocalCursorVisual(parent) {
    const visual = global.scene.createSceneObject("CursorVisual");
    visual.setParent(parent);
    const visualMesh = visual.createComponent("Component.RenderMeshVisual");
    visualMesh.mesh = requireAsset("./UnitPlane.mesh");
    visualMesh.mainMaterial = requireAsset("./Cursor.mat");
    return visual;
}
function handTypeToMaterial(handType) {
    if (handType === "left") {
        return CursorVisual_1.CursorMaterialHandType.Left;
    }
    if (handType === "right") {
        return CursorVisual_1.CursorMaterialHandType.Right;
    }
    return CursorVisual_1.CursorMaterialHandType.NonHand;
}
/**
 * Owns an IK-rendered cursor. Legacy hand interactors and non-hand interactors share the local
 * positioning and mesh pipeline while retaining their distinct hand animation inputs.
 *
 * @internal
 */
class LocalCursorCoordinator {
    constructor(config) {
        this.cursorController = CursorControllerProvider_1.CursorControllerProvider.getInstance();
        this.cameraTransform = WorldCameraFinderProvider_1.default.getInstance().getTransform();
        this.tempScaleVec = vec3.one();
        this.billboardUp = vec3.up();
        this.lastCursorPosition = vec3.zero();
        this.lastBillboardDirection = vec3.zero();
        this.alphaSpring = springAnimate_1.SpringAnimate1D.snappy(0.25);
        this.currentSpringAlpha = 0;
        this.targetSpringAlpha = 0;
        this.lastCursorScale = -1;
        this.lastAppliedOpacity = -1;
        this.hasAppliedPosition = false;
        this.hasLastBillboardDirection = false;
        this._isShown = false;
        this.destroyed = false;
        this.actionTimerHoldProgressOverride = null;
        this.actionTimerHoldThresholdOverrideMs = 0;
        this.onCursorUpdate = (viewState) => {
            this.onFrameState(this.viewModel.logicalCursorAlpha, viewState.rayAlpha);
            const trigger = this.interactor.currentTrigger;
            this.animator.tick({
                interactionStrength: this.hasHandInput
                    ? (this.interactor.interactionStrength ?? 0)
                    : viewState.isTriggering
                        ? 1
                        : 0,
                isPinchTriggerActive: this.hasHandInput ? trigger === Interactor_1.InteractorTriggerType.Pinch : viewState.isTriggering,
                nearFieldDistCm: viewState.isNearField ? this.computeNearFieldDistance(viewState.position) : null,
                isPokeTriggerActive: trigger === Interactor_1.InteractorTriggerType.Poke,
                // A manipulation-mode cursor is already interacting. Keeping this gate prevents the idle
                // disc from appearing behind manipulation arrows when an explicitly held mode loses its hit.
                isNonInteractable: this.interactor.targetHitInfo === null && !(0, CursorVisual_1.isManipulationMode)(this._cursorMode),
                holdTimerProgress: this.actionTimerHoldProgressOverride ?? this.interactor.holdTimerProgress,
                holdThresholdMs: this.actionTimerHoldProgressOverride === null
                    ? (this.interactor.secondaryTriggerHoldThreshold ?? BaseInteractor_1.DEFAULT_SECONDARY_TRIGGER_HOLD_THRESHOLD_MS)
                    : this.actionTimerHoldThresholdOverrideMs,
                isSecondaryTriggering: this.interactor.isSecondaryTriggering,
                multipleInteractorsActive: this.cursorController.hasConvergedActiveCursors(),
                handType: handTypeToMaterial(this.handType),
                dtMs: getDeltaTime() * 1000
            });
            this.cursorVisual.pressProgress = this.animator.pressProgress;
            this.cursorVisual.baseAlpha = this.animator.baseAlpha;
            this.cursorVisual.timerFillAmount = this.animator.timerFillAmount;
            this.cursorVisual.timerStartAngle = this.animator.timerStartAngle;
            this.cursorVisual.timerThicknessMult = this.animator.timerThicknessMult;
            this.cursorVisual.nonInteractableProgress = this.animator.nonInteractableProgress;
            this.cursorVisual.strokeArcExtent = this.animator.strokeArcExtent;
            this.cursorVisual.strokeArcCenter = this.animator.strokeArcCenter;
            this.cursorVisual.unifyingProgress = this.animator.unifyingProgress;
            this.cursorVisual.unifyingAlpha = this.animator.unifyingAlpha;
            this.applyTransform(viewState);
        };
        this.interactor = config.interactor;
        this.onFrameState = config.onFrameState;
        this.onVisibilityChanged = config.onVisibilityChanged;
        this._cursorMode = config.cursorMode;
        this.handType = (0, CursorPresentationStrategy_1.cursorHandForInput)(config.interactor.inputType);
        this.hasHandInput = (0, CursorPresentationStrategy_1.containsHandInput)(config.interactor.inputType);
        this.handInputData = this.handType === null ? null : HandInputData_1.HandInputData.getInstance();
        this.animator = this.hasHandInput ? new CursorAnimator_1.CursorAnimator(CursorAnimator_1.HAND_CONFIRM_MS, CursorAnimator_1.HAND_RELEASE_MS) : new CursorAnimator_1.CursorAnimator(0, 0);
        this.visual = config.visual ?? createLocalCursorVisual(config.parent);
        this.visual.enabled = false;
        const cursorVisualConfig = {
            meshSceneObject: this.visual,
            textures: { disabled: config.defaultTexture }
        };
        this.cursorVisual = new CursorVisual_1.CursorVisual(cursorVisualConfig);
        if (config.customTexture !== null) {
            this.cursorVisual.customTexture = config.customTexture;
        }
        this.cursorVisual.cursorMode = config.cursorMode;
        if (config.renderOrder !== null) {
            this.cursorVisual.renderOrder = config.renderOrder;
        }
        this.viewModel = new CursorViewModel_1.CursorViewModel(config.interactor, config.nearFieldSource);
        this.viewModel.positionOverride = config.positionOverride;
        this.viewModel.setDebugDraw(config.drawDebug);
        this.viewModel.onCursorUpdate.add(this.onCursorUpdate);
        const eventLabel = `${config.interactor.inputType}`;
        this.cursorVisual.onStart(eventLabel);
        if (!config.requestedVisible) {
            this.viewModel.fadeOut(0);
        }
        this.viewModel.enableUpdateEvent(true);
    }
    get cursorPosition() {
        return this.viewModel.cursorPosition;
    }
    get cursorMode() {
        return this._cursorMode;
    }
    set cursorMode(mode) {
        this.cursorVisual.cursorMode = mode;
        if (this.cursorVisual.cursorMode === mode) {
            this._cursorMode = mode;
        }
    }
    set positionOverride(position) {
        this.viewModel.positionOverride = position;
    }
    set customTexture(texture) {
        this.cursorVisual.customTexture = texture;
    }
    set renderOrder(renderOrder) {
        this.cursorVisual.renderOrder = renderOrder;
    }
    setVisible(visible, duration) {
        if (visible) {
            this.viewModel.fadeIn(duration);
        }
        else {
            this.viewModel.fadeOut(duration);
        }
    }
    /** @internal Supplies a cursor-only action-timer state owned by InteractorCursor. */
    setActionTimerOverride(holdProgress, holdThresholdMs) {
        this.actionTimerHoldProgressOverride = holdProgress;
        this.actionTimerHoldThresholdOverrideMs = holdProgress === null ? 0 : holdThresholdMs;
    }
    get cursorParameters() {
        const transform = this.cursorVisual.transform;
        return {
            worldPosition: transform.getWorldPosition(),
            worldRotation: transform.getWorldRotation().toEulerAngles(),
            worldScale: transform.getWorldScale(),
            isShown: this._isShown,
            isTriggering: this.animator.isClosed,
            handType: handTypeToMaterial(this.handType),
            ...this.cursorVisual.materialParameters
        };
    }
    destroy() {
        if (this.destroyed) {
            return;
        }
        this.viewModel.destroy();
        this.cursorVisual.destroy();
        if (!isNull(this.visual)) {
            this.visual.destroy();
        }
        this.destroyed = true;
    }
    applyTransform(viewState) {
        this.targetSpringAlpha = viewState.cursorAlpha;
        this.currentSpringAlpha = (0, springAnimate_1.step1DInstantDrop)(this.currentSpringAlpha, this.targetSpringAlpha, this.alphaSpring);
        if (Math.abs(this.currentSpringAlpha - this.lastAppliedOpacity) > ALPHA_EPSILON) {
            this.cursorVisual.overallOpacity = this.currentSpringAlpha;
            this.lastAppliedOpacity = this.currentSpringAlpha;
            const isVisible = this.currentSpringAlpha > VISIBILITY_THRESHOLD;
            if (isVisible !== this._isShown) {
                this.visual.enabled = isVisible;
                if (isVisible) {
                    // A hidden cursor may have accumulated mode and material changes. Snap and flush those
                    // values before its first visible frame instead of replaying the hidden transition.
                    this.cursorVisual.snapBlendsAndFlush();
                }
                this.cursorVisual.enableUpdateEvent(isVisible);
                this._isShown = isVisible;
                this.onVisibilityChanged(isVisible);
            }
        }
        if (!viewState.cursorEnabled) {
            return;
        }
        if (!this.hasAppliedPosition || viewState.position.distanceSquared(this.lastCursorPosition) > POSITION_EPSILON_SQ) {
            this.cursorVisual.transform.setWorldPosition(viewState.position);
            this.lastCursorPosition.copyFrom(viewState.position);
            this.hasAppliedPosition = true;
        }
        if (Math.abs(viewState.scale - this.lastCursorScale) > SCALE_EPSILON) {
            this.tempScaleVec.fill(viewState.scale);
            this.cursorVisual.transform.setWorldScale(this.tempScaleVec);
            this.lastCursorScale = viewState.scale;
        }
        const direction = this.cameraTransform.getWorldPosition();
        direction.subInPlace(viewState.position);
        const directionLengthSquared = direction.lengthSquared;
        if (directionLengthSquared <= MIN_LENGTH_SQ) {
            return;
        }
        direction.uniformScaleInPlace(1 / Math.sqrt(directionLengthSquared));
        if (this.hasLastBillboardDirection &&
            direction.distanceSquared(this.lastBillboardDirection) <= BILLBOARD_DIR_EPSILON_SQ) {
            return;
        }
        this.lastBillboardDirection.copyFrom(direction);
        this.hasLastBillboardDirection = true;
        this.cursorVisual.transform.setWorldRotation(quat.lookAt(direction, this.billboardUp));
    }
    computeNearFieldDistance(cursorPosition) {
        if (this.handType === null || this.handInputData === null) {
            return null;
        }
        const fingerPosition = this.handInputData.getHand(this.handType).indexTip?.position;
        return fingerPosition === undefined ? null : fingerPosition.distance(cursorPosition);
    }
}
exports.LocalCursorCoordinator = LocalCursorCoordinator;
//# sourceMappingURL=LocalCursorCoordinator.js.map