/**
 * RingMesh.ts — shared torus builder for the station ring, the placement ghost and the lock ripple.
 * Torus is flat in local XZ (axis +Y). texture0.x = angle around the ring, going +X -> +Z -> -X -> -Z
 * (clockwise seen from above); the StationRing shader starts its arc at 12 o'clock (-Z, u = 0.75).
 * Must not: hold state or touch the scene.
 */
const MAJOR_SEGMENTS = 64;
const MINOR_SEGMENTS = 12;

export function buildTorusMesh(majorR: number, minorR: number): RenderMesh {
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
                cu * a, minorR * sv, su * a,           // position (flat in XZ, axis +Y)
                cu * cv, sv, su * cv,                  // normal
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
        print("RingMesh: torus MeshBuilder data invalid");
    }
    return builder.getMesh();
}
