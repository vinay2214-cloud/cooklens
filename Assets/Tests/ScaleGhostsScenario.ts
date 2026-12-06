/**
 * LEAF scenario scale_ghosts (02 spec sections 6 + 10, build 5):
 *  - each Board prep task shows exactly its own true-scale ghost while it is due (garlic 2.5 cm x 2 mm,
 *    1 cm dice + 3 x 3 grid, two 2.4 cm pasta discs), lying on the board surface, clear of the ring;
 *  - no ghost once the Board has nothing due;
 *  - while a task is due, Now card line 1 always names that task (the "next" branch never overwrites it);
 *  - the Preview stand-in kitchen is built in Preview and carries no colliders (cannot block a pinch).
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {findSceneObjectByName, sleep} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {app, FrameSampler, log, pinch, startToPrep, waitForWelcome} from "./CookLensLeafDriver"

const EXPECT: {[task: string]: {ghost: string; sizes: {[k: string]: number}}} = {
  slice_garlic: {ghost: "garlicSlice", sizes: {diameter: 2.5, thickness: 0.2}},
  chop_parsley: {ghost: "diceGrid", sizes: {cube: 1, grid: 3, cells: 9}},
  portion_pasta: {ghost: "pastaBundle", sizes: {diameter: 2.4, count: 2}},
}

type Sample = {current: string | null; label: string; line1: string}

function countColliders(o: SceneObject): number {
  let n = o.getComponents("Physics.ColliderComponent").length
  for (let i = 0; i < o.getChildrenCount(); i++) n += countColliders(o.getChild(i))
  return n
}

@component
export class ScaleGhostsScenario extends Scenario {
  async run(): Promise<void> {
    const interactor = new DefaultLeafInteractor("CookLensLeafInteractor")
    await waitForWelcome()
    expect(app().getGhostDebug()!.visible).toBe(null) // nothing on Welcome
    await startToPrep(interactor)

    const sampler = new FrameSampler<Sample>(() => {
      const c = app().getSnapshot().current
      return {current: c ? c.taskId : null, label: c ? c.label : "", line1: app().getNowCardLines()[0]}
    })
    const seen: string[] = []
    try {
      for (let i = 0; i < 3; i++) {
        const cur = app().getSnapshot().current
        expect(!!cur && cur.station === "board").toBe(true)
        const exp = EXPECT[cur!.taskId]
        expect(!!exp).toBe(true)
        await sleep(200)
        const g = app().getGhostDebug()!
        const sizes = Object.keys(exp.sizes).map((k) => `${k}=${(g.sizes[k] ?? -1).toFixed(2)}`).join(",")
        log(
          `ghost task=${cur!.taskId} visible=${g.visible} label="${g.label}" ${sizes} ` +
            `surface_offset_cm=${g.surfaceOffsetCm.toFixed(2)} from_ring_cm=${g.distanceFromRingCm.toFixed(1)}`,
        )
        expect(g.visible).toBe(exp.ghost)
        for (const k of Object.keys(exp.sizes)) expect(Math.abs(g.sizes[k] - exp.sizes[k]) < 0.01).toBe(true)
        expect(g.surfaceOffsetCm >= 0 && g.surfaceOffsetCm <= 0.1).toBe(true) // resting on the board (0.5 mm anti z-fight lift)
        expect(g.distanceFromRingCm > 11).toBe(true) // ring outer radius 9.6 + ghost half-width
        seen.push(g.visible!)
        await pinch(interactor, "DoneButton")
        const id = cur!.taskId
        let tries = 0
        while (app().getSnapshot().current?.taskId === id && tries++ < 200) await sleep(25)
        await sleep(300)
      }
    } finally {
      await sampler.stop()
    }
    const after = app().getGhostDebug()!
    const boardState = app().getSnapshot().stations.board.state
    log(`after prep: board=${boardState} ghost=${after.visible}`)
    expect(boardState === "now").toBe(false)
    expect(after.visible).toBe(null)

    const due = sampler.samples.filter((s) => s.current !== null && s.line1 !== "")
    const bad = due.filter((s) => s.line1.indexOf(s.label) < 0)
    log(`line1 frames_due=${due.length} overwritten=${bad.length}${bad.length ? ' e.g. "' + bad[0].line1 + '" vs ' + bad[0].label : ""}`)
    expect(due.length).toBeGreaterThan(10)
    expect(bad.length).toBe(0)

    const kitchen = findSceneObjectByName("StandInKitchen")
    const parts = kitchen ? kitchen.getChildrenCount() : 0
    const colliders = kitchen ? countColliders(kitchen) : -1
    log(`RESULT scale_ghosts seen=${seen.join("/")} stand_in=${!!kitchen} parts=${parts} colliders=${colliders} preview=${global.deviceInfoSystem.isEditor()}`)
    expect(seen.join("/")).toBe("garlicSlice/diceGrid/pastaBundle")
    expect(!!kitchen && kitchen.isEnabledInHierarchy).toBe(true)
    expect(parts).toBeGreaterThan(5)
    expect(colliders).toBe(0)
  }
}
