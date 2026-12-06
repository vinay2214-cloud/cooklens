/**
 * ScaleGhosts.ts — true-scale guides on the Board (02 spec section 6). Plain class; AppController owns it.
 * Owns: three ghost groups built on the Board station root, at 1 unit = 1 cm, lying on the board surface
 *       (BOARD_SURFACE_Y below the ring centre = the placer's board hover) just in front of the ring:
 *   garlicSlice  2.5 cm Ø × 0.2 cm disc, sage outline, label "2 mm"
 *   diceGrid     1 cm wireframe cube standing on a 3 × 3 grid of 1 cm cells, label "1 cm dice"
 *   pastaBundle  two 2.4 cm Ø outlined discs (serving two), label "100 g · per person"
 * Only the ghost of the task that is currently due is shown (show(kind | null)); labels face the camera yaw.
 * Must not: decide which task is active (AppController pushes it), create colliders, or touch UI modules.
 */
import { buildTorusMesh } from "./RingMesh";
import { buildBoxesMesh, buildCylinderMesh } from "./PrimitiveMesh";
import { COLOR_SAGE, COLOR_BONE } from "./CookLensSceneContracts";

export type GhostKind = "garlicSlice" | "diceGrid" | "pastaBundle";
export const GHOST_KINDS: GhostKind[] = ["garlicSlice", "diceGrid", "pastaBundle"];

export const GHOST_OBJECT_NAMES: Record<GhostKind, string> = {
    garlicSlice: "Ghost_GarlicSlice",
    diceGrid: "Ghost_DiceGrid",
    pastaBundle: "Ghost_PastaPortion",
};
export const GHOST_LABELS: Record<GhostKind, string> = {
    garlicSlice: "2 mm",
    diceGrid: "1 cm dice",
    pastaBundle: "100 g · per person",
};

/** Board surface relative to the Board ring centre (StationPlacer HOVER_CM.board = 3). */
export const BOARD_SURFACE_Y = -3;
/**
 * Ghost anchor (station-local, cm): on the board in front of the ring, toward the user and a little right
 * (|xz| = 12.1 vs ring outer radius 9.6 -> >= 1 cm clear even for the 5.6 cm pasta pair). Left of the ring
 * (x -14.5) fell outside the Specs FOV for the default layout, so the ghost sits front-right instead.
 */
/** 0.5 mm lift so the ghost's underside never z-fights the board top. */
export const GHOST_LIFT = 0.05;
export const GHOST_ANCHOR = new vec3(5, BOARD_SURFACE_Y + GHOST_LIFT, 11);

// Real-world dimensions (cm)
export const GARLIC_DIAMETER = 2.5;
export const GARLIC_THICKNESS = 0.2;
export const DICE_CM = 1;
export const GRID_CELLS = 3;
export const PASTA_DIAMETER = 2.4;
const PASTA_SPACING = 3.2; // centre to centre (0.8 cm clear)
const LINE = 0.06; // outline / wire thickness
const LABEL_SIZE = 60; // em ~1.37 cm (size / 43.886)
const LABEL_HEIGHT = 3.2;

export interface GhostDebug {
    visible: GhostKind | null;
    label: string;
    /** World-space measurements of the visible ghost (cm). */
    sizes: { [k: string]: number };
    /** Ghost bottom minus board surface (cm; = GHOST_LIFT), and horizontal distance from the ring centre (cm). */
    surfaceOffsetCm: number;
    distanceFromRingCm: number;
}

export class ScaleGhosts {
    private root: SceneObject;
    private groups: Record<GhostKind, SceneObject> = {} as Record<GhostKind, SceneObject>;
    private labels: Record<GhostKind, Text | null> = {} as Record<GhostKind, Text | null>;
    private visible: GhostKind | null = null;
    private boardRoot: SceneObject;
    private camera: SceneObject | null;

    constructor(boardRoot: SceneObject, camera: SceneObject | null, ghostMaterial: Material | null, font: Font | null) {
        this.boardRoot = boardRoot;
        this.camera = camera;
        this.root = global.scene.createSceneObject("ScaleGhosts");
        this.root.setParent(boardRoot);
        this.root.getTransform().setLocalPosition(GHOST_ANCHOR);

        const outline = this.mat(ghostMaterial, COLOR_SAGE, 1.0);
        const fill = this.mat(ghostMaterial, COLOR_SAGE, 0.28);

        // Garlic slice: thin disc + sage rim, lying flat on the board.
        const garlic = this.group("garlicSlice");
        this.visual(garlic, "Disc", buildCylinderMesh(GARLIC_DIAMETER / 2, GARLIC_THICKNESS, 24, { bottom: false }), fill, vec3.zero());
        this.visual(garlic, "Outline", buildTorusMesh(GARLIC_DIAMETER / 2, LINE / 2), outline, new vec3(0, GARLIC_THICKNESS, 0));

        // Dice: 1 cm wire cube on the centre cell of a 3 x 3 grid of 1 cm cells.
        const dice = this.group("diceGrid");
        const half = (GRID_CELLS * DICE_CM) / 2;
        const grid: number[][] = [];
        for (let i = 0; i <= GRID_CELLS; i++) {
            const o = -half + i * DICE_CM;
            grid.push([o, LINE / 4, 0, LINE, LINE / 2, GRID_CELLS * DICE_CM + LINE]); // lines along Z
            grid.push([0, LINE / 4, o, GRID_CELLS * DICE_CM + LINE, LINE / 2, LINE]); // lines along X
        }
        this.visual(dice, "Grid", buildBoxesMesh(grid), outline, vec3.zero());
        const h = DICE_CM / 2;
        const e: number[][] = [];
        for (const a of [-h, h]) {
            for (const b of [-h, h]) {
                e.push([a, h, b, LINE, DICE_CM + LINE, LINE]); // vertical edges
                e.push([a, h + b, 0, LINE, LINE, DICE_CM + LINE]); // edges along Z (y = 0 / 1)
                e.push([0, h + a, b, DICE_CM + LINE, LINE, LINE]); // edges along X
            }
        }
        this.visual(dice, "Cube", buildBoxesMesh(e), outline, vec3.zero());

        // Pasta portion x 2 (serving two).
        const pasta = this.group("pastaBundle");
        for (const sx of [-PASTA_SPACING / 2, PASTA_SPACING / 2]) {
            this.visual(pasta, "Portion", buildCylinderMesh(PASTA_DIAMETER / 2, 0.05, 24, { bottom: false }), fill, new vec3(sx, 0, 0));
            this.visual(pasta, "Outline", buildTorusMesh(PASTA_DIAMETER / 2, LINE / 2), outline, new vec3(sx, 0.05, 0));
        }

        for (const k of GHOST_KINDS) this.labels[k] = this.label(this.groups[k], GHOST_LABELS[k], font);
        this.show(null);
    }

    /** Shows exactly one ghost (or none). Cheap to call every frame. */
    show(kind: GhostKind | null): void {
        if (kind === this.visible && (kind === null || this.groups[kind].enabled)) return;
        this.visible = kind;
        for (const k of GHOST_KINDS) this.groups[k].enabled = k === kind;
        if (kind) this.faceCamera(kind);
    }

    getVisible(): GhostKind | null {
        return this.visible;
    }

    getDebug(): GhostDebug {
        const k = this.visible;
        const s = this.root.getTransform().getWorldScale();
        const sizes: { [key: string]: number } = {};
        if (k === "garlicSlice") {
            sizes.diameter = GARLIC_DIAMETER * s.x;
            sizes.thickness = GARLIC_THICKNESS * s.y;
        } else if (k === "diceGrid") {
            sizes.cube = DICE_CM * s.x;
            sizes.grid = GRID_CELLS * DICE_CM * s.x;
            sizes.cells = GRID_CELLS * GRID_CELLS;
        } else if (k === "pastaBundle") {
            sizes.diameter = PASTA_DIAMETER * s.x;
            sizes.count = 2;
        }
        const ringPos = this.boardRoot.getTransform().getWorldPosition();
        const p = this.root.getTransform().getWorldPosition();
        const surfaceY = ringPos.y + BOARD_SURFACE_Y * s.y;
        return {
            visible: k,
            label: k ? GHOST_LABELS[k] : "",
            sizes,
            surfaceOffsetCm: p.y - surfaceY,
            distanceFromRingCm: new vec3(p.x - ringPos.x, 0, p.z - ringPos.z).length,
        };
    }

    // ---------------------------------------------------------------- build helpers

    private group(kind: GhostKind): SceneObject {
        const g = global.scene.createSceneObject(GHOST_OBJECT_NAMES[kind]);
        g.setParent(this.root);
        this.groups[kind] = g;
        return g;
    }

    private visual(parent: SceneObject, name: string, mesh: RenderMesh, mat: Material | null, pos: vec3): void {
        const o = global.scene.createSceneObject(name);
        o.setParent(parent);
        o.getTransform().setLocalPosition(pos);
        const v = o.createComponent("Component.RenderMeshVisual");
        v.mesh = mesh;
        if (mat) v.mainMaterial = mat;
    }

    private label(parent: SceneObject, text: string, font: Font | null): Text | null {
        try {
            const o = global.scene.createSceneObject("Label");
            o.setParent(parent);
            o.getTransform().setLocalPosition(new vec3(0, LABEL_HEIGHT, 0));
            const t = o.createComponent("Component.Text") as Text;
            t.text = text;
            t.size = LABEL_SIZE;
            if (font) t.font = font;
            t.textFill.color = COLOR_BONE;
            t.horizontalAlignment = HorizontalAlignment.Center;
            t.verticalAlignment = VerticalAlignment.Center;
            t.depthTest = true;
            return t;
        } catch (e) {
            print("[ScaleGhosts] label failed: " + e);
            return null;
        }
    }

    /** Label stands upright and faces the camera's yaw. */
    private faceCamera(kind: GhostKind): void {
        const t = this.labels[kind];
        if (!t || !this.camera || isNull(this.camera)) return;
        const lt = t.getSceneObject().getTransform();
        const to = this.camera.getTransform().getWorldPosition().sub(lt.getWorldPosition());
        const flat = new vec3(to.x, 0, to.z);
        if (flat.length < 1e-3) return;
        lt.setWorldRotation(quat.lookAt(flat.normalize(), vec3.up()));
    }

    private mat(base: Material | null, c: vec4, alpha: number): Material | null {
        if (!base || isNull(base)) return null;
        const m = base.clone();
        m.mainPass.baseColor = new vec4(c.x, c.y, c.z, alpha);
        return m;
    }
}
