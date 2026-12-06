/**
 * CookLensSceneContracts.ts — stable scene names, default layout, state colours. Constants only.
 * Must not: hold state, touch the scene, or import any component.
 */
import { StationId } from "./RecipeStore";

/** Interactable / SceneObject names LEAF scenarios address. */
export const INTERACTABLE_NAMES = {
    start: "StartButton",
    useDefaultLayout: "UseDefaultLayoutButton",
    done: "DoneButton",
    pauseResume: "PauseResumeButton",
    repeat: "RepeatButton",
    demo: "DemoButton",
    replace: "ReplaceButton",
    cookAgain: "CookAgainButton",
};

/** Child SceneObject name StationRing gives the ring mesh/collider/Interactable it builds. */
export const RING_OBJECT_NAMES: Record<StationId, string> = {
    board: "Ring_Board",
    pot: "Ring_Pot",
    pan: "Ring_Pan",
};

/** Station root names the bootstrap authors (StationRing is attached to each). */
export const STATION_ROOT_NAMES: Record<StationId, string> = {
    board: "Station_Board",
    pot: "Station_Pot",
    pan: "Station_Pan",
};

/**
 * Default layout, camera-relative cm in the camera's yaw frame (x right, y up, -z forward).
 * Build 2: one row at y -49 / z -110, x = -23 / 0 / +23 so all three rings sit inside the
 * Specs preview view (camera pitched 12 deg down, vertical FOV 36.6 deg) with a 3.8 cm gap
 * between 19.2 cm rings, and every label clears the Now card + Controls strip in screen space.
 */
export const DEFAULT_LAYOUT_BOARD_X = -23;
export const DEFAULT_LAYOUT_BOARD_Y = -65.5; // build 5: 3 cm above the (stand-in) cutting board
export const DEFAULT_LAYOUT_BOARD_Z = -110;
export const DEFAULT_LAYOUT_POT_X = 0;
export const DEFAULT_LAYOUT_POT_Y = -49;
export const DEFAULT_LAYOUT_POT_Z = -110;
export const DEFAULT_LAYOUT_PAN_X = 23;
export const DEFAULT_LAYOUT_PAN_Y = -49;
export const DEFAULT_LAYOUT_PAN_Z = -110;

export function defaultLayout(): Record<StationId, vec3> {
    return {
        board: new vec3(DEFAULT_LAYOUT_BOARD_X, DEFAULT_LAYOUT_BOARD_Y, DEFAULT_LAYOUT_BOARD_Z),
        pot: new vec3(DEFAULT_LAYOUT_POT_X, DEFAULT_LAYOUT_POT_Y, DEFAULT_LAYOUT_POT_Z),
        pan: new vec3(DEFAULT_LAYOUT_PAN_X, DEFAULT_LAYOUT_PAN_Y, DEFAULT_LAYOUT_PAN_Z),
    };
}

/** Height of the station label chip centre above its ring centre (cm). Label canvas is ~8.2 cm tall (chip 3.6 + gap 0.6 + digits 4). */
export const LABEL_OFFSET_Y_CM = 7;

export const SOON_THRESHOLD_SEC = 30;
export const DEMO_SPEED = 10;

/** "Ember & Steam" palette (design brief). RGB 0..1, alpha 1. */
export const COLOR_TEAL = new vec4(0x3f / 255, 0xe0 / 255, 0xc5 / 255, 1); // #3FE0C5 on track
export const COLOR_AMBER = new vec4(0xff / 255, 0xb5 / 255, 0x47 / 255, 1); // #FFB547 soon
export const COLOR_CORAL = new vec4(0xff / 255, 0x6b / 255, 0x5b / 255, 1); // #FF6B5B now
export const COLOR_SAGE = new vec4(0x9b / 255, 0xe0 / 255, 0x8a / 255, 1); // #9BE08A done
export const COLOR_SAFFRON = new vec4(0xff / 255, 0xd4 / 255, 0x6b / 255, 1); // #FFD46B finish
export const COLOR_GREY_TEAL = new vec4(0x6f / 255, 0x9a / 255, 0x98 / 255, 1); // #6F9A98 paused
export const COLOR_BONE = new vec4(0xf4 / 255, 0xef / 255, 0xe6 / 255, 1); // #F4EFE6 text
export const COLOR_STEAM = new vec4(0xaf / 255, 0xc3 / 255, 0xcc / 255, 1); // #AFC3CC secondary

/** Ring alpha per state. */
export const ALPHA_WAITING = 0.25;
export const ALPHA_RUNNING = 0.8;
export const ALPHA_FULL = 1.0;
export const ALPHA_IDLE = 0.25;
export const ALPHA_DONE = 0.4;
export const DONE_RING_SCALE = 0.6;
