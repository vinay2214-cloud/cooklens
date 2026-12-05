import {System3} from "./System-3.0/System3"
import {ThemeService} from "./ThemeService"

/**
 * Scene-level bootstrap component for selecting the initial global UI theme.
 * If this component is absent, ThemeService falls back to System3.
 */
@component
export class ThemeManager extends BaseScriptComponent {
  @input
  @widget(new ComboBoxWidget([new ComboBoxItem("System 3.0", "System3")]))
  private _theme: string = "System3"

  public onAwake() {
    // ThemeService remains the runtime source of truth after this initial set.
    const mgr = ThemeService.getInstance()
    // getTheme normalizes, so a scene serialized with a retired 2.0 name
    // (or the pre-rename "SnapOS3") still lands on System 3.0.
    mgr.setTheme(mgr.getTheme(this._theme) ?? System3)
  }
}
