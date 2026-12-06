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
 * Produces: onPinched (PublicApi<StationId>), getStationId(), setState(state, paused, progress?),
 *           getState(), getRingObject(), getVisualDebug(), debugSetState(state | null, paused?).
 *
 * Size: >400 lines because the 5-state visual table, the LEAF debug surface and the torus builder
 *       are one cohesive ring unit (splitting them would leak material/transform internals).
 *
 * Must not: own domain state (AppController pushes state in), import AppController or UI
 *           files, use text components or UIKit, or touch other components in onAwake.
 */
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import Event, { PublicApi } from "InteractionKit.lspkg/Utils/Event";
import { StationId, RingState } from "./RecipeStore";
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

const MAJOR_SEGMENTS = 64;
const MINOR_SEGMENTS = 12;
const MIN_COLLIDER_HEIGHT_CM = 8;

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
    shaderParams: boolean; // false = plain Unlit fallback (baseColor only)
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

    // Logical state pushed by AppController
    private state: RingState = "idle";
    private paused: boolean = false;
    private progressIn: number = 1;

    // Debug override (tests only)
    private forcedState: RingState | null = null;
    private forcedPaused = false;
    /** Progress used while a debug state is forced (AppController's per-frame setState must not overwrite it). */
    private forcedProgress = 1;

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
        shaderParams: false,
    };

    private pinchedEvent: Event<StationId> = new Event<StationId>();

    get onPinched(): PublicApi<StationId> {
        return this.pinchedEvent.publicApi();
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
        if (!this.interactable || isNull(this.interactable)) {
            print("StationRing[" + this.station + "]: Interactable missing; pinch disabled");
            return;
        }
        this.interactable.onTriggerEnd.add(() => {
            this.pinchedEvent.invoke(this.station);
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

        this.push(state, paused, forced, new vec4(color.x, color.y, color.z, alpha), progress, pulse, dashed, scale);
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
        visual.mesh = this.buildTorusMesh(majorR, minorR);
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

        this.interactable = child.createComponent(Interactable.getTypeName());
    }

    private detectShaderParams(mat: Material): boolean {
        try {
            const pass = mat.mainPass;
            return pass.ringColor !== undefined && pass.ringColor !== null && pass.progress !== undefined && pass.progress !== null;
        } catch (e) {
            return false;
        }
    }

    /**
     * Torus flat in XZ (axis +Y). texture0.x = i / MAJOR_SEGMENTS goes +X -> +Z -> -X -> -Z,
     * i.e. clockwise seen from above; the shader starts the arc at 12 o'clock (-Z, u = 0.75).
     */
    private buildTorusMesh(majorR: number, minorR: number): RenderMesh {
        const builder = new MeshBuilder([
            { name: "position", components: 3 },
            { name: "normal", components: 3, normalized: true },
            { name: "texture0", components: 2 },
        ]);
        builder.topology = MeshTopology.Triangles;
        builder.indexType = MeshIndexType.UInt16;

        const verts: number[] = [];
        for (let i = 0; i <= MAJOR_SEGMENTS; i++) {
            const u = (i / MAJOR_SEGMENTS) * Math.PI * 2;
            const cu = Math.cos(u);
            const su = Math.sin(u);
            for (let j = 0; j <= MINOR_SEGMENTS; j++) {
                const v = (j / MINOR_SEGMENTS) * Math.PI * 2;
                const cv = Math.cos(v);
                const sv = Math.sin(v);
                const a = majorR + minorR * cv;
                verts.push(
                    cu * a, minorR * sv, su * a,          // position (flat in XZ, axis +Y)
                    cu * cv, sv, su * cv,                 // normal
                    i / MAJOR_SEGMENTS, j / MINOR_SEGMENTS // texture0 (x = angle around ring)
                );
            }
        }
        builder.appendVerticesInterleaved(verts);

        const indices: number[] = [];
        const row = MINOR_SEGMENTS + 1;
        for (let i = 0; i < MAJOR_SEGMENTS; i++) {
            for (let j = 0; j < MINOR_SEGMENTS; j++) {
                const a = i * row + j;
                const b = (i + 1) * row + j;
                const c = (i + 1) * row + j + 1;
                const d = i * row + j + 1;
                // Winding chosen so face normals point outward from the tube.
                indices.push(a, d, b, b, d, c);
            }
        }
        builder.appendIndices(indices);

        if (builder.isValid()) {
            builder.updateMesh();
        } else {
            print("StationRing[" + this.station + "]: torus MeshBuilder data invalid");
        }
        return builder.getMesh();
    }
}
