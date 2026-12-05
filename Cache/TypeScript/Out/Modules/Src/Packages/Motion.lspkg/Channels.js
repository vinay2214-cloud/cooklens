"use strict";
/**
 * Motion channels: how driver values reach the scene.
 *
 * A channel selector binds a target to a compiled read/write pair once, at
 * tween activation — the per-frame path is a single closure call. Channels
 * are the seam that keeps the engine generalizable: transforms and alpha ship
 * built in, anything else plugs in through `custom()` or a registered alpha
 * writer provider (the ItemHandlerRegistry pattern).
 *
 * Motion owns time; writers own the write.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ch = void 0;
exports.registerAlphaWriterProvider = registerAlphaWriterProvider;
exports.custom = custom;
exports.shaderFloat = shaderFloat;
const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;
function resolveTransform(target) {
    // Duck-typed: engine classes like SceneObject are TypeScript declarations,
    // not runtime globals — `instanceof SceneObject` throws in the Lens JS
    // engine. Both SceneObject and Component expose getTransform().
    // `== null` catches undefined too — `typeof (undefined).x` throws.
    const withTransform = target;
    if (withTransform != null && typeof withTransform.getTransform === "function") {
        return withTransform.getTransform();
    }
    const asComponent = target;
    if (asComponent != null && typeof asComponent.getSceneObject === "function") {
        return asComponent.getSceneObject().getTransform();
    }
    throw new Error("Motion: transform channel needs a SceneObject or Component target");
}
function makeChannel(id, bind, claims) {
    return claims === undefined ? { id, bind } : { id, claims, bind };
}
const alphaWriterProviders = [];
function registerAlphaWriterProvider(provider) {
    alphaWriterProviders.push(provider);
    return () => {
        const index = alphaWriterProviders.indexOf(provider);
        if (index >= 0) {
            alphaWriterProviders.splice(index, 1);
        }
    };
}
function resolveAlphaWriter(target) {
    for (let i = 0; i < alphaWriterProviders.length; i++) {
        const writer = alphaWriterProviders[i](target);
        if (writer !== null) {
            return writer;
        }
    }
    const direct = target;
    if (direct && typeof direct.opacity === "number") {
        return direct;
    }
    throw new Error("Motion: alpha channel needs an {opacity} target or a registered alpha writer provider");
}
function eulerAxisChannel(id, axis) {
    return makeChannel(id, (target) => {
        const transform = resolveTransform(target);
        // Euler state is captured ONCE at bind and owned for the binding's
        // lifetime. Reading back through the quaternion every frame is
        // unstable — toEulerAngles() can flip representation past 90°, making
        // an axis sweep bounce. The shared "rotation" claim family guarantees
        // a single rotation writer, so the cache cannot go stale mid-tween.
        const euler = transform.getLocalRotation().toEulerAngles();
        return {
            read: () => euler[axis] * RAD_TO_DEG,
            write: (degrees) => {
                euler[axis] = degrees * DEG_TO_RAD;
                transform.setLocalRotation(quat.fromEulerVec(euler));
            }
        };
    }, ROTATION_FAMILY);
}
function vectorComponentChannel(id, getVec, setVec, axis) {
    return makeChannel(id, (target) => {
        const transform = resolveTransform(target);
        return {
            read: () => getVec(transform)[axis],
            write: (value) => {
                const current = getVec(transform);
                current[axis] = value;
                setVec(transform, current);
            }
        };
    });
}
const getLocalPosition = (transform) => transform.getLocalPosition();
const setLocalPosition = (transform, value) => transform.setLocalPosition(value);
const getLocalScale = (transform) => transform.getLocalScale();
const setLocalScale = (transform, value) => transform.setLocalScale(value);
const POSITION_AXES = ["position.x", "position.y", "position.z"];
const SCALE_AXES = ["scale.x", "scale.y", "scale.z"];
/**
 * All rotation channels share one claim family: the euler-axis writers own a
 * cached euler for their binding's lifetime, which is only safe with a single
 * rotation writer. Independent euler-axis composition is deliberately not a
 * v1 feature.
 */
const ROTATION_FAMILY = ["rotation"];
/**
 * The built-in channel set. Local-space transforms (layout is the reference —
 * motion composes under whatever layout writes), clamped alpha, and the
 * custom escape hatch.
 */
exports.ch = {
    position: makeChannel("position", (target) => {
        const transform = resolveTransform(target);
        return {
            read: () => transform.getLocalPosition(),
            write: (value) => transform.setLocalPosition(value)
        };
    }, POSITION_AXES),
    positionX: vectorComponentChannel("position.x", getLocalPosition, setLocalPosition, "x"),
    positionY: vectorComponentChannel("position.y", getLocalPosition, setLocalPosition, "y"),
    positionZ: vectorComponentChannel("position.z", getLocalPosition, setLocalPosition, "z"),
    scale: makeChannel("scale", (target) => {
        const transform = resolveTransform(target);
        return {
            read: () => transform.getLocalScale(),
            write: (value) => transform.setLocalScale(value)
        };
    }, SCALE_AXES),
    scaleX: vectorComponentChannel("scale.x", getLocalScale, setLocalScale, "x"),
    scaleY: vectorComponentChannel("scale.y", getLocalScale, setLocalScale, "y"),
    scaleZ: vectorComponentChannel("scale.z", getLocalScale, setLocalScale, "z"),
    rotation: makeChannel("rotation", (target) => {
        const transform = resolveTransform(target);
        return {
            read: () => transform.getLocalRotation(),
            write: (value) => transform.setLocalRotation(value)
        };
    }, ROTATION_FAMILY),
    /** Euler degrees, matching how the motion spec authors rotation (83→0 etc.). */
    rotationX: eulerAxisChannel("rotation.x", "x"),
    rotationY: eulerAxisChannel("rotation.y", "y"),
    rotationZ: eulerAxisChannel("rotation.z", "z"),
    /**
     * Scalar opacity, clamped to [0,1] at the write — overshooting eases must
     * never push alpha out of range (VisibilityGroup does not clamp; Motion
     * does, per the pairing contract).
     */
    alpha: makeChannel("alpha", (target) => {
        const writer = resolveAlphaWriter(target);
        return {
            read: () => writer.opacity,
            write: (value) => {
                writer.opacity = value < 0 ? 0 : value > 1 ? 1 : value;
            }
        };
    })
};
/**
 * Escape hatch for anything the built-ins don't cover (material uniforms,
 * component properties, multi-write fan-outs). The reader/writer pair is
 * compiled per target exactly like built-ins.
 *
 * The `id` and the target you pass ARE the conflict contract: use the same
 * id for the same conceptual property, and the same target for the same
 * written state. A custom channel that writes several surfaces (fine — the
 * dropdown's drawer height does) is safe exactly as long as its owner is the
 * only writer of those surfaces; the registry cannot see through closures.
 */
function custom(id, bindTarget) {
    return makeChannel(id, bindTarget);
}
/**
 * Convenience custom channel for a material pass float parameter (shader
 * uniforms as a mass-animation path — one driver, shared material).
 */
function shaderFloat(passOwner, parameterName) {
    return makeChannel(`shader.${parameterName}`, () => {
        const pass = passOwner.mainPass;
        return {
            read: () => pass[parameterName],
            write: (value) => {
                pass[parameterName] = value;
            }
        };
    });
}
//# sourceMappingURL=Channels.js.map