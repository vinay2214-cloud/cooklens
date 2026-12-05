"use strict";
/**
 * Registry of custom material fade handlers for VisibilityGroup.
 *
 * Built-in fading probes three conventional channels (an `opacity` float
 * param, a `baseColor` vec4's alpha, the engine `opacityFactor`) — but a
 * material only fades through a channel its shader actually consumes.
 * Materials that consume none of the three register a handler here: the
 * registry is consulted BEFORE built-in probing, so a handler can also
 * override a built-in channel that technically exists but does the wrong
 * thing for that material.
 *
 * Register at module scope so handlers exist before any group discovers:
 *
 * ```ts
 * registerMaterialFadeHandler(createUniformFadeHandler("tintAlpha"))
 * ```
 *
 * Groups created before a registration will not see it until their
 * `refresh()` (or `addSubtree`) runs. First-registered handler wins when
 * several match. `registerMaterialFadeHandler` returns an unregister
 * function (primarily for tests and hot-swapped content).
 *
 * Handlers run at discovery only (cold path); the returned state's
 * `apply`/`restore` run on the group's value-gated write path.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerMaterialFadeHandler = registerMaterialFadeHandler;
exports.probeCustomFade = probeCustomFade;
exports.createUniformFadeHandler = createUniformFadeHandler;
const handlers = [];
/**
 * Adds a handler to the registry. Returns an unregister function.
 */
function registerMaterialFadeHandler(handler) {
    handlers.push(handler);
    return () => {
        const index = handlers.indexOf(handler);
        if (index !== -1) {
            handlers.splice(index, 1);
        }
    };
}
/**
 * Consulted by VisibilityGroup at discovery, before built-in channel
 * probing. First-registered matching handler wins.
 */
function probeCustomFade(visual) {
    for (let i = 0; i < handlers.length; i++) {
        const state = handlers[i].probe(visual);
        if (state) {
            return state;
        }
    }
    return null;
}
/**
 * Factory for the common case: the material fades through a single float
 * uniform with a non-standard name. The handler matches any visual whose
 * main pass exposes `param` as a number, captures its authored value, and
 * multiplies it by the fade factor.
 */
function createUniformFadeHandler(param) {
    return {
        probe(visual) {
            const mainPass = visual.mainPass;
            if (!mainPass) {
                return null;
            }
            const passParams = mainPass;
            const initial = passParams[param];
            if (typeof initial !== "number") {
                return null;
            }
            return {
                apply(factor) {
                    passParams[param] = initial * factor;
                },
                restore() {
                    passParams[param] = initial;
                }
            };
        }
    };
}
//# sourceMappingURL=MaterialFadeHandlers.js.map