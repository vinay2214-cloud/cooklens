/**
 * AppController.ts — entry @component on CookLensApp.
 * Owns: the app state machine (Welcome -> Placing -> Prep -> Cooking -> Plating -> Done, + Paused from
 *       Prep/Cooking/Plating), the CookClock + Conductor instances, per-frame push of the conductor
 *       snapshot into rings / labels / NowCard / ControlsStrip, and the LEAF test surface.
 * Size: >400 lines because it carries the state machine, render push and the LEAF test surface in one entry class.
 * @inputs: NowCard, ControlsStrip, ScreenCards, 3 StationRing, 3 StationLabel, camera, default layout, settings.
 * Build 3: Placing runs a StationPlacer World Query session (ghost ring, pinch Board -> Pot -> Pan, ripple +
 *          label on lock, "Use default layout" after 5 s with no surface). Re-place reopens Placing mid-cook with
 *          the clock paused and returns to the previous state. Labels follow dragged rings. After 8 s idle on a
 *          due task the Now card shows "Pinch the ring or Done".
 * Build 4: AudioCues (spatial chimes / tick / pop per ring, repeat every 6 recipe-s while `now`, silent while
 *          paused) and the finish moment: Plated -> Finishing (rings converge into one saffron ring, particle
 *          burst + C-major bloom) -> Done card.
 * Build 5: ScaleGhosts (02 spec section 6) on the Board, shown only while their task is due; Board default
 *          layout lowered to y -65.5 so it sits 3 cm above the stand-in cutting board while Pot/Pan rings stay
 *          12 cm above their rims (spec section 1: board low, cookware rings higher).
 * Must not: build UI (UI modules own all text/buttons), read getTime() for recipe time (CookClock is the
 *           only time source; getTime is used only for input guards and the idle hint), or touch sibling
 *           components from onAwake (all cross-component work is in onStart).
 */
import { NowCard } from "./NowCard";
import { ControlsStrip } from "./ControlsStrip";
import { ScreenCards } from "./ScreenCards";
import { StationLabel } from "./StationLabel";
import { StationRing, RingVisualDebug } from "./StationRing";
import { CookClock } from "./CookClock";
import { Conductor } from "./Conductor";
import { StationPlacer } from "./StationPlacer";
import { InputRouter, Intent, IntentEvent } from "./InputRouter";
import { AudioCues, CueEvent } from "./AudioCues";
import { ScaleGhosts, GhostKind, GhostDebug } from "./ScaleGhosts";
import { BURST_EMIT_SEC, loadBurstVfx, createVfx } from "./RingEffects";
import {
    StationId,
    STATION_IDS,
    STATION_TITLES,
    RingState,
    ConductorSnapshot,
    Schedule,
    StationView,
    BOARD_PREP_TASK_IDS,
    COOKING_TASK_IDS,
    PLATING_LINE,
    PLATING_PILL,
    getRecipe,
    formatMmSs,
} from "./RecipeStore";
import {
    LABEL_OFFSET_Y_CM,
    COLOR_TEAL,
    COLOR_AMBER,
    COLOR_CORAL,
    COLOR_SAGE,
    COLOR_SAFFRON,
    COLOR_GREY_TEAL,
    COLOR_STEAM,
} from "./CookLensSceneContracts";

export type AppState = "Welcome" | "Placing" | "Prep" | "Cooking" | "Plating" | "Finishing" | "Done" | "Paused";

/** LEAF finish_moment: progress of the converge -> burst -> Done sequence. */
export interface FinishInfo {
    active: boolean;
    t: number; // real seconds since Plated
    merged: boolean; // side rings hidden, one saffron ring left
    burstFired: boolean;
    chordFired: boolean;
    target: vec3;
    ringDistances: number[]; // board/pot/pan ring distance to target (cm)
}

/** Finish moment timing (real seconds; presentation only, never recipe time). */
const FINISH_CONVERGE_SEC = 0.9;
const FINISH_HOLD_SEC = 1.0;
const FINISH_MERGED_SCALE = 1.2;

type ActiveState = "Prep" | "Cooking" | "Plating";

@component
export class AppController extends BaseScriptComponent {
    /** LEAF access point: AppController.instance (set in onAwake). */
    static instance: AppController | null = null;

    @ui.group_start("UI modules")
    @input
    nowCard!: NowCard;

    @input
    controlsStrip!: ControlsStrip;

    @input
    screenCards!: ScreenCards;
    @ui.group_end

    @ui.group_start("Stations")
    @input
    ringBoard!: StationRing;

    @input
    ringPot!: StationRing;

    @input
    ringPan!: StationRing;

    @input
    labelBoard!: StationLabel;

    @input
    labelPot!: StationLabel;

    @input
    labelPan!: StationLabel;

    @input
    @hint("Camera SceneObject; default layout is relative to its position + yaw")
    camera!: SceneObject;
    @ui.group_end

    @ui.group_start("Default layout")
    @input
    @hint("Board offset from camera (cm, x right, y up, -z forward). Build 5: 3 cm above the stand-in board, lower than Pot/Pan")
    layoutBoard: vec3 = new vec3(-23, -65.5, -110);

    @input
    @hint("Pot offset from camera (cm). Build 2: label clears Now card + Controls strip")
    layoutPot: vec3 = new vec3(0, -49, -110);

    @input
    @hint("Pan offset from camera (cm). Build 2: 3.8 cm gap to Pot ring")
    layoutPan: vec3 = new vec3(23, -49, -110);
    @ui.group_end

    @ui.group_start("Settings")
    @input
    @hint("Start every run with DEMO speed on")
    demoSpeedOnStart: boolean = false;

    @input
    @widget(new SliderWidget(2, 20, 1))
    @hint("Clock multiplier when DEMO is on")
    demoSpeedMultiplier: number = 10;

    @input
    @widget(new SliderWidget(5, 60, 1))
    @hint("Recipe seconds left at which a timed task turns amber")
    soonThresholdSec: number = 30;

    @input
    @hint("Wireframe every ring collider (takes effect on preview restart)")
    debugColliders: boolean = false;

    @input
    @widget(new SliderWidget(3, 30, 1))
    @hint("Real seconds a task can sit in 'now' before the Now card hints 'Pinch the ring or Done'")
    idleHintSec: number = 8;
    @ui.group_end

    @ui.group_start("Preview stand-in")
    @input
    @hint("Editor Preview only: a flat counter plane the placement ghost can snap to (World Query has no real surfaces in Preview). Off = default-layout fallback after 5 s.")
    simulateCounterInPreview: boolean = false;

    @input
    @hint("Simulated counter height relative to the camera (cm)")
    simulatedCounterOffsetY: number = -60;
    @ui.group_end

    private clock!: CookClock;
    private conductor!: Conductor;
    private placer: StationPlacer | null = null;
    private cues: AudioCues | null = null;
    private ghosts: ScaleGhosts | null = null;
    private burst: VFXComponent | null = null;
    private finish: { t: number; starts: vec3[]; target: vec3; merged: boolean; burstFired: boolean; chordFired: boolean; burstOffAt: number } | null = null;
    private lastFinish: FinishInfo | null = null;
    private router: InputRouter | null = null;

    private valid = false;
    private started = false;
    private painted = false;

    private appState: AppState = "Welcome";
    private pausedFrom: ActiveState | null = null;
    private prepStartSec = 0;
    /** Real time (getTime) when Placing opened; input-guard only, never recipe time. */
    private placingOpenedAt = -1;
    /** State to return to when a Re-place session ends (null = first placement, go to Prep). */
    private placingReturn: AppState | null = null;
    private lastFallbackShown = false;
    /** Idle hint (02 spec section 8): real time since the due task changed or the user last acted. */
    private idleTaskId: string | null = null;
    private idleSince = 0;
    private idleHintShown = false;
    /** The Placing panel opens where Start was; ignore the same pinch landing on it. */
    private static readonly PLACING_INPUT_GUARD_SEC = 0.6;
    private totalSec = 0;
    private static readonly IDLE_HINT = "Pinch the ring or Done"; // no ASR in this build, so no "say done" (brief)

    private rings: Record<StationId, StationRing> = {} as Record<StationId, StationRing>;
    private labels: Record<StationId, StationLabel | null> = {} as Record<StationId, StationLabel | null>;

    // Change caches so per-frame pushes only touch UI when something changed.
    private lastLine1 = "";
    private lastLine2 = "";
    private lastAccent = "";
    private lastLabelTime: Record<string, string> = {};
    private lastLabelColor: Record<string, string> = {};

    onAwake(): void {
        AppController.instance = this;
        this.clock = new CookClock(this.demoSpeedMultiplier);
        this.conductor = new Conductor(getRecipe().tasks, this.soonThresholdSec);

        const missing: string[] = [];
        if (!this.nowCard) missing.push("nowCard");
        if (!this.controlsStrip) missing.push("controlsStrip");
        if (!this.screenCards) missing.push("screenCards");
        if (!this.ringBoard) missing.push("ringBoard");
        if (!this.ringPot) missing.push("ringPot");
        if (!this.ringPan) missing.push("ringPan");
        if (!this.camera) missing.push("camera");
        if (missing.length > 0) {
            print("AppController: required @input not wired: " + missing.join(", ") + ". Check bootstrap wiring.");
            return;
        }
        if (!this.labelBoard || !this.labelPot || !this.labelPan) {
            print("AppController: one or more StationLabel @inputs not wired; station digits will be missing.");
        }
        this.valid = true;
        this.createEvent("OnStartEvent").bind(() => this.onStart());
        this.createEvent("UpdateEvent").bind(() => this.onUpdate());
    }

    private onStart(): void {
        this.rings = { board: this.ringBoard, pot: this.ringPot, pan: this.ringPan };
        this.labels = {
            board: this.labelBoard || null,
            pot: this.labelPot || null,
            pan: this.labelPan || null,
        };

        this.placer = new StationPlacer(
            this.camera,
            {
                board: this.ringBoard.getSceneObject(),
                pot: this.ringPot.getSceneObject(),
                pan: this.ringPan.getSceneObject(),
            },
            { board: this.layoutBoard, pot: this.layoutPot, pan: this.layoutPan },
            this.ringBoard.ringMaterial || null,
            this.ringBoard.getSceneObject().getParent(),
            this.ringBoard.ringDiameterCm,
            this.ringBoard.tubeCm
        );
        this.placer.setCallbacks({
            onLocked: (id: StationId) => this.onStationLocked(id),
            onAllPlaced: () => this.finishPlacement(),
        });

        this.cues = new AudioCues(
            { board: this.ringBoard.getSceneObject(), pot: this.ringPot.getSceneObject(), pan: this.ringPan.getSceneObject() },
            this.camera
        );
        this.ghosts = new ScaleGhosts(
            this.ringBoard.getSceneObject(),
            this.camera,
            AppController.loadAsset(() => requireAsset("../Materials/ScaleGhost.mat"), "ScaleGhost.mat") as Material | null,
            AppController.loadAsset(() => requireAsset("../Fonts/Manrope.ttf"), "Manrope.ttf") as Font | null
        );
        this.burst = createVfx(this.ringPot.getSceneObject().getParent() || this.ringPot.getSceneObject(), "FinishBurst", loadBurstVfx(), vec3.zero());

        this.router = new InputRouter((id: StationId) => this.isRingCoral(id));
        this.router.bind(this.nowCard, this.controlsStrip, this.screenCards, [this.ringBoard, this.ringPot, this.ringPan]);
        this.router.onIntent.add((e: IntentEvent) => this.handleIntent(e));
        for (const ring of [this.ringBoard, this.ringPot, this.ringPan]) {
            ring.onMoved.add((id: StationId) => {
                this.syncLabel(id);
                print("AppController: " + id + " moved to " + this.getStationWorldPosition(id).toString());
            });
        }

        for (const id of STATION_IDS) {
            const label = this.labels[id];
            if (label) label.setTitle(STATION_TITLES[id]);
        }

        if (this.debugColliders) {
            for (const id of STATION_IDS) this.setColliderDebugAll(this.rings[id].getSceneObject(), true);
        }
        this.started = true;
    }

    private onUpdate(): void {
        if (!this.valid || !this.started) return;
        if (!this.painted) {
            // First frame after every OnStart has run: UI modules are fully built.
            this.painted = true;
            this.enterWelcome();
            return;
        }

        const dt = getDeltaTime();
        if (this.placer) this.placer.update(dt);
        if (this.appState === "Placing") this.pushPlacingCard();
        if (this.appState === "Finishing") this.updateFinish(dt);

        this.clock.tick(dt);
        const now = this.clock.now();
        if (this.isActive(this.appState) || this.appState === "Paused") {
            this.conductor.update(now);
        }

        // Phase transitions (polled so they never fire into a half-built frame).
        if (this.appState === "Prep" && this.conductor.areDone(BOARD_PREP_TASK_IDS)) {
            this.enterCooking();
        } else if (this.appState === "Cooking" && this.conductor.isAllDone()) {
            this.enterPlating();
        }

        this.render();
    }

    // ---------------------------------------------------------------- intents

    /** Public so LEAF / debug code can drive the same path as the buttons. */
    dispatch(intent: Intent, station: StationId | null = null): void {
        this.handleIntent({ intent: intent, station: station });
    }

    private handleIntent(e: IntentEvent): void {
        if (!this.started || !this.painted) return;
        const now = this.clock.now();
        this.idleSince = getTime();
        switch (e.intent) {
            case "start":
                if (this.appState === "Welcome") {
                    this.placingReturn = null;
                    this.enterPlacing();
                }
                break;
            case "useDefaultLayout":
                if (this.appState === "Placing") {
                    if (getTime() - this.placingOpenedAt < AppController.PLACING_INPUT_GUARD_SEC) {
                        print("AppController: ignored Use default layout within input guard after Start");
                        break;
                    }
                    this.placeStations();
                    this.finishPlacement();
                }
                break;
            case "complete":
                if (this.appState === "Prep" || this.appState === "Cooking") {
                    this.conductor.complete(now);
                } else if (this.appState === "Plating") {
                    this.enterFinishing();
                }
                break;
            case "completeStation":
                if ((this.appState === "Prep" || this.appState === "Cooking") && e.station) {
                    this.conductor.completeStation(e.station, now);
                }
                break;
            case "togglePause":
                if (this.appState === "Paused") this.resume();
                else if (this.isActive(this.appState)) this.pause();
                break;
            case "repeat": {
                const snap = this.conductor.snapshot();
                const cue = snap.current ? STATION_TITLES[snap.current.station] + ": " + snap.current.label : "nothing due";
                print("AppController: repeat cue -> " + cue);
                if (snap.current && this.cues && this.appState !== "Paused") {
                    this.cues.repeat(snap.current.station, snap.current.taskId, now);
                }
                break;
            }
            case "toggleDemo": {
                const on = this.clock.toggleDemo();
                this.controlsStrip.setDemoOn(on);
                break;
            }
            case "replace":
                if (this.isActive(this.appState)) {
                    // Freeze recipe time while the user re-places; resumes when Placing finishes.
                    this.placingReturn = this.appState;
                    this.clock.pause();
                    this.enterPlacing();
                } else if (this.appState === "Paused") {
                    this.placingReturn = "Paused";
                    this.enterPlacing();
                }
                break;
            case "cookAgain":
                if (this.appState === "Done") this.enterWelcome();
                break;
        }
    }

    private isRingCoral(id: StationId): boolean {
        if (this.appState !== "Prep" && this.appState !== "Cooking") return false;
        const nowId = this.conductor.getNowTaskId();
        if (!nowId) return false;
        const snap = this.conductor.snapshot();
        return snap.current !== null && snap.current.station === id;
    }

    // ---------------------------------------------------------------- states

    private enterWelcome(): void {
        this.appState = "Welcome";
        this.pausedFrom = null;
        this.clock.setDemoMultiplier(this.demoSpeedMultiplier);
        this.clock.reset();
        this.clock.setDemo(this.demoSpeedOnStart);
        this.conductor.setSoonThreshold(this.soonThresholdSec);
        this.conductor.reset();
        if (this.placer) this.placer.clear();
        this.placingReturn = null;
        this.prepStartSec = 0;
        this.totalSec = 0;
        this.resetCaches();
        this.finish = null;
        this.lastFinish = null;
        if (this.cues) this.cues.reset();
        if (this.burst && !isNull(this.burst)) this.burst.emitting = false;
        for (const id of STATION_IDS) this.rings[id].setFinishPose(null, 1, true);

        this.screenCards.hideDone();
        this.screenCards.hidePlacing();
        this.screenCards.showWelcome();
        this.nowCard.setPaused(false);
        this.nowCard.setVisible(false);
        this.controlsStrip.setPaused(false);
        this.controlsStrip.setDemoOn(this.clock.isDemo());
        this.controlsStrip.setVisible(false);
        this.setLabelsVisible(false);
    }

    private enterPlacing(): void {
        this.appState = "Placing";
        if (this.cues) this.cues.stopAll();
        this.placingOpenedAt = getTime();
        this.screenCards.hideWelcome();
        this.nowCard.setVisible(false);
        this.controlsStrip.setVisible(false);
        this.setLabelsVisible(false);
        if (this.placer) {
            const simulate = this.simulateCounterInPreview && global.deviceInfoSystem.isEditor();
            this.placer.setSimulatedCounter(simulate ? this.simulatedCounterOffsetY : null);
            this.placer.begin();
        }
        this.lastFallbackShown = false;
        this.screenCards.setPlacingTitle(this.placingTitle());
        this.screenCards.showPlacing(false);
    }

    /** Per frame while Placing: fallback hint/button + next-station title. */
    private pushPlacingCard(): void {
        if (!this.placer) return;
        const fallback = this.placer.isFallbackVisible();
        if (fallback !== this.lastFallbackShown) {
            this.lastFallbackShown = fallback;
            this.screenCards.showPlacing(fallback);
        }
    }

    private placingTitle(): string {
        const next = this.placer ? this.placer.getNextStation() : "board";
        if (!next) return "All stations placed";
        const idx = STATION_IDS.indexOf(next) + 1;
        return "Pinch to place " + STATION_TITLES[next] + " · " + idx + "/" + STATION_IDS.length;
    }

    /** Ripple is the placer's; the label chip appears over the locked station. */
    private onStationLocked(id: StationId): void {
        const label = this.labels[id];
        if (label) {
            this.syncLabel(id);
            label.setTime("Placed");
            label.setColor(COLOR_SAGE);
            label.setVisible(true);
        }
        this.screenCards.setPlacingTitle(this.placingTitle());
    }

    /** Pinch session or default layout finished: go to Prep, or back to where Re-place was opened. */
    private finishPlacement(): void {
        if (this.appState !== "Placing") return;
        if (this.placer) this.placer.end();
        this.placeLabels();
        this.screenCards.hidePlacing();
        const ret = this.placingReturn;
        this.placingReturn = null;
        if (ret === null) {
            this.enterPrep();
            return;
        }
        this.appState = ret;
        this.nowCard.setVisible(true);
        this.controlsStrip.setVisible(true);
        this.setLabelsVisible(true);
        if (ret !== "Paused") this.clock.resume();
        this.resetCaches();
    }

    private enterPrep(): void {
        this.appState = "Prep";
        this.prepStartSec = this.clock.now();
        this.conductor.release(BOARD_PREP_TASK_IDS, this.clock.now());
        this.nowCard.setDonePillLabel("Done");
        this.nowCard.setPaused(false);
        this.nowCard.setVisible(true);
        this.controlsStrip.setPaused(false);
        this.controlsStrip.setVisible(true);
        this.setLabelsVisible(true);
        this.resetCaches();
    }

    private enterCooking(): void {
        // Guard (03 §4): all 3 stations placed + Board prep done.
        const placed = this.placer ? this.placer.getPlacedCount() : 0;
        if (placed < 3 || !this.conductor.areDone(BOARD_PREP_TASK_IDS)) return;
        this.appState = "Cooking";
        this.conductor.release(COOKING_TASK_IDS, this.clock.now());
    }

    private enterPlating(): void {
        this.appState = "Plating";
        this.nowCard.setDonePillLabel(PLATING_PILL);
        this.resetCaches();
    }

    /** Plated: freeze the total, hide the HUD, converge the three rings into one saffron ring. */
    private enterFinishing(): void {
        this.appState = "Finishing";
        this.totalSec = Math.max(0, this.clock.now() - this.prepStartSec);
        this.nowCard.setVisible(false);
        this.controlsStrip.setVisible(false);
        this.setLabelsVisible(false);
        if (this.cues) this.cues.stopAll();
        const starts: vec3[] = [];
        let sum = vec3.zero();
        for (const id of STATION_IDS) {
            this.rings[id].setState("plating", false, 1);
            const p = this.rings[id].getRingWorldPosition();
            starts.push(p);
            sum = sum.add(p);
        }
        const target = sum.uniformScale(1 / STATION_IDS.length);
        this.finish = { t: 0, starts, target, merged: false, burstFired: false, chordFired: false, burstOffAt: -1 };
        this.snapshotFinish();
        print("AppController: finish moment -> converge at " + target.toString());
    }

    private updateFinish(dt: number): void {
        const f = this.finish;
        if (!f) return;
        f.t += Math.max(0, dt);
        const k = Math.min(1, f.t / FINISH_CONVERGE_SEC);
        const ease = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        STATION_IDS.forEach((id, i) => {
            const pos = vec3.lerp(f.starts[i], f.target, ease);
            const keep = id === "pot";
            if (!f.merged) {
                this.rings[id].setFinishPose(pos, 1 - 0.15 * ease, true);
            } else {
                // Merged: one ring blooms to FINISH_MERGED_SCALE (overshoot then settle).
                const u = Math.min(1, (f.t - FINISH_CONVERGE_SEC) / 0.35);
                const bloom = 1 + (FINISH_MERGED_SCALE - 1) * Math.sin(u * Math.PI * 0.75) / Math.sin(Math.PI * 0.75);
                this.rings[id].setFinishPose(f.target, keep ? bloom : 1, keep);
            }
        });
        if (!f.merged && k >= 1) {
            f.merged = true;
            if (this.burst && !isNull(this.burst)) {
                this.burst.getSceneObject().getTransform().setWorldPosition(f.target);
                this.burst.restart();
                this.burst.emitting = true;
                f.burstOffAt = f.t + BURST_EMIT_SEC;
            }
            f.burstFired = true;
            if (this.cues) this.cues.playChord("pot", this.clock.now());
            f.chordFired = true;
        }
        if (f.burstOffAt > 0 && f.t >= f.burstOffAt) {
            if (this.burst && !isNull(this.burst)) this.burst.emitting = false;
            f.burstOffAt = -1;
        }
        this.snapshotFinish();
        if (f.t >= FINISH_CONVERGE_SEC + FINISH_HOLD_SEC) this.enterDone();
    }

    private snapshotFinish(): void {
        const f = this.finish;
        if (!f) return;
        this.lastFinish = {
            active: this.appState === "Finishing",
            t: f.t,
            merged: f.merged,
            burstFired: f.burstFired,
            chordFired: f.chordFired,
            target: f.target,
            ringDistances: STATION_IDS.map((id) => this.rings[id].getRingWorldPosition().distance(f.target)),
        };
    }

    private enterDone(): void {
        this.appState = "Done";
        if (this.burst && !isNull(this.burst)) this.burst.emitting = false;
        this.snapshotFinish();
        this.nowCard.setVisible(false);
        this.controlsStrip.setVisible(false);
        this.setLabelsVisible(false);
        this.screenCards.showDone(formatMmSs(this.totalSec));
    }

    private pause(): void {
        if (!this.isActive(this.appState)) return;
        this.pausedFrom = this.appState as ActiveState;
        this.appState = "Paused";
        this.clock.pause();
        this.nowCard.setPaused(true);
        this.pushAccent(COLOR_GREY_TEAL);
        this.controlsStrip.setPaused(true);
    }

    private resume(): void {
        if (this.appState !== "Paused") return;
        this.appState = this.pausedFrom || "Cooking";
        this.pausedFrom = null;
        this.clock.resume();
        this.nowCard.setPaused(false);
        this.controlsStrip.setPaused(false);
        this.resetCaches();
    }

    private isActive(s: AppState): boolean {
        return s === "Prep" || s === "Cooking" || s === "Plating";
    }

    // ---------------------------------------------------------------- placement

    private placeStations(): void {
        if (!this.placer) return;
        this.placer.setLayout({ board: this.layoutBoard, pot: this.layoutPot, pan: this.layoutPan });
        this.placer.useDefaultLayout();
        this.placeLabels();
    }

    private placeLabels(): void {
        for (const id of STATION_IDS) this.syncLabel(id);
    }

    /** Keeps the station label chip above its ring (rings can be dragged on X/Z). */
    private syncLabel(id: StationId): void {
        const label = this.labels[id];
        if (!label || !this.placer || !this.placer.isPlaced(id)) return;
        const p = this.placer.getStationWorldPosition(id);
        const target = new vec3(p.x, p.y + LABEL_OFFSET_Y_CM, p.z);
        const t = label.getSceneObject().getTransform();
        if (t.getWorldPosition().distance(target) > 0.05) t.setWorldPosition(target);
    }

    private setLabelsVisible(visible: boolean): void {
        for (const id of STATION_IDS) {
            const label = this.labels[id];
            if (label) label.setVisible(visible);
        }
    }

    // ---------------------------------------------------------------- render

    private render(): void {
        const state = this.appState;
        if (state === "Welcome" || state === "Placing" || state === "Finishing" || state === "Done") {
            if (this.ghosts) this.ghosts.show(null);
            return;
        }

        const paused = state === "Paused";
        const phase: AppState = paused ? this.pausedFrom || "Cooking" : state;
        const snap = this.conductor.snapshot();
        const nowTaskId = phase !== "Plating" ? this.conductor.getNowTaskId() : null;
        const dueStation: StationId | null = nowTaskId && snap.current ? snap.current.station : null;
        const recipeNow = this.clock.now();
        if (this.ghosts) this.ghosts.show(this.activeGhost(snap));

        for (const id of STATION_IDS) {
            this.syncLabel(id);
            const view = snap.stations[id];
            let ringState: RingState;
            if (phase === "Plating") ringState = "plating";
            else if (phase === "Prep" && id !== "board") ringState = "idle";
            else ringState = view.state;
            const progress = view.totalSec > 0 ? view.remainingSec / view.totalSec : 1;
            this.rings[id].setState(ringState, paused, progress);
            if (this.cues) {
                const due = ringState === "now" && id === dueStation ? view.taskId : null;
                this.cues.observe(id, ringState, due, dueStation, recipeNow, paused);
            }
            this.pushLabel(id, ringState, view, paused);
        }

        if (paused) {
            this.idleSince = getTime(); // the idle hint never counts paused time
            this.idleHintShown = false;
        } else {
            this.pushNowCard(phase, snap);
        }
    }

    private pushLabel(id: StationId, ringState: RingState, view: StationView, paused: boolean): void {
        const label = this.labels[id];
        if (!label) return;
        let text = "";
        let color = COLOR_TEAL;
        switch (ringState) {
            case "running":
                text = formatMmSs(view.remainingSec);
                color = COLOR_TEAL;
                break;
            case "soon":
                text = view.remainingSec > 0 ? formatMmSs(view.remainingSec) : "Ready";
                color = COLOR_AMBER;
                break;
            case "now":
                text = "Now";
                color = COLOR_CORAL;
                break;
            case "waiting":
                text = "in " + formatMmSs(view.remainingSec);
                color = COLOR_TEAL;
                break;
            case "done":
                text = "Done";
                color = COLOR_SAGE;
                break;
            case "plating":
                text = "";
                color = COLOR_SAFFRON;
                break;
            default:
                text = "";
                color = COLOR_STEAM;
        }
        if (paused) color = COLOR_GREY_TEAL;
        if (this.lastLabelTime[id] !== text) {
            this.lastLabelTime[id] = text;
            label.setTime(text);
        }
        const ck = color.toString();
        if (this.lastLabelColor[id] !== ck) {
            this.lastLabelColor[id] = ck;
            label.setColor(color);
        }
    }

    private pushNowCard(phase: AppState, snap: ConductorSnapshot): void {
        // Line formats (02 spec section 5): "● PAN · Garlic in cold oil" / "Next · Pot in 0:40".
        let line1 = "";
        let line2 = "";
        let accent: vec4 = COLOR_TEAL;
        if (phase === "Plating") {
            line1 = "● " + PLATING_LINE;
            line2 = "Pinch Plated when served";
            accent = COLOR_SAFFRON;
        } else if (snap.current) {
            line1 = "● " + STATION_TITLES[snap.current.station].toUpperCase() + " · " + snap.current.label;
            line2 = snap.next ? this.nextLine(snap.next.station, snap.next.inSec) : "";
            accent = this.ringStateColor(snap.stations[snap.current.station].state);
        }

        // Idle hint (02 spec section 8): a task has been due ('now') for idleHintSec real seconds untouched.
        const nowTask = phase !== "Plating" ? this.conductor.getNowTaskId() : null;
        if (nowTask !== this.idleTaskId) {
            this.idleTaskId = nowTask;
            this.idleSince = getTime();
        }
        this.idleHintShown = !!nowTask && getTime() - this.idleSince >= this.idleHintSec;
        if (phase !== "Plating" && !snap.current) {
            // Nothing due: line 1 previews the next task (or "All on track"). Never overwrites a due task.
            if (snap.next) {
                line1 = "● " + STATION_TITLES[snap.next.station].toUpperCase() + " · " + snap.next.label;
                line2 = this.nextLine(snap.next.station, snap.next.inSec);
                accent = this.ringStateColor(snap.stations[snap.next.station].state);
            } else {
                line1 = "● All on track";
                line2 = "";
            }
        }
        if (this.idleHintShown && snap.current) line2 = AppController.IDLE_HINT;
        if (line1 !== this.lastLine1 || line2 !== this.lastLine2) {
            this.lastLine1 = line1;
            this.lastLine2 = line2;
            this.nowCard.setLines(line1, line2);
        }
        this.pushAccent(accent);
    }

    /** 02 spec section 6: the ghost of the Board task that is due right now (null otherwise). */
    private activeGhost(snap: ConductorSnapshot): GhostKind | null {
        const v = snap.stations.board;
        if (v.state !== "now" || !v.taskId) return null;
        const task = getRecipe().tasks.find((t) => t.id === v.taskId);
        return task && task.ghost ? (task.ghost as GhostKind) : null;
    }

    private static loadAsset(get: () => Asset, name: string): Asset | null {
        try {
            return get();
        } catch (e) {
            print("AppController: asset " + name + " missing: " + e);
            return null;
        }
    }

    private nextLine(station: StationId, inSec: number): string {
        return "Next · " + STATION_TITLES[station] + (inSec > 0 ? " in " + formatMmSs(inSec) : " now");
    }

    private ringStateColor(state: RingState): vec4 {
        switch (state) {
            case "soon":
                return COLOR_AMBER;
            case "now":
                return COLOR_CORAL;
            case "done":
                return COLOR_SAGE;
            case "plating":
                return COLOR_SAFFRON;
            default:
                return COLOR_TEAL;
        }
    }

    private pushAccent(color: vec4): void {
        const key = color.toString();
        if (key === this.lastAccent) return;
        this.lastAccent = key;
        this.nowCard.setAccent(color);
    }

    private resetCaches(): void {
        this.lastLine1 = "\u0000";
        this.lastLine2 = "\u0000";
        this.lastAccent = "";
        this.lastLabelTime = {};
        this.lastLabelColor = {};
    }

    // ---------------------------------------------------------------- LEAF test surface

    getAppState(): AppState {
        return this.appState;
    }

    getSnapshot(): ConductorSnapshot {
        return this.conductor.snapshot();
    }

    getSchedule(): Schedule {
        return this.conductor.getSchedule();
    }

    getCoralCount(): number {
        return this.conductor.getCoralCount();
    }

    getClockNow(): number {
        return this.clock.now();
    }

    getClockSpeed(): number {
        return this.clock.getSpeed();
    }

    isClockPaused(): boolean {
        return this.clock.isPaused();
    }

    getStationRemainingSec(id: StationId): number {
        return this.conductor.getStationRemainingSec(id);
    }

    getPlacedCount(): number {
        return this.placer ? this.placer.getPlacedCount() : 0;
    }

    getTotalTimeSec(): number {
        return this.totalSec;
    }

    /** LEAF placement_fallback: "Use default layout" offered (5 s with no surface). */
    isPlacementFallbackVisible(): boolean {
        return !!this.placer && this.placer.isFallbackVisible();
    }

    /** Station the next placement pinch locks (null when none is pending or not Placing). */
    getPlacingNextStation(): StationId | null {
        return this.placer && this.placer.isActive() ? this.placer.getNextStation() : null;
    }

    isPlacementGhostOnSurface(): boolean {
        return !!this.placer && this.placer.isGhostOnSurface();
    }

    getStationWorldPosition(id: StationId): vec3 {
        return this.placer ? this.placer.getStationWorldPosition(id) : vec3.zero();
    }

    /** Test fixture: the placer ignores every surface hit (no counter visible). */
    debugSuppressPlacementHits(suppress: boolean): void {
        if (this.placer) this.placer.setHitsSuppressed(suppress);
    }

    /** Test / preview fixture: flat counter at camera Y + offsetY cm (null = off). Applies immediately. */
    debugSetSimulatedCounter(offsetY: number | null): void {
        if (this.placer) this.placer.setSimulatedCounter(offsetY);
    }

    isIdleHintVisible(): boolean {
        return this.idleHintShown;
    }

    /** LEAF target_sizes: world size of a ring's pinch collider (cm). */
    getRingColliderWorldSize(id: StationId): vec3 {
        const ring = this.rings[id];
        return ring ? ring.getColliderWorldSize() : vec3.zero();
    }

    /** LEAF ring_visual_states: values the ring last pushed to its material + transform. */
    getRingVisualDebug(id: StationId): RingVisualDebug | null {
        const ring = this.rings[id];
        return ring ? ring.getVisualDebug() : null;
    }

    /**
     * LEAF ring_visual_states: force one ring's visual state (null releases it back to the
     * AppController push). Visual only: Conductor, CookClock and app state are untouched.
     */
    debugForceRingState(id: StationId, state: RingState | null, paused: boolean = false, progress: number = 1): void {
        const ring = this.rings[id];
        if (!ring) {
            print("AppController: debugForceRingState before onStart or unknown station '" + id + "'");
            return;
        }
        ring.debugSetState(state, paused, progress);
    }

    /** LEAF audio_cues: every chime / tick / pop / chord since the last Welcome (oldest first). */
    getCueLog(): CueEvent[] {
        return this.cues ? this.cues.getLog() : [];
    }

    isAnyCuePlaying(): boolean {
        return !!this.cues && this.cues.isAnyPlaying();
    }

    /** LEAF finish_moment: last finish sequence state (null before the first Plated). */
    getFinishInfo(): FinishInfo | null {
        return this.lastFinish;
    }

    /** LEAF scale_ghosts: the Now card lines last pushed (line 1 must name the due task while one is due). */
    getNowCardLines(): string[] {
        return [this.lastLine1, this.lastLine2];
    }

    /** LEAF scale_ghosts: which ghost is shown, its world sizes (cm) and where it sits. */
    getGhostDebug(): GhostDebug | null {
        return this.ghosts ? this.ghosts.getDebug() : null;
    }

    getRingWorldPosition(id: StationId): vec3 {
        const ring = this.rings[id];
        return ring ? ring.getRingWorldPosition() : vec3.zero();
    }

    isRingVisible(id: StationId): boolean {
        const ring = this.rings[id];
        return !!ring && ring.getRingObject().isEnabledInHierarchy;
    }

    // ---------------------------------------------------------------- debug

    // Toggles debugDrawEnabled on every collider/body under `obj` (Hard Rule 6.7).
    private setColliderDebugAll(obj: SceneObject, enable: boolean): void {
        if (isNull(obj)) return;
        const c = obj.getComponent("Physics.ColliderComponent") as ColliderComponent | null;
        if (c) c.debugDrawEnabled = enable;
        const b = obj.getComponent("Physics.BodyComponent") as ColliderComponent | null;
        if (b) b.debugDrawEnabled = enable;
        for (let i = 0; i < obj.getChildrenCount(); i++) {
            this.setColliderDebugAll(obj.getChild(i), enable);
        }
    }
}
