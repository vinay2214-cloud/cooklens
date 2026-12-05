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
exports.ThemeService = void 0;
const Singleton_1 = require("InteractionKit.lspkg/Decorators/Singleton");
const System3_1 = require("./System-3.0/System3");
const Theme_1 = require("./Theme");
/**
 * Global registry and source of truth for active UI theme resolution.
 * ThemeManager can set the startup value, but all consumers read from here.
 */
let ThemeService = (() => {
    let _classDecorators = [Singleton_1.Singleton];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var ThemeService = _classThis = class {
        constructor() {
            this._currentTheme = System3_1.System3;
            this._themes = new Map();
            this.registerTheme(System3_1.System3);
        }
        get currentTheme() {
            return this._currentTheme;
        }
        /**
         * Sets the active theme used by runtime style lookups.
         * Note: This only affects visuals created after the theme is set.
         * Existing visuals are not dynamically updated. It is recommended
         * to only set the theme at startup.
         */
        setTheme(theme) {
            this._currentTheme = theme;
        }
        registerTheme(theme) {
            this._themes.set(theme.name, theme);
        }
        /**
         * Looks up a registered theme by name. Names are normalized first, so the
         * pre-rename "SnapOS3" and the retired System 2.0 names resolve to System 3.0.
         */
        getTheme(name) {
            return this._themes.get((0, Theme_1.normalizeThemeName)(name));
        }
    };
    __setFunctionName(_classThis, "ThemeService");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ThemeService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ThemeService = _classThis;
})();
exports.ThemeService = ThemeService;
//# sourceMappingURL=ThemeService.js.map