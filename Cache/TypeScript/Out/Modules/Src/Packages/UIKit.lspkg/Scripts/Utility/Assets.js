"use strict";
// If Asset is used in multiple files, it should be exported here to avoid duplicate imports
Object.defineProperty(exports, "__esModule", { value: true });
exports.CHECK_TOGGLED_TEXTURE_ASSET = exports.CHECK_HOVERED_TEXTURE_ASSET = exports.CHECK_DEFAULT_TEXTURE_ASSET = exports.UNIT_PLANE_MESH_ASSET = exports.IMAGE_MATERIAL_ASSET = void 0;
// Materials
exports.IMAGE_MATERIAL_ASSET = requireAsset("../../Materials/Image.mat");
// Meshes
exports.UNIT_PLANE_MESH_ASSET = requireAsset("../../Meshes/Unit Plane.mesh");
// Textures
exports.CHECK_DEFAULT_TEXTURE_ASSET = requireAsset("../../Textures/check_default.png");
exports.CHECK_HOVERED_TEXTURE_ASSET = requireAsset("../../Textures/check_hovered.png");
exports.CHECK_TOGGLED_TEXTURE_ASSET = requireAsset("../../Textures/check_toggledHovered.png");
//# sourceMappingURL=Assets.js.map