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

import {AnimatableValue} from "./MotionTypes"

export interface ChannelBinding<T extends AnimatableValue> {
  read(): T
  write(value: T): void
}

export interface ChannelSelector<T extends AnimatableValue> {
  /** Channel identity (also the default claim key). */
  readonly id: string
  /**
   * The property keys this channel conflicts on — one live tween per
   * (target, claim key), and a new claimant kills the old. Defaults to
   * `[id]`. Built-ins use these to stay honest with each other: `position`
   * claims all three axis keys so it conflicts with `positionX`, and every
   * rotation channel claims one shared "rotation" family. Beyond that, the
   * id and the target you pass ARE the conflict contract — two channels
   * writing the same state under different ids are the author's to manage.
   */
  readonly claims?: readonly string[]
  bind(target: unknown): ChannelBinding<T>
}

/**
 * Anything with a scalar opacity property — Element visuals, VisibilityGroup,
 * custom writers. Matches the OpacityControllable contract structurally.
 */
export interface OpacityWriter {
  opacity: number
}

const DEG_TO_RAD = Math.PI / 180
const RAD_TO_DEG = 180 / Math.PI

function resolveTransform(target: unknown): Transform {
  // Duck-typed: engine classes like SceneObject are TypeScript declarations,
  // not runtime globals — `instanceof SceneObject` throws in the Lens JS
  // engine. Both SceneObject and Component expose getTransform().
  // `== null` catches undefined too — `typeof (undefined).x` throws.
  const withTransform = target as {getTransform?: () => Transform}
  if (withTransform != null && typeof withTransform.getTransform === "function") {
    return withTransform.getTransform()
  }
  const asComponent = target as Component
  if (asComponent != null && typeof asComponent.getSceneObject === "function") {
    return asComponent.getSceneObject().getTransform()
  }
  throw new Error("Motion: transform channel needs a SceneObject or Component target")
}

function makeChannel<T extends AnimatableValue>(
  id: string,
  bind: (target: unknown) => ChannelBinding<T>,
  claims?: readonly string[]
): ChannelSelector<T> {
  return claims === undefined ? {id, bind} : {id, claims, bind}
}

/**
 * Alpha writer providers let owners of richer fade mechanisms (VisibilityGroup,
 * component-specific fades) claim alpha targets without Motion depending on
 * them. First provider to return a writer wins; targets exposing a plain
 * opacity property work with no provider at all.
 */
type AlphaWriterProvider = (target: unknown) => OpacityWriter | null

const alphaWriterProviders: AlphaWriterProvider[] = []

export function registerAlphaWriterProvider(provider: AlphaWriterProvider): () => void {
  alphaWriterProviders.push(provider)
  return () => {
    const index = alphaWriterProviders.indexOf(provider)
    if (index >= 0) {
      alphaWriterProviders.splice(index, 1)
    }
  }
}

function resolveAlphaWriter(target: unknown): OpacityWriter {
  for (let i = 0; i < alphaWriterProviders.length; i++) {
    const writer = alphaWriterProviders[i](target)
    if (writer !== null) {
      return writer
    }
  }
  const direct = target as OpacityWriter
  if (direct && typeof direct.opacity === "number") {
    return direct
  }
  throw new Error("Motion: alpha channel needs an {opacity} target or a registered alpha writer provider")
}

function eulerAxisChannel(id: string, axis: "x" | "y" | "z"): ChannelSelector<number> {
  return makeChannel<number>(
    id,
    (target: unknown) => {
      const transform = resolveTransform(target)
      // Euler state is captured ONCE at bind and owned for the binding's
      // lifetime. Reading back through the quaternion every frame is
      // unstable — toEulerAngles() can flip representation past 90°, making
      // an axis sweep bounce. The shared "rotation" claim family guarantees
      // a single rotation writer, so the cache cannot go stale mid-tween.
      const euler = transform.getLocalRotation().toEulerAngles()
      return {
        read: () => euler[axis] * RAD_TO_DEG,
        write: (degrees: number) => {
          euler[axis] = degrees * DEG_TO_RAD
          transform.setLocalRotation(quat.fromEulerVec(euler))
        }
      }
    },
    ROTATION_FAMILY
  )
}

function vectorComponentChannel(
  id: string,
  getVec: (transform: Transform) => vec3,
  setVec: (transform: Transform, value: vec3) => void,
  axis: "x" | "y" | "z"
): ChannelSelector<number> {
  return makeChannel<number>(id, (target: unknown) => {
    const transform = resolveTransform(target)
    return {
      read: () => getVec(transform)[axis],
      write: (value: number) => {
        const current = getVec(transform)
        current[axis] = value
        setVec(transform, current)
      }
    }
  })
}

const getLocalPosition = (transform: Transform) => transform.getLocalPosition()
const setLocalPosition = (transform: Transform, value: vec3) => transform.setLocalPosition(value)
const getLocalScale = (transform: Transform) => transform.getLocalScale()
const setLocalScale = (transform: Transform, value: vec3) => transform.setLocalScale(value)

const POSITION_AXES = ["position.x", "position.y", "position.z"] as const
const SCALE_AXES = ["scale.x", "scale.y", "scale.z"] as const
/**
 * All rotation channels share one claim family: the euler-axis writers own a
 * cached euler for their binding's lifetime, which is only safe with a single
 * rotation writer. Independent euler-axis composition is deliberately not a
 * v1 feature.
 */
const ROTATION_FAMILY = ["rotation"] as const

/**
 * The built-in channel set. Local-space transforms (layout is the reference —
 * motion composes under whatever layout writes), clamped alpha, and the
 * custom escape hatch.
 */
export const ch = {
  position: makeChannel<vec3>(
    "position",
    (target: unknown) => {
      const transform = resolveTransform(target)
      return {
        read: () => transform.getLocalPosition(),
        write: (value: vec3) => transform.setLocalPosition(value)
      }
    },
    POSITION_AXES
  ),
  positionX: vectorComponentChannel("position.x", getLocalPosition, setLocalPosition, "x"),
  positionY: vectorComponentChannel("position.y", getLocalPosition, setLocalPosition, "y"),
  positionZ: vectorComponentChannel("position.z", getLocalPosition, setLocalPosition, "z"),

  scale: makeChannel<vec3>(
    "scale",
    (target: unknown) => {
      const transform = resolveTransform(target)
      return {
        read: () => transform.getLocalScale(),
        write: (value: vec3) => transform.setLocalScale(value)
      }
    },
    SCALE_AXES
  ),
  scaleX: vectorComponentChannel("scale.x", getLocalScale, setLocalScale, "x"),
  scaleY: vectorComponentChannel("scale.y", getLocalScale, setLocalScale, "y"),
  scaleZ: vectorComponentChannel("scale.z", getLocalScale, setLocalScale, "z"),

  rotation: makeChannel<quat>(
    "rotation",
    (target: unknown) => {
      const transform = resolveTransform(target)
      return {
        read: () => transform.getLocalRotation(),
        write: (value: quat) => transform.setLocalRotation(value)
      }
    },
    ROTATION_FAMILY
  ),
  /** Euler degrees, matching how the motion spec authors rotation (83→0 etc.). */
  rotationX: eulerAxisChannel("rotation.x", "x"),
  rotationY: eulerAxisChannel("rotation.y", "y"),
  rotationZ: eulerAxisChannel("rotation.z", "z"),

  /**
   * Scalar opacity, clamped to [0,1] at the write — overshooting eases must
   * never push alpha out of range (VisibilityGroup does not clamp; Motion
   * does, per the pairing contract).
   */
  alpha: makeChannel<number>("alpha", (target: unknown) => {
    const writer = resolveAlphaWriter(target)
    return {
      read: () => writer.opacity,
      write: (value: number) => {
        writer.opacity = value < 0 ? 0 : value > 1 ? 1 : value
      }
    }
  })
}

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
export function custom<T extends AnimatableValue>(
  id: string,
  bindTarget: (target: unknown) => ChannelBinding<T>
): ChannelSelector<T> {
  return makeChannel(id, bindTarget)
}

/**
 * Convenience custom channel for a material pass float parameter (shader
 * uniforms as a mass-animation path — one driver, shared material).
 */
export function shaderFloat(passOwner: {mainPass: Pass}, parameterName: string): ChannelSelector<number> {
  return makeChannel<number>(`shader.${parameterName}`, () => {
    const pass = passOwner.mainPass
    return {
      read: () => pass[parameterName] as number,
      write: (value: number) => {
        pass[parameterName] = value
      }
    }
  })
}
