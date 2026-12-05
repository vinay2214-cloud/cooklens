import {Singleton} from "InteractionKit.lspkg/Decorators/Singleton"
import {System3} from "./System-3.0/System3"
import {normalizeThemeName, Theme} from "./Theme"

/**
 * Global registry and source of truth for active UI theme resolution.
 * ThemeManager can set the startup value, but all consumers read from here.
 */
@Singleton
export class ThemeService {
  public static getInstance: () => ThemeService

  private _currentTheme: Theme = System3
  private _themes: Map<string, Theme> = new Map()

  public constructor() {
    this.registerTheme(System3)
  }

  public get currentTheme(): Theme {
    return this._currentTheme
  }

  /**
   * Sets the active theme used by runtime style lookups.
   * Note: This only affects visuals created after the theme is set.
   * Existing visuals are not dynamically updated. It is recommended
   * to only set the theme at startup.
   */
  public setTheme(theme: Theme): void {
    this._currentTheme = theme
  }

  public registerTheme(theme: Theme): void {
    this._themes.set(theme.name, theme)
  }

  /**
   * Looks up a registered theme by name. Names are normalized first, so the
   * pre-rename "SnapOS3" and the retired System 2.0 names resolve to System 3.0.
   */
  public getTheme(name: string): Theme | undefined {
    return this._themes.get(normalizeThemeName(name))
  }
}
