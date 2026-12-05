"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_MAX_CHILD_SEARCH_LEVELS = exports.DEFAULT_MAX_PARENT_SEARCH_LEVELS = void 0;
exports.findSceneObjectByName = findSceneObjectByName;
exports.isDescendantOf = isDescendantOf;
exports.findComponentInChildren = findComponentInChildren;
exports.findAllComponentsInChildren = findAllComponentsInChildren;
exports.findComponentInSelfOrChildren = findComponentInSelfOrChildren;
exports.findAllComponentsInSelfOrChildren = findAllComponentsInSelfOrChildren;
exports.findComponentInParents = findComponentInParents;
exports.findAllComponentsInParents = findAllComponentsInParents;
exports.findComponentInSelfOrParents = findComponentInSelfOrParents;
exports.findAllComponentsInSelfOrParents = findAllComponentsInSelfOrParents;
exports.DEFAULT_MAX_PARENT_SEARCH_LEVELS = 16;
exports.DEFAULT_MAX_CHILD_SEARCH_LEVELS = 16;
/**
 * Searches for a SceneObject with the given name in the tree rooted at the given root SceneObject.
 *
 * @param root - The root SceneObject of the tree to search.
 * @param name - The name of the SceneObject to search for.
 * @returns The first SceneObject with the given name if it exists in the tree, or undefined otherwise.
 */
function findSceneObjectByName(root, name) {
    if (root === null) {
        const rootObjectCount = global.scene.getRootObjectsCount();
        let current = 0;
        while (current < rootObjectCount) {
            const result = findSceneObjectByName(global.scene.getRootObject(current), name);
            if (result) {
                return result;
            }
            current += 1;
        }
    }
    else {
        if (root.name === name) {
            return root;
        }
        for (let i = 0; i < root.getChildrenCount(); i++) {
            const child = root.getChild(i);
            const result = findSceneObjectByName(child, name);
            if (result) {
                return result;
            }
        }
    }
    return null;
}
/**
 * Checks if a {@link SceneObject} is a descendant of another, treating self-as-descendant.
 *
 * NOTE: This differs from the native `SceneObject.isDescendantOf` API, which starts
 * its search from `this.parent` and therefore returns `false` when `sceneObject === root`.
 * This wrapper adds the `sceneObject === root` check to preserve legacy IK behavior.
 *
 * @deprecated Prefer using `SceneObject.isDescendantOf` directly. If self-equality matters
 * at your call site, inline the check: `a === b || a.isDescendantOf(b)`.
 * @param sceneObject - the potential descendant.
 * @param root - the potential ascendant.
 * @returns true if sceneObject equals root or is a descendant of root, otherwise false.
 */
function isDescendantOf(sceneObject, root) {
    return sceneObject === root || sceneObject.isDescendantOf(root);
}
function findComponentInChildren(sceneObject, componentType, maxDepth = exports.DEFAULT_MAX_CHILD_SEARCH_LEVELS) {
    return sceneObject.getComponentInDescendants(componentType, false, false, maxDepth);
}
function findAllComponentsInChildren(sceneObject, componentType, maxDepth = exports.DEFAULT_MAX_CHILD_SEARCH_LEVELS) {
    return sceneObject.getComponentsInDescendants(componentType, false, false, maxDepth);
}
function findComponentInSelfOrChildren(sceneObject, componentType, maxDepth = exports.DEFAULT_MAX_CHILD_SEARCH_LEVELS) {
    return sceneObject.getComponentInDescendants(componentType, false, true, maxDepth);
}
function findAllComponentsInSelfOrChildren(sceneObject, componentType, maxDepth = exports.DEFAULT_MAX_CHILD_SEARCH_LEVELS) {
    return sceneObject.getComponentsInDescendants(componentType, false, true, maxDepth);
}
function findComponentInParents(sceneObject, componentType, maxLevels = exports.DEFAULT_MAX_PARENT_SEARCH_LEVELS) {
    return sceneObject.getComponentInAncestors(componentType, false, false, maxLevels);
}
function findAllComponentsInParents(sceneObject, componentType, maxLevels = exports.DEFAULT_MAX_PARENT_SEARCH_LEVELS) {
    return sceneObject.getComponentsInAncestors(componentType, false, false, maxLevels);
}
function findComponentInSelfOrParents(sceneObject, componentType, maxLevels = exports.DEFAULT_MAX_PARENT_SEARCH_LEVELS) {
    // +1: old TS semantic was "check self + walk maxLevels parents"; native maxDepth counts self as a level
    return sceneObject.getComponentInAncestors(componentType, false, true, maxLevels + 1);
}
function findAllComponentsInSelfOrParents(sceneObject, componentType, maxLevels = exports.DEFAULT_MAX_PARENT_SEARCH_LEVELS) {
    // +1: old TS semantic was "check self + walk maxLevels parents"; native maxDepth counts self as a level
    return sceneObject.getComponentsInAncestors(componentType, false, true, maxLevels + 1);
}
//# sourceMappingURL=SceneObjectUtils.js.map