/**
 * StationPlacer — places the 3 station root SceneObjects (02 spec sections 1 + 9, 03 spec section 3).
 * Plain class (not a @component); AppController constructs it and calls update() every frame.
 *
 * Owns:
 *  - a World Query HitTestSession cast along the camera gaze (camera forward).
 *  - the ghost ring that snaps to HORIZONTAL hits (normal within HORIZONTAL_MAX_DEG of up).
 *  - pinch-to-lock in order Board -> Pot -> Pan: a free-space pinch (interactor onTriggerEnd with no
 *    Interactable) while the ghost is on a surface locks the next station there, plays a ripple and
 *    reports onLocked so AppController can show that station's label.
 *  - the no-surface fallback: after FALLBACK_AFTER_SEC with no valid hit, fallbackVisible latches true
 *    for the rest of the session (AppController shows "Use default layout").
 *  - useDefaultLayout(): camera-relative layout in the camera's YAW frame (x right, y up, -z forward). The
 *    reliable demo path.
 *  - world position/rotation + enabled state of the board/pot/pan roots.
 *
 * Must not: touch station contents (rings/labels), read recipe time, or call into UI modules.
 * Real time (getTime) is used only for input guards, the fallback timer and visual animation.
 */
import { IK } from "InteractionKit.lspkg/IK";
import { InteractorInputType } from "InteractionKit.lspkg/Core/Interactor/Interactor";
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import { HandInputData } from "InteractionKit.lspkg/Providers/HandInputData/HandInputData";
import { StationId, STATION_IDS } from "./RecipeStore";
import { buildTorusMesh } from "./RingMesh";

const FALLBACK_AFTER_SEC = 5;
/** A hit older than this no longer holds the ghost on a surface (World Query runs at ~5 Hz). */
const HIT_FRESH_SEC = 0.6;
const HORIZONTAL_MAX_DEG = 20;
const RAY_LENGTH_CM = 300;
/** Ignore pinch releases this soon after begin(): the pinch that opened Placing must not lock Board. */
const BEGIN_INPUT_GUARD_SEC = 0.6;
/** Ring centre height above the hit surface (02 spec section 1: rings float 12-15 cm above cookware). */
const HOVER_CM: Record<StationId, number> = { board: 3, pot: 12, pan: 12 };
const RIPPLE_SEC = 0.7;
/** One physical pinch can arrive on two paths (interactor trigger end + raw hand pinch up): lock once. */
const CONFIRM_DEDUPE_SEC = 0.35;
const RIPPLE_GROW = 0.9;

const GHOST_COLOR = new vec4(0x3f / 255, 0xe0 / 255, 0xc5 / 255, 0.6);
const RIPPLE_COLOR = new vec4(0x9b / 255, 0xe0 / 255, 0x8a / 255, 0.95);

export interface PlacerCallbacks {
    /** One station locked by pinch at `pos` (ring centre, world). */
    onLocked: (id: StationId, pos: vec3) => void;
    /** Every station is placed by pinch. (useDefaultLayout() returns synchronously and does not fire this.) */
    onAllPlaced: () => void;
}

interface Hit {
    pos: vec3;
    normal: vec3;
    time: number;
}

export class StationPlacer {
    private camera: SceneObject;
    private roots: Record<StationId, SceneObject>;
    private layout: Record<StationId, vec3>;
    private placed: Record<StationId, boolean> = { board: false, pot: false, pan: false };
    private callbacks: PlacerCallbacks | null = null;

    private session: HitTestSession | null = null;
    private sessionError = false;
    private hitInFlight = false;
    private lastHit: Hit | null = null;

    private active = false;
    private beganAt = 0;
    private noHitSince = 0;
    private fallbackShown = false;
    private suppressHits = false;
    /** Preview stand-in counter: horizontal plane this many cm relative to the camera (null = World Query only). */
    private simulatedCounterY: number | null = null;

    private ghost: SceneObject | null = null;
    private ghostValid = false;
    private ghostPos: vec3 = vec3.zero();
    private ripple: SceneObject | null = null;
    private rippleMat: Material | null = null;
    private rippleT = -1;

    private interactorsBound = 0;
    private handsBound = false;
    private lastConfirmAt = -1;

    constructor(
        camera: SceneObject,
        roots: Record<StationId, SceneObject>,
        layout: Record<StationId, vec3>,
        ringMaterial: Material | null = null,
        visualParent: SceneObject | null = null,
        ringDiameterCm: number = 18,
        ringTubeCm: number = 1.2
    ) {
        this.camera = camera;
        this.roots = roots;
        this.layout = layout;
        if (isNull(camera)) {
            print("[StationPlacer] ERROR: camera SceneObject is null");
        }
        this.buildVisuals(ringMaterial, visualParent, ringDiameterCm, ringTubeCm);
    }

    setCallbacks(cb: PlacerCallbacks): void {
        this.callbacks = cb;
    }

    setLayout(layout: Record<StationId, vec3>): void {
        this.layout = layout;
    }

    // ---------------------------------------------------------------- session

    /** Starts a pinch-to-place session: hides every station, Board is next. */
    begin(): void {
        this.ensureSession();
        this.bindInteractors();
        for (const id of STATION_IDS) {
            const root = this.roots ? this.roots[id] : null;
            if (root && !isNull(root)) root.enabled = false;
            this.placed[id] = false;
        }
        this.active = true;
        this.beganAt = getTime();
        this.noHitSince = this.beganAt;
        this.fallbackShown = false;
        this.lastHit = null;
        this.setGhostVisible(false);
    }

    /** Ends the session without placing anything else (ghost hidden). */
    end(): void {
        this.active = false;
        this.setGhostVisible(false);
    }

    isActive(): boolean {
        return this.active;
    }

    /** Station the next pinch will lock (null when all are placed). */
    getNextStation(): StationId | null {
        for (const id of STATION_IDS) {
            if (!this.placed[id]) return id;
        }
        return null;
    }

    isFallbackVisible(): boolean {
        return this.fallbackShown;
    }

    isGhostOnSurface(): boolean {
        return this.ghostValid;
    }

    getGhostPosition(): vec3 {
        return this.ghostPos;
    }

    /** Test fixture: ignore every hit (World Query and simulated counter), as if no surface is visible. */
    setHitsSuppressed(suppressed: boolean): void {
        this.suppressHits = suppressed;
    }

    /** Preview stand-in counter (02 spec section 10): plane at camera Y + offsetY cm; null turns it off. */
    setSimulatedCounter(offsetY: number | null): void {
        this.simulatedCounterY = offsetY;
    }

    update(dt: number): void {
        this.updateRipple(dt);
        if (!this.active) return;

        const now = getTime();
        this.bindInteractors(); // interactors can register after begin() (e.g. a hand that appears later)
        this.requestHit();

        const hit = this.lastHit;
        const fresh = !!hit && now - hit.time <= HIT_FRESH_SEC;
        const next = this.getNextStation();
        if (fresh && next) {
            this.noHitSince = now;
            this.ghostPos = hit.pos.add(new vec3(0, HOVER_CM[next], 0));
            this.ghostValid = true;
            if (this.ghost) {
                const t = this.ghost.getTransform();
                t.setWorldPosition(this.ghostPos);
                t.setWorldRotation(this.yawRotation());
            }
            this.setGhostVisible(true);
        } else {
            this.ghostValid = false;
            this.setGhostVisible(false);
        }

        if (!this.fallbackShown && now - this.noHitSince >= FALLBACK_AFTER_SEC) {
            this.fallbackShown = true;
            print("[StationPlacer] no surface for " + FALLBACK_AFTER_SEC + " s; offering default layout");
        }
    }

    /** Locks the next station at the ghost. Same path as a free-space pinch. Returns the locked id or null. */
    confirmAtGhost(): StationId | null {
        if (!this.active || !this.ghostValid) return null;
        const id = this.getNextStation();
        if (!id) return null;
        const root = this.roots ? this.roots[id] : null;
        if (!root || isNull(root)) {
            print("[StationPlacer] ERROR: station root '" + id + "' is missing");
            return null;
        }
        const pos = this.ghostPos;
        const t = root.getTransform();
        t.setWorldPosition(pos);
        t.setWorldRotation(this.yawRotation());
        root.enabled = true;
        this.placed[id] = true;
        this.startRipple(pos);
        print("[StationPlacer] locked " + id + " at " + pos.toString());
        if (this.callbacks) this.callbacks.onLocked(id, pos);

        if (this.getNextStation() === null) {
            this.end();
            if (this.callbacks) this.callbacks.onAllPlaced();
        }
        return id;
    }

    // ---------------------------------------------------------------- default layout

    useDefaultLayout(): void {
        this.end();
        if (isNull(this.camera)) {
            print("[StationPlacer] ERROR: camera SceneObject is null; cannot place stations");
            return;
        }
        const camPos = this.camera.getTransform().getWorldPosition();
        const yawRot = this.yawRotation();

        for (const id of STATION_IDS) {
            const root = this.roots ? this.roots[id] : null;
            if (!root || isNull(root)) {
                print("[StationPlacer] ERROR: station root '" + id + "' is missing; skipping");
                this.placed[id] = false;
                continue;
            }
            const offset = (this.layout && this.layout[id]) ? this.layout[id] : vec3.zero();
            const t = root.getTransform();
            t.setWorldPosition(camPos.add(yawRot.multiplyVec3(offset)));
            t.setWorldRotation(yawRot);
            root.enabled = true;
            this.placed[id] = true;
        }
    }

    clear(): void {
        this.end();
        for (const id of STATION_IDS) {
            const root = this.roots ? this.roots[id] : null;
            if (root && !isNull(root)) {
                root.enabled = false;
            }
            this.placed[id] = false;
        }
    }

    getPlacedCount(): number {
        let n = 0;
        for (const id of STATION_IDS) {
            if (this.placed[id]) n++;
        }
        return n;
    }

    isPlaced(id: StationId): boolean {
        return !!this.placed[id];
    }

    getStationWorldPosition(id: StationId): vec3 {
        const root = this.roots ? this.roots[id] : null;
        if (!root || isNull(root)) {
            return vec3.zero();
        }
        return root.getTransform().getWorldPosition();
    }

    // ---------------------------------------------------------------- hit testing

    private ensureSession(): void {
        if (this.session || this.sessionError) return;
        try {
            const wq = require("LensStudio:WorldQueryModule") as WorldQueryModule;
            const options = HitTestSessionOptions.create();
            options.filter = true;
            this.session = wq.createHitTestSessionWithOptions(options);
            this.session.start();
        } catch (e) {
            this.sessionError = true;
            print("[StationPlacer] World Query unavailable (" + e + "); only the default layout will work");
        }
    }

    private requestHit(): void {
        if (this.suppressHits) return;
        const ray = this.currentRay();
        if (!ray) return;

        if (this.simulatedCounterY !== null) {
            const camY = this.camera.getTransform().getWorldPosition().y;
            const planeY = camY + this.simulatedCounterY;
            const dir = ray.end.sub(ray.start);
            if (Math.abs(dir.y) > 1e-4) {
                const k = (planeY - ray.start.y) / dir.y;
                if (k > 0 && k <= 1) {
                    this.acceptHit(ray.start.add(dir.uniformScale(k)), vec3.up());
                }
            }
            return;
        }

        if (!this.session || this.hitInFlight) return;
        this.hitInFlight = true;
        try {
            this.session.hitTest(ray.start, ray.end, (result?: WorldQueryHitTestResult | null) => {
                this.hitInFlight = false;
                if (!result || this.suppressHits) return;
                this.acceptHit(result.position, result.normal);
            });
        } catch (e) {
            this.hitInFlight = false;
            this.sessionError = true;
            this.session = null;
            print("[StationPlacer] hitTest failed (" + e + "); World Query disabled for this run");
        }
    }

    private acceptHit(pos: vec3, normal: vec3): void {
        const n = normal.normalize();
        const cosMax = Math.cos((HORIZONTAL_MAX_DEG * Math.PI) / 180);
        if (n.dot(vec3.up()) < cosMax) return; // walls, cupboard fronts: not a counter
        this.lastHit = { pos: pos, normal: n, time: getTime() };
    }

    /**
     * Gaze ray: camera position along camera forward. The placing card says "Look at the counter and pinch",
     * so where you look is where the ghost lands; any free-space pinch confirms it. (A hand ray was tried in
     * build 3 and rejected: the IK hand ray points steeply down when the hand is low, putting the ghost at
     * the user's feet.)
     */
    private currentRay(): { start: vec3; end: vec3 } | null {
        if (isNull(this.camera)) return null;
        const t = this.camera.getTransform();
        const start = t.getWorldPosition();
        const fwd = t.getWorldRotation().multiplyVec3(new vec3(0, 0, -1));
        return { start: start, end: start.add(fwd.uniformScale(RAY_LENGTH_CM)) };
    }

    /**
     * Free-space pinch release confirms the ghost. Two sources, deduped: an interactor's onTriggerEnd with no
     * Interactable (mouse click / hand trigger in empty space), and the raw hand onPinchUp when that hand's
     * interactor is not on an Interactable (simulated / low-confidence hands may never enter trigger state).
     */
    private bindInteractors(): void {
        let its: any[] = [];
        try {
            its = IK.InteractionManager.getInteractorsByType(InteractorInputType.All);
        } catch (e) {
            return;
        }
        if (its.length > this.interactorsBound) {
            for (let i = this.interactorsBound; i < its.length; i++) {
                const it = its[i];
                it.onTriggerEnd.add((target: Interactable | null) => {
                    if (target) return; // pinch landed on a button / card, not free space
                    this.onFreePinch("trigger");
                });
            }
            this.interactorsBound = its.length;
        }
        if (!this.handsBound) {
            try {
                const hands = HandInputData.getInstance();
                for (const side of ["left", "right"]) {
                    const hand = hands.getHand(side as any);
                    const type = side === "left" ? InteractorInputType.LeftHand : InteractorInputType.RightHand;
                    hand.onPinchUp.add(() => {
                        if (this.handIsOnInteractable(type)) return;
                        this.onFreePinch(side + " pinch");
                    });
                }
                this.handsBound = true;
            } catch (e) {
                // Hand data not ready yet; retried next frame.
            }
        }
    }

    private handIsOnInteractable(type: InteractorInputType): boolean {
        try {
            for (const it of IK.InteractionManager.getInteractorsByType(type)) {
                if (it && it.currentInteractable) return true;
            }
        } catch (e) {
            return false;
        }
        return false;
    }

    private onFreePinch(source: string): void {
        if (!this.active) return;
        const now = getTime();
        if (now - this.beganAt < BEGIN_INPUT_GUARD_SEC) return;
        if (now - this.lastConfirmAt < CONFIRM_DEDUPE_SEC) return;
        if (!this.ghostValid) {
            print("[StationPlacer] pinch (" + source + ") ignored: ghost is not on a surface");
            return;
        }
        this.lastConfirmAt = now;
        this.confirmAtGhost();
    }

    // ---------------------------------------------------------------- visuals

    private yawRotation(): quat {
        if (isNull(this.camera)) return quat.quatIdentity();
        const camRot = this.camera.getTransform().getWorldRotation();
        let fwd = camRot.multiplyVec3(new vec3(0, 0, -1));
        fwd = new vec3(fwd.x, 0, fwd.z);
        fwd = fwd.length < 1e-4 ? new vec3(0, 0, -1) : fwd.normalize();
        return quat.angleAxis(Math.atan2(-fwd.x, -fwd.z), vec3.up());
    }

    private buildVisuals(mat: Material | null, parent: SceneObject | null, diameter: number, tube: number): void {
        if (!parent || isNull(parent)) {
            print("[StationPlacer] no visual parent; ghost ring and ripple disabled");
            return;
        }
        const mesh = buildTorusMesh(Math.max(0.01, diameter / 2), Math.max(0.01, tube / 2));
        this.ghost = this.makeRing("PlacementGhost", parent, mesh, mat, GHOST_COLOR, true);
        this.ripple = this.makeRing("PlacementRipple", parent, mesh, mat, RIPPLE_COLOR, false);
        if (this.ripple) {
            const v = this.ripple.getComponent("Component.RenderMeshVisual") as RenderMeshVisual;
            this.rippleMat = v ? v.mainMaterial : null;
        }
    }

    private makeRing(name: string, parent: SceneObject, mesh: RenderMesh, mat: Material | null, color: vec4, dashed: boolean): SceneObject {
        const obj = global.scene.createSceneObject(name);
        obj.setParent(parent);
        const visual = obj.createComponent("Component.RenderMeshVisual") as RenderMeshVisual;
        visual.mesh = mesh;
        if (mat && !isNull(mat)) {
            const m = mat.clone();
            visual.mainMaterial = m;
            this.applyRingColor(m, color, dashed);
        }
        obj.enabled = false;
        return obj;
    }

    private applyRingColor(m: Material, c: vec4, dashed: boolean): void {
        const pass = m.mainPass;
        if (pass.ringColor !== undefined && pass.ringColor !== null) {
            pass.ringColor = c;
            pass.progress = 1;
            pass.pulse = 0.4;
            pass.dashed = dashed ? 1 : 0;
        } else {
            pass.baseColor = c;
        }
    }

    private setGhostVisible(v: boolean): void {
        if (this.ghost && this.ghost.enabled !== v) this.ghost.enabled = v;
    }

    private startRipple(pos: vec3): void {
        if (!this.ripple) return;
        const t = this.ripple.getTransform();
        t.setWorldPosition(pos);
        t.setWorldRotation(this.yawRotation());
        t.setLocalScale(vec3.one());
        this.ripple.enabled = true;
        this.rippleT = 0;
    }

    private updateRipple(dt: number): void {
        if (this.rippleT < 0 || !this.ripple) return;
        this.rippleT += Math.max(0, dt);
        const k = Math.min(1, this.rippleT / RIPPLE_SEC);
        const ease = 1 - (1 - k) * (1 - k);
        const s = 1 + RIPPLE_GROW * ease;
        this.ripple.getTransform().setLocalScale(new vec3(s, s, s));
        if (this.rippleMat) {
            this.applyRingColor(this.rippleMat, new vec4(RIPPLE_COLOR.x, RIPPLE_COLOR.y, RIPPLE_COLOR.z, RIPPLE_COLOR.w * (1 - k)), false);
        }
        if (k >= 1) {
            this.ripple.enabled = false;
            this.rippleT = -1;
        }
    }
}
