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
exports.UIKitAudioPlayer = void 0;
const Singleton_1 = require("InteractionKit.lspkg/Decorators/Singleton");
/**
 * Maximum number of AudioComponents kept alive per distinct audio track. This
 * bounds how many concurrent "voices" a single sound can have: up to this many
 * plays can overlap and be heard at once before the oldest is retriggered.
 */
const MAX_VOICES_PER_TRACK = 4;
/**
 * Plays short UI sounds (button / keyboard pokes) by reusing a small, bounded
 * set of AudioComponents per audio track.
 *
 * Each AudioComponent is created once for a given track and never has its
 * `audioTrack` reassigned, so the underlying playback stream stays stable across
 * plays and can be reused instead of being recreated on every interaction.
 *
 * Voice selection is a plain round-robin: ramp up to MAX_VOICES_PER_TRACK fresh
 * voices, then cycle through them. Consecutive plays therefore land on
 * *different* voices, so overlapping pokes (fast typing) are actually audible
 * up to the cap. We intentionally do NOT try to pick an "idle" voice via
 * `isPlaying()` — a stream starts asynchronously, so `isPlaying()` reports false
 * for a short window after `play()`, which made rapid plays collapse onto a
 * single voice (monophonic, no overlap).
 */
let UIKitAudioPlayer = (() => {
    let _classDecorators = [Singleton_1.Singleton];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var UIKitAudioPlayer = _classThis = class {
        constructor() {
            this.voicesByTrack = new Map();
            this.nextVoiceByTrack = new Map();
        }
        play(audioTrack, volume) {
            if (!audioTrack) {
                return;
            }
            const voice = this.acquireVoice(audioTrack);
            voice.volume = volume;
            // Restart from the beginning, reusing this voice's existing stream handle
            // rather than allocating a new sound. If the voice is still mid-playback
            // (we cycled back to it), this retriggers it in place.
            voice.position = 0;
            voice.play(1);
        }
        /**
         * Returns the next voice for the given track: a newly created one until the
         * per-track cap is reached, then the voices in round-robin order.
         */
        acquireVoice(audioTrack) {
            let voices = this.voicesByTrack.get(audioTrack);
            if (!voices) {
                voices = [];
                this.voicesByTrack.set(audioTrack, voices);
                this.nextVoiceByTrack.set(audioTrack, 0);
            }
            // Ramp up: create a fresh voice per concurrent sound until we hit the cap.
            if (voices.length < MAX_VOICES_PER_TRACK) {
                const voice = this.createAudioComponent(audioTrack);
                voices.push(voice);
                return voice;
            }
            // Pool full: cycle through the existing voices. `?? 0` keeps this safe under
            // strictNullChecks (Map.get is V | undefined).
            const index = this.nextVoiceByTrack.get(audioTrack) ?? 0;
            this.nextVoiceByTrack.set(audioTrack, (index + 1) % voices.length);
            return voices[index];
        }
        createAudioComponent(audioTrack) {
            const audioObject = global.scene.createSceneObject("UIKitAudioPlayer");
            const audioComponent = audioObject.createComponent("Component.AudioComponent");
            audioComponent.playbackMode = Audio.PlaybackMode.LowPower;
            // Assign the track exactly once for this voice; it is never reassigned, so
            // the underlying playback stream stays stable and reusable.
            audioComponent.audioTrack = audioTrack;
            return audioComponent;
        }
    };
    __setFunctionName(_classThis, "UIKitAudioPlayer");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        UIKitAudioPlayer = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return UIKitAudioPlayer = _classThis;
})();
exports.UIKitAudioPlayer = UIKitAudioPlayer;
//# sourceMappingURL=UIKitAudioPlayer.js.map