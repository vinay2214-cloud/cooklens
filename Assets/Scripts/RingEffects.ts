/**
 * RingEffects.ts — runtime VFX Graph helpers for the station rings (02 spec section 4).
 * Owns: creating a VFXComponent on a named child from an Assets/VFX/*.graphVfx asset, and the
 *       one-shot burst timing for FinishBurst.
 * Assets: ../VFX/SteamWisps.graphVfx (max 24 particles, ~8/s, only while a ring is `now`),
 *         ../VFX/FinishBurst.graphVfx (max 48 particles, emitted for BURST_EMIT_SEC once).
 * Must not: own ring or app state.
 */

/** requireAsset must see string literals (build-time asset scan), so each VFX has its own loader. */
export const loadSteamVfx = (): VFXAsset | null => loadVfx(() => requireAsset("../VFX/SteamWisps.graphVfx"), "SteamWisps");
export const loadBurstVfx = (): VFXAsset | null => loadVfx(() => requireAsset("../VFX/FinishBurst.graphVfx"), "FinishBurst");
/** Emit window for the finish burst (320/s capped at 48 live particles). */
export const BURST_EMIT_SEC = 0.15;

function loadVfx(get: () => Asset, path: string): VFXAsset | null {
    try {
        return get() as VFXAsset;
    } catch (e) {
        print("[RingEffects] missing VFX " + path + ": " + e);
        return null;
    }
}

/** Child SceneObject `name` under `parent` at `localPos`, carrying a VFXComponent that starts NOT emitting. */
export function createVfx(parent: SceneObject, name: string, asset: VFXAsset | null, localPos: vec3): VFXComponent | null {
    if (!asset) return null;
    try {
        const obj = global.scene.createSceneObject(name);
        obj.setParent(parent);
        const t = obj.getTransform();
        t.setLocalPosition(localPos);
        t.setLocalRotation(quat.quatIdentity());
        t.setLocalScale(vec3.one());
        const vfx = obj.createComponent("Component.VFXComponent") as VFXComponent;
        vfx.asset = asset;
        vfx.emitting = false;
        return vfx;
    } catch (e) {
        print("[RingEffects] VFXComponent setup failed for " + name + ": " + e);
        return null;
    }
}
