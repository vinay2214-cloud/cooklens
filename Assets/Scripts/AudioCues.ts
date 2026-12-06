/**
 * AudioCues.ts — station audio (02 spec section 4, 03 spec section 3). Plain class; AppController owns it
 * and calls observe() once per station per frame with the state it pushed to that ring.
 *
 * Owns:
 *  - two spatial AudioComponents per station root (chime voice + one-shot voice, so a pop never cuts a chime),
 *    and an AudioListenerComponent on the camera if the scene has none.
 *  - cue rules:
 *      ring enters `now` (or the due task changes)  -> station chime (Board C5 / Pot E5 / Pan G5)
 *      still `now`                                  -> chime again every REPEAT_RECIPE_SEC of RECIPE time
 *                                                      (follows DEMO x10), never faster than MIN_REPEAT_REAL_SEC
 *      `running` -> `soon`                          -> soft tick
 *      due task acknowledged (leaves `now`)         -> confirm pop
 *      paused                                       -> everything stops, nothing new plays until resume
 *  - the bloom chord (finish moment) and the cue log the LEAF scenarios read.
 *
 * Must not: read getTime() for recipe time (recipe time is passed in from CookClock), own app/ring state,
 *           or touch UI.
 */
import { StationId, STATION_IDS, RingState } from "./RecipeStore";

export type CueKind = "chime" | "tick" | "pop" | "chord";

export interface CueEvent {
    kind: CueKind;
    station: StationId | null;
    taskId: string | null;
    /** Station that was due ('now') when the cue played (null if none). */
    dueStation: StationId | null;
    recipeSec: number;
    realSec: number;
}

/** 02 spec section 4: chime repeated every 6 s until acknowledged (recipe seconds). */
export const REPEAT_RECIPE_SEC = 6;
/** Floor so DEMO x10 (6 recipe s = 0.6 real s) never machine-guns the chime. */
export const MIN_REPEAT_REAL_SEC = 1.5;
const LOG_CAP = 400;

const CHIME_VOLUME = 0.8;
const ONESHOT_VOLUME = 0.7;
const CHORD_VOLUME = 0.9;

interface Voice {
    chime: AudioComponent | null;
    oneShot: AudioComponent | null;
}

export class AudioCues {
    private voices: Record<StationId, Voice> = {} as Record<StationId, Voice>;
    private chimes: Record<StationId, AudioTrackAsset | null> = { board: null, pot: null, pan: null };
    private tick: AudioTrackAsset | null = null;
    private pop: AudioTrackAsset | null = null;
    private chord: AudioTrackAsset | null = null;

    private prevState: Record<StationId, RingState | null> = { board: null, pot: null, pan: null };
    private nowTask: Record<StationId, string | null> = { board: null, pot: null, pan: null };
    private lastChimeRecipe: Record<StationId, number> = { board: -1e9, pot: -1e9, pan: -1e9 };
    private lastChimeReal: Record<StationId, number> = { board: -1e9, pot: -1e9, pan: -1e9 };
    private paused = false;
    private log: CueEvent[] = [];

    constructor(roots: Record<StationId, SceneObject>, camera: SceneObject | null) {
        this.chimes.board = AudioCues.load(() => requireAsset("../GeneratedSFX/chime_board.wav"), "chime_board");
        this.chimes.pot = AudioCues.load(() => requireAsset("../GeneratedSFX/chime_pot.wav"), "chime_pot");
        this.chimes.pan = AudioCues.load(() => requireAsset("../GeneratedSFX/chime_pan.wav"), "chime_pan");
        this.tick = AudioCues.load(() => requireAsset("../GeneratedSFX/tick_soon.wav"), "tick_soon");
        this.pop = AudioCues.load(() => requireAsset("../GeneratedSFX/confirm_pop.wav"), "confirm_pop");
        this.chord = AudioCues.load(() => requireAsset("../GeneratedSFX/bloom_chord.wav"), "bloom_chord");

        if (camera && !isNull(camera)) {
            if (!camera.getComponent("Component.AudioListenerComponent")) {
                camera.createComponent("Component.AudioListenerComponent");
            }
        } else {
            print("[AudioCues] no camera: spatial audio has no listener");
        }

        for (const id of STATION_IDS) {
            const root = roots[id];
            if (!root || isNull(root)) {
                print("[AudioCues] station root '" + id + "' missing; silent");
                this.voices[id] = { chime: null, oneShot: null };
                continue;
            }
            this.voices[id] = {
                chime: AudioCues.makeVoice(root, CHIME_VOLUME),
                oneShot: AudioCues.makeVoice(root, ONESHOT_VOLUME),
            };
        }
    }

    // ---------------------------------------------------------------- per-frame

    /**
     * @param dueTaskId the task this station is due for when its state is `now` (null otherwise)
     * @param dueStation the single station currently due (one-due rule), for the log
     */
    observe(
        id: StationId,
        state: RingState,
        dueTaskId: string | null,
        dueStation: StationId | null,
        recipeNow: number,
        paused: boolean
    ): void {
        if (paused) {
            if (!this.paused) {
                this.paused = true;
                this.stopAll();
            }
            // Keep tracking state so resume doesn't fire stale transitions.
            this.prevState[id] = state;
            return;
        }
        this.paused = false;

        const prev = this.prevState[id];
        this.prevState[id] = state;
        const prevTask = this.nowTask[id];
        const isNow = state === "now" && !!dueTaskId;

        // Acknowledged: the task that was due here is no longer due.
        if (prevTask && (!isNow || dueTaskId !== prevTask)) {
            this.nowTask[id] = null;
            this.play(id, "pop", prevTask, dueStation, recipeNow);
        }

        if (isNow) {
            if (dueTaskId !== this.nowTask[id]) {
                this.nowTask[id] = dueTaskId;
                this.chime(id, dueTaskId, dueStation, recipeNow);
            } else if (
                recipeNow - this.lastChimeRecipe[id] >= REPEAT_RECIPE_SEC &&
                getTime() - this.lastChimeReal[id] >= MIN_REPEAT_REAL_SEC
            ) {
                this.chime(id, dueTaskId, dueStation, recipeNow);
            }
        } else if (state === "soon" && prev === "running") {
            this.play(id, "tick", null, dueStation, recipeNow);
        }
    }

    /** "Repeat" intent: chime the due station now (counts as that station's latest chime). */
    repeat(id: StationId, taskId: string | null, recipeNow: number): void {
        if (this.paused) return;
        this.chime(id, taskId, id, recipeNow);
    }

    /** Finish moment: C-major bloom from the station the rings merged into. */
    playChord(at: StationId, recipeNow: number): void {
        this.stopAll();
        const v = this.voices[at];
        if (v && v.chime && this.chord) {
            v.chime.audioTrack = this.chord;
            v.chime.volume = CHORD_VOLUME;
            v.chime.play(1);
        }
        this.record("chord", at, null, null, recipeNow);
    }

    /** New session (Welcome): forget transitions and the log; stop sound. */
    reset(): void {
        this.stopAll();
        for (const id of STATION_IDS) {
            this.prevState[id] = null;
            this.nowTask[id] = null;
            this.lastChimeRecipe[id] = -1e9;
            this.lastChimeReal[id] = -1e9;
        }
        this.paused = false;
        this.log = [];
    }

    stopAll(): void {
        for (const id of STATION_IDS) {
            const v = this.voices[id];
            if (!v) continue;
            if (v.chime && v.chime.isPlaying()) v.chime.stop(false);
            if (v.oneShot && v.oneShot.isPlaying()) v.oneShot.stop(false);
        }
    }

    isAnyPlaying(): boolean {
        for (const id of STATION_IDS) {
            const v = this.voices[id];
            if (!v) continue;
            if ((v.chime && v.chime.isPlaying()) || (v.oneShot && v.oneShot.isPlaying())) return true;
        }
        return false;
    }

    getLog(): CueEvent[] {
        return this.log.slice();
    }

    // ---------------------------------------------------------------- internals

    private chime(id: StationId, taskId: string | null, dueStation: StationId | null, recipeNow: number): void {
        this.lastChimeRecipe[id] = recipeNow;
        this.lastChimeReal[id] = getTime();
        const v = this.voices[id];
        const clip = this.chimes[id];
        if (v && v.chime && clip) {
            v.chime.audioTrack = clip;
            v.chime.volume = CHIME_VOLUME;
            v.chime.play(1);
        }
        this.record("chime", id, taskId, dueStation, recipeNow);
    }

    private play(id: StationId, kind: "tick" | "pop", taskId: string | null, dueStation: StationId | null, recipeNow: number): void {
        const v = this.voices[id];
        const clip = kind === "tick" ? this.tick : this.pop;
        if (v && v.oneShot && clip) {
            v.oneShot.audioTrack = clip;
            v.oneShot.play(1);
        }
        this.record(kind, id, taskId, dueStation, recipeNow);
    }

    private record(kind: CueKind, station: StationId | null, taskId: string | null, dueStation: StationId | null, recipeNow: number): void {
        this.log.push({ kind, station, taskId, dueStation, recipeSec: recipeNow, realSec: getTime() });
        if (this.log.length > LOG_CAP) this.log.shift();
    }

    private static makeVoice(root: SceneObject, volume: number): AudioComponent | null {
        try {
            const a = root.createComponent("Component.AudioComponent") as AudioComponent;
            a.volume = volume;
            a.playbackMode = Audio.PlaybackMode.LowLatency; // tied to state changes the user is waiting on
            const sp = a.spatialAudio;
            sp.enabled = true;
            sp.positionEffect.enabled = true;
            sp.distanceEffect.enabled = true;
            sp.distanceEffect.minDistance = 30;
            sp.distanceEffect.maxDistance = 600;
            sp.directivityEffect.enabled = false;
            return a;
        } catch (e) {
            print("[AudioCues] AudioComponent setup failed on " + root.name + ": " + e);
            return null;
        }
    }

    /** requireAsset needs a string literal at the call site (build-time asset scan), hence the thunk. */
    private static load(get: () => Asset, path: string): AudioTrackAsset | null {
        try {
            return get() as AudioTrackAsset;
        } catch (e) {
            print("[AudioCues] missing " + path + ": " + e);
            return null;
        }
    }
}
