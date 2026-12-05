"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createInteractionRuntime = createInteractionRuntime;
exports.interactionRuntime = interactionRuntime;
const NativeLogger_1 = require("../../Utils/NativeLogger");
const TAG = "InteractionRuntime";
/**
 * Sole owner of the `SpecsInteractionModule` require: no other file in SIK requires the module.
 * All access flows through this selector, so platform classification, availability handling, and
 * the failure message live in exactly one place.
 *
 * The runtime profile is selected once. Changing module availability while a Lens is running does
 * not switch implementations. Acquisition is lazy, so importing this file does not create a module
 * session or touch platform state. Lens Studio Preview selects the legacy Physics path without
 * acquiring the module so authored and simulated hands retain the established SIK interaction
 * behavior.
 */
class InteractionRuntime {
    constructor(acquire = () => 
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- Lens Studio modules have no import-syntax form
    require("LensStudio:SpecsInteractionModule"), platform = global.deviceInfoSystem, log = new NativeLogger_1.default(TAG)) {
        this.acquire = acquire;
        this.platform = platform;
        this.log = log;
        this.module = null;
        this.runtimeProfile = null;
    }
    /**
     * Selects and returns the immutable interaction profile for this Lens.
     *
     * Lens Studio Preview uses the legacy Physics implementation so authored and simulated hands
     * have the same interaction providers as the established SIK runtime.
     */
    getRuntimeProfile() {
        if (this.runtimeProfile !== null) {
            return this.runtimeProfile;
        }
        let selected;
        if (this.platform.isEditor()) {
            selected = { kind: "legacy" };
        }
        else {
            const module = this.loadModule();
            selected = this.readModuleEnabled(module) ? { kind: "specs", module } : { kind: "legacy" };
        }
        this.runtimeProfile = Object.freeze(selected);
        this.log.i(this.describe(this.runtimeProfile));
        return this.runtimeProfile;
    }
    /**
     * Acquires SpecsInteractionModule for profile selection. The legacy implementation still
     * requires the availability API on Spectacles so it can sample the disabled state.
     * Acquisition failures are not cached, so a later profile-selection call can retry.
     */
    loadModule() {
        if (this.module === null) {
            try {
                this.module = this.acquire();
            }
            catch (error) {
                throw new Error("[SIK] SpecsInteractionModule is unavailable. This version of Spectacles Interaction Kit " +
                    "requires the module to select interaction behavior on Spectacles. " +
                    `Use a supported Lens Studio and device build. Original error: ${error}`);
            }
        }
        return this.module;
    }
    /**
     * Samples module enablement through {@link SpecsInteractionModuleRuntimeGate}, which is untyped
     * in the declarations SIK compiles against. Validating the method before calling keeps an
     * unsupported runtime build an explicit failure instead of an opaque not-a-function exception,
     * and calling through `runtimeModule` preserves the native `this`.
     */
    readModuleEnabled(module) {
        const runtimeModule = module;
        if (typeof runtimeModule.isEnabled !== "function") {
            throw new Error("[SIK] This device build does not provide SpecsInteractionModule.isEnabled(). This version " +
                "of Spectacles Interaction Kit requires it to select interaction behavior on Spectacles. " +
                "Use a supported Lens Studio and device build.");
        }
        return runtimeModule.isEnabled();
    }
    describe(profile) {
        switch (profile.kind) {
            case "specs":
                return "Interaction runtime selected: SpecsInteractionModule.";
            case "preview":
                return "Interaction runtime selected: Preview mouse with SpecsInteractionModule queries.";
            case "legacy":
                return "Interaction runtime selected: legacy Physics.";
        }
    }
}
/** @internal Creates an isolated selector with explicit runtime dependencies. */
function createInteractionRuntime(acquire, platform, log) {
    return new InteractionRuntime(acquire, platform, log);
}
let _instance = null;
/** @internal Shared instance accessor; the instance is created lazily on first use. */
function interactionRuntime() {
    if (_instance === null) {
        _instance = new InteractionRuntime();
    }
    return _instance;
}
//# sourceMappingURL=InteractionRuntime.js.map