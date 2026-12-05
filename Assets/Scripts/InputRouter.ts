/**
 * InputRouter
 * Owns: mapping every user input source (NowCard, ControlsStrip, ScreenCards,
 *       StationRing pinches) to one debounced Intent stream.
 * Must not: import any UI file or StationRing (structural interfaces only),
 *           mutate app state (AppController handles intents), or use getTime()
 *           for anything but input debounce.
 */
import Event, { PublicApi } from "InteractionKit.lspkg/Utils/Event";
import { StationId } from "./RecipeStore";

export type Intent =
    | "start"
    | "useDefaultLayout"
    | "complete"
    | "completeStation"
    | "togglePause"
    | "repeat"
    | "toggleDemo"
    | "replace"
    | "cookAgain";

export interface IntentEvent { intent: Intent; station: StationId | null }
export interface NowCardEvents { onDone: PublicApi<void> }
export interface ControlsEvents { onPauseResume: PublicApi<void>; onRepeat: PublicApi<void>; onDemo: PublicApi<void>; onReplace: PublicApi<void> }
export interface ScreenEvents { onStart: PublicApi<void>; onUseDefaultLayout: PublicApi<void>; onCookAgain: PublicApi<void> }
export interface RingEvents { onPinched: PublicApi<StationId> }

const DEBOUNCE_S = 0.15;

export class InputRouter {
    private readonly isRingCoral: (id: StationId) => boolean;
    private readonly intentEvent = new Event<IntentEvent>();
    private lastIntent: IntentEvent | null = null;
    private lastIntentTime = -1;
    private bound = false;

    constructor(isRingCoral: (id: StationId) => boolean) {
        this.isRingCoral = isRingCoral;
    }

    get onIntent(): PublicApi<IntentEvent> {
        return this.intentEvent.publicApi();
    }

    bind(nowCard: NowCardEvents, controls: ControlsEvents, screens: ScreenEvents, rings: RingEvents[]): void {
        if (this.bound) {
            print("InputRouter: bind() already called; ignoring");
            return;
        }
        this.bound = true;

        this.wire(nowCard ? nowCard.onDone : null, "nowCard.onDone", "complete");
        this.wire(controls ? controls.onPauseResume : null, "controls.onPauseResume", "togglePause");
        this.wire(controls ? controls.onRepeat : null, "controls.onRepeat", "repeat");
        this.wire(controls ? controls.onDemo : null, "controls.onDemo", "toggleDemo");
        this.wire(controls ? controls.onReplace : null, "controls.onReplace", "replace");
        this.wire(screens ? screens.onStart : null, "screens.onStart", "start");
        this.wire(screens ? screens.onUseDefaultLayout : null, "screens.onUseDefaultLayout", "useDefaultLayout");
        this.wire(screens ? screens.onCookAgain : null, "screens.onCookAgain", "cookAgain");

        const ringList = rings || [];
        for (let i = 0; i < ringList.length; i++) {
            const ring = ringList[i];
            if (!ring || !ring.onPinched) {
                print("InputRouter: WARNING ring[" + i + "].onPinched missing; skipped");
                continue;
            }
            ring.onPinched.add((id: StationId) => {
                if (this.isRingCoral(id)) {
                    this.emit("completeStation", id);
                } else {
                    print("InputRouter: ignored pinch on " + id + " (not coral)");
                }
            });
        }
    }

    emit(intent: Intent, station: StationId | null = null): void {
        const s = station === undefined ? null : station;
        const now = getTime();
        if (
            this.lastIntent !== null &&
            this.lastIntent.intent === intent &&
            this.lastIntent.station === s &&
            now - this.lastIntentTime < DEBOUNCE_S
        ) {
            return;
        }
        const evt: IntentEvent = { intent: intent, station: s };
        this.lastIntent = evt;
        this.lastIntentTime = now;
        this.intentEvent.invoke(evt);
    }

    getLastIntent(): IntentEvent | null {
        return this.lastIntent;
    }

    private wire(source: PublicApi<void> | null | undefined, label: string, intent: Intent): void {
        if (!source) {
            print("InputRouter: WARNING " + label + " missing; skipped");
            return;
        }
        source.add(() => this.emit(intent, null));
    }
}
