"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createInteractionRegistrar = createInteractionRegistrar;
const Interactor_1 = require("../Interactor/Interactor");
const InteractionLayer_1 = require("./InteractionLayer");
const DEFAULT_DEPENDENCIES = {
    createPlaneRoot: (name) => global.scene.createSceneObject(name),
    createBoxShape: () => Shape.createBoxShape(),
    createInteractableOptions: () => new SpecsInteractionModule.InteractableOptions(),
    createInteractionPlaneOptions: () => new SpecsInteractionModule.InteractionPlaneOptions()
};
class SceneInteractionPlaneVolume {
    constructor(source, dependencies) {
        this.dependencies = dependencies;
        this.destroyed = false;
        this.root = dependencies.createPlaneRoot("InteractionPlaneColliderRoot");
        this.root.setParent(source.sceneObject);
        this.transform = this.root.getTransform();
        this.collider = this.root.createComponent("Physics.ColliderComponent");
        this.update(source);
        this.setActive(true);
    }
    update(source) {
        const size = source.planeSize;
        const shape = this.dependencies.createBoxShape();
        shape.size = new vec3(size.x, size.y, source.nearFieldExitDepth * 2);
        this.collider.shape = shape;
        this.transform.setLocalPosition(source.offset);
        this.setDebug(source.drawDebug);
    }
    setDebug(enabled) {
        this.collider.debugDrawEnabled = enabled;
    }
    setActive(active) {
        this.root.enabled = active;
    }
    destroy() {
        if (this.destroyed) {
            return;
        }
        if (!isNull(this.root)) {
            this.root.destroy();
        }
        this.destroyed = true;
    }
}
/**
 * Creates the Physics volume required by the local InteractionPlane solver. InteractionManager
 * has already updated SIK's local Interactable maps before calling this registrar, so its
 * Interactable methods require no additional work.
 */
class LegacyInteractionRegistrar {
    constructor(dependencies) {
        this.dependencies = dependencies;
        this.excludeNestedInteractionPlanes = false;
        this.planeVolumes = new Map();
    }
    registerInteractable(_source, _colliders) { }
    notifyInteractableOptionsChanged(_source, _colliders) { }
    deregisterInteractable(_sceneObject) { }
    registerInteractionPlane(source) {
        const existing = this.planeVolumes.get(source.sceneObject);
        if (existing !== undefined) {
            existing.update(source);
            existing.setActive(true);
            return existing.collider;
        }
        const volume = new SceneInteractionPlaneVolume(source, this.dependencies);
        this.planeVolumes.set(source.sceneObject, volume);
        return volume.collider;
    }
    notifyInteractionPlaneOptionsChanged(source) {
        return this.registerInteractionPlane(source);
    }
    setInteractionPlaneDebug(sceneObject, enabled) {
        this.planeVolumes.get(sceneObject)?.setDebug(enabled);
    }
    deregisterInteractionPlane(sceneObject) {
        this.planeVolumes.get(sceneObject)?.setActive(false);
    }
    releaseInteractionPlane(sceneObject) {
        const volume = this.planeVolumes.get(sceneObject);
        if (volume !== undefined) {
            this.planeVolumes.delete(sceneObject);
            volume.destroy();
        }
    }
}
function toModuleTargetingVisual(targetingVisual) {
    return targetingVisual === 0
        ? SpecsInteractionModule.TargetingVisual.None
        : SpecsInteractionModule.TargetingVisual.Cursor;
}
function toModuleTargetingMode(targetingMode) {
    let moduleMode = SpecsInteractionModule.TargetingMode.None;
    if ((targetingMode & Interactor_1.TargetingMode.Direct) !== 0) {
        moduleMode |= SpecsInteractionModule.TargetingMode.Direct;
    }
    if ((targetingMode & Interactor_1.TargetingMode.Indirect) !== 0) {
        moduleMode |= SpecsInteractionModule.TargetingMode.Indirect;
    }
    if ((targetingMode & Interactor_1.TargetingMode.Poke) !== 0) {
        moduleMode |= SpecsInteractionModule.TargetingMode.Poke;
    }
    return moduleMode;
}
function toModuleTargetingPriority(targetingPriority) {
    return targetingPriority > 0
        ? SpecsInteractionModule.TargetingPriority.High
        : SpecsInteractionModule.TargetingPriority.Normal;
}
/** Mirrors InteractionManager's local registrations into SpecsInteractionModule. */
class ModuleInteractionRegistrar {
    constructor(module, dependencies) {
        this.module = module;
        this.dependencies = dependencies;
        this.excludeNestedInteractionPlanes = true;
    }
    registerInteractable(source, colliders) {
        const options = this.dependencies.createInteractableOptions();
        options.targetingMode = toModuleTargetingMode(source.targetingMode);
        options.targetingVisual = toModuleTargetingVisual(source.targetingVisual);
        options.ignoreInteractionPlane = source.ignoreInteractionPlane;
        options.layerMask = InteractionLayer_1.InteractionLayer.InteractableOwned;
        options.targetingPriority = toModuleTargetingPriority(source.targetingPriority);
        options.includeCollidersInPhysics = source.includeCollidersInPhysics;
        this.module.registerInteractable(source.sceneObject, colliders, options);
    }
    notifyInteractableOptionsChanged(source, colliders) {
        this.registerInteractable(source, colliders);
    }
    deregisterInteractable(sceneObject) {
        this.module.unregisterInteractable(sceneObject);
    }
    registerInteractionPlane(source) {
        const options = this.dependencies.createInteractionPlaneOptions();
        options.planeSize = source.planeSize;
        options.offset = source.offset;
        options.targetingVisual = toModuleTargetingVisual(source.targetingVisual);
        options.nearFieldDepth = source.nearFieldDepth;
        options.physicalZoneDepth = source.physicalZoneDepth;
        options.behindZoneDepth = source.behindZoneDepth;
        this.module.registerInteractionPlane(source.sceneObject, options);
        return null;
    }
    notifyInteractionPlaneOptionsChanged(source) {
        return this.registerInteractionPlane(source);
    }
    setInteractionPlaneDebug(_sceneObject, _enabled) {
        // SpecsInteractionModule diagnostics are controlled independently of SIK's collider drawing.
    }
    deregisterInteractionPlane(sceneObject) {
        this.module.unregisterInteractionPlane(sceneObject);
    }
    releaseInteractionPlane(_sceneObject) {
        // Module registration owns no SIK scene resources after deregistration.
    }
}
/** @internal Creates the registration implementation fixed to the selected runtime profile. */
function createInteractionRegistrar(profile, dependencies = {}) {
    const resolvedDependencies = { ...DEFAULT_DEPENDENCIES, ...dependencies };
    switch (profile.kind) {
        case "specs":
        case "preview":
            return new ModuleInteractionRegistrar(profile.module, resolvedDependencies);
        case "legacy":
            return new LegacyInteractionRegistrar(resolvedDependencies);
    }
}
//# sourceMappingURL=InteractionRegistrar.js.map