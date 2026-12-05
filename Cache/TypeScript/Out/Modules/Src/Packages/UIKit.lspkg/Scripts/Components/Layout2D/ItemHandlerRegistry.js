"use strict";
// ═══════════════════════════════════════════════════════════════════════════
// ItemHandlerRegistry.ts — Content-type adapters with runtime registry.
//
// Holds the registry, the ItemHandler / ContentMeasurement contracts, and
// the *native* engine handlers: Text/Text3D, Image, BaseMeshVisual,
// ScreenTransform, BoxCollider. No UIKit-specific imports — UIKit-side
// handlers (Element, Shape, LayoutContainer, StandaloneContent,
// CustomFlexContainer) live in UIKitItemHandlers.ts and register on top.
//
// Each handler.measure() returns a CSS-style {min, preferred, max}
// ContentMeasurement so layout engines can resolve intrinsic sizing
// (min-content / max-content) — rigid handlers populate all three the same.
//
// Registry is extensible: call ItemHandlerRegistry.register() to add
// custom handlers at any priority. Higher priority = checked first.
//
// Used by both FlexItem and GridItem via LayoutItem2D.
// ═══════════════════════════════════════════════════════════════════════════
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemHandlerRegistry = exports.FIT_CONTENT_PENDING = void 0;
exports.rigidMeasurement = rigidMeasurement;
exports.setLocalXY = setLocalXY;
const TextMeasurement_1 = require("./TextMeasurement");
/**
 * Builds a rigid {@link ContentMeasurement} where `preferred = max` and
 * `min = 0`. Used by handlers whose content has no introspectable
 * intrinsic minimum (e.g. Element, Shape, Image, layout containers).
 *
 * `min = 0` here means "no opinion on content-min from the handler" — this
 * preserves pre-intrinsic-sizing shrink behavior so items can still shrink
 * to 0 when only user `minWidth` / `minHeight` clamps apply. Handlers that
 * *can* compute a real content-min (text widest-word, container shrink-fit,
 * etc.) should construct the {@link ContentMeasurement} literal directly
 * rather than going through this helper.
 */
function rigidMeasurement(width, height) {
    return {
        min: { width: 0, height: 0 },
        preferred: { width, height },
        max: { width, height }
    };
}
/**
 * Returned by {@link ItemHandler.measureHeightForWidth} when the answer exists
 * but could not be produced this frame (e.g. `getBoundingBox` hit its per-frame
 * rate limit). The layout keeps the item's measured intrinsics for this pass,
 * skips result memoization, and re-runs next frame until the handler answers.
 */
exports.FIT_CONTENT_PENDING = Symbol("FIT_CONTENT_PENDING");
/**
 * Priority-sorted registry of {@link ItemHandler} instances.
 * Higher-priority handlers are tested first when resolving a SceneObject.
 */
class HandlerRegistry {
    constructor() {
        this.handlers = [];
        this.sorted = false;
    }
    /**
     * Registers a handler at the given priority. Higher priority = checked first.
     *
     * Built-in priorities to slot custom handlers between:
     *   120 CustomContainer · 110 LayoutContainer · 100 Element ·
     *    95 StandaloneContent · 90 Shape · 70 Text/Text3D · 60 Image ·
     *    50 BaseMeshVisual · 45 ScreenTransform · 40 BoxCollider
     *
     * @example
     * // A custom handler for a "Sprite" component with a half-content min and
     * // an unbounded max. Picked above Image (60) but below Shape (90).
     * import {ItemHandler, ItemHandlerRegistry, setLocalXY} from "./ItemHandlerRegistry"
     *
     * const SpriteHandler: ItemHandler = {
     *   name: "SpriteHandler",
     *   canHandle: (so) => so.getComponent("Component.ScriptComponent")?.isSprite === true,
     *   resolveComponent: (so) => so.getComponent("Component.ScriptComponent"),
     *   measure: (_so, sprite) => ({
     *     min: {width: sprite.width * 0.5, height: sprite.height},
     *     preferred: {width: sprite.width, height: sprite.height},
     *     max: {width: Infinity, height: sprite.height}
     *   }),
     *   apply: (so, x, y, w, h, sprite, t) => {
     *     sprite.width = w; sprite.height = h
     *     setLocalXY(so, x, y, t)
     *   }
     * }
     * ItemHandlerRegistry.register(SpriteHandler, 80)
     *
     * @param handler - The handler to register.
     * @param priority - Numeric priority (e.g. 100 for Element, 50 for BaseMeshVisual).
     */
    register(handler, priority) {
        this.handlers.push({ handler, priority });
        this.sorted = false;
    }
    /**
     * Removes a previously registered handler.
     * @param handler - The handler instance to remove.
     */
    unregister(handler) {
        this.handlers = this.handlers.filter((h) => h.handler !== handler);
    }
    /**
     * Removes a previously registered handler by name. Useful when the caller
     * doesn't hold a reference to the original handler object — for example,
     * to swap out one of the built-in handlers from app-side code:
     *
     *   ItemHandlerRegistry.unregisterByName("ImageHandler")
     *   ItemHandlerRegistry.register(MyImageHandler, 60)
     *
     * Returns the number of handlers removed (0 if no match).
     * @param name - The `ItemHandler.name` to match.
     */
    unregisterByName(name) {
        const before = this.handlers.length;
        this.handlers = this.handlers.filter((h) => h.handler.name !== name);
        return before - this.handlers.length;
    }
    /**
     * Returns the names of all currently-registered handlers, in priority order
     * (highest first). Intended for debugging custom-handler setups.
     */
    listHandlerNames() {
        if (!this.sorted) {
            this.handlers.sort((a, b) => b.priority - a.priority);
            this.sorted = true;
        }
        return this.handlers.map((h) => h.handler.name);
    }
    /**
     * Finds the highest-priority handler that can manage the given SceneObject.
     * Returns both the handler and the resolved component for caching.
     * @param sceneObject - The SceneObject to resolve a handler for.
     * @returns The matching handler + component, or null if none can handle it.
     */
    resolve(sceneObject) {
        if (!this.sorted) {
            this.handlers.sort((a, b) => b.priority - a.priority);
            this.sorted = true;
        }
        for (const entry of this.handlers) {
            if (entry.handler.canHandle(sceneObject)) {
                return {
                    handler: entry.handler,
                    component: entry.handler.resolveComponent(sceneObject)
                };
            }
        }
        return null;
    }
}
/**
 * Global singleton registry of content-type handlers for the Layout2D system.
 *
 * Pre-populated with:
 * - **Native** (this file): Text/Text3D, Image, BaseMeshVisual,
 *   ScreenTransform, BoxCollider
 * - **UIKit** (UIKitItemHandlers.ts): Element, Shape, LayoutContainer,
 *   StandaloneContent, CustomFlexContainer
 *
 * Register custom handlers via `ItemHandlerRegistry.register(handler, priority)`
 * — see the docstring on `register` for a worked example.
 */
exports.ItemHandlerRegistry = new HandlerRegistry();
// ─── Position Helper ─────────────────────────────────────────────────────
/**
 * Writes the SceneObject's local position x/y (z preserved) using a cached
 * Transform reference. Shared by every handler's `apply()`; exported so
 * UIKitItemHandlers (and any custom handler in user code) can reuse it
 * instead of re-implementing the same getLocalPosition / setLocalPosition
 * dance.
 */
function setLocalXY(sceneObject, x, y, cachedTransform) {
    const transform = cachedTransform ?? sceneObject.getTransform();
    const pos = transform.getLocalPosition();
    pos.x = x;
    pos.y = y;
    transform.setLocalPosition(pos);
}
/**
 * Writes size + position through a {@link ScreenTransform}'s `offsets` when
 * one is present. In a screen-space hierarchy `offsets` is the canonical
 * rect channel — it supersedes Text `layoutRect` and `Transform.localScale`,
 * so handlers must write it instead (not in addition) to avoid an ignored or
 * double-applied size. Returns `true` when it wrote, so a handler's `apply()`
 * can early-return and skip its own native write. Shared by the Text, Image,
 * and ScreenTransform handlers.
 */
function applyScreenTransformRect(sceneObject, x, y, width, height) {
    const st = sceneObject.getComponent("Component.ScreenTransform");
    if (!st)
        return false;
    st.offsets = Rect.create(x - width * 0.5, x + width * 0.5, y - height * 0.5, y + height * 0.5);
    return true;
}
// ─── Native Handlers ─────────────────────────────────────────────────────
// ─── Text rect accessor helpers ─────────────────────────────────────────
//
// Lens Scripting v364 renamed `Text#worldSpaceRect` → `Text#layoutRect`
// (Text3D too) and deprecated the older name. The bundled UIKit `.d.ts` may
// be older, so on reads we fall back to `worldSpaceRect` when `layoutRect`
// is missing. Writes go to `layoutRect` only — writing the deprecated
// property triggers a runtime warning on newer LS versions.
function readTextRect(text) {
    return text.layoutRect ?? text.worldSpaceRect;
}
function writeTextRect(text, rect) {
    text.layoutRect = rect;
}
function getTextContentSizes(text) {
    const natural = (0, TextMeasurement_1.measureNaturalSize)(text);
    if (natural.status !== "ready") {
        const fallback = natural.previous ?? { width: 0, height: 0 };
        return { natural: fallback, minWidth: fallback.width, pending: true };
    }
    const min = (0, TextMeasurement_1.measureMinContentWidth)(text);
    return {
        natural: natural.value,
        minWidth: min.status === "ready" ? min.value : natural.value.width,
        pending: min.status !== "ready"
    };
}
function getTextWrappedHeight(text, width) {
    if (!(width > 0))
        return null;
    const wrapped = (0, TextMeasurement_1.measureWrappedHeight)(text, width);
    return wrapped.status === "ready" ? wrapped.value : exports.FIT_CONTENT_PENDING;
}
// Priority 70: Text components (covers both Component.Text and Component.Text3D).
//
// preferred is rigid — the current `layoutRect`. min/max come from the shared
// text measurement coordinator (TextMeasurement.ts: one native attempt per
// Text per frame across all callers, cached per content/style key):
//   - min.width = min-content = widest unbreakable run (longest word), so flex
//     shrink won't crush text below its widest word (CSS Sizing 3 §5.1).
//     min.height stays 0 (text has no horizontal-writing-mode height floor).
//   - max = max-content = natural unconstrained extent. May be smaller than
//     preferred on the cross axis (single-line natural height vs multi-line
//     wrapped height); that's the CSS max-content semantic for text.
//   - measureHeightForWidth = fit-content height: the wrapped height at the
//     width the engine resolved, so an `auto` row / flex cross axis grows with
//     the text instead of the authored rect (see {@link getTextWrappedHeight}).
//     Only for `horizontalOverflow === Wrap`. Overflow and Truncate render one
//     line whatever the width; Shrink scales the font to the rect and so does
//     depend on width, but this measurement path does not support it (it is
//     declined, not modelled). Touching non-Wrap text would also change layouts
//     that never asked for this. Also skipped when a ScreenTransform drives the
//     rect, since `layoutRect` is not what renders there.
// Consumers that want the natural size for auto-sizing
// (ElementContent.updateAutoSize, etc.) read it via
// `computeContentSize({mode: "max"})`.
const TextHandler = {
    name: "TextHandler",
    canHandle(sceneObject) {
        return sceneObject.getComponent("Component.Text") !== null || sceneObject.getComponent("Component.Text3D") !== null;
    },
    resolveComponent(sceneObject) {
        return sceneObject.getComponent("Component.Text") ?? sceneObject.getComponent("Component.Text3D");
    },
    measure(_sceneObject, component, _transform) {
        const text = component;
        if (!text)
            return rigidMeasurement(1, 1);
        const rect = readTextRect(text);
        if (!rect)
            return rigidMeasurement(1, 1);
        const preferredW = Math.abs(rect.right - rect.left);
        const preferredH = Math.abs(rect.top - rect.bottom);
        // Preferred is the authored `layoutRect`. When the Text also has a
        // ScreenTransform, `apply` writes `offsets` (which supersede `layoutRect`)
        // and never touches `layoutRect` — so this read stays stable (no
        // measure↔apply feedback), though the authored rect may differ from the
        // ST-driven rendered size.
        const content = getTextContentSizes(text);
        return {
            min: { width: content.minWidth, height: 0 },
            preferred: { width: preferredW, height: preferredH },
            max: { width: content.natural.width, height: content.natural.height },
            pending: content.pending
        };
    },
    measureHeightForWidth(sceneObject, component, _transform, width) {
        const text = component;
        if (!text)
            return null;
        if (text.sizeToFit || text.horizontalOverflow !== HorizontalOverflow.Wrap)
            return null;
        if (sceneObject.getComponent("Component.ScreenTransform") !== null)
            return null;
        return getTextWrappedHeight(text, width);
    },
    // Both Text caches key on a content/style fingerprint and self-invalidate
    // when it changes; this is the explicit path for mutations the fingerprint
    // does not see (or for callers that don't want to rely on it).
    invalidateMeasurements(_sceneObject, component) {
        if (!component)
            return;
        (0, TextMeasurement_1.invalidateTextMeasurements)(component);
    },
    apply(sceneObject, x, y, width, height, component, transform) {
        // A ScreenTransform, when present, supersedes `layoutRect` — write the rect
        // through its offsets and skip the layoutRect write to avoid an ignored or
        // double-applied size.
        if (applyScreenTransformRect(sceneObject, x, y, width, height))
            return;
        const text = component;
        if (text) {
            writeTextRect(text, Rect.create(-width * 0.5, width * 0.5, -height * 0.5, height * 0.5));
        }
        setLocalXY(sceneObject, x, y, transform);
    }
};
// Intrinsic aspect ratio (width / height) from an Image's texture, or undefined
// when none applies. The texture is a stable, apply-independent size source
// (localScale is the apply channel), so the ratio doesn't drift with the last
// allocation. Returns undefined for: no material/texture, or a not-yet-loaded /
// degenerate (0-dim) texture — the caller then falls back to localScale.
//
// The ratio is derived from the texture regardless of `stretchMode`: that
// property only affects rendering when a ScreenTransform is attached (and it
// defaults to Stretch), so it's not a reliable "author wants distortion"
// signal. Authors opt out of the transfer with `aspectRatio = -1`; it only
// fires on rigid items anyway, so populating the ratio here is otherwise inert.
//
// Re-read every measure (getWidth/getHeight is cheap, unlike getBoundingBox)
// rather than caching, so a runtime texture swap or a late-loading
// video/RenderTarget is reflected the next time the layout re-measures — note
// that a bare texture swap won't itself dirty the layout pass, so callers that
// swap textures should mark the layout dirty if they need an immediate reflow.
// Honors a UV sub-rect (sprite atlas / crop) when the material exposes
// `baseTexUvMinMax`.
function imageTextureAspect(image) {
    if (!image)
        return undefined;
    try {
        const pass = image.mainPass;
        const tex = pass ? pass.baseTex : null;
        if (!tex)
            return undefined;
        let w = tex.getWidth();
        let h = tex.getHeight();
        if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0)
            return undefined;
        // Sub-rect (sprite atlas / cropped UVs): scale dims by the UV fractions.
        // Validate all four components (a partially-set vec4 must not leak NaN).
        const uv = pass.baseTexUvMinMax;
        if (uv && Number.isFinite(uv.x) && Number.isFinite(uv.y) && Number.isFinite(uv.z) && Number.isFinite(uv.w)) {
            const fw = Math.abs(uv.z - uv.x);
            const fh = Math.abs(uv.w - uv.y);
            if (fw > 0 && fh > 0) {
                w *= fw;
                h *= fh;
            }
        }
        const ratio = w / h;
        return Number.isFinite(ratio) && ratio > 0 ? ratio : undefined;
    }
    catch {
        return undefined;
    }
}
// Priority 60: Image components
const ImageHandler = {
    name: "ImageHandler",
    canHandle(sceneObject) {
        return sceneObject.getComponent("Component.Image") !== null;
    },
    resolveComponent(sceneObject) {
        return sceneObject.getComponent("Component.Image");
    },
    measure(_sceneObject, component, transform) {
        // `preferred` is the authored `localScale` — the absolute-size fallback,
        // since pixels have no cm size so the texture can't supply absolute dims.
        // The intrinsic *ratio* comes from the TEXTURE: stable, per-image, and —
        // unlike localScale — NOT the apply channel, so it doesn't drift with the
        // last allocation. With the ratio set, a rigid Image (flex-basis auto, no
        // grow/shrink) in a definite-cross layout sizes via the aspect transfer
        // (Flexbox2D Step 8.5) rather than from localScale. We do NOT read a
        // ScreenTransform's offsets here (apply writes those → self-referential).
        const scale = transform.getLocalScale();
        const m = rigidMeasurement(Math.abs(scale.x), Math.abs(scale.y));
        const ratio = imageTextureAspect(component);
        if (ratio !== undefined)
            m.aspectRatio = ratio;
        return m;
    },
    apply(sceneObject, x, y, width, height, _component, transform) {
        // ScreenTransform offsets supersede localScale — write through them and
        // skip the scale write when present.
        if (applyScreenTransformRect(sceneObject, x, y, width, height))
            return;
        const scale = transform.getLocalScale();
        scale.x = width;
        scale.y = height;
        transform.setLocalScale(scale);
        setLocalXY(sceneObject, x, y, transform);
    }
};
// Priority 50: BaseMeshVisual components — RenderMeshVisual, MaterialMeshVisual,
// and other mesh-backed visuals. (Text/Text3D also extend BaseMeshVisual but
// are caught by TextHandler at higher priority 70.)
//
// `canHandle` uses a predicate-based gate rather than a denylist of
// problematic subclasses: a
// BaseMeshVisual is "layoutable" if it reports a finite, positive local
// AABB. That naturally excludes particle systems (which report degenerate
// or unbounded bounds) and masks (no rendered geometry) without naming
// them. Subclasses that *should* be layoutable but happen to report
// degenerate bounds at OnStart can opt in via a `__layoutable = true`
// marker property on the instance.
const BaseMeshVisualHandler = {
    name: "BaseMeshVisualHandler",
    canHandle(sceneObject) {
        const visual = sceneObject.getComponent("Component.BaseMeshVisual");
        if (!visual)
            return false;
        // Explicit opt-in always wins (lets users override the predicate).
        if (visual.__layoutable === true)
            return true;
        if (visual.__layoutable === false)
            return false;
        // Predicate: does this visual report a finite, positive local extent?
        try {
            const aabbMin = visual.localAabbMin();
            const aabbMax = visual.localAabbMax();
            const w = Math.abs(aabbMax.x - aabbMin.x);
            const h = Math.abs(aabbMax.y - aabbMin.y);
            return isFiniteAabbExtent(w) && isFiniteAabbExtent(h) && (w > 0 || h > 0);
        }
        catch {
            return false;
        }
    },
    resolveComponent(sceneObject) {
        return sceneObject.getComponent("Component.BaseMeshVisual");
    },
    measure(sceneObject, component, _transform) {
        const visual = component;
        if (!visual)
            return rigidMeasurement(1, 1);
        // localAabbMin/Max live on BaseMeshVisual itself (since LS v156) so this
        // works for RenderMeshVisual, MaterialMeshVisual, and any other subclass
        // without needing to reach into a subclass-specific `.mesh` field. When
        // no mesh is assigned the API returns ±FLT_MAX as a sentinel; we treat
        // that as "no measurable content" and fall back to a 1×1 rigid size.
        //
        // We deliberately do NOT multiply by `localScale` — that would make the
        // intrinsic measurement path-dependent: `apply` writes
        // `localScale = allocation / aabb`, so a subsequent measure would read
        // back `aabb * (allocation / aabb) = allocation`, freezing the cell at
        // whatever the previous layout chose. Use `FlexItem.overrideWidth/Height`
        // if you want a non-unit intrinsic size for a mesh.
        const aabbMin = visual.localAabbMin();
        const aabbMax = visual.localAabbMax();
        const w = Math.abs(aabbMax.x - aabbMin.x);
        const h = Math.abs(aabbMax.y - aabbMin.y);
        if (isFiniteAabbExtent(w) && isFiniteAabbExtent(h) && w > 0 && h > 0) {
            return rigidMeasurement(w, h);
        }
        // No finite AABB (no mesh, or a ±FLT_MAX sentinel). Falling back to 1×1
        // would otherwise be silent; warn once so a mis-sized cell is visible.
        if (!isFiniteAabbExtent(w) || !isFiniteAabbExtent(h)) {
            warnAabbSentinelOnce(sceneObject);
        }
        return rigidMeasurement(1, 1);
    },
    apply(_sceneObject, x, y, width, height, component, transform) {
        const visual = component;
        if (visual) {
            const aabbMin = visual.localAabbMin();
            const aabbMax = visual.localAabbMax();
            const meshW = Math.abs(aabbMax.x - aabbMin.x);
            const meshH = Math.abs(aabbMax.y - aabbMin.y);
            if (isFiniteAabbExtent(meshW) && isFiniteAabbExtent(meshH) && meshW > 0 && meshH > 0) {
                const scaleX = width / meshW;
                const scaleY = height / meshH;
                const uniformScale = Math.min(scaleX, scaleY);
                const current = transform.getLocalScale();
                current.x = uniformScale;
                current.y = uniformScale;
                transform.setLocalScale(current);
            }
        }
        setLocalXY(_sceneObject, x, y, transform);
    }
};
// BaseMeshVisual.localAabbMin/Max return ±FLT_MAX (~3.4e38) when the visual
// has no mesh. Reject anything that big as a sentinel rather than a real
// bound. 1e10 is a generous cm threshold — anything larger is nonsense.
function isFiniteAabbExtent(value) {
    return isFinite(value) && value < 1e10;
}
// One-shot warning when a BaseMeshVisual reports no finite AABB and we fall
// back to 1×1, so the otherwise-silent mis-size is visible once per object.
const warnedAabbSentinel = new WeakSet();
function warnAabbSentinelOnce(sceneObject) {
    if (warnedAabbSentinel.has(sceneObject))
        return;
    warnedAabbSentinel.add(sceneObject);
    print(`WARNING: ${sceneObject.name} has a BaseMeshVisual with no finite local AABB ` +
        `(no mesh assigned, or a sentinel bound). The layout is treating it as 1×1 cm — ` +
        `assign a mesh or set FlexItem.overrideWidth/Height.`);
}
// Priority 45: ScreenTransform components.
//
// A bare ScreenTransform (no recognized visual content) has no intrinsic
// size — `measure` reports none (see below) and the item must declare its
// size via FlexItem.overrideWidth/Height. `apply` writes the allocation to
// `offsets`, the canonical channel in a screen-space hierarchy. Full
// screen-space layout would need its own dedicated layout path.
const ScreenTransformHandler = {
    name: "ScreenTransformHandler",
    canHandle(sceneObject) {
        return sceneObject.getComponent("Component.ScreenTransform") !== null;
    },
    resolveComponent(sceneObject) {
        return sceneObject.getComponent("Component.ScreenTransform");
    },
    measure(_sceneObject, _component, _transform) {
        // A bare ScreenTransform has no intrinsic content size: its `offsets` are a
        // layout *output* (written by `apply`), not an authored size, so reading
        // them back as a "preferred" size would be self-referential — each pass
        // would echo the previous pass's allocation. Report no intrinsic; an
        // ST-only object declares its size via FlexItem.overrideWidth/Height (the
        // "naked LayoutItem2D" pattern). With no override the layout sees it as 0×0.
        return { min: { width: 0, height: 0 }, preferred: { width: 0, height: 0 }, max: { width: Infinity, height: Infinity } };
    },
    apply(sceneObject, x, y, width, height, _component, _transform) {
        // `offsets` is the canonical size+position channel in a screen-space
        // hierarchy; writing localPosition in addition would double-position it.
        applyScreenTransformRect(sceneObject, x, y, width, height);
    }
};
// Priority 40 family: Physics collider components — Box / Sphere / Capsule /
// Cylinder. These only matter when the SceneObject has *no* visible content
// component (which would already match a higher-priority handler) — so by
// default a button with a BaseMeshVisual + a Box collider is sized by the
// visual, and the collider is ignored. Colliders only drive layout when they
// are the only content on the SceneObject (invisible hit-zones).
//
// Shapes are duck-typed because the LS shape constructors (BoxShape,
// SphereShape, CapsuleShape, CylinderShape) aren't always exposed as runtime
// globals across versions.
function isBoxShapeLike(shape) {
    return (shape != null &&
        shape.size != null &&
        typeof shape.size.x === "number" &&
        typeof shape.size.y === "number" &&
        typeof shape.size.z === "number" &&
        // Reject SphereShape (has radius) and CylinderShape (has length+radius).
        shape.radius === undefined);
}
function isSphereShapeLike(shape) {
    return shape != null && typeof shape.radius === "number" && shape.length === undefined && shape.size === undefined;
}
function isCapsuleOrCylinderShapeLike(shape) {
    return shape != null && typeof shape.radius === "number" && typeof shape.length === "number";
}
const BoxColliderHandler = {
    name: "BoxColliderHandler",
    canHandle(sceneObject) {
        const collider = sceneObject.getComponent("Physics.ColliderComponent");
        return collider !== null && isBoxShapeLike(collider.shape);
    },
    resolveComponent(sceneObject) {
        return sceneObject.getComponent("Physics.ColliderComponent");
    },
    measure(_sceneObject, component, _transform) {
        const collider = component;
        if (!collider || !isBoxShapeLike(collider.shape))
            return rigidMeasurement(1, 1);
        const size = collider.shape.size;
        return rigidMeasurement(Math.abs(size.x), Math.abs(size.y));
    },
    apply(sceneObject, x, y, width, height, component, transform) {
        const collider = component;
        if (collider && isBoxShapeLike(collider.shape)) {
            const box = collider.shape;
            const current = box.size;
            box.size = new vec3(width, height, current.z);
        }
        setLocalXY(sceneObject, x, y, transform);
    }
};
// Priority 38: Sphere collider — radius drives a square layout rect.
const SphereColliderHandler = {
    name: "SphereColliderHandler",
    canHandle(sceneObject) {
        const collider = sceneObject.getComponent("Physics.ColliderComponent");
        return collider !== null && isSphereShapeLike(collider.shape);
    },
    resolveComponent(sceneObject) {
        return sceneObject.getComponent("Physics.ColliderComponent");
    },
    measure(_sceneObject, component, _transform) {
        const collider = component;
        if (!collider || !isSphereShapeLike(collider.shape))
            return rigidMeasurement(1, 1);
        const r = collider.shape.radius;
        const diameter = Math.abs(r) * 2;
        return rigidMeasurement(diameter, diameter);
    },
    apply(sceneObject, x, y, width, height, component, transform) {
        // Sphere is symmetric, so the layout rect is forced square by taking the
        // smaller axis. Otherwise an asymmetric layout cell would silently grow
        // the sphere along the larger axis — sphere can't be non-uniform.
        const collider = component;
        if (collider && isSphereShapeLike(collider.shape)) {
            const fit = Math.min(Math.abs(width), Math.abs(height));
            collider.shape.radius = fit * 0.5;
        }
        setLocalXY(sceneObject, x, y, transform);
    }
};
// Priority 37: Capsule / Cylinder collider — radius+length, axis-aligned
// along local Y by default. width = diameter, height = total length (capsule
// includes hemispheres in `length`; cylinder is body-only).
const CapsuleCylinderColliderHandler = {
    name: "CapsuleCylinderColliderHandler",
    canHandle(sceneObject) {
        const collider = sceneObject.getComponent("Physics.ColliderComponent");
        return collider !== null && isCapsuleOrCylinderShapeLike(collider.shape);
    },
    resolveComponent(sceneObject) {
        return sceneObject.getComponent("Physics.ColliderComponent");
    },
    measure(_sceneObject, component, _transform) {
        const collider = component;
        if (!collider || !isCapsuleOrCylinderShapeLike(collider.shape))
            return rigidMeasurement(1, 1);
        const shape = collider.shape;
        const diameter = Math.abs(shape.radius) * 2;
        const length = Math.abs(shape.length);
        return rigidMeasurement(diameter, length);
    },
    apply(sceneObject, x, y, width, height, component, transform) {
        const collider = component;
        if (collider && isCapsuleOrCylinderShapeLike(collider.shape)) {
            const shape = collider.shape;
            shape.radius = Math.abs(width) * 0.5;
            shape.length = Math.abs(height);
        }
        setLocalXY(sceneObject, x, y, transform);
    }
};
// ─── Register Native Handlers ────────────────────────────────────────────
// UIKit-specific handlers (priorities 90–120) register from UIKitItemHandlers.ts.
exports.ItemHandlerRegistry.register(TextHandler, 70);
exports.ItemHandlerRegistry.register(ImageHandler, 60);
exports.ItemHandlerRegistry.register(BaseMeshVisualHandler, 50);
exports.ItemHandlerRegistry.register(ScreenTransformHandler, 45);
exports.ItemHandlerRegistry.register(BoxColliderHandler, 40);
exports.ItemHandlerRegistry.register(SphereColliderHandler, 38);
exports.ItemHandlerRegistry.register(CapsuleCylinderColliderHandler, 37);
//# sourceMappingURL=ItemHandlerRegistry.js.map