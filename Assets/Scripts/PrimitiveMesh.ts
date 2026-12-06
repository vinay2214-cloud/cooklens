/**
 * PrimitiveMesh.ts — tiny flat-shaded MeshBuilder primitives (cm units) for the scale ghosts and the
 * Preview stand-in kitchen. Every builder returns a RenderMesh centred on X/Z with its base at y = 0
 * (boxes: centred on all axes). Flat shading = one normal per face, so low-poly shapes read under PBR.
 * Must not: hold state or touch the scene.
 */

type Vec = [number, number, number];

class FlatMesh {
    private verts: number[] = [];
    private indices: number[] = [];

    /** Adds one planar quad / polygon (fan-triangulated), CCW seen from the normal side. */
    poly(points: Vec[]): void {
        const a = points[0];
        const b = points[1];
        const c = points[2];
        const u: Vec = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const v: Vec = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        let n: Vec = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const len = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]) || 1;
        n = [n[0] / len, n[1] / len, n[2] / len];
        const base = this.verts.length / 8;
        for (const p of points) this.verts.push(p[0], p[1], p[2], n[0], n[1], n[2], 0, 0);
        for (let i = 1; i + 1 < points.length; i++) this.indices.push(base, base + i, base + i + 1);
    }

    build(tag: string): RenderMesh {
        const builder = new MeshBuilder([
            { name: "position", components: 3 },
            { name: "normal", components: 3, normalized: true },
            { name: "texture0", components: 2 },
        ]);
        builder.topology = MeshTopology.Triangles;
        builder.indexType = MeshIndexType.UInt16;
        builder.appendVerticesInterleaved(this.verts);
        builder.appendIndices(this.indices);
        if (builder.isValid()) builder.updateMesh();
        else print("PrimitiveMesh: invalid mesh data for " + tag);
        return builder.getMesh();
    }
}

function addBox(m: FlatMesh, cx: number, cy: number, cz: number, w: number, h: number, d: number): void {
    const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = cz - d / 2, z1 = cz + d / 2;
    m.poly([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]]); // top (+Y)
    m.poly([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]); // bottom
    m.poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]); // +Z
    m.poly([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]]); // -Z
    m.poly([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]]); // +X
    m.poly([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]); // -X
}

/** Box centred at the origin. */
export function buildBoxMesh(w: number, h: number, d: number): RenderMesh {
    const m = new FlatMesh();
    addBox(m, 0, 0, 0, w, h, d);
    return m.build("box");
}

/** Several axis-aligned boxes in one mesh: [cx, cy, cz, w, h, d] each (e.g. a wireframe cube). */
export function buildBoxesMesh(boxes: number[][]): RenderMesh {
    const m = new FlatMesh();
    for (const b of boxes) addBox(m, b[0], b[1], b[2], b[3], b[4], b[5]);
    return m.build("boxes");
}

/**
 * Cylinder from y = 0 to y = h. `top`/`bottom` cap it; `inner` (< r) makes it an open-top vessel
 * (outer wall, rim ring, inner wall, inner floor at `floorY`).
 */
export function buildCylinderMesh(
    r: number,
    h: number,
    segments: number,
    opts: { top?: boolean; bottom?: boolean; inner?: number; floorY?: number } = {}
): RenderMesh {
    const m = new FlatMesh();
    const ring = (rad: number, y: number): Vec[] => {
        const pts: Vec[] = [];
        for (let i = 0; i < segments; i++) {
            const a = (i / segments) * Math.PI * 2;
            pts.push([Math.cos(a) * rad, y, -Math.sin(a) * rad]);
        }
        return pts;
    };
    const lo = ring(r, 0);
    const hi = ring(r, h);
    for (let i = 0; i < segments; i++) {
        const j = (i + 1) % segments;
        m.poly([lo[i], lo[j], hi[j], hi[i]]); // outer wall, normal outward
    }
    if (opts.bottom !== false) m.poly(lo.slice().reverse());
    if (opts.inner !== undefined && opts.inner > 0 && opts.inner < r) {
        const fy = opts.floorY !== undefined ? opts.floorY : h * 0.15;
        const ih = ring(opts.inner, h);
        const il = ring(opts.inner, fy);
        for (let i = 0; i < segments; i++) {
            const j = (i + 1) % segments;
            m.poly([hi[i], hi[j], ih[j], ih[i]]); // rim
            m.poly([il[j], il[i], ih[i], ih[j]]); // inner wall, normal inward
        }
        m.poly(il); // inner floor, facing up
    } else if (opts.top !== false) {
        m.poly(hi);
    }
    return m.build("cylinder");
}
