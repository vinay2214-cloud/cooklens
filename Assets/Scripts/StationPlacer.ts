/**
 * StationPlacer — places the 3 station root SceneObjects camera-relative (yaw frame).
 * Owns: world position/rotation + enabled state of the board/pot/pan roots.
 * Must not: touch station contents, read World Query, or call into sibling components.
 * Plain class (not a @component); AppController constructs it.
 *
 * Layout offsets are cm in the camera's YAW frame: x = right, y = world up, -z = forward.
 */
import { StationId, STATION_IDS } from "./RecipeStore";

export class StationPlacer {
    private camera: SceneObject;
    private roots: Record<StationId, SceneObject>;
    private layout: Record<StationId, vec3>;
    private placed: Record<StationId, boolean> = { board: false, pot: false, pan: false };

    constructor(camera: SceneObject, roots: Record<StationId, SceneObject>, layout: Record<StationId, vec3>) {
        this.camera = camera;
        this.roots = roots;
        this.layout = layout;
        if (isNull(camera)) {
            print("[StationPlacer] ERROR: camera SceneObject is null");
        }
    }

    setLayout(layout: Record<StationId, vec3>): void {
        this.layout = layout;
    }

    useDefaultLayout(): void {
        if (isNull(this.camera)) {
            print("[StationPlacer] ERROR: camera SceneObject is null; cannot place stations");
            return;
        }
        const camT = this.camera.getTransform();
        const camPos = camT.getWorldPosition();
        const camRot = camT.getWorldRotation();

        let fwd = camRot.multiplyVec3(new vec3(0, 0, -1));
        fwd = new vec3(fwd.x, 0, fwd.z);
        if (fwd.length < 1e-4) {
            fwd = new vec3(0, 0, -1);
        } else {
            fwd = fwd.normalize();
        }
        const yaw = Math.atan2(-fwd.x, -fwd.z);
        const yawRot = quat.angleAxis(yaw, vec3.up());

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
}
