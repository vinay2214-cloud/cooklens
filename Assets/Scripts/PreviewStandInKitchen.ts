/**
 * PreviewStandInKitchen.ts — low-poly stand-in counter, cutting board, pot and pan (02 spec section 10, F15)
 * so the editor Preview and the demo video have real anchors under the rings.
 *
 * Owns: a "StandInKitchen" child built from PrimitiveMesh boxes/cylinders with dark PBR materials, laid out
 *       in the SAME frame StationPlacer.useDefaultLayout() uses (camera position + camera yaw, x right, y up,
 *       -z forward), from AppController's layoutBoard/Pot/Pan:
 *         board top  = board ring - 3 cm   (StationPlacer HOVER_CM.board)
 *         pot  rim   = pot ring   - 12 cm  (HOVER_CM.pot; spec section 1 "12 cm above pot")
 *         pan  rim   = pan ring   - 12 cm  (pan sits on a burner grate)
 *         counter    = top at the lowest cookware base; a riser fills any gap under the board.
 * PreviewOnly: with `previewOnly` on (default) the kitchen is built only when
 *       global.deviceInfoSystem.isEditor() is true; on a device build this object disables itself.
 * Must not: add colliders (it must never intercept a pinch or a World Query hit), or move stations.
 */
import { AppController } from "./AppController";
import { buildBoxMesh, buildCylinderMesh } from "./PrimitiveMesh";

/** Dark, low-albedo tones: near-black reads as nearly invisible on the additive display. */
const C_COUNTER = new vec4(0.16, 0.15, 0.14, 1);
const C_BOARD = new vec4(0.36, 0.25, 0.16, 1);
const C_STEEL = new vec4(0.27, 0.29, 0.31, 1);
const C_PAN = new vec4(0.12, 0.12, 0.13, 1);
const C_HOB = new vec4(0.06, 0.06, 0.07, 1);
const C_WATER = new vec4(0.1, 0.14, 0.17, 1);

const BOARD_HOVER = 3;
const COOKWARE_HOVER = 12;
const BOARD_SIZE = new vec3(28, 2.5, 26); // w, thickness, d (x -17..+11 around the ring: clears the pot at x -10)
const BOARD_SHIFT_X = -3; // board centred under the ring; front edge holds the scale ghosts
const POT_R = 10;
const POT_H = 10;
const PAN_R = 11;
const PAN_H = 5;
const COUNTER_T = 4;
const COUNTER_FRONT = 24; // cm in front of the stations
const COUNTER_BACK = 24;

@component
export class PreviewStandInKitchen extends BaseScriptComponent {
    @input
    @hint("AppController: its camera + layoutBoard/Pot/Pan define where the stand-in goes")
    appController!: AppController;

    @input
    @hint("PreviewOnly: build only in the Lens Studio Preview (deviceInfoSystem.isEditor()); disabled on device")
    previewOnly: boolean = true;

    @input
    @allowUndefined
    @hint("Dark PBR material (Assets/Materials/StandInKitchen.mat); cloned per part colour")
    kitchenMaterial: Material;

    private built = false;
    private root: SceneObject | null = null;

    onAwake(): void {
        if (this.previewOnly && !global.deviceInfoSystem.isEditor()) {
            this.getSceneObject().enabled = false; // device build: no stand-in, no cost
            return;
        }
        this.createEvent("OnStartEvent").bind(() => this.build());
    }

    isBuilt(): boolean {
        return this.built;
    }

    getRoot(): SceneObject | null {
        return this.root;
    }

    private build(): void {
        const app = this.appController;
        if (!app || !app.camera || isNull(app.camera)) {
            print("[PreviewStandInKitchen] appController/camera not wired; stand-in skipped");
            return;
        }
        const cam = app.camera.getTransform();
        const fwd3 = cam.getWorldRotation().multiplyVec3(new vec3(0, 0, -1));
        let fwd = new vec3(fwd3.x, 0, fwd3.z);
        fwd = fwd.length < 1e-4 ? new vec3(0, 0, -1) : fwd.normalize();
        const yaw = quat.angleAxis(Math.atan2(-fwd.x, -fwd.z), vec3.up());

        const root = global.scene.createSceneObject("StandInKitchen");
        root.setParent(this.getSceneObject());
        root.getTransform().setWorldPosition(cam.getWorldPosition());
        root.getTransform().setWorldRotation(yaw);
        this.root = root;

        const B = app.layoutBoard;
        const P = app.layoutPot;
        const N = app.layoutPan;

        const boardTop = B.y - BOARD_HOVER;
        const boardBase = boardTop - BOARD_SIZE.y;
        const potBase = P.y - COOKWARE_HOVER - POT_H;
        const burnerH = 5;
        const panBase = N.y - COOKWARE_HOVER - PAN_H - burnerH;
        const counterTop = Math.min(boardBase, potBase, panBase);

        // Counter slab spanning all stations (+ the pan handle on the right).
        const minX = Math.min(B.x + BOARD_SHIFT_X - BOARD_SIZE.x / 2, P.x - POT_R, N.x - PAN_R) - 10;
        const maxX = Math.max(B.x + BOARD_SHIFT_X + BOARD_SIZE.x / 2, P.x + POT_R, N.x + PAN_R + 18) + 6;
        const zFront = Math.max(B.z, P.z, N.z) + COUNTER_FRONT;
        const zBack = Math.min(B.z, P.z, N.z) - COUNTER_BACK;
        this.part(root, "Counter", buildBoxMesh(maxX - minX, COUNTER_T, zFront - zBack), C_COUNTER,
            new vec3((minX + maxX) / 2, counterTop - COUNTER_T / 2, (zFront + zBack) / 2));

        // Cutting board (+ riser if the board sits above the counter).
        const bx = B.x + BOARD_SHIFT_X;
        const bz = B.z + 2; // board spans ring z -11 .. +15 (ghosts at +11)
        if (boardBase - counterTop > 0.05) {
            const rh = boardBase - counterTop;
            this.part(root, "BoardRiser", buildBoxMesh(BOARD_SIZE.x - 4, rh, BOARD_SIZE.z - 4), C_COUNTER, new vec3(bx, counterTop + rh / 2, bz));
        }
        this.part(root, "CuttingBoard", buildBoxMesh(BOARD_SIZE.x, BOARD_SIZE.y, BOARD_SIZE.z), C_BOARD,
            new vec3(bx, boardBase + BOARD_SIZE.y / 2, bz));

        // Hob glass under pot + pan.
        const hobMinX = Math.min(P.x - POT_R, N.x - PAN_R) - 3;
        const hobMaxX = Math.max(P.x + POT_R, N.x + PAN_R) + 3;
        this.part(root, "Hob", buildBoxMesh(hobMaxX - hobMinX, 0.4, 2 * Math.max(POT_R, PAN_R) + 8), C_HOB,
            new vec3((hobMinX + hobMaxX) / 2, counterTop + 0.2, (P.z + N.z) / 2));

        // Pot: open vessel, water surface inside, two side handles.
        const potRaise = potBase - counterTop;
        this.part(root, "Pot", buildCylinderMesh(POT_R, POT_H, 16, { inner: POT_R - 0.6, floorY: 1 }), C_STEEL,
            new vec3(P.x, potBase, P.z));
        this.part(root, "PotWater", buildCylinderMesh(POT_R - 0.7, 0.1, 16), C_WATER, new vec3(P.x, potBase + POT_H * 0.7, P.z));
        for (const sx of [-1, 1]) {
            this.part(root, "PotHandle", buildBoxMesh(3, 1.2, 4), C_STEEL, new vec3(P.x + sx * (POT_R + 1.3), potBase + POT_H - 1.8, P.z));
        }
        if (potRaise > 0.05) {
            this.part(root, "PotTrivet", buildCylinderMesh(POT_R - 2, potRaise, 12), C_HOB, new vec3(P.x, counterTop, P.z));
        }

        // Pan on a burner grate, handle to the right.
        this.part(root, "Burner", buildCylinderMesh(PAN_R - 3, burnerH, 12), C_HOB, new vec3(N.x, counterTop, N.z));
        const panY = counterTop + burnerH + Math.max(0, panBase - counterTop);
        this.part(root, "Pan", buildCylinderMesh(PAN_R, PAN_H, 18, { inner: PAN_R - 0.5, floorY: 0.6 }), C_PAN,
            new vec3(N.x, panY, N.z));
        this.part(root, "PanHandle", buildBoxMesh(18, 1.4, 2.6), C_PAN, new vec3(N.x + PAN_R + 9, panY + PAN_H - 1.2, N.z));

        this.built = true;
        print(
            "[PreviewStandInKitchen] built (preview only): counterTop=" + counterTop.toFixed(1) +
                " boardTop=" + boardTop.toFixed(1) + " potRim=" + (potBase + POT_H).toFixed(1) +
                " panRim=" + (panY + PAN_H).toFixed(1) + " (camera-relative cm)"
        );
    }

    private part(parent: SceneObject, name: string, mesh: RenderMesh, color: vec4, localPos: vec3): void {
        const o = global.scene.createSceneObject(name);
        o.setParent(parent);
        o.getTransform().setLocalPosition(localPos);
        const v = o.createComponent("Component.RenderMeshVisual");
        v.mesh = mesh;
        if (this.kitchenMaterial && !isNull(this.kitchenMaterial)) {
            const m = this.kitchenMaterial.clone();
            m.mainPass.baseColor = color;
            v.mainMaterial = m;
        }
    }
}
