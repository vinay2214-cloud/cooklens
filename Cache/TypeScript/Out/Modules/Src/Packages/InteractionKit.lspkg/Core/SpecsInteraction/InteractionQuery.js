"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createInteractableQueryForRuntime = createInteractableQueryForRuntime;
exports.createInteractionQuery = createInteractionQuery;
const InteractionLayer_1 = require("./InteractionLayer");
/** SpecsInteractionModule casts for module-backed and Preview profiles. */
class ModuleInteractionQuery {
    constructor(module) {
        this.module = module;
    }
    rayCastAll(start, end, callback) {
        this.module.rayCastAll(start, end, InteractionLayer_1.InteractionLayer.InteractableOwned, callback);
    }
    sphereCastAll(radius, start, end, callback) {
        this.module.sphereCastAll(radius, start, end, InteractionLayer_1.InteractionLayer.InteractableOwned, callback);
    }
    setDebug(_enabled) {
        // SpecsInteractionModule diagnostics are controlled independently of individual SIK queries.
    }
    destroy() { }
}
const PHYSICS_QUERY_HOST = {
    createGlobalProbe: () => Physics.createGlobalProbe()
};
/** Physics casts selected when SpecsInteractionModule is disabled. */
class PhysicsInteractionQuery {
    constructor(host = PHYSICS_QUERY_HOST) {
        this.probe = host.createGlobalProbe();
    }
    rayCastAll(start, end, callback) {
        this.probe.rayCastAll(start, end, callback);
    }
    sphereCastAll(radius, start, end, callback) {
        this.probe.sphereCastAll(radius, start, end, callback);
    }
    setDebug(enabled) {
        this.probe.debugDrawEnabled = enabled;
    }
    destroy() { }
}
class RuntimeInteractableQuery {
    constructor(interactionManager, runtimeQuery) {
        this.interactionManager = interactionManager;
        this.runtimeQuery = runtimeQuery;
        this.destroyed = false;
    }
    rayCastAll(start, end, callback) {
        if (this.destroyed) {
            return;
        }
        this.runtimeQuery.rayCastAll(start, end, (hits) => this.deliver(hits, callback));
    }
    sphereCastAll(radius, start, end, callback) {
        if (this.destroyed) {
            return;
        }
        this.runtimeQuery.sphereCastAll(radius, start, end, (hits) => this.deliver(hits, callback));
    }
    destroy() {
        if (this.destroyed) {
            return;
        }
        this.destroyed = true;
        this.runtimeQuery.destroy();
    }
    deliver(hits, callback) {
        if (this.destroyed) {
            return;
        }
        const interactableHits = [];
        for (let i = 0; i < hits.length; i++) {
            const hit = hits[i];
            const collider = hit.collider;
            if (collider === null || isNull(collider)) {
                continue;
            }
            const interactable = this.interactionManager.getInteractableByCollider(collider);
            if (interactable !== null &&
                !isNull(interactable) &&
                !isNull(interactable.sceneObject) &&
                interactable.enabled &&
                interactable.sceneObject.isEnabledInHierarchy) {
                interactableHits.push({
                    collider,
                    distance: hit.distance,
                    normal: hit.normal.clone(),
                    position: hit.position.clone(),
                    t: hit.t,
                    triangle: hit.triangle
                });
            }
        }
        interactableHits.sort(compareInteractableQueryHitDistance);
        callback(interactableHits);
    }
}
function compareInteractableQueryHitDistance(a, b) {
    return a.distance - b.distance;
}
/** @internal Creates a public Interactable query from an explicitly supplied runtime query. */
function createInteractableQueryForRuntime(interactionManager, runtimeQuery) {
    return new RuntimeInteractableQuery(interactionManager, runtimeQuery);
}
/** @internal Creates a query fixed to the selected runtime profile. */
function createInteractionQuery(profile, legacyHost) {
    switch (profile.kind) {
        case "specs":
        case "preview":
            return new ModuleInteractionQuery(profile.module);
        case "legacy":
            return new PhysicsInteractionQuery(legacyHost);
    }
}
//# sourceMappingURL=InteractionQuery.js.map