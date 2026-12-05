/**
 * StationRing.ts
 *
 * Owns: one station's ring visual (code-built torus, flat in local XZ, normal +Y)
 *       and its pinch target (box ColliderComponent + SIK Interactable) on a child
 *       SceneObject named RING_OBJECT_NAMES[stationId]. One instance per station root
 *       (Station_Board / Station_Pot / Station_Pan).
 *
 * @inputs:
 *   stationId        string   "board" | "pot" | "pan"
 *   ringDiameterCm   number   ring outer-centerline diameter (cm)
 *   tubeCm           number   ring tube thickness (cm)
 *   colliderHeightCm number   collider height; actual = max(this, 8) so the pinch target is >= 8 cm
 *   ringMaterial     Material unlit material; cloned per instance
 *
 * Produces: onPinched (PublicApi<StationId>), getStationId(), setState(), getState(), getRingObject().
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

const MAJOR_SEGMENTS = 48;
const MINOR_SEGMENTS = 12;
const MIN_COLLIDER_HEIGHT_CM = 8;
const PULSE_AMPLITUDE = 0.03; // <= 4%
const PULSE_HZ = 1;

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
    ringMaterial: Material;

    private station: StationId = "board";
    private ringObject: SceneObject | null = null;
    private ringTransform: Transform | null = null;
    private material: Material | null = null;
    private interactable: Interactable | null = null;

    private state: RingState = "idle";
    private paused: boolean = false;
    private hasApplied: boolean = false;
    private baseScale: number = 1;

    private pinchedEvent: Event<StationId> = new Event<StationId>();

    get onPinched(): PublicApi<StationId> {
        return this.pinchedEvent.publicApi();
    }

    getStationId(): StationId {
        return this.station;
    }

    getState(): RingState {
        return this.state;
    }

    getRingObject(): SceneObject {
        return this.ringObject;
    }

    onAwake(): void {
        this.station = this.resolveStationId(this.stationId);
        this.buildRing();
        this.setState("idle", false);

        this.createEvent("OnStartEvent").bind(() => this.onStart());
        this.createEvent("UpdateEvent").bind(() => this.onUpdate());
    }

    setState(state: RingState, paused: boolean): void {
        if (this.hasApplied && state === this.state && paused === this.paused) {
            return;
        }
        this.state = state;
        this.paused = paused;
        this.hasApplied = true;

        let color: vec4 = COLOR_TEAL;
        let alpha: number = ALPHA_IDLE;
        let scale = 1;

        if (paused && state !== "idle" && state !== "done") {
            color = COLOR_GREY_TEAL;
            alpha = ALPHA_RUNNING;
        } else {
            switch (state) {
                case "idle":
                    color = COLOR_TEAL;
                    alpha = ALPHA_IDLE;
                    break;
                case "pending":
                case "waiting":
                    color = COLOR_TEAL;
                    alpha = ALPHA_WAITING;
                    break;
                case "running":
                    color = COLOR_TEAL;
                    alpha = ALPHA_RUNNING;
                    break;
                case "soon":
                    color = COLOR_AMBER;
                    alpha = ALPHA_FULL;
                    break;
                case "now":
                    color = COLOR_CORAL;
                    alpha = ALPHA_FULL;
                    break;
                case "done":
                    color = COLOR_SAGE;
                    alpha = ALPHA_DONE;
                    scale = DONE_RING_SCALE;
                    break;
                case "plating":
                    color = COLOR_SAFFRON;
                    alpha = ALPHA_FULL;
                    break;
                default:
                    color = COLOR_TEAL;
                    alpha = ALPHA_IDLE;
                    break;
            }
        }

        if (this.material && !isNull(this.material)) {
            this.material.mainPass.baseColor = new vec4(color.x, color.y, color.z, alpha);
        }

        this.baseScale = scale;
        this.applyScale(scale);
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
        if (this.state !== "now" || this.paused) {
            return;
        }
        const pulse = 1 + PULSE_AMPLITUDE * Math.sin(getTime() * Math.PI * 2 * PULSE_HZ);
        this.applyScale(this.baseScale * pulse);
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
                    i / MAJOR_SEGMENTS, j / MINOR_SEGMENTS // texture0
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

    private applyScale(s: number): void {
        if (!this.ringTransform || !this.ringObject || isNull(this.ringObject)) {
            return;
        }
        this.ringTransform.setLocalScale(new vec3(s, s, s));
    }
}
