/**
 * RecipeStore.ts — pure data + shared domain types. No scene references.
 * Owns: StationId, Task (03 §3 verbatim), TaskState, snapshot/schedule shapes,
 *       the aglio_olio_for_two recipe, station priorities and titles.
 * Must not: touch the scene, read time, or hold mutable state.
 */

export type StationId = "board" | "pot" | "pan";

export const STATION_IDS: StationId[] = ["board", "pot", "pan"];

export interface Task {
    id: string;
    station: StationId;
    label: string; // <= 6 words
    kind: "manual" | "timed"; // manual = user confirms; timed = runs a countdown then needs ack
    durationSec?: number; // timed only (recipe time)
    after?: string[]; // dependency ids
    finishWith?: string; // conductor aligns this task's END with that task's END
    ghost?: "garlicSlice" | "diceGrid" | "pastaBundle";
    priority: number; // tie-break when two are due (lower = first)
}

export interface Recipe {
    id: string;
    title: string;
    tasks: Task[];
}

/** Conductor task lifecycle. 'soon' also covers "due but queued behind the single 'now'". */
export type TaskState = "pending" | "waiting" | "running" | "soon" | "now" | "done";

/** Ring visual state = task state + app-level states. */
export type RingState = TaskState | "idle" | "plating";

export interface StationView {
    state: TaskState | "idle"; // idle = no task left / not yet released
    remainingSec: number; // timed: seconds left on countdown; waiting: seconds until start; else 0
    totalSec: number; // timed duration, 0 for manual
    taskId: string | null;
    label: string; // task label or "" when idle
}

export interface SnapshotCurrent {
    taskId: string;
    station: StationId;
    label: string;
}

export interface SnapshotNext {
    taskId: string;
    station: StationId;
    label: string;
    inSec: number; // seconds of recipe time until it becomes due (0 = queued, due now)
}

export interface ConductorSnapshot {
    current: SnapshotCurrent | null;
    next: SnapshotNext | null;
    stations: Record<StationId, StationView>;
}

export interface ScheduleEntry {
    station: StationId;
    startSec: number | null; // recipe time the task started (timed) / became 'now' (manual)
    endSec: number | null; // timed: timer elapse time (start + duration); manual: ack time
    state: TaskState;
}

export type Schedule = Record<string, ScheduleEntry>;

/** Lower = goes first when two tasks are due together. Pot before Pan (brief §66). */
export const STATION_PRIORITY: Record<StationId, number> = { pot: 1, pan: 2, board: 3 };

export const STATION_TITLES: Record<StationId, string> = { board: "Board", pot: "Pot", pan: "Pan" };

export const RECIPE_TITLE = "Aglio e olio for two";
export const RECIPE_SUBTITLE = "Garlic, oil, spaghetti";
export const PLATING_LINE = "Toss & plate · 1 min";
export const PLATING_PILL = "Plated";

export const AGLIO_OLIO_FOR_TWO: Recipe = {
    id: "aglio_olio_for_two",
    title: RECIPE_TITLE,
    tasks: [
        // Board — manual prep, done in Prep phase one at a time
        { id: "slice_garlic", station: "board", label: "Slice 4 garlic cloves", kind: "manual", ghost: "garlicSlice", priority: STATION_PRIORITY.board },
        { id: "chop_parsley", station: "board", label: "Chop the parsley", kind: "manual", ghost: "diceGrid", priority: STATION_PRIORITY.board },
        { id: "portion_pasta", station: "board", label: "Portion 200 g spaghetti", kind: "manual", ghost: "pastaBundle", priority: STATION_PRIORITY.board },
        // Pot
        { id: "boil_water", station: "pot", label: "Bring salted water to boil", kind: "timed", durationSec: 240, priority: STATION_PRIORITY.pot },
        { id: "cook_pasta", station: "pot", label: "Add pasta, cook", kind: "timed", durationSec: 540, after: ["boil_water"], priority: STATION_PRIORITY.pot },
        { id: "reserve_water", station: "pot", label: "Reserve a cup of water", kind: "manual", after: ["cook_pasta"], priority: STATION_PRIORITY.pot },
        // Pan
        { id: "garlic_oil", station: "pan", label: "Garlic in oil, low heat", kind: "timed", durationSec: 240, finishWith: "cook_pasta", priority: STATION_PRIORITY.pan },
        { id: "toss", station: "pan", label: "Toss pasta with garlic oil", kind: "manual", after: ["reserve_water", "garlic_oil"], priority: STATION_PRIORITY.pan },
    ],
};

/** Board prep tasks (Prep phase). Cooking may only begin when all are done. */
export const BOARD_PREP_TASK_IDS: string[] = ["slice_garlic", "chop_parsley", "portion_pasta"];

/** Tasks released when the Cooking phase begins. */
export const COOKING_TASK_IDS: string[] = ["boil_water", "cook_pasta", "reserve_water", "garlic_oil", "toss"];

export function getRecipe(): Recipe {
    return AGLIO_OLIO_FOR_TWO;
}

/** m:ss for a non-negative number of seconds (rounded up so a countdown never shows 0:00 early). */
export function formatMmSs(sec: number): string {
    const s = Math.max(0, Math.ceil(sec - 1e-6));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
}
