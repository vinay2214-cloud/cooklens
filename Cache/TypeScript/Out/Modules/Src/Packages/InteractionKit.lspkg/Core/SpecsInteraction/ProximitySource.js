"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProximitySourceFactory = createProximitySourceFactory;
const ColliderUtils_1 = require("../../Utils/ColliderUtils");
const Event_1 = require("../../Utils/Event");
const InteractionLayer_1 = require("./InteractionLayer");
const createSpecsOptions = () => new SpecsInteractionModule.OverlapProbeOptions();
/** SpecsInteractionModule overlap events for module-backed and Preview profiles. */
class ModuleProximitySource {
    constructor(owner, enterRadius, exitRadius, trackDistances, module, optionsFactory = createSpecsOptions) {
        this.enterEvent = new Event_1.default();
        this.exitEvent = new Event_1.default();
        this.handleEnter = (args) => {
            this.enterEvent.invoke(args.enteredOverlaps);
        };
        this.handleExit = (args) => {
            this.exitEvent.invoke(args.exitedOverlaps);
        };
        this.onEnter = this.enterEvent.publicApi();
        this.onExit = this.exitEvent.publicApi();
        this.tracksDistances = trackDistances;
        const options = optionsFactory();
        options.trackDistances = trackDistances;
        this.probe = module.createSphereOverlapProbe(owner, enterRadius, exitRadius, InteractionLayer_1.InteractionLayer.InteractableOwned, options);
        this.probe.onOverlapEnter.add(this.handleEnter);
        this.probe.onOverlapExit.add(this.handleExit);
    }
    setRadii(enterRadius, exitRadius) {
        this.probe.setRadii(enterRadius, exitRadius);
    }
    setDebug(_enabled) {
        // SpecsInteractionModule diagnostics are controlled independently of individual probes.
    }
    refreshDistances() {
        // Tracked distances are refreshed in place by SpecsInteractionModule before LateUpdate.
    }
    destroy() {
        this.probe.destroy();
    }
}
class PhysicsProximityVolume {
    constructor(owner, enterRadius, exitRadius, onEnter, onStay, onExit) {
        this.owner = owner;
        this.onExit = onExit;
        this.exitCollider = null;
        this.exitShape = null;
        this.debugEnabled = false;
        this.destroyed = false;
        this.enterCollider = owner.createComponent("Physics.ColliderComponent");
        this.enterShape = Shape.createSphereShape();
        this.enterCollider.shape = this.enterShape;
        this.enterCollider.intangible = true;
        this.enterCollider.onOverlapEnter.add((args) => onEnter(args.overlap.collider));
        this.enterCollider.onOverlapStay.add((args) => {
            for (let i = 0; i < args.currentOverlaps.length; i++) {
                onStay(args.currentOverlaps[i].collider);
            }
        });
        this.enterCollider.onOverlapExit.add((args) => {
            if (this.exitCollider === null) {
                this.onExit(args.overlap.collider);
            }
        });
        this.setRadii(enterRadius, exitRadius);
        this.setDebug(false);
    }
    ownsCollider(collider) {
        return collider === this.enterCollider || collider === this.exitCollider;
    }
    setRadii(enterRadius, exitRadius) {
        this.enterShape.radius = enterRadius;
        if (enterRadius === exitRadius) {
            // Once hysteresis has created a second collider, retain it until teardown. Destroying it
            // mid-membership can consume the only exit callback for colliders already inside.
            if (this.exitShape !== null) {
                this.exitShape.radius = exitRadius;
            }
            return;
        }
        if (this.exitCollider === null) {
            this.exitCollider = this.owner.createComponent("Physics.ColliderComponent");
            this.exitShape = Shape.createSphereShape();
            this.exitCollider.shape = this.exitShape;
            this.exitCollider.intangible = true;
            this.exitCollider.debugDrawEnabled = this.debugEnabled;
            this.exitCollider.onOverlapExit.add((args) => this.onExit(args.overlap.collider));
        }
        this.exitShape.radius = exitRadius;
    }
    setDebug(enabled) {
        this.debugEnabled = enabled;
        this.enterCollider.debugDrawEnabled = enabled;
        if (this.exitCollider !== null) {
            this.exitCollider.debugDrawEnabled = enabled;
        }
    }
    destroy() {
        if (this.destroyed) {
            return;
        }
        if (!isNull(this.enterCollider)) {
            this.enterCollider.destroy();
        }
        if (this.exitCollider !== null && !isNull(this.exitCollider)) {
            this.exitCollider.destroy();
        }
        this.exitCollider = null;
        this.exitShape = null;
        this.destroyed = true;
    }
}
const createPhysicsVolume = (owner, enterRadius, exitRadius, onEnter, onStay, onExit) => new PhysicsProximityVolume(owner, enterRadius, exitRadius, onEnter, onStay, onExit);
/** Physics overlap events selected when SpecsInteractionModule is disabled. */
class PhysicsProximitySource {
    constructor(owner, enterRadius, exitRadius, trackDistances, createVolume = createPhysicsVolume) {
        this.enterEvent = new Event_1.default();
        this.exitEvent = new Event_1.default();
        this.memberships = new Map();
        this.singleEventBatch = [];
        this.nextMembershipId = 1;
        this.handleEnter = (collider) => {
            if (this.volume.ownsCollider(collider) || this.memberships.has(collider)) {
                return;
            }
            const overlap = {
                id: this.nextMembershipId++,
                collider,
                distance: -1
            };
            this.memberships.set(collider, overlap);
            this.singleEventBatch[0] = overlap;
            this.enterEvent.invoke(this.singleEventBatch);
            this.singleEventBatch.length = 0;
        };
        this.handleExit = (collider) => {
            const overlap = this.memberships.get(collider);
            if (overlap === undefined) {
                return;
            }
            this.memberships.delete(collider);
            this.singleEventBatch[0] = overlap;
            this.exitEvent.invoke(this.singleEventBatch);
            this.singleEventBatch.length = 0;
        };
        this.onEnter = this.enterEvent.publicApi();
        this.onExit = this.exitEvent.publicApi();
        this.tracksDistances = trackDistances;
        this.ownerTransform = owner.getTransform();
        this.volume = createVolume(owner, enterRadius, exitRadius, this.handleEnter, this.handleEnter, this.handleExit);
    }
    setRadii(enterRadius, exitRadius) {
        this.volume.setRadii(enterRadius, exitRadius);
    }
    setDebug(enabled) {
        this.volume.setDebug(enabled);
    }
    refreshDistances() {
        if (!this.tracksDistances) {
            return;
        }
        const center = this.ownerTransform.getWorldPosition();
        for (const membership of this.memberships.values()) {
            const collider = membership.collider;
            if (collider === null || isNull(collider) || collider.getSceneObject?.() === null) {
                if (collider !== null) {
                    this.handleExit(collider);
                }
                continue;
            }
            membership.distance = ColliderUtils_1.ColliderUtils.getClosestPointOnColliderToPoint(collider, center).distance(center);
        }
    }
    destroy() {
        this.memberships.clear();
        this.volume.destroy();
    }
}
const DEFAULT_DEPENDENCIES = {
    createModuleOptions: createSpecsOptions,
    createPhysicsVolume
};
/** @internal Creates a proximity source fixed to the selected runtime profile. */
function createProximitySourceFactory(profile, dependencies = {}) {
    const resolvedDependencies = { ...DEFAULT_DEPENDENCIES, ...dependencies };
    switch (profile.kind) {
        case "specs":
        case "preview":
            return (owner, enterRadius, exitRadius, trackDistances) => new ModuleProximitySource(owner, enterRadius, exitRadius, trackDistances, profile.module, resolvedDependencies.createModuleOptions);
        case "legacy":
            return (owner, enterRadius, exitRadius, trackDistances) => new PhysicsProximitySource(owner, enterRadius, exitRadius, trackDistances, resolvedDependencies.createPhysicsVolume);
    }
}
//# sourceMappingURL=ProximitySource.js.map