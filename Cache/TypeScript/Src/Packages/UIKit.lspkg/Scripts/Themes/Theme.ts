import NativeLogger from "InteractionKit.lspkg/Utils/NativeLogger"
import {Style} from "./Style"

const log = new NativeLogger("Theme")

/** Canonical name of the 3.0 design system theme. */
export const SYSTEM_3_NAME = "System 3.0"

/** Serialized ComboBox value for the 3.0 theme. See THEME_NAME_ALIASES. */
export const SYSTEM_3_VALUE = "System3"

/**
 * Every spelling of the System 2.0 theme, which was removed. Serialized scenes
 * and `setTheme`/`setVariant` calls that still name it resolve to System 3.0
 * instead of failing, with a one-time warning per spelling.
 */
export const RETIRED_THEME_NAMES: ReadonlySet<string> = new Set(["System 2.0", "System2", "SnapOS2"])

/**
 * Every spelling of a theme that can reach us from serialized data or a call
 * site, mapped to its canonical name. Three groups:
 *
 * - `System3`: the identifier form used as the ComboBox *value* (the label
 *   stays "System 3.0"). Lens Studio cannot store a value containing a space in
 *   a `.ts.meta` `DefaultScriptInputs` block: it sanitizes it to an identifier,
 *   which then matches no entry in the option list and the Inspector renders the
 *   dropdown blank. Keeping values identifier-safe avoids that, and matches the
 *   convention used elsewhere in the package
 *   (`ComboBoxItem("Row Reverse", "rowReverse")`).
 * - `SnapOS3`: the name that shipped before the System rename, so pre-rename
 *   scenes and `setTheme("SnapOS3")` calls keep resolving.
 * - The retired 2.0 names (see RETIRED_THEME_NAMES), which map to System 3.0.
 */
export const THEME_NAME_ALIASES: Record<string, string> = {
  [SYSTEM_3_VALUE]: SYSTEM_3_NAME,
  SnapOS3: SYSTEM_3_NAME,
  "System 2.0": SYSTEM_3_NAME,
  System2: SYSTEM_3_NAME,
  SnapOS2: SYSTEM_3_NAME
}

const warnedRetiredNames = new Set<string>()

/**
 * Resolves any accepted theme spelling to its canonical name. Unknown names
 * pass through untouched so callers can still fail on a genuine typo.
 */
export function normalizeThemeName(name: string): string {
  if (RETIRED_THEME_NAMES.has(name) && !warnedRetiredNames.has(name)) {
    warnedRetiredNames.add(name)
    log.w(`Theme "${name}" was removed; using "${SYSTEM_3_NAME}" instead.`)
  }
  return THEME_NAME_ALIASES[name] ?? name
}

export type Theme = {
  get styles(): Record<string, Record<string, Style>>
  get name(): string
  get defaultStyleName(): string
  get defaultShapeName(): string
  get componentData(): Record<string, unknown>
}
