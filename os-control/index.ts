/**
 * OS Control Skill - Main entry point
 * Exports all tools for OpenCode
 */

export { mouseMoveTool } from "./tools/mouse_move.js";
export { mouseClickTool } from "./tools/mouse_click.js";
export { mouseDragTool } from "./tools/mouse_drag.js";
export { mouseScrollTool } from "./tools/mouse_scroll.js";
export { mousePositionTool } from "./tools/mouse_position.js";
export { keyboardTypeTool } from "./tools/keyboard_type.js";
export { keyboardPressTool } from "./tools/keyboard_press.js";
export { keyboardHotkeyTool } from "./tools/keyboard_hotkey.js";
export { windowListTool } from "./tools/window_list.js";
export { windowFocusTool } from "./tools/window_focus.js";
export { windowMoveTool } from "./tools/window_move.js";
export { windowResizeTool } from "./tools/window_resize.js";
export { windowCloseTool } from "./tools/window_close.js";
export { screenCaptureTool } from "./tools/screen_capture.js";
export { screenResolutionTool } from "./tools/screen_resolution.js";
export { shellExecTool } from "./tools/shell_exec.js";
export { displayInfoTool } from "./tools/display_info.js";

// Re-export automation library for advanced usage
export * from "./lib/automation.js";
export * from "./lib/display.js";
export * from "./lib/x11.js";
export * from "./lib/wayland.js";