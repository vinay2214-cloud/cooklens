/**
 * StationRing.ts
 *
 * Owns: one station's ring visual (code-built torus, flat in local XZ, normal +Y, texture0.x =
 *       angle around the ring, clockwise seen from above) and its pinch target (box ColliderComponent
 *       + SIK Interactable) on a child SceneObject named RING_OBJECT_NAMES[stationId]. One instance per
 *       station root (Station_Board / Station_Pot / Station_Pan).
 *       Visual states (02 spec section 4) drive the StationRing.graphShader params
 *       progress / ringColor / pulse / dashed plus the ring child's scale. Motion uses its own
 *       real-time animation clock that stops while paused; it never reads or alters recipe time.
 *
 * @inputs:
 *   stationId        string   "board" | "pot" | "pan"
 *   ringDiameterCm   number   ring outer-centerline diameter (cm)
 *   tubeCm           number   ring tube thickness (cm)
 *   colliderHeightCm number   collider height; actual = max(this, 8) so the pinch target is >= 8 cm
 *   ringMaterial     Material StationRing.graphShader material (falls back to baseColor on a plain Unlit)
 *
 *       Grab + drag (02 spec section 1): InteractableManipulation on the ring child moves the STATION ROOT
 *       on world X/Z only (no Y, rotation or scale). A trigger that moved the root more than
 *       DRAG_THRESHOLD_CM is a drag (onMoved), anything less is a pinch (onPinched).
 *
 * Produces: onPinched (PublicApi<StationId>), onMoved (PublicApi<StationId>), getStationId(),
 *           setState(state, paused, progress?), getState(), getRingObject(), getVisualDebug(),
 *           debugSetState(state | null, paused?), getColliderWorldSize().
 *
 * Size: >400 lines because the 5-state visual table, the LEAF debug surface and the torus builder
 *       are one cohesive ring unit (splitting them would leak material/transform internals).
 *
 * Build 4: steam wisps (VFX Graph, ../VFX/SteamWisps.graphVfx) emit only while the displayed state is
 *          `now` and not paused; setFinishPose() lets AppController converge the ring for the finish moment.
 *
 * Must not: own domain state (AppController pushes state in), import AppController or UI
 *           files, use text components or UIKit, or touch other components in onAwake.
 */
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import { InteractableManipulation } from "InteractionKit.lspkg/Components/Interaction/InteractableManipulation/InteractableManipulation";
import Event, { PublicApi } from "InteractionKit.lspkg/Utils/Event";
import { StationId, RingState } from "./RecipeStore";
import { buildTorusMesh } from "./RingMesh";
import { loadSteamVfx, createVfx } from "./RingEffects";
import {
    RING_OBJECT_NAMES,
    COLOR_TEAL,
    COLOR_AMBER,
    COLOR_CORAL,
    COLOR_SAGE,
    COLOR_SAFFRON,
    COLOR_GREY_TEAL,
    ALPHA_WAITING,
    ALPHA_RUNNING,
    ALPHA_FULL,
    ALPHA_IDLE,
    ALPHA_DONE,
    DONE_RING_SCALE,
} from "./CookLensSceneContracts";

const MIN_COLLIDER_HEIGHT_CM = 8;
/** Root travel during one trigger above which the trigger counts as a drag, not a pinch. */
const DRAG_THRESHOLD_CM = 1.5;

/** Breathing / pulse: scale 1.00 -> 1.03 (spec section 4). Periods in real seconds. */
const BREATH_AMPLITUDE = 0.03;
const BREATH_PERIOD_RUNNING = 4;
const BREATH_PERIOD_SOON = 2;
const PULSE_PERIOD_NOW = 1;
/** Glow boost (shader `pulse`) at the top of each breath. */
const GLOW_RUNNING = 0.25;
const GLOW_SOON = 0.5;
const GLOW_NOW = 1.0;
/** Done: shrink to 60 % then fade to 40 % alpha (real seconds). */
const DONE_SHRINK_SEC = 0.35;
const DONE_HOLD_SEC = 0.25;
const DONE_FADE_SEC = 0.6;

/** Values actually pushed to the material + transform (LEAF ring_visual_states). */
export interface RingVisualDebug {
    state: string;
    paused: boolean;
    forced: boolean;
    color: vec4; // rgb + alpha as pushed to ringColor (or baseColor in the fallback)
    alpha: number;
    progress: number;
    pulse: number;
    dashed: boolean;
    scale: number;
    shaderParams: boolean;
    steam: boolean; // steam VFX emitting
 // false = plain Unlit fallback (baseColor only)
}

@component
export class StationRing extends BaseScriptComponent {
    @input
    @widget(new ComboBoxWidget([new ComboBoxItem("Board", "board"), new ComboBoxItem("Pot", "pot"), new ComboBoxItem("Pan", "pan")]))
    stationId: string = "board";

    @input
    ringDiameterCm: number = 18;

    @input
    tubeCm: number = 1.2;

    @input
    @hint("Actual collider height is max(this, 8) so the pinch target is >= 8 cm")
    colliderHeightCm: number = 4;

    @input
    @allowUndefined
    @hint("Material from Assets/Materials/StationRing.graphShader (params progress, ringColor, pulse, dashed)")
    ringMaterial: Material;

    private station: StationId = "board";
    private ringObject: SceneObject | null = null;
    private ringTransform: Transform | null = null;
    private material: Material | null = null;
    private hasShaderParams = false;
    private interactable: Interactable | null = null;
    private manipulation: InteractableManipulation | null = null;
    private collider: ColliderComponent | null = null;
    private triggerStartPos: vec3 | null = null;

    // Logical state pushed by AppController
    private state: RingState = "idle";
    private paused: boolean = false;
    private progressIn: number = 1;

    // Debug override (tests only)
    private forcedState: RingState | null = null;
    private forcedPaused = false;
    /** Progress used while a debug state is forced (AppController's per-frame setState must not overwrite it). */
    private forcedProgress = 1;

    // Steam wisps + finish pose (build 4)
    private steam: VFXComponent | null = null;
    private steamOn = false;
    private finishScale = 1;

    // Displayed visual state
    private visState: RingState | null = null;
    private animTime = 0; // real seconds since visState entered; frozen while paused
    private out: RingVisualDebug = {
        state: "idle",
        paused: false,
        forced: false,
        color: new vec4(COLOR_TEAL.x, COLOR_TEAL.y, COLOR_TEAL.z, ALPHA_IDLE),
        alpha: ALPHA_IDLE,
        progress: 0,
        pulse: 0,
        dashed: false,
        scale: 1,
        steam: false,
        shaderParams: false,
    };

    private pinchedEvent: Event<StationId> = new Event<StationId>();
    private movedEvent: Event<StationId> = new Event<StationId>();

    get onPinched(): PublicApi<StationId> {
        return this.pinchedEvent.publicApi();
    }

    /** Fires when a grab + drag released the station at a new X/Z position. */
    get onMoved(): PublicApi<StationId> {
        return this.movedEvent.publicApi();
    }

    /** World-space size of the pinch collider (box size x ring-child world scale), cm. LEAF target_sizes. */
    getColliderWorldSize(): vec3 {
        if (!this.collider || isNull(this.collider) || !this.ringObject) return vec3.zero();
        const shape = this.collider.shape as BoxShape;
        const s = this.ringObject.getTransform().getWorldScale();
        return new vec3(shape.size.x * s.x, shape.size.y * s.y, shape.size.z * s.z);
    }

    getStationId(): StationId {
        return this.station;
    }

    /** Logical state last pushed by AppController (unaffected by debugSetState). */
    getState(): RingState {
        return this.state;
    }

    getRingObject(): SceneObject {
        return this.ringObject;
    }

    onAwake(): void {
        this.station = this.resolveStationId(this.stationId);
        this.buildRing();
        this.setState("idle", false, 0);
        this.refreshVisual(0);

        this.createEvent("OnStartEvent").bind(() => this.onStart());
        this.createEvent("UpdateEvent").bind(() => this.onUpdate());
    }

    /**
     * progress = remaining / total of the running timer (0..1). Used by running / soon only;
     * waiting, now, done and plating draw the full ring, idle draws the bare track.
     */
    setState(state: RingState, paused: boolean, progress: number = 1): void {
        this.state = state;
        this.paused = paused;
        this.progressIn = isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 1;
    }

    // ---------------------------------------------------------------- LEAF / debug surface

    /** Values pushed to the material + ring transform on the last refresh. Read-only copy. */
    getVisualDebug(): RingVisualDebug {
        const o = this.out;
        return {
            state: o.state,
            paused: o.paused,
            forced: o.forced,
            color: new vec4(o.color.x, o.color.y, o.color.z, o.color.w),
            alpha: o.alpha,
            progress: o.progress,
            pulse: o.pulse,
            dashed: o.dashed,
            scale: o.scale,
            shaderParams: o.shaderParams,
            steam: o.steam,
        };
    }

    /**
     * Force the displayed visual state (tests / debug only). Pass null to return to the state
     * AppController pushes. Never touches Conductor, CookClock or the pinch logic. Applies at once,
     * so a test can read getVisualDebug() in the same frame. progress defaults to 1 (full arc).
     */
    debugSetState(state: RingState | null, paused: boolean = false, progress: number = 1): void {
        this.forcedState = state;
        this.forcedPaused = paused;
        if (state !== null) this.forcedProgress = isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 1;
        this.refreshVisual(0);
    }

    // ---------------------------------------------------------------- lifecycle

    private onStart(): void {
        this.steam = createVfx(this.getSceneObject(), "Steam_" + RING_OBJECT_NAMES[this.station], loadSteamVfx(), new vec3(0, 0.6, 0));
        if (!this.interactable || isNull(this.interactable)) {
            print("StationRing[" + this.station + "]: Interactable missing; pinch disabled");
            return;
        }
        const rootT = this.getSceneObject().getTransform();
        this.interactable.onTriggerStart.add(() => {
            this.triggerStartPos = rootT.getWorldPosition();
        });
        this.interactable.onTriggerCanceled.add(() => {
            this.triggerStartPos = null;
        });
        this.interactable.onTriggerEnd.add(() => {
            const start = this.triggerStartPos;
            this.triggerStartPos = null;
            const moved = start ? rootT.getWorldPosition().distance(start) : 0;
            if (moved > DRAG_THRESHOLD_CM) {
                print("StationRing[" + this.station + "]: dragged " + moved.toFixed(1) + " cm");
                this.movedEvent.invoke(this.station);
            } else {
                this.pinchedEvent.invoke(this.station);
            }
        });
    }

    private onUpdate(): void {
        this.refreshVisual(getDeltaTime());
    }

    private refreshVisual(dt: number): void {
        const forced = this.forcedState !== null;
        const state: RingState = forced ? this.forcedState : this.state;
        const paused = forced ? this.forcedPaused : this.paused;
        const progressIn = forced ? this.forcedProgress : this.progressIn;

        if (state !== this.visState) {
            this.visState = state;
            this.animTime = 0;
        } else if (!paused) {
            this.animTime += Math.max(0, dt);
        }

        let color: vec4 = COLOR_TEAL;
        let alpha = ALPHA_IDLE;
        let progress = 1;
        let dashed = false;
        let breathPeriod = 0;
        let glowMax = 0;
        let scale = 1;
        const t = this.animTime;

        switch (state) {
            case "idle":
                color = COLOR_TEAL;
                alpha = ALPHA_IDLE;
                progress = 0;
                break;
            case "pending":
            case "waiting":
                color = COLOR_TEAL;
                alpha = ALPHA_WAITING;
                dashed = true;
                break;
            case "running":
                color = COLOR_TEAL;
                alpha = ALPHA_RUNNING;
                progress = progressIn;
                breathPeriod = BREATH_PERIOD_RUNNING;
                glowMax = GLOW_RUNNING;
                break;
            case "soon":
                color = COLOR_AMBER;
                alpha = ALPHA_FULL;
                progress = progressIn;
                breathPeriod = BREATH_PERIOD_SOON;
                glowMax = GLOW_SOON;
                break;
            case "now":
                color = COLOR_CORAL;
                alpha = ALPHA_FULL;
                breathPeriod = PULSE_PERIOD_NOW;
                glowMax = GLOW_NOW;
                break;
            case "done": {
                color = COLOR_SAGE;
                const shrinkK = Math.min(1, t / DONE_SHRINK_SEC);
                const ease = 1 - (1 - shrinkK) * (1 - shrinkK);
                scale = 1 + (DONE_RING_SCALE - 1) * ease;
                const fadeK = Math.min(1, Math.max(0, (t - DONE_SHRINK_SEC - DONE_HOLD_SEC) / DONE_FADE_SEC));
                alpha = ALPHA_FULL + (ALPHA_DONE - ALPHA_FULL) * fadeK;
                break;
            }
            case "plating":
                color = COLOR_SAFFRON;
                alpha = ALPHA_FULL;
                break;
            default:
                color = COLOR_TEAL;
                alpha = ALPHA_IDLE;
                progress = 0;
                break;
        }

        let pulse = 0;
        if (breathPeriod > 0) {
            // 0 -> 1 -> 0 over one period; frozen (animTime not advancing) while paused.
            const phase = 0.5 - 0.5 * Math.cos((t / breathPeriod) * Math.PI * 2);
            scale = 1 + BREATH_AMPLITUDE * phase;
            pulse = glowMax * phase;
        }

        if (paused && state !== "idle" && state !== "done") {
            color = COLOR_GREY_TEAL;
            alpha = state === "waiting" || state === "pending" ? ALPHA_WAITING : ALPHA_RUNNING;
        }

        this.setSteam(state === "now" && !paused);
        this.push(state, paused, forced, new vec4(color.x, color.y, color.z, alpha), progress, pulse, dashed, scale * this.finishScale);
    }

    private push(
        state: RingState,
        paused: boolean,
        forced: boolean,
        c: vec4,
        progress: number,
        pulse: number,
        dashed: boolean,
        scale: number
    ): void {
        const o = this.out;
        o.state = state;
        o.paused = paused;
        o.forced = forced;
        o.color = c;
        o.alpha = c.w;
        o.progress = progress;
        o.pulse = pulse;
        o.dashed = dashed;
        o.scale = scale;
        o.shaderParams = this.hasShaderParams;
        o.steam = this.steamOn;

        if (this.material && !isNull(this.material)) {
            const pass = this.material.mainPass;
            if (this.hasShaderParams) {
                pass.ringColor = c;
                pass.progress = progress;
                pass.pulse = pulse;
                pass.dashed = dashed ? 1 : 0;
            } else {
                pass.baseColor = c;
            }
        }
        if (this.ringTransform && this.ringObject && !isNull(this.ringObject)) {
            this.ringTransform.setLocalScale(new vec3(scale, scale, scale));
        }
    }

    // ---------------------------------------------------------------- steam + finish pose

    private setSteam(on: boolean): void {
        if (on === this.steamOn) return;
        this.steamOn = on;
        if (this.steam && !isNull(this.steam)) {
            if (on) this.steam.restart();
            this.steam.emitting = on; // off: live wisps finish their life and fade
        }
    }

    /**
     * Finish moment (AppController drives the animation). worldPos = where the ring child sits (null =
     * back on its station root), scale multiplies the state scale, visible hides the ring child.
     */
    setFinishPose(worldPos: vec3 | null, scale: number, visible: boolean): void {
        if (!this.ringObject || !this.ringTransform || isNull(this.ringObject)) return;
        if (worldPos) this.ringTransform.setWorldPosition(worldPos);
        else this.ringTransform.setLocalPosition(vec3.zero());
        this.finishScale = scale;
        if (this.ringObject.enabled !== visible) this.ringObject.enabled = visible;
    }

    /** World position of the ring child (follows the finish pose). */
    getRingWorldPosition(): vec3 {
        return this.ringTransform ? this.ringTransform.getWorldPosition() : this.getSceneObject().getTransform().getWorldPosition();
    }

    // ---------------------------------------------------------------- build

    private resolveStationId(raw: string): StationId {
        if (raw === "board" || raw === "pot" || raw === "pan") {
            return raw;
        }
        print("StationRing: unknown stationId '" + raw + "', defaulting to 'board'");
        return "board";
    }

    private buildRing(): void {
        const root = this.getSceneObject();
        const child = global.scene.createSceneObject(RING_OBJECT_NAMES[this.station]);
        child.setParent(root);
        const t = child.getTransform();
        t.setLocalPosition(vec3.zero());
        t.setLocalRotation(quat.quatIdentity());
        t.setLocalScale(vec3.one());
        this.ringObject = child;
        this.ringTransform = t;

        // Visual
        const majorR = Math.max(0.01, this.ringDiameterCm / 2);
        const minorR = Math.max(0.01, this.tubeCm / 2);
        const visual = child.createComponent("Component.RenderMeshVisual");
        visual.mesh = buildTorusMesh(majorR, minorR);
        if (this.ringMaterial && !isNull(this.ringMaterial)) {
            this.material = this.ringMaterial.clone();
            visual.mainMaterial = this.material;
            this.hasShaderParams = this.detectShaderParams(this.material);
            if (!this.hasShaderParams) {
                print("StationRing[" + this.station + "]: ringMaterial has no StationRing shader params; using baseColor fallback");
            }
        } else {
            print("StationRing[" + this.station + "]: ringMaterial not wired");
        }

        // Pinch target
        const span = this.ringDiameterCm + this.tubeCm;
        const height = Math.max(this.colliderHeightCm, MIN_COLLIDER_HEIGHT_CM);
        const collider = child.createComponent("Physics.ColliderComponent");
        const box = Shape.createBoxShape();
        box.size = new vec3(span, height, span);
        collider.shape = box;
        collider.fitVisual = false;
        this.collider = collider;

        this.interactable = child.createComponent(Interactable.getTypeName());

        // Grab + drag the whole station on world X/Z. Created after the Interactable and bound
        // explicitly: a runtime-created component runs its own onStart inline at creation.
        const manip = child.createComponent(InteractableManipulation.getTypeName()) as InteractableManipulation;
        if (manip) {
            manip.setManipulateRoot(root.getTransform());
            manip.setCanRotate(false);
            manip.setCanScale(false);
            manip.setCanTranslate(true);
            manip.enableXTranslation = true;
            manip.enableYTranslation = false;
            manip.enableZTranslation = true;
            manip.enableStretchZ = false;
            manip.setNewInteractable(this.interactable);
            this.manipulation = manip;
        } else {
            print("StationRing[" + this.station + "]: InteractableManipulation could not be created; drag disabled");
        }
    }

    private detectShaderParams(mat: Material): boolean {
        try {
            const pass = mat.mainPass;
            return pass.ringColor !== undefined && pass.ringColor !== null && pass.progress !== undefined && pass.progress !== null;
        } catch (e) {
            return false;
        }
    }
}
