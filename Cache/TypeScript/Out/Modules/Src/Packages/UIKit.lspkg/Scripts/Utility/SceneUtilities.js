"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Callback = void 0;
exports.findAllChildComponents = findAllChildComponents;
exports.findComponentInAncestors = findComponentInAncestors;
exports.getSceneRoots = getSceneRoots;
exports.isComponentBeingDestroyed = isComponentBeingDestroyed;
exports.isBeingDestroyedError = isBeingDestroyedError;
exports.isSceneObjectAncestorOf = isSceneObjectAncestorOf;
exports.usesScreenTransform = usesScreenTransform;
exports.reparentExternalChild = reparentExternalChild;
exports.unparentExternalChild = unparentExternalChild;
exports.reappendChild = reappendChild;
exports.createChildSceneObjectWithParentLayer = createChildSceneObjectWithParentLayer;
exports.setTransformZOffset = setTransformZOffset;
exports.createCallbacks = createCallbacks;
class Callback {
}
exports.Callback = Callback;
/**
 * Searches for components with the given type in the tree rooted at the given root SceneObject.
 *
 * @param root - The root SceneObject of the tree to search.
 * @param name - The component typename to search for.
 * @returns An array of the components with that type
 *
 * @deprecated Use findAllComponentsInSelfOrChildren from InteractionKit.lspkg/Utils/SceneObjectUtils instead.
 */
function findAllChildComponents(root, name) {
    const children = root?.children ?? getSceneRoots();
    const components = root?.getComponents(name) ?? [];
    components.push(...children.flatMap((c) => findAllChildComponents(c, name)));
    return components;
}
/**
 * Searches `start` and then each ancestor for a component of the given type, returning the
 * first match.
 *
 * @param start - The SceneObject to search from; checked before its ancestors.
 * @param name - The component typename to search for.
 * @returns The first matching component, or null if none is found.
 *
 * @deprecated Use findComponentInSelfOrParents from InteractionKit.lspkg/Utils/SceneObjectUtils instead.
 */
function findComponentInAncestors(start, name) {
    let parent = start;
    let component = null;
    while (parent !== null) {
        component = parent.getComponent(name);
        if (component)
            break;
        parent = parent.getParent();
    }
    return component;
}
/**
 * Returns an array of all root objects in the scene.
 */
function getSceneRoots() {
    const nodes = [];
    for (let i = 0; i < global.scene.getRootObjectsCount(); i++) {
        nodes.push(global.scene.getRootObject(i));
    }
    return nodes;
}
/** Returns whether a Component is being destroyed when supported by the runtime. */
function isComponentBeingDestroyed(component) {
    const compatibleComponent = component;
    return "isBeingDestroyed" in compatibleComponent && compatibleComponent.isBeingDestroyed === true;
}
/** Returns whether an error reports an operation against an object being destroyed. */
function isBeingDestroyedError(error) {
    const message = error instanceof Error ? error.message : String(error);
    return message.includes("being destroyed");
}
/**
 * Returns whether `ancestor` is an ancestor of `descendant`, including when
 * both arguments reference the same SceneObject.
 *
 * @param ancestor - The SceneObject that may be in the ancestor chain.
 * @param descendant - The SceneObject whose parent chain to inspect.
 */
function isSceneObjectAncestorOf(ancestor, descendant) {
    let current = descendant;
    while (current && !isNull(current)) {
        if (current === ancestor) {
            return true;
        }
        current = current.getParent();
    }
    return false;
}
/** Returns whether a SceneObject's placement is driven by a ScreenTransform component. */
function usesScreenTransform(sceneObject) {
    return !!sceneObject.getComponent("ScreenTransform");
}
/** Reparents a SceneObject while preserving the transform semantics of its component type. */
function reparentExternalChild(sceneObject, parent) {
    if (usesScreenTransform(sceneObject)) {
        sceneObject.setParent(parent);
        return;
    }
    sceneObject.setParentPreserveWorldTransform(parent);
}
/** Removes a SceneObject's parent while preserving the transform semantics of its component type. */
function unparentExternalChild(sceneObject) {
    if (usesScreenTransform(sceneObject)) {
        sceneObject.removeParent();
        return;
    }
    sceneObject.removeParentPreserveWorldTransform();
}
/**
 * Moves a SceneObject to the end of its current parent's child list, the
 * foreground under Hierarchy sorting, with its local transform untouched.
 *
 * The parent does not change, so there is nothing to convert: the plain
 * removeParent / setParent pair keeps the local values as they are. Do not
 * use the world-preserving pair here. Under a zero-scale ancestor (a panel
 * collapsed to scale 0 until its first layout) the parent's world matrix
 * cannot be inverted, and the round trip writes local scale 0 plus the
 * object's world position into local space.
 *
 * No-op for a root object.
 */
function reappendChild(sceneObject) {
    const parent = sceneObject.getParent();
    if (!parent || isNull(parent)) {
        return;
    }
    sceneObject.removeParent();
    sceneObject.setParent(parent);
}
/**
 * Creates a SceneObject parented under the given parent, inheriting the
 * parent's render layer.
 * @param name - The name for the new SceneObject.
 * @param parent - The parent to attach to; its layer is copied to the child.
 * @returns The newly created SceneObject.
 */
function createChildSceneObjectWithParentLayer(name, parent) {
    const sceneObject = global.scene.createSceneObject(name);
    sceneObject.layer = parent.layer;
    sceneObject.setParent(parent);
    return sceneObject;
}
/**
 * Sets only the local z position of a transform, preserving local x/y.
 *
 * @param transform - The transform to update.
 * @param zOffset - The local z value to assign.
 */
function setTransformZOffset(transform, zOffset) {
    const position = transform.getLocalPosition();
    position.z = zOffset;
    transform.setLocalPosition(position);
}
function createCallbacks(callbacks) {
    if (callbacks === undefined || callbacks.length === 0) {
        return () => { };
    }
    return (args) => {
        for (let i = 0; i < callbacks.length; i++) {
            if (callbacks[i].scriptComponent[callbacks[i].functionName]) {
                ;
                callbacks[i].scriptComponent[callbacks[i].functionName](args);
            }
        }
    };
}
//# sourceMappingURL=SceneUtilities.js.map