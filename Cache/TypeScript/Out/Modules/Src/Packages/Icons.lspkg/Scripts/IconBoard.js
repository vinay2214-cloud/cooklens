"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IconBoard = void 0;
var __selfType = requireType("./IconBoard");
function component(target) {
    target.getTypeName = function () { return __selfType; };
    if (target.prototype.hasOwnProperty("getTypeName"))
        return;
    Object.defineProperty(target.prototype, "getTypeName", {
        value: function () { return __selfType; },
        configurable: true,
        writable: true
    });
}
/**
 * IconBoard
 *
 * Lays the whole icon library out as a flat board in world space, one panel per
 * source directory — the same reading order as the Figma reference sheet.
 *
 * Icons are drawn from ONE atlas texture (IconAtlas/icon-atlas.png) using the
 * generated frame table in ./IconFrames, so the board needs no per-icon asset
 * references and picks up daily Figma syncs automatically: the CI job repacks
 * the atlas and regenerates IconFrames.ts whenever the icon set changes, and
 * this component just renders whatever they describe. All icon quads share a
 * single runtime-built mesh — one draw call instead of one per icon.
 *
 * Two nested grids:
 *   - "Grid Per Group"  — icons inside one directory panel (Figma: 10 columns)
 *   - "Grid Overall"    — the panels themselves (Figma: 2 columns)
 *
 * Everything is built at runtime under a single child object, so nothing is
 * baked into Scene.scene. Refresh the Preview to pick up input changes.
 */
const IconFrames_1 = require("./IconFrames");
// Text.size is expressed in the same units as the layout rect: size 48 renders a
// 4.5 cm tall line box at scale 1, so one size unit ≈ 0.09375 cm.
const TEXT_UNIT = 0.09375;
// Small Text.size values rasterise poorly, so every label is rendered at this
// size and then scaled on its transform down to the height the inputs ask for.
const BASE_TEXT_SIZE = 48;
const BASE_LINE_HEIGHT = BASE_TEXT_SIZE * TEXT_UNIT;
// Small Z separations so panels never z-fight with the icons sitting on them.
const Z_PANEL = 0.0;
const Z_ICON = 0.1;
const Z_LABEL = 0.2;
// Inset each frame's UVs by half a texel so linear filtering never bleeds a
// neighbouring atlas cell into an icon's edge.
const UV_INSET_U = 0.5 / (IconFrames_1.ATLAS_COLUMNS * IconFrames_1.ATLAS_CELL_PIXELS);
const UV_INSET_V = 0.5 / (IconFrames_1.ATLAS_ROWS * IconFrames_1.ATLAS_CELL_PIXELS);
let IconBoard = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var IconBoard = _classThis = class extends _classSuper {
        constructor() {
            super();
            // ---------------------------------------------------------------- Scale ---
            this.overallScale = this.overallScale;
            this.iconScale = this.iconScale;
            // ---------------------------------------------------------------- Grids ---
            this.iconColumns = this.iconColumns;
            this.groupColumns = this.groupColumns;
            // --------------------------------------------------------------- Layout ---
            this.cellSize = this.cellSize;
            this.groupGap = this.groupGap;
            this.panelPadding = this.panelPadding;
            this.titleTextHeight = this.titleTextHeight;
            this.nameTextHeight = this.nameTextHeight;
            this.showIconNames = this.showIconNames;
            this.showPanels = this.showPanels;
            // ------------------------------------------------------------ Materials ---
            this.iconMaterial = this.iconMaterial;
            this.panelMaterial = this.panelMaterial;
            // ---------------------------------------------------------------- Atlas ---
            this.atlas = this.atlas;
            this.board = null;
            this.panelMat = null;
        }
        __initialize() {
            super.__initialize();
            // ---------------------------------------------------------------- Scale ---
            this.overallScale = this.overallScale;
            this.iconScale = this.iconScale;
            // ---------------------------------------------------------------- Grids ---
            this.iconColumns = this.iconColumns;
            this.groupColumns = this.groupColumns;
            // --------------------------------------------------------------- Layout ---
            this.cellSize = this.cellSize;
            this.groupGap = this.groupGap;
            this.panelPadding = this.panelPadding;
            this.titleTextHeight = this.titleTextHeight;
            this.nameTextHeight = this.nameTextHeight;
            this.showIconNames = this.showIconNames;
            this.showPanels = this.showPanels;
            // ------------------------------------------------------------ Materials ---
            this.iconMaterial = this.iconMaterial;
            this.panelMaterial = this.panelMaterial;
            // ---------------------------------------------------------------- Atlas ---
            this.atlas = this.atlas;
            this.board = null;
            this.panelMat = null;
        }
        onAwake() {
            this.createEvent('OnStartEvent').bind(() => this.build());
        }
        /** Tears down any previous board and lays the whole library out again. */
        build() {
            if (!this.iconMaterial) {
                console.error('[IconBoard] Icon Material is not assigned — nothing to draw.');
                return;
            }
            if (isNull(this.atlas)) {
                console.error('[IconBoard] Atlas texture is not assigned — wire IconAtlas/icon-atlas.png.');
                return;
            }
            if (this.board) {
                this.board.destroy();
                this.board = null;
            }
            const groups = IconFrames_1.GROUPS.filter((g) => g.icons.length > 0);
            if (groups.length === 0) {
                console.warn('[IconBoard] Generated IconFrames module lists no icons.');
                return;
            }
            this.board = global.scene.createSceneObject('Board');
            this.board.setParent(this.sceneObject);
            const s = Math.max(0.0001, this.overallScale);
            this.board.getTransform().setLocalScale(new vec3(s, s, s));
            const cols = Math.max(1, Math.floor(this.iconColumns));
            const groupCols = Math.max(1, Math.floor(this.groupColumns));
            const cell = Math.max(0.01, this.cellSize);
            const pad = Math.max(0, this.panelPadding);
            const gap = Math.max(0, this.groupGap);
            // A title block is one text line plus a little breathing room underneath.
            const titleHeight = Math.max(0.1, this.titleTextHeight) + cell * 0.4;
            // Every panel is the full grid width so columns line up across the board.
            const panelWidth = cols * cell + pad * 2;
            const groupRows = groups.map((g) => Math.ceil(g.icons.length / cols));
            const groupHeights = groupRows.map((rows) => titleHeight + rows * cell + pad * 2);
            // Each board row is as tall as its tallest panel.
            const boardRows = Math.ceil(groups.length / groupCols);
            const rowHeights = [];
            for (let r = 0; r < boardRows; r++) {
                let h = 0;
                for (let c = 0; c < groupCols; c++) {
                    const i = r * groupCols + c;
                    if (i < groups.length) {
                        h = Math.max(h, groupHeights[i]);
                    }
                }
                rowHeights.push(h);
            }
            const columnPitch = panelWidth + gap;
            const totalWidth = groupCols * columnPitch - gap;
            let totalHeight = -gap;
            for (let r = 0; r < boardRows; r++) {
                totalHeight += rowHeights[r] + gap;
            }
            // Centre the board on this object rather than growing off to one side.
            const originX = -totalWidth / 2;
            let cursorY = totalHeight / 2;
            // One shared mesh for every icon quad on the board.
            const builder = new MeshBuilder([
                { name: 'position', components: 3 },
                { name: 'texture0', components: 2 },
            ]);
            builder.topology = MeshTopology.Triangles;
            builder.indexType = MeshIndexType.UInt16;
            // Every panel looks alike, so they all share one prepared clone.
            this.panelMat = this.showPanels ? this.preparePanelMaterial() : null;
            for (let r = 0; r < boardRows; r++) {
                for (let c = 0; c < groupCols; c++) {
                    const i = r * groupCols + c;
                    if (i >= groups.length) {
                        continue;
                    }
                    this.buildGroup(groups[i], frameOffsetOf(groups, i), builder, originX + c * columnPitch, cursorY, cols, cell, pad, panelWidth, titleHeight);
                }
                cursorY -= rowHeights[r] + gap;
            }
            const iconsObj = global.scene.createSceneObject('Icons');
            iconsObj.setParent(this.board);
            const visual = iconsObj.createComponent('Component.RenderMeshVisual');
            // "Icon Mat" ships with a texture already in baseTex so the asset pipeline
            // never sees an empty slot; pointing the clone at the atlas replaces it
            // before anything is drawn, so whatever it shipped with never reaches the
            // screen — there is nothing to clear on the asset itself.
            const material = this.iconMaterial.clone();
            material.mainPass.baseTex = this.atlas;
            material.mainPass.twoSided = true;
            visual.addMaterial(material);
            if (builder.isValid()) {
                builder.updateMesh();
                visual.mesh = builder.getMesh();
            }
            else {
                console.error('[IconBoard] Icon mesh failed to validate — board not drawn.');
                return;
            }
            const total = groups.reduce((sum, g) => sum + g.icons.length, 0);
            console.log(`[IconBoard] ${total} icons across ${groups.length} groups — ` +
                `${totalWidth.toFixed(1)}×${totalHeight.toFixed(1)} cm at scale ${s}.`);
        }
        /**
         * Clones "Panel Mat" and neutralises its base texture, so panels render as a
         * flat baseColor instead of showing whatever texture the asset ships with.
         *
         * The material has a texture wired into baseTex with ENABLE_BASE_TEX left on,
         * because the asset pipeline rejects an empty texture slot. A Lens script can
         * set uniforms but cannot clear a shader define, so that sample cannot be
         * switched off from here — feeding it a 1x1 opaque white pixel is equivalent:
         * white multiplies out and leaves baseColor untouched, exactly as if the
         * "Base Texture" checkbox were unticked.
         */
        preparePanelMaterial() {
            if (!this.panelMaterial) {
                return null;
            }
            const mat = this.panelMaterial.clone();
            mat.mainPass.baseTex = whitePixelTexture();
            return mat;
        }
        /**
         * Builds one directory panel: title, backdrop, icon quads (appended to the
         * shared mesh) and name labels. (gx, gy) is the panel's top-left corner in
         * board space; the grid fills left-to-right, top-to-bottom.
         */
        buildGroup(group, frameOffset, builder, gx, gy, cols, cell, pad, panelWidth, titleHeight) {
            const groupObj = global.scene.createSceneObject(group.label);
            groupObj.setParent(this.board);
            const rows = Math.ceil(group.icons.length / cols);
            const panelHeight = rows * cell + pad * 2;
            const centreX = gx + panelWidth / 2;
            this.makeLabel(groupObj, `${group.label}  (${group.icons.length})`, new vec3(centreX, gy - titleHeight / 2, Z_LABEL), this.titleTextHeight, panelWidth);
            if (this.panelMat) {
                const panel = global.scene.createSceneObject('Panel');
                panel.setParent(groupObj);
                const visual = panel.createComponent('Component.Image');
                visual.clearMaterials();
                visual.addMaterial(this.panelMat);
                panel.getTransform().setLocalPosition(new vec3(centreX, gy - titleHeight - panelHeight / 2, Z_PANEL));
                panel.getTransform().setLocalScale(new vec3(panelWidth, panelHeight, 1));
            }
            const iconSize = cell * 0.6 * Math.max(0.01, this.iconScale);
            const gridTop = gy - titleHeight - pad;
            for (let i = 0; i < group.icons.length; i++) {
                const col = i % cols;
                const row = Math.floor(i / cols);
                const cx = gx + pad + (col + 0.5) * cell;
                const cy = gridTop - (row + 0.5) * cell;
                // Nudge the glyph up when a caption sits under it.
                const iconY = this.showIconNames ? cy + cell * 0.13 : cy;
                this.appendIconQuad(builder, frameOffset + i, cx, iconY, iconSize);
                if (this.showIconNames) {
                    this.makeLabel(groupObj, group.icons[i], new vec3(cx, cy - cell * 0.3, Z_LABEL), this.nameTextHeight, cell * 0.94);
                }
            }
        }
        /**
         * Appends one icon quad to the shared mesh: centred at (cx, cy), `size` cm
         * square, UV-mapped to atlas frame `frame`. Frames are packed row-major with
         * row 0 at the TOP of the atlas image, while mesh UV v runs bottom-up, so
         * the v range is flipped.
         */
        appendIconQuad(builder, frame, cx, cy, size) {
            const col = frame % IconFrames_1.ATLAS_COLUMNS;
            const row = Math.floor(frame / IconFrames_1.ATLAS_COLUMNS);
            const u0 = col / IconFrames_1.ATLAS_COLUMNS + UV_INSET_U;
            const u1 = (col + 1) / IconFrames_1.ATLAS_COLUMNS - UV_INSET_U;
            const v1 = 1 - row / IconFrames_1.ATLAS_ROWS - UV_INSET_V; // top of the frame
            const v0 = 1 - (row + 1) / IconFrames_1.ATLAS_ROWS + UV_INSET_V; // bottom of the frame
            const h = size / 2;
            const base = builder.getVerticesCount();
            // bl, br, tr, tl — counter-clockwise seen from +Z (the camera side).
            builder.appendVerticesInterleaved([
                cx - h, cy - h, Z_ICON, u0, v0,
                cx + h, cy - h, Z_ICON, u1, v0,
                cx + h, cy + h, Z_ICON, u1, v1,
                cx - h, cy + h, Z_ICON, u0, v1,
            ]);
            builder.appendIndices([base, base + 1, base + 2, base + 2, base + 3, base]);
        }
        /**
         * Renders one line of text at `heightCm` tall, fitted inside `maxWidthCm`.
         *
         * The glyphs are always rasterised at BASE_TEXT_SIZE and shrunk on the
         * transform — setting a tiny Text.size directly renders nothing. Because
         * layoutRect is in the text's own local units, the width budget has to be
         * divided back out by that transform scale.
         */
        makeLabel(parent, value, position, heightCm, maxWidthCm) {
            const obj = global.scene.createSceneObject('Label');
            obj.setParent(parent);
            const text = obj.createComponent('Component.Text');
            text.text = value;
            text.size = BASE_TEXT_SIZE;
            text.depthTest = false;
            const scale = Math.max(0.001, heightCm) / BASE_LINE_HEIGHT;
            const halfWidth = maxWidthCm / scale / 2;
            text.layoutRect = Rect.create(-halfWidth, halfWidth, -BASE_LINE_HEIGHT / 2, BASE_LINE_HEIGHT / 2);
            text.horizontalOverflow = HorizontalOverflow.Shrink;
            obj.getTransform().setLocalPosition(position);
            obj.getTransform().setLocalScale(new vec3(scale, scale, 1));
        }
    };
    __setFunctionName(_classThis, "IconBoard");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        IconBoard = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return IconBoard = _classThis;
})();
exports.IconBoard = IconBoard;
/** A 1x1 opaque white texture — a base-texture sample that changes nothing. */
function whitePixelTexture() {
    const tex = ProceduralTextureProvider.createWithFormat(1, 1, TextureFormat.RGBA8Unorm);
    const control = tex.control;
    control.setPixels(0, 0, 1, 1, new Uint8Array([255, 255, 255, 255]));
    return tex;
}
/** Atlas frame index of the first icon in groups[i] (frames run contiguously). */
function frameOffsetOf(groups, index) {
    let offset = 0;
    for (let i = 0; i < index; i++) {
        offset += groups[i].icons.length;
    }
    return offset;
}
//# sourceMappingURL=IconBoard.js.map