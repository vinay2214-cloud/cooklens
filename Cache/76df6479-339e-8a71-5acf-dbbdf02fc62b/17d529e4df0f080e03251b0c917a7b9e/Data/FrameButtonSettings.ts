// Shared sizing for frame buttons. ButtonHandler (close) and RightDrawer
// (follow + custom items) both reference these so a designer can tune
// button + icon sizing in one place and the two paths can't drift.

export type FrameButtonSettings = {
  buttonSize: number
  iconSize: number
  /** Inset value passed to FrameVisual.getButtonAnchor. */
  offset: number
}

export const FRAME_BUTTON_SETTINGS: FrameButtonSettings = {
  buttonSize: 3.75,
  iconSize: 2,
  offset: 0.75
}
