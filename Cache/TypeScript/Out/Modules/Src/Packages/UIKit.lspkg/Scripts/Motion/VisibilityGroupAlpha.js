"use strict";
/**
 * Routes Motion's alpha channel through VisibilityGroup: Motion owns time,
 * the group owns the write.
 *
 * Provider policy — compose, never fight. A SceneObject target covered by a
 * group resolves to a subtree opacity SCALE on that group
 * (setOpacityScale), which multiplies with the group's own fades instead of
 * overwriting them. Driving a group's whole fade (group.opacity) is an owner
 * decision: pass the group itself as the alpha target — it satisfies the
 * opacity-writer shape directly and needs no provider.
 *
 * Non-SceneObject targets (plain opacity writers, Elements' own paths) fall
 * through untouched.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerVisibilityGroupAlpha = registerVisibilityGroupAlpha;
const Channels_1 = require("Motion.lspkg/Channels");
const VisibilityGroup_1 = require("../Utility/VisibilityGroup");
/** Composes a per-subtree fade with the covering group's own fades. */
class GroupScaleWriter {
    constructor(group, node) {
        this.group = group;
        this.node = node;
    }
    get opacity() {
        return this.group.getOpacityScale(this.node);
    }
    set opacity(value) {
        this.group.setOpacityScale(this.node, value);
    }
}
let registered = false;
function registerVisibilityGroupAlpha() {
    if (registered) {
        return;
    }
    registered = true;
    (0, Channels_1.registerAlphaWriterProvider)((target) => {
        // Duck-typed SceneObject check (engine classes are not runtime globals).
        // `== null` catches undefined too — `typeof (undefined).x` throws.
        const node = target;
        if (node == null || typeof node.getParent !== "function" || typeof node.getChildrenCount !== "function") {
            return null;
        }
        const group = VisibilityGroup_1.VisibilityGroup.groupFor(node);
        if (group === null) {
            return null;
        }
        return new GroupScaleWriter(group, node);
    });
}
//# sourceMappingURL=VisibilityGroupAlpha.js.map