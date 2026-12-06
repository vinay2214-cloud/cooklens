/**
 * LEAF scenario audio_cues_due_only (02 spec section 4, build 4):
 *  1. The first due task chimes from its own station only, and the chime repeats while it stays `now`
 *     (every 6 recipe s at DEMO x10, floored at MIN_REPEAT_REAL_SEC real s). Steam is on for that ring only.
 *  2. Pause silences it: no chime while paused, steam off.
 *  3. Pinching the ring completes it: a confirm pop for that task, and that task never chimes again.
 *  4. Over the full run: every chime came from the station that was due in that frame, never from
 *     another station, and no task chimed after its completion pop.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep, waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {app, driveToDone, ensureDemo, log, pinch, RING_NAMES, startToPrep, stateOf, waitForWelcome} from "./CookLensLeafDriver"
import {MIN_REPEAT_REAL_SEC} from "../Scripts/AudioCues"

const HOLD_S = 4
const PAUSE_S = 2.5
const AFTER_S = 2.5

@component
export class AudioCuesScenario extends Scenario {
  async run(): Promise<void> {
    const interactor = new DefaultLeafInteractor("CookLensLeafInteractor")
    await waitForWelcome()
    await startToPrep(interactor)
    await ensureDemo(interactor)

    // ---- 1. first due task: chime from its station, repeated while untouched
    await waitUntil(() => app().getCoralCount() === 1 && !!app().getSnapshot().current, 10000, () => "nothing became due; state=" + stateOf())
    const cur = app().getSnapshot().current!
    const task = cur.taskId
    const station = cur.station
    await sleep(HOLD_S * 1000)
    const held = app().getCueLog().filter((e) => e.kind === "chime" && e.taskId === task)
    const others = app().getCueLog().filter((e) => e.kind === "chime" && e.station !== station)
    const steamDue = !!app().getRingVisualDebug(station)?.steam
    const steamOthers = (["board", "pot", "pan"] as const).filter((id) => id !== station && app().getRingVisualDebug(id)?.steam)
    const minExpected = Math.floor(HOLD_S / MIN_REPEAT_REAL_SEC) // initial + repeats, minus one for frame slack
    log(`audio_cues hold: task=${task} station=${station} chimes=${held.length} (>= ${minExpected}) other_station_chimes=${others.length} steam_due=${steamDue} steam_others=[${steamOthers}]`)
    expect(held.length).toBeGreaterThan(minExpected - 1)
    expect(others.length).toBe(0)
    expect(held.every((e) => e.station === station && e.dueStation === station)).toBe(true)
    expect(steamDue).toBe(true)
    expect(steamOthers.length).toBe(0)

    // ---- 2. pause: silence
    await pinch(interactor, "PauseResumeButton")
    await waitUntil(() => app().getAppState() === "Paused", 3000, () => "did not pause; state=" + stateOf())
    const nPaused = app().getCueLog().length
    await sleep(PAUSE_S * 1000)
    const chimesWhilePaused = app().getCueLog().slice(nPaused).filter((e) => e.kind === "chime").length
    const steamPaused = !!app().getRingVisualDebug(station)?.steam
    const playingPaused = app().isAnyCuePlaying()
    log(`audio_cues paused: chimes=${chimesWhilePaused} steam=${steamPaused} playing=${playingPaused}`)
    expect(chimesWhilePaused).toBe(0)
    expect(steamPaused).toBe(false)
    expect(playingPaused).toBe(false)
    await sleep(300)
    await pinch(interactor, "PauseResumeButton")
    await waitUntil(() => app().getAppState() !== "Paused", 3000, () => "did not resume; state=" + stateOf())

    // ---- 3. complete via the ring: pop, then no more chimes for that task
    await sleep(300)
    await pinch(interactor, RING_NAMES[station])
    await waitUntil(() => {
      const c = app().getSnapshot().current
      return c === null || c.taskId !== task
    }, 5000, () => `ring pinch did not complete ${task}; state=${stateOf()}`)
    const tDone = getTime()
    await sleep(AFTER_S * 1000)
    const log1 = app().getCueLog()
    const pop = log1.find((e) => e.kind === "pop" && e.taskId === task)
    const lateChimes = log1.filter((e) => e.kind === "chime" && e.taskId === task && e.realSec > tDone + 0.05)
    log(`audio_cues complete: pop=${!!pop} late_chimes=${lateChimes.length}`)
    expect(!!pop).toBe(true)
    expect(lateChimes.length).toBe(0)

    // ---- 4. rest of the run: invariants over every cue
    await driveToDone(interactor, {useRings: true, deadlineMs: 150000})
    const all = app().getCueLog()
    const chimes = all.filter((e) => e.kind === "chime")
    const wrongStation = chimes.filter((e) => e.dueStation === null || e.station !== e.dueStation)
    const popAt: {[task: string]: number} = {}
    for (const e of all) if (e.kind === "pop" && e.taskId && popAt[e.taskId] === undefined) popAt[e.taskId] = e.realSec
    const afterPop = chimes.filter((e) => e.taskId && popAt[e.taskId] !== undefined && e.realSec > popAt[e.taskId])
    const tasksChimed = Object.keys(chimes.reduce((m, e) => ((m[e.taskId || "?"] = 1), m), {} as {[k: string]: number}))
    const ticks = all.filter((e) => e.kind === "tick").length
    log(
      `RESULT audio_cues_due_only chimes=${chimes.length} tasks_chimed=[${tasksChimed}] pops=${Object.keys(popAt).length} ` +
        `ticks=${ticks} wrong_station=${wrongStation.length} chime_after_pop=${afterPop.length} state=${stateOf()}`,
    )
    expect(app().getAppState()).toBe("Done")
    expect(wrongStation.length).toBe(0)
    expect(afterPop.length).toBe(0)
    expect(tasksChimed.length).toBeGreaterThan(4)
  }
}
