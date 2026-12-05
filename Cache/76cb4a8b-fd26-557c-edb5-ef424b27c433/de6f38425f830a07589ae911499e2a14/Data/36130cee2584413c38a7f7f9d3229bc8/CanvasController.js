"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CanvasController = void 0;
exports.findGoverningCanvas = findGoverningCanvas;
exports.invalidateCanvasBindingsIn = invalidateCanvasBindingsIn;
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const SceneUtilities_1 = require("./SceneUtilities");
const log = new NativeLogger_1.default("CanvasController");
// Retries one settle() episode allows after its first failure before it gives up and waits for the next
// invalidate() or ensure(). Bounded because each attempt walks the ancestor chain; the failure modes are
// destruction-adjacent, so a binding that has not resolved in this many attempts is not going to.
const RECONCILE_RETRY_LIMIT = 10;
function getCanvasLayoutRect(canvas) {
    const compatibleCanvas = canvas;
    if ("layoutRect" in compatibleCanvas && compatibleCanvas.layoutRect) {
        return compatibleCanvas.layoutRect;
    }
    if ("worldSpaceRect" in compatibleCanvas && compatibleCanvas.worldSpaceRect) {
        return compatibleCanvas.worldSpaceRect;
    }
    return null;
}
function setCanvasLayoutRect(canvas, layoutRect) {
    const compatibleCanvas = canvas;
    if ("layoutRect" in compatibleCanvas) {
        compatibleCanvas.layoutRect = layoutRect;
    }
    else if ("worldSpaceRect" in compatibleCanvas) {
        compatibleCanvas.worldSpaceRect = layoutRect;
    }
}
/**
 * Captures Canvas settings the controller may temporarily reconfigure.
 * Rect and vector values are copied so later Canvas mutations do not affect the snapshot.
 * Canvas layoutRect and offsetUnit were added after the original Canvas API, so
 * they are feature-detected for compatibility with older runtimes.
 */
function snapshotCanvasState(canvas) {
    const compatibleCanvas = canvas;
    const layoutRect = getCanvasLayoutRect(canvas);
    const size = canvas.getSize();
    const pivot = canvas.pivot;
    return {
        enabled: canvas.enabled,
        unitType: canvas.unitType,
        offsetUnit: "offsetUnit" in compatibleCanvas ? (compatibleCanvas.offsetUnit ?? null) : null,
        sortingType: canvas.sortingType,
        layoutRect: layoutRect ? Rect.create(layoutRect.left, layoutRect.right, layoutRect.bottom, layoutRect.top) : null,
        size: new vec2(size.x, size.y),
        pivot: new vec2(pivot.x, pivot.y)
    };
}
/**
 * Restores a Canvas snapshot. The layout rectangle is restored before offset
 * units so descendant ScreenTransform offsets round-trip correctly.
 */
function restoreCanvasState(canvas, snapshot) {
    const compatibleCanvas = canvas;
    if (!snapshot.enabled) {
        canvas.enabled = false;
    }
    canvas.pivot = new vec2(snapshot.pivot.x, snapshot.pivot.y);
    if (snapshot.layoutRect) {
        setCanvasLayoutRect(canvas, Rect.create(snapshot.layoutRect.left, snapshot.layoutRect.right, snapshot.layoutRect.bottom, snapshot.layoutRect.top));
    }
    else {
        canvas.setSize(new vec2(snapshot.size.x, snapshot.size.y));
    }
    if (snapshot.offsetUnit !== null && "offsetUnit" in compatibleCanvas) {
        compatibleCanvas.offsetUnit = snapshot.offsetUnit;
    }
    canvas.unitType = snapshot.unitType;
    canvas.sortingType = snapshot.sortingType;
    canvas.enabled = snapshot.enabled;
}
/** Sets world-space Canvas offsets when the runtime exposes the offset-unit API. */
function setCanvasWorldOffsetUnitIfSupported(canvas) {
    const compatibleCanvas = canvas;
    const compatibleCanvasApi = Canvas;
    if ("offsetUnit" in compatibleCanvas && compatibleCanvasApi.OffsetUnit) {
        compatibleCanvas.offsetUnit = compatibleCanvasApi.OffsetUnit.World;
    }
}
function isCanvasUsable(canvas) {
    return !!canvas && !isNull(canvas) && !(0, SceneUtilities_1.isComponentBeingDestroyed)(canvas) && canvas.enabled;
}
/**
 * Finds the Canvas that governs draw order for `sceneObject`, or null when none
 * does. Checks a local Canvas first, then the nearest enabled ancestor — the
 * same resolution order {@link CanvasController} uses, minus the create-local
 * fallback, so callers can ask "is draw order already handled for me?" without
 * minting a Canvas (and a new ScreenTransform layout root) as a side effect.
 *
 * Only Hierarchy sorting counts: that is the mode that orders equal-renderOrder
 * renderables child-after-parent. Under any other sorting type the caller is
 * still on its own for draw order.
 */
function findGoverningCanvas(sceneObject) {
    const local = sceneObject.getComponent("Component.Canvas");
    if (isCanvasUsable(local)) {
        return local.sortingType === Canvas.SortingType.Hierarchy ? local : null;
    }
    const ancestors = sceneObject.getComponentsInAncestors("Component.Canvas", false, false);
    const nearest = ancestors.find(isCanvasUsable);
    if (!nearest) {
        return null;
    }
    return nearest.sortingType === Canvas.SortingType.Hierarchy ? nearest : null;
}
/**
 * Re-resolves cached Canvas bindings across a subtree that was just reparented
 * through raw Lens APIs. Every ScriptComponent exposing `invalidateCanvasBinding()`
 * receives the call — duck-typed so this file imports no component types (a type
 * import here would risk a require cycle). Implementers: every VisualElement
 * (Button, Checkbox, Slider, Switch, …), ProgressBar, Skeleton, ElementContent,
 * ScrollWindow (its edge-fade order), TextManipulationModule, Calendar,
 * NumberPicker, DatePicker, the text inputs, Dropdown and DialogPopup. Hoisted
 * from ScrollWindow.addObject, which walks the content it adopts; Dropdown walks
 * each item it reparents onto its layout object.
 */
function invalidateCanvasBindingsIn(root) {
    for (const component of root.getComponents("ScriptComponent")) {
        const invalidate = component.invalidateCanvasBinding;
        if (typeof invalidate === "function") {
            invalidate.call(component);
        }
    }
    for (const child of root.children) {
        invalidateCanvasBindingsIn(child);
    }
}
/**
 * Maintains a Canvas for a SceneObject without mutating a shared ancestor Canvas.
 *
 * Resolution order is an authored local Canvas, the nearest locally enabled ancestor Canvas when compatible,
 * then a newly created local Canvas. More distant Canvases are not considered when a nearer locally enabled
 * Canvas establishes the ScreenTransform layout root. Authored local state is restored on release;
 * a created Canvas is destroyed; an inherited Canvas is left untouched. Once acquired,
 * a live local Canvas remains authoritative until release.
 * An inherited Canvas must match the configured units and sorting; its size, pivot,
 * and layout rectangle remain authoritative for all ScreenTransform descendants.
 *
 * Only one active controller should manage an authored Canvas on a SceneObject;
 * overlapping controllers would otherwise restore competing snapshots.
 *
 * Inherited bindings remain stable until explicitly invalidated. Call {@link invalidate}
 * after reparenting the SceneObject or changing ancestor Canvas topology or configuration,
 * then call {@link settle} at a controlled update boundary and again on each later update
 * while it returns false. settle() owns the retry policy: it never throws, bounds the
 * retries, and logs. {@link reconcile} and {@link refresh} are the throwing primitives, for
 * callers that want a failure to propagate.
 */
class CanvasController {
    constructor(sceneObject, options = {}) {
        this.sceneObject = sceneObject;
        this.currentCanvas = null;
        this.currentSource = null;
        this.authoredSnapshot = null;
        this.requestedSize = null;
        this.bindingDirty = true;
        // The settle() episode: consecutive failures since it opened, and whether it gave up (sticky until it
        // closes, so the give-up is reported once).
        this.reconcileFailures = 0;
        this.reconcileGaveUp = false;
        this.allowInherited = options.allowInherited ?? true;
        this.unitType = options.unitType ?? Canvas.UnitType.World;
        this.sortingType = options.sortingType ?? Canvas.SortingType.Hierarchy;
        this.pivot = options.pivot ? new vec2(options.pivot.x, options.pivot.y) : vec2.zero();
        this.useWorldOffsetUnit = options.useWorldOffsetUnit ?? true;
        this.acceptInherited = options.acceptInherited ?? (() => true);
        this.logName = sceneObject.name;
    }
    /** The currently resolved Canvas, or null before ensure() and after release(). */
    get canvas() {
        return this.currentCanvas;
    }
    /** How the current Canvas was obtained, or null when there is no current Canvas. */
    get source() {
        return this.currentSource;
    }
    /** Whether this controller may configure, resize, and clean up the current Canvas. */
    get managesCanvas() {
        return this.currentSource === "created-local" || this.currentSource === "authored-local";
    }
    /**
     * Whether the binding still needs a reconcile: invalidated, or its Canvas is no longer alive. False before
     * ensure() and after release(). A binding whose settle() episode gave up still needs one.
     */
    get needsReconcile() {
        return this.requestedSize !== null && (this.bindingDirty || !this.isCanvasAlive(this.currentCanvas));
    }
    /**
     * Resolves a Canvas and applies the requested size when the Canvas is local. Throws when the binding
     * fails, so a component that cannot get a Canvas at build time fails loudly.
     */
    ensure(size) {
        this.requestedSize = new vec2(size.x, size.y);
        this.invalidate();
        this.reconcile();
        return this.currentCanvas;
    }
    /**
     * Updates the desired local Canvas size without revalidating a stable binding.
     * Does nothing before ensure() or after release(). When the bound Canvas is no longer
     * alive it re-resolves through {@link settle}, so it never throws and returns what
     * settle() returns: false when the owner should call settle() on its next update.
     */
    setSize(size) {
        if (this.requestedSize === null) {
            return true;
        }
        this.requestedSize = new vec2(size.x, size.y);
        if (!this.isCanvasAlive(this.currentCanvas)) {
            this.bindingDirty = true;
            return this.settle();
        }
        if (this.managesCanvas) {
            this.currentCanvas.setSize(this.requestedSize);
        }
        return true;
    }
    /**
     * Marks the current binding for re-resolution without performing a hierarchy search, and opens a
     * new {@link settle} episode, so a binding that gave up is tried again.
     */
    invalidate() {
        this.bindingDirty = true;
        this.reconcileFailures = 0;
        this.reconcileGaveUp = false;
    }
    /**
     * Re-resolves an invalidated binding and reapplies the requested local Canvas size. Throws when the
     * binding fails, leaving it dirty; owners that settle from an event handler call {@link settle}.
     */
    reconcile() {
        if (!this.requestedSize || (!this.bindingDirty && this.isCanvasAlive(this.currentCanvas))) {
            return;
        }
        this.bindingDirty = false;
        try {
            this.reconcileBinding();
            if (this.managesCanvas && this.currentCanvas) {
                this.currentCanvas.setSize(this.requestedSize);
            }
        }
        catch (error) {
            this.bindingDirty = true;
            throw error;
        }
    }
    /**
     * {@link reconcile}, contained: never throws, so an owner can call it from a bound event handler,
     * where an uncaught throw disables the whole ScriptComponent. A failure leaves the binding dirty and
     * asks for another call on the owner's next update. The first failure of an episode is logged with
     * its error; after 10 retries the episode gives up and says so once.
     * Later calls still attempt a given-up binding, silently and without counting, so a success closes
     * the episode and a failure after that is reported again. {@link invalidate} opens a new episode.
     * @returns false while the owner should call again; true once the binding settled or gave up.
     */
    settle() {
        try {
            this.reconcile();
        }
        catch (error) {
            return this.noteReconcileFailure(error);
        }
        this.reconcileFailures = 0;
        this.reconcileGaveUp = false;
        return true;
    }
    /** Immediately invalidates and reconciles the binding. Throws like {@link reconcile}. */
    refresh() {
        this.invalidate();
        this.reconcile();
    }
    /** Releases the current Canvas according to how it was acquired. */
    release() {
        const canvas = this.currentCanvas;
        const source = this.currentSource;
        const snapshot = this.authoredSnapshot;
        this.clearBinding();
        this.requestedSize = null;
        this.bindingDirty = false;
        if (source === null || source === "inherited" || !canvas || isNull(canvas) || (0, SceneUtilities_1.isComponentBeingDestroyed)(canvas)) {
            return;
        }
        try {
            if (source === "created-local") {
                canvas.destroy();
            }
            else if (snapshot) {
                restoreCanvasState(canvas, snapshot);
            }
        }
        catch (error) {
            if (!(0, SceneUtilities_1.isBeingDestroyedError)(error)) {
                throw error;
            }
        }
    }
    // Records one contained settle() failure; returns whether the owner can stop calling.
    noteReconcileFailure(error) {
        if (this.reconcileGaveUp) {
            // Reported already. Stay quiet and stop counting until the episode closes: an owner's size sync
            // may land here on every layout pass.
            return true;
        }
        if (this.reconcileFailures === 0) {
            log.e(`Canvas binding failed on "${this.logName}", retrying: ${error}`);
        }
        this.reconcileFailures++;
        if (this.reconcileFailures > RECONCILE_RETRY_LIMIT) {
            log.e(`Canvas binding still failing on "${this.logName}" after ${RECONCILE_RETRY_LIMIT} retries; giving up ` +
                `until the next enable or reparent. Draw order under it may be unsorted.`);
            this.reconcileGaveUp = true;
            return true;
        }
        return false;
    }
    reconcileBinding() {
        const currentCanvas = this.currentCanvas;
        if (this.currentSource !== "inherited" && this.isCanvasAlive(currentCanvas)) {
            if (!currentCanvas.enabled) {
                this.configureManagedCanvas(currentCanvas);
            }
            return;
        }
        const authoredCanvas = this.sceneObject.getComponent("Component.Canvas");
        if (this.isCanvasAlive(authoredCanvas)) {
            this.clearBinding();
            this.currentCanvas = authoredCanvas;
            this.currentSource = "authored-local";
            this.authoredSnapshot = snapshotCanvasState(authoredCanvas);
            this.configureManagedCanvas(authoredCanvas);
            return;
        }
        if (this.allowInherited) {
            const nearestEnabledCanvas = this.sceneObject.getComponentsInAncestors("Component.Canvas", false, false).find((canvas) => this.isCanvasAlive(canvas) && canvas.enabled);
            if (nearestEnabledCanvas && this.isInheritedCanvasUsable(nearestEnabledCanvas)) {
                if (this.currentSource === "inherited" && this.currentCanvas === nearestEnabledCanvas) {
                    return;
                }
                this.clearBinding();
                this.currentCanvas = nearestEnabledCanvas;
                this.currentSource = "inherited";
                return;
            }
        }
        this.clearBinding();
        const createdCanvas = this.sceneObject.createComponent("Component.Canvas");
        this.currentCanvas = createdCanvas;
        this.currentSource = "created-local";
        this.configureManagedCanvas(createdCanvas);
    }
    configureManagedCanvas(canvas) {
        canvas.unitType = this.unitType;
        if (this.useWorldOffsetUnit) {
            setCanvasWorldOffsetUnitIfSupported(canvas);
        }
        canvas.sortingType = this.sortingType;
        canvas.pivot = new vec2(this.pivot.x, this.pivot.y);
        canvas.enabled = true;
    }
    isInheritedCanvasUsable(canvas) {
        if (!this.isCanvasAlive(canvas) || !canvas.enabled) {
            return false;
        }
        const canvasSceneObject = canvas.getSceneObject();
        return (canvasSceneObject !== this.sceneObject &&
            this.hasCompatibleInheritedSettings(canvas) &&
            this.acceptInherited(canvas));
    }
    hasCompatibleInheritedSettings(canvas) {
        if (canvas.unitType !== this.unitType || canvas.sortingType !== this.sortingType) {
            return false;
        }
        if (!this.useWorldOffsetUnit) {
            return true;
        }
        const compatibleCanvas = canvas;
        const compatibleCanvasApi = Canvas;
        if (!("offsetUnit" in compatibleCanvas) || !compatibleCanvasApi.OffsetUnit) {
            return true;
        }
        return compatibleCanvas.offsetUnit === compatibleCanvasApi.OffsetUnit.World;
    }
    isCanvasAlive(canvas) {
        return !!canvas && !isNull(canvas) && !(0, SceneUtilities_1.isComponentBeingDestroyed)(canvas);
    }
    clearBinding() {
        this.currentCanvas = null;
        this.currentSource = null;
        this.authoredSnapshot = null;
    }
}
exports.CanvasController = CanvasController;
//# sourceMappingURL=CanvasController.js.map