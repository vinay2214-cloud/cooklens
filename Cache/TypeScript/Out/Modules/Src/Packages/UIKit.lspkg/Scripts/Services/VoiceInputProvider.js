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
exports.VoiceInputProvider = void 0;
const Singleton_1 = require("InteractionKit.lspkg/Decorators/Singleton");
const NativeLogger_1 = require("InteractionKit.lspkg/Utils/NativeLogger");
const UIKitUtilities_1 = require("../Utility/UIKitUtilities");
const log = new NativeLogger_1.default("VoiceInputProvider");
/**
 * Extras key the speech backend reads secondary languages from, as a comma-separated
 * list. The engine folds the typed `secondaryLanguages` option into this same
 * key, so writing it directly is the equivalent path on
 * runtimes that predate the typed option.
 */
const SECONDARY_LANGUAGES_EXTRA_KEY = "secondary_languages";
/**
 * VoiceInputProvider wraps AsrModule, to convert voice into text.
 *
 * Every listening session tells ASR which languages to expect. The primary language
 * always comes from the device (`global.localizationSystem.getLanguage()`, read through
 * the guarded `getDeviceLanguage`) and falls back to `ASR_LANGUAGE_AUTO` only when the
 * device reports none or the localization system is unavailable; there is deliberately no
 * per-caller override. Callers configure the secondary languages speech may switch to —
 * e.g. the languages typical of a place the user is navigating to. A list passed to
 * `acquireListening()` wins over the provider-wide `defaultSecondaryLanguages`; see
 * `resolveVoiceInputLanguages`.
 *
 * Note: before secondary-language support, `language` was left at the module default
 * ("auto", detect the spoken language). Sending the device language instead follows the
 * ASR team's guidance to pass the user's locale as the primary language.
 */
let VoiceInputProvider = (() => {
    let _classDecorators = [Singleton_1.Singleton];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var VoiceInputProvider = _classThis = class {
        constructor() {
            // eslint-disable-next-line
            this.module = require("LensStudio:AsrModule");
            // Created through the public factory, then viewed through the compatible shape so every
            // member access below type-checks against both declaration sets (see the type's doc).
            this.options = AsrModule.AsrTranscriptionOptions.create();
            this.listening = false;
            this.activeListeningOwner = null;
            this.activeListeningCallbacks = null;
            this._defaultSecondaryLanguages = [];
            this.options.mode = AsrModule.AsrMode.HighAccuracy;
            // Opt into ASR API v2. `version` is documented `@defaultValue null`, so this tests the
            // VALUE, not merely the property's presence: `"version" in this.options` would pass on
            // a null version and then throw on `.major`. (Contrast `applyLanguages`, where `in` is
            // the right test precisely because an absent *property* is what it detects.)
            const version = this.options.version;
            if (version) {
                version.major = 2;
            }
            else {
                // Without this the opt-in would be skipped silently on every session.
                log.d(`ASR options expose no version object; using the default API version`);
            }
            this.options.onTranscriptionUpdateEvent.add((evt) => {
                const update = [evt.text, evt.isFinal];
                this.activeListeningCallbacks?.onListeningUpdate(update);
            });
            this.options.onTranscriptionErrorEvent.add((statusCode) => {
                log.d(`ASR module transcription error: ${statusCode}`);
                this.activeListeningCallbacks?.onListeningError(statusCode);
            });
        }
        get isListening() {
            return this.listening;
        }
        /**
         * Provider-wide secondary languages (BCP-47 tags) speech may switch to alongside the
         * device language, used when the session acquiring listening lists none of its own. A
         * lens that knows where the user is heading can set the destination's typical languages
         * here once instead of on every voice button. Returns a copy; assign a new array to
         * change it. Takes effect the next time listening starts.
         */
        get defaultSecondaryLanguages() {
            return [...this._defaultSecondaryLanguages];
        }
        set defaultSecondaryLanguages(value) {
            this._defaultSecondaryLanguages = (0, UIKitUtilities_1.normalizeLanguageTags)(value);
        }
        acquireListening(owner, callbacks, format = "default", silenceUntilTerminationMs = UIKitUtilities_1.DEFAULT_SILENCE_UNTIL_TERMINATION_MS, secondaryLanguages = []) {
            const previousOwner = this.activeListeningOwner;
            const previousCallbacks = this.activeListeningCallbacks;
            if (previousOwner !== owner && this.listening) {
                this.setListening(false);
            }
            this.activeListeningOwner = owner;
            this.activeListeningCallbacks = callbacks;
            if (previousOwner !== owner) {
                if (previousOwner && owner) {
                    log.d(`ASR module ownership swapped from ${previousOwner.sceneObject?.name ?? "unknown"} to ${owner.sceneObject?.name ?? "unknown"}`);
                }
                previousCallbacks?.onListeningOwnershipLost();
            }
            const extras = { lens: "SystemUI" };
            if (format !== "default") {
                extras.field_type = format;
            }
            this.options.silenceUntilTerminationMs = (0, UIKitUtilities_1.normalizeSilenceUntilTerminationMs)(silenceUntilTerminationMs);
            this.applyLanguages(secondaryLanguages, extras);
            this.options.extras = extras;
            if (!this.listening) {
                this.setListening(true);
            }
        }
        releaseListening(owner) {
            if (this.activeListeningOwner !== owner)
                return;
            this.activeListeningOwner = null;
            this.activeListeningCallbacks = null;
            if (this.listening) {
                this.setListening(false);
            }
        }
        /**
         * Resolves the session's languages (see `resolveVoiceInputLanguages`) and writes them
         * to the transcription options. Runs on every acquire so a changed device language or
         * updated defaults are picked up when listening next starts.
         *
         * Secondary languages use the typed `secondaryLanguages` option on Lens API 377+, and the
         * equivalent extras entry on older runtimes.
         */
        applyLanguages(secondaryLanguages, extras) {
            const resolved = (0, UIKitUtilities_1.resolveVoiceInputLanguages)((0, UIKitUtilities_1.getDeviceLanguage)(), secondaryLanguages, this._defaultSecondaryLanguages);
            this.options.language = resolved.language;
            const hasTypedSecondaryLanguages = "secondaryLanguages" in this.options;
            if (hasTypedSecondaryLanguages) {
                this.options.secondaryLanguages = resolved.secondaryLanguages;
            }
            else if (resolved.secondaryLanguages.length > 0) {
                extras[SECONDARY_LANGUAGES_EXTRA_KEY] = resolved.secondaryLanguages.join(",");
            }
            log.d(`ASR languages: primary=${resolved.language}, secondary=[${resolved.secondaryLanguages.join(", ")}] via ${hasTypedSecondaryLanguages ? "secondaryLanguages option" : "extras fallback"}`);
        }
        setListening(listening) {
            if (this.listening === listening)
                return;
            this.listening = listening;
            if (listening) {
                log.d(`ASR module started transcribing`);
                this.module.startTranscribing(this.options);
            }
            else {
                log.d(`ASR module stopped transcribing`);
                this.module.stopTranscribing();
            }
        }
    };
    __setFunctionName(_classThis, "VoiceInputProvider");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        VoiceInputProvider = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return VoiceInputProvider = _classThis;
})();
exports.VoiceInputProvider = VoiceInputProvider;
//# sourceMappingURL=VoiceInputProvider.js.map