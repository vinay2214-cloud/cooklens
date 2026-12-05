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
exports.LoadingBar = void 0;
var __selfType = requireType("./LoadingBar");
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
const Event_1 = require("InteractionKit.lspkg/Utils/Event");
const mathUtils_1 = require("InteractionKit.lspkg/Utils/mathUtils");
const ReplayEvent_1 = require("InteractionKit.lspkg/Utils/ReplayEvent");
const Channels = require("Motion.lspkg/Channels");
const SpecIntents_1 = require("../../../Motion/SpecIntents");
const LoadingBarParameters_1 = require("../../../Themes/System-3.0/Styles/LoadingBarParameters");
const ThemeService_1 = require("../../../Themes/ThemeService");
const LoadingBarVisual_1 = require("../../../Visuals/LoadingBar/LoadingBarVisual");
const UIKitBrands_1 = require("../../Layout2D/UIKitBrands");
// Side-effect import — register UIKit Layout2D handlers. LoadingBar
// doesn't extend Element, so it needs its own bootstrap reference.
require("../../../UIKitBootstrap");
/**
 * Diagnostic switch. A blank bar has several possible causes that are
 * indistinguishable by eye, so this logs which layer is alive: the script
 * running at all, the material cloning, the sweep actually being built, the
 * uniforms animating, and the visual staying enabled. NB while on, every bar
 * binds a per-frame UpdateEvent — it suspends the zero-cost-at-rest rule.
 */
const DEBUG_LOADING_BAR = false;
/**
 * An indeterminate/determinate loading bar (spec "Loading Phase Animation").
 *
 * A standalone attachable primitive: size it to a host edge (a list row's
 * separator line, a pill's bottom edge) and it sweeps a lit band along its
 * width. Two visual variants:
 * - **Line** — a thin streak; the bar quad IS the line (list-row demo).
 * - **Comet** — an iridescent head with a trailing falloff whose glow
 *   bleeds upward into the host body (pill demo).
 *
 * Two modes:
 * - **Indeterminate** — {@link start}: the band sweeps left→right forever,
 *   driven by the `loader.sweep` Motion intent (one looping phase tween →
 *   one shader uniform; per-frame cost is a single uniform write).
 * - **Determinate** — set {@link progress} (0..1): a solid fill eases
 *   toward the value (`loader.fill`). Reaching 1 finishes: the bar fades
 *   out and {@link onCompleted} fires. Setting progress leaves
 *   indeterminate mode; {@link start} returns to it.
 *
 * Stopped/at rest the visual is disabled and no tweens are live — a
 * resting LoadingBar costs nothing.
 */
let LoadingBar = (() => {
    let _classDecorators = [component];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = BaseScriptComponent;
    var LoadingBar = _classThis = class extends _classSuper {
        constructor() {
            super();
            /**
             * Type brand consumed by the Layout2D `ElementHandler` finder.
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.Element;
            this._size = this._size;
            this._variant = this._variant;
            this._autoStart = this._autoStart;
            this._themeOverride = this._themeOverride;
            this._visual = null;
            this.visualObject = null;
            this._initialized = false;
            this._running = false;
            this._hiding = false;
            this._progress = null;
            this._renderOrder = 0;
            // Live motion (held so stop() releases everything — zero cost at rest).
            /** The sweep's looping drivers (head, tail, opacity) — killed as a set. */
            this._sweep = null;
            this._fill = null;
            this._fade = null;
            this.onSizeChangedEvent = new Event_1.default();
            this.onInitializedEvent = new ReplayEvent_1.default();
            /**
             * Invoked when {@link progress} changes (determinate mode only).
             */
            this.onProgressChangedEvent = new Event_1.default();
            /**
             * Invoked when determinate progress reached 1 (the finish fade then
             * hides the bar).
             */
            this.onCompletedEvent = new Event_1.default();
            this.debugElapsed = 0;
            this.debugTick = () => {
                this.debugElapsed += getDeltaTime();
                if (this.debugElapsed < 1) {
                    return;
                }
                this.debugElapsed = 0;
                const visual = this._visual;
                const pass = visual !== null && visual.material !== null ? visual.material.mainPass : null;
                const visualEnabled = this.visualObject !== null && !isNull(this.visualObject) ? this.visualObject.enabled : "no-object";
                print(`LoadingBar[${this.sceneObject.name}] running=${this._running} sweep=${this._sweep !== null} ` +
                    `visual=${visual !== null} material=${pass !== null} visualEnabled=${visualEnabled} ` +
                    `size=${this._size.x}x${this._size.y} ` +
                    (pass !== null
                        ? `head=${pass.headPos.toFixed(3)} lag=${pass.lagSpan.toFixed(3)} ` +
                            `opacity=${pass.barOpacity.toFixed(3)} solid=${pass.solid}`
                        : "(no material — the .mat never resolved)"));
            };
            this.onStart = () => {
                if (!this._initialized) {
                    this.initialize();
                }
            };
            this.onDestroy = () => {
                this.release();
            };
            this.onEnabled = () => {
                this.refreshVisibility();
            };
            this.onDisabled = () => {
                if (this._initialized && this.visualObject !== null && !isNull(this.visualObject)) {
                    this.visualObject.enabled = false;
                }
            };
        }
        __initialize() {
            super.__initialize();
            /**
             * Type brand consumed by the Layout2D `ElementHandler` finder.
             */
            this.__uikitBrand = UIKitBrands_1.UIKitBrands.Element;
            this._size = this._size;
            this._variant = this._variant;
            this._autoStart = this._autoStart;
            this._themeOverride = this._themeOverride;
            this._visual = null;
            this.visualObject = null;
            this._initialized = false;
            this._running = false;
            this._hiding = false;
            this._progress = null;
            this._renderOrder = 0;
            // Live motion (held so stop() releases everything — zero cost at rest).
            /** The sweep's looping drivers (head, tail, opacity) — killed as a set. */
            this._sweep = null;
            this._fill = null;
            this._fade = null;
            this.onSizeChangedEvent = new Event_1.default();
            this.onInitializedEvent = new ReplayEvent_1.default();
            /**
             * Invoked when {@link progress} changes (determinate mode only).
             */
            this.onProgressChangedEvent = new Event_1.default();
            /**
             * Invoked when determinate progress reached 1 (the finish fade then
             * hides the bar).
             */
            this.onCompletedEvent = new Event_1.default();
            this.debugElapsed = 0;
            this.debugTick = () => {
                this.debugElapsed += getDeltaTime();
                if (this.debugElapsed < 1) {
                    return;
                }
                this.debugElapsed = 0;
                const visual = this._visual;
                const pass = visual !== null && visual.material !== null ? visual.material.mainPass : null;
                const visualEnabled = this.visualObject !== null && !isNull(this.visualObject) ? this.visualObject.enabled : "no-object";
                print(`LoadingBar[${this.sceneObject.name}] running=${this._running} sweep=${this._sweep !== null} ` +
                    `visual=${visual !== null} material=${pass !== null} visualEnabled=${visualEnabled} ` +
                    `size=${this._size.x}x${this._size.y} ` +
                    (pass !== null
                        ? `head=${pass.headPos.toFixed(3)} lag=${pass.lagSpan.toFixed(3)} ` +
                            `opacity=${pass.barOpacity.toFixed(3)} solid=${pass.solid}`
                        : "(no material — the .mat never resolved)"));
            };
            this.onStart = () => {
                if (!this._initialized) {
                    this.initialize();
                }
            };
            this.onDestroy = () => {
                this.release();
            };
            this.onEnabled = () => {
                this.refreshVisibility();
            };
            this.onDisabled = () => {
                if (this._initialized && this.visualObject !== null && !isNull(this.visualObject)) {
                    this.visualObject.enabled = false;
                }
            };
        }
        get onProgressChanged() {
            return (this._onProgressChanged ??= this.onProgressChangedEvent.publicApi());
        }
        get onCompleted() {
            return (this._onCompleted ??= this.onCompletedEvent.publicApi());
        }
        get onSizeChanged() {
            return (this._onSizeChanged ??= this.onSizeChangedEvent.publicApi());
        }
        get onInitialized() {
            return (this._onInitialized ??= this.onInitializedEvent.publicApi());
        }
        get initialized() {
            return this._initialized;
        }
        /**
         * True while the indeterminate sweep is running.
         */
        get running() {
            return this._running;
        }
        /**
         * Determinate progress in 0..1, or `null` while indeterminate/stopped.
         * Setting a value switches to determinate mode; the displayed fill eases
         * toward it (`loader.fill` recipe smoothing). Reaching 1 plays the finish
         * fade and fires {@link onCompleted}. Setting `null` returns to the
         * indeterminate sweep (same contract as Spinner.progress).
         */
        get progress() {
            return this._progress;
        }
        set progress(value) {
            if (value === undefined) {
                return;
            }
            if (value === null) {
                this.start();
                return;
            }
            value = (0, mathUtils_1.clamp)(value, 0, 1);
            const changed = value !== this._progress;
            const entering = this._progress === null;
            this._progress = value;
            this.killSweep();
            // A finish/stop fade may still be driving opacity down — left alive it
            // would keep overwriting the fresh fill's opacity toward 0 (an active,
            // invisible bar).
            this.killFade();
            this._running = false;
            if (this._initialized && this._visual !== null) {
                const material = this._visual.material;
                if (entering) {
                    // Determinate is the same lit span with its trail pinned at the left
                    // edge (the shader does that from `solid`), so only the head moves;
                    // a fresh entry fills up from empty.
                    this._visual.solid = true;
                    this._visual.setSpan(0, 0);
                    this._visual.opacity = 1;
                }
                if (material !== null) {
                    this._fill?.kill();
                    this._fill = SpecIntents_1.Intents.loaderFill({
                        target: material,
                        channel: Channels.shaderFloat(material, "headPos"),
                        to: value,
                        onComplete: () => {
                            if (this._progress !== null && this._progress >= 1) {
                                this.finishProgress();
                            }
                        }
                    });
                }
                this.refreshVisibility();
            }
            if (changed) {
                this.onProgressChangedEvent.invoke(value);
            }
        }
        /**
         * Enter (or resume) indeterminate mode: the streak sweeps — stretching on
         * the way in, squashing as it lands — until {@link stop} is called or
         * {@link progress} is set. The sweep owns the bar's opacity while it runs
         * (per-cycle entry rise, exit fade and dark rest), so there is no separate
         * show fade to fight it.
         */
        start() {
            this._progress = null;
            this._running = true;
            if (!this._initialized || this._visual === null) {
                return;
            }
            this._visual.solid = false;
            this.killFill();
            this.killFade();
            const material = this._visual.material;
            if (this._sweep === null && material !== null) {
                this._sweep = SpecIntents_1.Intents.loaderSweep({
                    target: material,
                    head: Channels.shaderFloat(material, "headPos"),
                    lag: Channels.shaderFloat(material, "lagSpan"),
                    alpha: this._visual
                });
            }
            else if (material === null) {
                // Silent-failure guard: without a material there is nothing to drive,
                // and the bar would sit invisible with no clue why.
                print(`LoadingBar[${this.sceneObject.name}]: no material — Materials/LoadingBar.mat did not resolve`);
            }
            this.refreshVisibility();
            if (DEBUG_LOADING_BAR) {
                print(`LoadingBar[${this.sceneObject.name}] start: sweep=${this._sweep !== null} enabled=${this.enabled}`);
            }
        }
        /**
         * Stop the bar (leaves determinate mode too): kills the sweep, hides the
         * visual and releases every tween — a stopped bar costs nothing. The
         * indeterminate sweep already fades itself out at the end of each cycle,
         * so stopping mid-sweep cuts rather than adding a second fade on top of
         * the one the choreography owns.
         */
        stop() {
            this._progress = null;
            if (!this._initialized) {
                this._running = false;
                // An explicit pre-initialize call wins over the autoStart input.
                this._autoStart = false;
                return;
            }
            const wasFilling = this._fill !== null;
            this._running = false;
            this.killSweep();
            this.killFill();
            if (wasFilling) {
                // A determinate bar has no self-fade — give it one on the way out.
                this.fade(false);
                return;
            }
            if (this._visual !== null) {
                this._visual.opacity = 0;
            }
            this.refreshVisibility();
        }
        /**
         * Bar variant: "Line" (thin streak) or "Comet" (glowing head + bleed).
         */
        get variant() {
            return this._variant;
        }
        set variant(value) {
            if (value === undefined || value === this._variant) {
                return;
            }
            this._variant = value;
            if (this._initialized) {
                // Variants differ only in look (colors, glow envelope, head bloom), so
                // a running sweep keeps its timeline — no rebuild, no phase reset.
                this.applyVariant();
            }
        }
        /**
         * Render order forwarded to the visual's mesh.
         */
        get renderOrder() {
            return this._renderOrder;
        }
        set renderOrder(value) {
            if (value === undefined || value === this._renderOrder) {
                return;
            }
            this._renderOrder = value;
            if (this._initialized && this._visual !== null) {
                this._visual.renderOrder = value;
            }
        }
        get width() {
            return this._size.x;
        }
        set width(value) {
            this.size = new vec3(value, this._size.y, this._size.z);
        }
        get height() {
            return this._size.y;
        }
        set height(value) {
            this.size = new vec3(this._size.x, value, this._size.z);
        }
        get depth() {
            return this._size.z;
        }
        set depth(value) {
            this.size = new vec3(this._size.x, this._size.y, value);
        }
        get layoutSize() {
            return this._size;
        }
        get size() {
            return this._size;
        }
        set size(size) {
            if (size === undefined) {
                return;
            }
            if (this._size.x === size.x && this._size.y === size.y && this._size.z === size.z) {
                return;
            }
            this._size = size;
            if (this._initialized && this._visual !== null) {
                this._visual.size = new vec2(this._size.x, this._size.y);
                this.onSizeChangedEvent.invoke(this._size);
            }
        }
        onAwake() {
            this.createEvent("OnStartEvent").bind(this.onStart);
            this.createEvent("OnDestroyEvent").bind(this.onDestroy);
            this.createEvent("OnEnableEvent").bind(this.onEnabled);
            this.createEvent("OnDisableEvent").bind(this.onDisabled);
            if (DEBUG_LOADING_BAR) {
                print(`LoadingBar[${this.sceneObject.name}] onAwake`);
                this.createEvent("UpdateEvent").bind(this.debugTick);
            }
        }
        resolveTheme() {
            const mgr = ThemeService_1.ThemeService.getInstance();
            const override = this._themeOverride === "Default" ? "Inherited" : this._themeOverride;
            if (override !== "Inherited") {
                return mgr.getTheme(override) ?? mgr.currentTheme;
            }
            return mgr.currentTheme;
        }
        get themeData() {
            const data = this.resolveTheme()?.componentData?.["LoadingBar"];
            return { ...LoadingBarParameters_1.LoadingBarComponentData, ...data };
        }
        initialize() {
            if (this._initialized) {
                return;
            }
            this.visualObject = global.scene.createSceneObject("LoadingBarVisual");
            this.visualObject.setParent(this.sceneObject);
            // createSceneObject does NOT inherit the render layer on setParent —
            // copy it explicitly so the bar renders wherever its host renders.
            this.visualObject.layer = this.sceneObject.layer;
            this._visual = this.visualObject.createComponent(LoadingBarVisual_1.LoadingBarVisual.getTypeName());
            this._visual.size = new vec2(this._size.x, this._size.y);
            this._visual.renderOrder = this._renderOrder;
            this.applyVariant();
            // Initialize the visual NOW (idempotent; its OnStartEvent may not have
            // fired yet) — start()/progress attach Motion channels to the cloned
            // material, so it must exist before they run. Without this, an
            // editor-added bar starts before the visual's own lifecycle and the
            // sweep is silently never created (an empty span renders nothing).
            this._visual.initialize();
            if (this._autoStart && this._progress === null) {
                this._running = true;
            }
            if (this._running) {
                // The sweep's own entry rise takes it up from nothing.
                this._visual.opacity = 0;
            }
            this._initialized = true;
            if (this._progress !== null) {
                const restored = this._progress;
                this._progress = null;
                this.progress = restored;
            }
            else if (this._running) {
                this._running = false;
                this.start();
            }
            this.refreshVisibility();
            this.onInitializedEvent.invoke();
        }
        applyVariant() {
            if (this._visual === null) {
                return;
            }
            const data = this.themeData;
            const comet = this._variant === "Comet";
            this._visual.colorHead = comet ? data.cometColorHead : data.lineColorHead;
            this._visual.colorTail = comet ? data.cometColorTail : data.lineColorTail;
            this._visual.glowShape = comet ? data.cometGlowShape : data.lineGlowShape;
            this._visual.headSoftness = comet ? data.cometHeadSoftness : data.lineHeadSoftness;
        }
        /**
         * Show/hide fade for the DETERMINATE path only — the indeterminate sweep
         * fades itself per cycle and owns the alpha channel while it runs, so the
         * two must never be live at once (they would fight over the same claim).
         */
        fade(show) {
            if (this._visual === null) {
                return;
            }
            this._hiding = !show;
            if (this._fade === null) {
                this._fade = SpecIntents_1.Intents.panelFade({
                    alpha: this._visual,
                    onComplete: (forward) => {
                        if (!forward) {
                            this._hiding = false;
                            this.killFill();
                            this.refreshVisibility();
                        }
                    }
                });
                // panelFade plays forward on creation; a hide-first call reverses
                // below — from the END, not from 0, or the reverse would complete on
                // the spot and the bar would vanish instead of fading out.
                if (show) {
                    return;
                }
                this._fade.scrub(1);
            }
            this._fade.play(show);
        }
        killFade() {
            if (this._fade !== null) {
                this._fade.kill();
                this._fade = null;
                this._hiding = false;
            }
        }
        finishProgress() {
            this._progress = null;
            this.killFill();
            this.fade(false);
            this.onCompletedEvent.invoke();
        }
        killSweep() {
            if (this._sweep !== null) {
                for (const driver of this._sweep) {
                    driver.kill();
                }
                this._sweep = null;
            }
        }
        killFill() {
            if (this._fill !== null) {
                this._fill.kill();
                this._fill = null;
            }
        }
        refreshVisibility() {
            if (!this._initialized || this.visualObject === null || isNull(this.visualObject)) {
                return;
            }
            const showing = this._running || this._progress !== null || this._hiding;
            this.visualObject.enabled = showing && this.enabled;
        }
        release() {
            this.killSweep();
            this.killFill();
            if (this._fade !== null) {
                this._fade.kill();
                this._fade = null;
            }
            this._visual = null;
            if (this.visualObject !== null && !isNull(this.visualObject)) {
                this.visualObject.destroy();
            }
            this.visualObject = null;
        }
    };
    __setFunctionName(_classThis, "LoadingBar");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        LoadingBar = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return LoadingBar = _classThis;
})();
exports.LoadingBar = LoadingBar;
//# sourceMappingURL=LoadingBar.js.map