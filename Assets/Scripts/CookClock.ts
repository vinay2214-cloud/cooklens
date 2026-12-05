/**
 * CookClock — the single recipe-time source for CookLens.
 *
 * Owns: recipe seconds since reset, play speed (1x or demo multiplier), pause state.
 * Must not: read getTime(), touch the scene, or import anything. AppController
 * drives it by calling tick(getDeltaTime()) from its UpdateEvent.
 */
export class CookClock {
  private static readonly MAX_DT = 0.25

  private t = 0
  private paused = false
  private demo = false
  private speed = 1
  private demoMultiplier: number

  constructor(demoMultiplier: number = 10) {
    this.demoMultiplier = demoMultiplier > 0 ? demoMultiplier : 10
  }

  tick(realDt: number): void {
    if (this.paused) return
    let dt = isFinite(realDt) ? Math.max(0, realDt) : 0
    if (dt > CookClock.MAX_DT) dt = CookClock.MAX_DT
    this.t += dt * this.speed
  }

  now(): number {
    return this.t
  }

  getSpeed(): number {
    return this.speed
  }

  setSpeed(speed: number): void {
    if (!(speed > 0)) return
    this.speed = speed
  }

  setDemoMultiplier(m: number): void {
    if (!(m > 0)) return
    this.demoMultiplier = m
    if (this.demo) this.speed = m
  }

  setDemo(on: boolean): void {
    this.demo = on
    this.speed = on ? this.demoMultiplier : 1
  }

  toggleDemo(): boolean {
    this.setDemo(!this.demo)
    return this.demo
  }

  isDemo(): boolean {
    return this.demo
  }

  pause(): void {
    this.paused = true
  }

  resume(): void {
    this.paused = false
  }

  isPaused(): boolean {
    return this.paused
  }

  reset(): void {
    this.t = 0
    this.paused = false
  }
}
