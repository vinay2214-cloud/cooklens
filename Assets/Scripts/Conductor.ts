/**
 * Conductor.ts — the pure scheduler for the CookLens recipe.
 * Owns: task lifecycle (pending/waiting/running/soon/now/done), dependency + finishWith
 *       solving, the ONE-DUE rule (at most one 'now' task), snapshots and the schedule.
 * Size: >400 lines because the scheduler is one cohesive state machine (LEAF-tested); splitting it would leak internals.
 * Must not: hold scene references, read getTime(), or be a @component. All time arrives
 *       as `recipeNow` (recipe seconds) arguments.
 */

import Event, { PublicApi } from "InteractionKit.lspkg/Utils/Event";
import {
    Task,
    StationId,
    STATION_IDS,
    TaskState,
    StationView,
    ConductorSnapshot,
    Schedule,
    ScheduleEntry,
} from "./RecipeStore";

export interface ConductorTaskEvent {
    taskId: string;
    station: StationId;
    recipeSec: number;
}

interface TaskRecord {
    task: Task;
    index: number; // original recipe index (tie-break)
    topo: number; // topological order index
    released: boolean;
    state: TaskState;
    due: boolean; // timer elapsed (timed) or ready (manual); queued as 'soon' or promoted to 'now'
    dueAt: number | null;
    startSec: number | null;
    endSec: number | null;
    plannedStart: number | null; // finishWith tasks while waiting
    emittedScheduled: boolean;
    emittedStarted: boolean;
    emittedSoon: boolean;
}

const MAX_PASSES = 16;
const EPS = 1e-6;

export class Conductor {
    public debug: boolean = false;

    private records: TaskRecord[] = []; // topo order
    private byId: { [id: string]: TaskRecord } = {};
    private soonThresholdSec: number;
    private lastNow: number = 0;
    private allDoneEmitted: boolean = false;

    private scheduledEvent = new Event<ConductorTaskEvent>();
    private startedEvent = new Event<ConductorTaskEvent>();
    private soonEvent = new Event<ConductorTaskEvent>();
    private nowEvent = new Event<ConductorTaskEvent>();
    private doneEvent = new Event<ConductorTaskEvent>();
    private allDoneEvent = new Event<void>();

    constructor(tasks: Task[], soonThresholdSec: number = 30) {
        this.soonThresholdSec = soonThresholdSec;
        this.buildTopo(tasks || []);
    }

    get onTaskScheduled(): PublicApi<ConductorTaskEvent> {
        return this.scheduledEvent;
    }
    get onTaskStarted(): PublicApi<ConductorTaskEvent> {
        return this.startedEvent;
    }
    get onTaskSoon(): PublicApi<ConductorTaskEvent> {
        return this.soonEvent;
    }
    get onTaskNow(): PublicApi<ConductorTaskEvent> {
        return this.nowEvent;
    }
    get onTaskDone(): PublicApi<ConductorTaskEvent> {
        return this.doneEvent;
    }
    get onAllDone(): PublicApi<void> {
        return this.allDoneEvent;
    }

    // ---------------------------------------------------------------- control

    reset(): void {
        for (const r of this.records) {
            r.released = false;
            r.state = "pending";
            r.due = false;
            r.dueAt = null;
            r.startSec = null;
            r.endSec = null;
            r.plannedStart = null;
            r.emittedScheduled = false;
            r.emittedStarted = false;
            r.emittedSoon = false;
        }
        this.allDoneEmitted = false;
        this.lastNow = 0;
    }

    setSoonThreshold(sec: number): void {
        this.soonThresholdSec = Math.max(0, sec);
    }

    release(taskIds: string[], recipeNow: number): void {
        for (const id of taskIds || []) {
            const r = this.byId[id];
            if (r) {
                r.released = true;
            } else if (this.debug) {
                print("[Conductor] release: unknown task " + id);
            }
        }
        this.update(recipeNow);
    }

    update(recipeNow: number): void {
        this.lastNow = recipeNow;
        for (let pass = 0; pass < MAX_PASSES; pass++) {
            let changed = false;
            for (const r of this.records) {
                if (this.stepTask(r, recipeNow)) changed = true;
            }
            if (this.promote(recipeNow)) changed = true;
            if (!changed) break;
        }
        if (!this.allDoneEmitted && this.records.length > 0 && this.isAllDone()) {
            this.allDoneEmitted = true;
            this.log("all done @" + recipeNow.toFixed(1));
            this.allDoneEvent.invoke();
        }
    }

    complete(recipeNow: number): string | null {
        const r = this.findNow();
        if (!r) return null;
        r.state = "done";
        r.due = false;
        if (r.task.kind === "manual") {
            r.endSec = recipeNow;
        }
        this.log("done " + r.task.id + " @" + recipeNow.toFixed(1));
        this.doneEvent.invoke(this.evt(r, recipeNow));
        this.update(recipeNow);
        return r.task.id;
    }

    completeStation(station: StationId, recipeNow: number): string | null {
        const r = this.findNow();
        if (!r || r.task.station !== station) return null;
        return this.complete(recipeNow);
    }

    // ---------------------------------------------------------------- queries

    getNowTaskId(): string | null {
        const r = this.findNow();
        return r ? r.task.id : null;
    }

    getTaskState(taskId: string): TaskState {
        const r = this.byId[taskId];
        return r ? r.state : "pending";
    }

    isDone(taskId: string): boolean {
        const r = this.byId[taskId];
        return !!r && r.state === "done";
    }

    areDone(taskIds: string[]): boolean {
        for (const id of taskIds || []) {
            if (!this.isDone(id)) return false;
        }
        return true;
    }

    isAllDone(): boolean {
        for (const r of this.records) {
            if (r.state !== "done") return false;
        }
        return true;
    }

    getCoralCount(): number {
        let n = 0;
        for (const r of this.records) {
            if (r.state === "now") n++;
        }
        return n;
    }

    getStationRemainingSec(station: StationId): number {
        return this.snapshot().stations[station].remainingSec;
    }

    snapshot(): ConductorSnapshot {
        const now = this.lastNow;
        const nowRec = this.findNow();
        const current = nowRec
            ? { taskId: nowRec.task.id, station: nowRec.task.station, label: nowRec.task.label }
            : null;

        // next: smallest time-until-due among scheduled/ready, non-done, non-now tasks
        let best: TaskRecord | null = null;
        let bestIn = 0;
        for (const r of this.records) {
            let inSec: number;
            if (r.state === "soon" || r.state === "running") {
                inSec = r.due ? 0 : Math.max(0, (r.endSec as number) - now);
            } else if (r.state === "waiting") {
                const dur = r.task.durationSec || 0;
                inSec = Math.max(0, (r.plannedStart as number) + dur - now);
            } else {
                continue;
            }
            if (
                !best ||
                inSec < bestIn - EPS ||
                (Math.abs(inSec - bestIn) <= EPS && this.tieLess(r, best))
            ) {
                best = r;
                bestIn = inSec;
            }
        }
        const next = best
            ? { taskId: best.task.id, station: best.task.station, label: best.task.label, inSec: bestIn }
            : null;

        const stations = {} as Record<StationId, StationView>;
        for (const s of STATION_IDS) {
            stations[s] = this.stationView(s, now);
        }
        return { current, next, stations };
    }

    getSchedule(): Schedule {
        const out: Schedule = {};
        for (const r of this.records) {
            const e: ScheduleEntry = {
                station: r.task.station,
                startSec: r.startSec,
                endSec: r.endSec,
                state: r.state,
            };
            out[r.task.id] = e;
        }
        return out;
    }

    // ---------------------------------------------------------------- internals

    private buildTopo(tasks: Task[]): void {
        const ids: { [id: string]: boolean } = {};
        for (const t of tasks) ids[t.id] = true;
        const placed: { [id: string]: boolean } = {};
        const remaining = tasks.map((t, i) => ({ t, i }));
        const ordered: { t: Task; i: number }[] = [];
        const prereqs = (t: Task): string[] => {
            const list = (t.after || []).slice();
            if (t.finishWith) list.push(t.finishWith);
            return list.filter((d) => ids[d] && d !== t.id);
        };
        while (remaining.length > 0) {
            let pick = -1;
            for (let k = 0; k < remaining.length; k++) {
                if (prereqs(remaining[k].t).every((d) => placed[d])) {
                    pick = k;
                    break;
                }
            }
            if (pick < 0) {
                // cycle: fall back to recipe order for what is left
                if (this.debug) print("[Conductor] dependency cycle; appending in recipe order");
                pick = 0;
            }
            const item = remaining.splice(pick, 1)[0];
            placed[item.t.id] = true;
            ordered.push(item);
        }
        this.records = ordered.map((o, topo) => ({
            task: o.t,
            index: o.i,
            topo,
            released: false,
            state: "pending" as TaskState,
            due: false,
            dueAt: null,
            startSec: null,
            endSec: null,
            plannedStart: null,
            emittedScheduled: false,
            emittedStarted: false,
            emittedSoon: false,
        }));
        this.byId = {};
        for (const r of this.records) this.byId[r.task.id] = r;
    }

    private isReady(r: TaskRecord): boolean {
        if (!r.released) return false;
        for (const d of r.task.after || []) {
            const dep = this.byId[d];
            if (dep && dep.state !== "done") return false;
        }
        return true;
    }

    /** Planned start for a finishWith task, or null if its target has not started. */
    private solvePlannedStart(r: TaskRecord): number | null {
        const target = this.byId[r.task.finishWith as string];
        if (!target) return null;
        if (target.startSec === null) return null;
        const targetEnd =
            target.task.kind === "timed"
                ? target.startSec + (target.task.durationSec || 0)
                : target.endSec !== null
                ? target.endSec
                : target.startSec;
        return targetEnd - (r.task.durationSec || 0);
    }

    /** Advance one task by one step. Returns true if anything changed. */
    private stepTask(r: TaskRecord, now: number): boolean {
        if (r.state === "done" || r.state === "now") return false;

        if (r.state === "pending" || r.state === "waiting") {
            if (!this.isReady(r)) {
                if (r.state === "waiting") {
                    r.state = "pending";
                    r.plannedStart = null;
                    return true;
                }
                return false;
            }
            if (r.task.kind === "manual") {
                r.due = true;
                r.dueAt = now;
                r.state = "soon";
                this.log("ready " + r.task.id + " @" + now.toFixed(1));
                this.emitStarted(r, now);
                return true;
            }
            // timed
            if (r.task.finishWith && this.byId[r.task.finishWith]) {
                const planned = this.solvePlannedStart(r);
                if (planned === null) {
                    if (r.state === "waiting") {
                        r.state = "pending";
                        r.plannedStart = null;
                        return true;
                    }
                    return false;
                }
                if (now + EPS >= planned) {
                    this.startTimed(r, planned, now);
                    return true;
                }
                const changed = r.state !== "waiting" || r.plannedStart !== planned;
                r.state = "waiting";
                r.plannedStart = planned;
                if (!r.emittedScheduled) {
                    r.emittedScheduled = true;
                    this.log("scheduled " + r.task.id + " start @" + planned.toFixed(1));
                    this.scheduledEvent.invoke(this.evt(r, planned));
                }
                return changed;
            }
            this.startTimed(r, now, now);
            return true;
        }

        // running / soon (timed countdown, or queued due)
        if (r.due) return false;
        if (r.task.kind !== "timed" || r.endSec === null) return false;
        const remaining = r.endSec - now;
        if (remaining <= EPS) {
            r.due = true;
            r.dueAt = r.endSec;
            r.state = "soon";
            this.emitSoon(r, now);
            this.log("due " + r.task.id + " @" + r.endSec.toFixed(1));
            return true;
        }
        const target: TaskState = remaining <= this.soonThresholdSec + EPS ? "soon" : "running";
        if (target === "soon") this.emitSoon(r, now);
        if (r.state !== target) {
            r.state = target;
            return true;
        }
        return false;
    }

    private startTimed(r: TaskRecord, startSec: number, now: number): void {
        r.startSec = startSec;
        r.endSec = startSec + (r.task.durationSec || 0);
        r.plannedStart = null;
        r.state = "running";
        if (!r.emittedScheduled) {
            r.emittedScheduled = true;
            this.scheduledEvent.invoke(this.evt(r, startSec));
        }
        this.log("started " + r.task.id + " @" + startSec.toFixed(1) + " -> " + r.endSec.toFixed(1));
        this.emitStarted(r, now);
    }

    private emitStarted(r: TaskRecord, now: number): void {
        if (r.emittedStarted) return;
        r.emittedStarted = true;
        this.startedEvent.invoke(this.evt(r, r.startSec !== null ? r.startSec : now));
    }

    private emitSoon(r: TaskRecord, now: number): void {
        if (r.emittedSoon || r.task.kind !== "timed") return;
        r.emittedSoon = true;
        this.soonEvent.invoke(this.evt(r, now));
    }

    /** ONE-DUE rule: if nothing is 'now', promote the best due task. */
    private promote(now: number): boolean {
        if (this.findNow()) return false;
        let best: TaskRecord | null = null;
        for (const r of this.records) {
            if (!r.due || r.state !== "soon") continue;
            if (!best || this.promoteLess(r, best)) best = r;
        }
        if (!best) return false;
        best.state = "now";
        if (best.task.kind === "manual") best.startSec = now;
        this.log("now " + best.task.id + " @" + now.toFixed(1));
        this.nowEvent.invoke(this.evt(best, now));
        return true;
    }

    /** Queue order: the task that became due earliest goes first, so a task already
     *  waiting is never overtaken by one that only just became ready. Station priority
     *  (Pot before Pan) breaks ties between tasks due at the same moment. */
    private promoteLess(a: TaskRecord, b: TaskRecord): boolean {
        const da = a.dueAt !== null ? a.dueAt : Infinity;
        const db = b.dueAt !== null ? b.dueAt : Infinity;
        if (Math.abs(da - db) > EPS) return da < db;
        if (a.task.priority !== b.task.priority) return a.task.priority < b.task.priority;
        return a.index < b.index;
    }

    private tieLess(a: TaskRecord, b: TaskRecord): boolean {
        if (a.task.priority !== b.task.priority) return a.task.priority < b.task.priority;
        return a.index < b.index;
    }

    private findNow(): TaskRecord | null {
        for (const r of this.records) {
            if (r.state === "now") return r;
        }
        return null;
    }

    private stationView(station: StationId, now: number): StationView {
        const mine = this.records.filter((r) => r.task.station === station);
        const order: TaskState[] = ["now", "soon", "running", "waiting"];
        for (const st of order) {
            const r = mine.find((x) => x.state === st);
            if (!r) continue;
            let remainingSec = 0;
            if ((st === "running" || st === "soon" || st === "now") && r.task.kind === "timed" && r.endSec !== null) {
                remainingSec = Math.max(0, r.endSec - now);
            } else if (st === "waiting" && r.plannedStart !== null) {
                remainingSec = Math.max(0, r.plannedStart - now);
            }
            return {
                state: st,
                remainingSec,
                totalSec: r.task.kind === "timed" ? r.task.durationSec || 0 : 0,
                taskId: r.task.id,
                label: r.task.label,
            };
        }
        if (mine.length > 0 && mine.every((r) => r.state === "done")) {
            const last = mine[mine.length - 1];
            return {
                state: "done",
                remainingSec: 0,
                totalSec: last.task.kind === "timed" ? last.task.durationSec || 0 : 0,
                taskId: last.task.id,
                label: last.task.label,
            };
        }
        const pendingReleased = mine.find((r) => r.state !== "done" && r.released);
        if (pendingReleased) {
            return {
                state: "pending",
                remainingSec: 0,
                totalSec: pendingReleased.task.kind === "timed" ? pendingReleased.task.durationSec || 0 : 0,
                taskId: pendingReleased.task.id,
                label: pendingReleased.task.label,
            };
        }
        return { state: "idle", remainingSec: 0, totalSec: 0, taskId: null, label: "" };
    }

    private evt(r: TaskRecord, recipeSec: number): ConductorTaskEvent {
        return { taskId: r.task.id, station: r.task.station, recipeSec };
    }

    private log(msg: string): void {
        if (this.debug) print("[Conductor] " + msg);
    }
}
