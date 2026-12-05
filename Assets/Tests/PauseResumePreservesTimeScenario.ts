/**
 * LEAF scenario pause_resume_preserves_time: during Cooking (1x clock), pinch PauseResumeButton,
 * wait, pinch it again; the recipe clock must not move while paused and the Pot's remaining time
 * right after resume must equal the remaining time right before pause within +/-0.1 s.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep, waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {app, FrameSampler, log, pinch, startToPrep, stateOf} from "./CookLensLeafDriver"

const TOLERANCE_S = 0.1
const PAUSE_HOLD_MS = 2000

type Sample = {now: number; paused: boolean; rem: number; state: string}

@component
export class PauseResumePreservesTimeScenario extends Scenario {
  async run(): Promise<void> {
    const interactor = new DefaultLeafInteractor("CookLensLeafInteractor")
    await startToPrep(interactor)
    // Board prep: 3 manual tasks, each acknowledged with a DoneButton pinch.
    for (let i = 0; i < 3 && app().getAppState() === "Prep"; i++) {
      await waitUntil(() => app().getCoralCount() === 1, 5000, () => "no coral prep task; state=" + stateOf())
      const id = app().getSnapshot().current!.taskId
      await pinch(interactor, "DoneButton")
      await waitUntil(() => app().getSnapshot().current?.taskId !== id, 5000, () => "prep task not completed: " + id)
      await sleep(250)
    }
    await waitUntil(() => app().getAppState() === "Cooking", 5000, () => "did not reach Cooking; state=" + stateOf())
    await waitUntil(() => app().getSnapshot().stations.pot.state === "running", 5000, () => "pot not running")
    const speed = app().getClockSpeed()
    await sleep(1000) // let the clock visibly run first

    const sampler = new FrameSampler<Sample>(() => {
      const a = app()
      return {now: a.getClockNow(), paused: a.isClockPaused(), rem: a.getStationRemainingSec("pot"), state: a.getAppState()}
    })

    await pinch(interactor, "PauseResumeButton")
    await waitUntil(() => app().isClockPaused(), 5000, () => "PauseResume pinch did not pause; state=" + stateOf())
    expect(app().getAppState()).toBe("Paused")
    const clockAtPause = app().getClockNow()
    const remAtPause = app().getStationRemainingSec("pot")
    await sleep(PAUSE_HOLD_MS)
    const clockAfterHold = app().getClockNow()
    const remAfterHold = app().getStationRemainingSec("pot")
    expect(app().getAppState()).toBe("Paused")

    await pinch(interactor, "PauseResumeButton")
    await waitUntil(() => !app().isClockPaused(), 5000, () => "PauseResume pinch did not resume; state=" + stateOf())
    await sleep(300)
    const samples = await sampler.stop()

    // Last un-paused sample before the pause, first un-paused sample after the resume.
    const firstPausedIdx = samples.findIndex((s) => s.paused)
    let lastPausedIdx = -1
    for (let i = samples.length - 1; i >= 0; i--) if (samples[i].paused) { lastPausedIdx = i; break }
    expect(firstPausedIdx > 0).toBe(true)
    expect(lastPausedIdx >= firstPausedIdx && lastPausedIdx < samples.length - 1).toBe(true)
    const before = samples[firstPausedIdx - 1]
    const after = samples[lastPausedIdx + 1]
    let pausedClockSpan = 0
    for (let i = firstPausedIdx; i <= lastPausedIdx; i++) {
      pausedClockSpan = Math.max(pausedClockSpan, Math.abs(samples[i].now - samples[firstPausedIdx].now))
    }
    const remDelta = Math.abs(after.rem - before.rem)
    const realPausedS = (lastPausedIdx - firstPausedIdx + 1)
    log(
      `RESULT pause_resume_preserves_time speed=${speed} rem_before=${before.rem.toFixed(4)} rem_after=${after.rem.toFixed(4)} ` +
        `delta_s=${remDelta.toFixed(4)} clock_at_pause=${clockAtPause.toFixed(4)} clock_after_${PAUSE_HOLD_MS}ms=${clockAfterHold.toFixed(4)} ` +
        `rem_at_pause=${remAtPause.toFixed(4)} rem_after_hold=${remAfterHold.toFixed(4)} paused_frames=${realPausedS} ` +
        `paused_clock_span=${pausedClockSpan.toFixed(6)} state_after=${app().getAppState()}`,
    )

    expect(clockAfterHold).toBe(clockAtPause)
    expect(remAfterHold).toBe(remAtPause)
    expect(pausedClockSpan).toBe(0)
    expect(remDelta).toBeLessThan(TOLERANCE_S)
    expect(app().getAppState()).toBe("Cooking")
    expect(app().isClockPaused()).toBe(false)
  }
}
