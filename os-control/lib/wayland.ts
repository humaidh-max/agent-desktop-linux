/**
 * Wayland automation using ydotool and wtype
 */

import { execSync } from "child_process";
import { commandExists } from "./display.js";

const YDOTOOL = "ydotool";
const WTYPE = "wtype";

// Check if ydotool daemon is running
function isYdotoolRunning(): boolean {
  try {
    execSync("pgrep -x ydotoold", { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function runYdotool(args: string): string {
  if (!isYdotoolRunning()) {
    throw new Error("ydotoold daemon not running. Start it with: sudo ydotoold");
  }
  try {
    return execSync(`${YDOTOOL} ${args}`, { encoding: "utf-8", timeout: 5000 }).trim();
  } catch (e) {
    throw new Error(`ydotool failed: ${e}`);
  }
}

function runWtype(args: string): string {
  try {
    return execSync(`${WTYPE} ${args}`, { encoding: "utf-8", timeout: 5000 }).trim();
  } catch (e) {
    throw new Error(`wtype failed: ${e}`);
  }
}

// Mouse functions (ydotool only)
export function waylandMouseMove(x: number, y: number): void {
  runYdotool(`mousemove -x ${x} -y ${y}`);
}

export function waylandMouseMoveRelative(dx: number, dy: number): void {
  runYdotool(`mousemove --relative -x ${dx} -y ${dy}`);
}

export function waylandMouseClick(button: "left" | "middle" | "right" = "left", repeat = 1): void {
  const btnMap = { left: "BTN_LEFT", middle: "BTN_MIDDLE", right: "BTN_RIGHT" };
  for (let i = 0; i < repeat; i++) {
    runYdotool(`click ${btnMap[button]}`);
  }
}

export function waylandMouseDown(button: "left" | "middle" | "right" = "left"): void {
  const btnMap = { left: "BTN_LEFT", middle: "BTN_MIDDLE", right: "BTN_RIGHT" };
  runYdotool(`mousedown ${btnMap[button]}`);
}

export function waylandMouseUp(button: "left" | "middle" | "right" = "left"): void {
  const btnMap = { left: "BTN_LEFT", middle: "BTN_MIDDLE", right: "BTN_RIGHT" };
  runYdotool(`mouseup ${btnMap[button]}`);
}

export function waylandMouseDrag(startX: number, startY: number, endX: number, endY: number, button: "left" | "middle" | "right" = "left"): void {
  const btnMap = { left: "BTN_LEFT", middle: "BTN_MIDDLE", right: "BTN_RIGHT" };
  runYdotool(`mousemove -x ${startX} -y ${startY} mousedown ${btnMap[button]} mousemove -x ${endX} -y ${endY} mouseup ${btnMap[button]}`);
}

export function waylandMouseScroll(direction: "up" | "down" | "left" | "right", amount = 1): void {
  const btnMap = { up: "REL_WHEEL", down: "REL_WHEEL", left: "REL_HWHEEL", right: "REL_HWHEEL" };
  const valueMap = { up: 1, down: -1, left: -1, right: 1 };
  
  for (let i = 0; i < amount; i++) {
    runYdotool(`mousescroll ${btnMap[direction]} ${valueMap[direction]}`);
  }
}

// Keyboard functions (prefer wtype for typing, ydotool for key presses)
export function waylandKeyboardType(text: string, delay = 12): void {
  // wtype is better for text input on Wayland
  if (commandExists(WTYPE)) {
    // Escape for shell
    const escaped = text.replace(/'/g, "'\\''");
    runWtype(`-d ${delay} '${escaped}'`);
  } else {
    // Fallback to ydotool
    const escaped = text.replace(/["$`\\]/g, "\\$&");
    runYdotool(`type "${escaped}"`);
  }
}

export function waylandKeyboardPress(key: string): void {
  // Convert common key names to ydotool format
  const keyMap: Record<string, string> = {
    "enter": "KEY_ENTER",
    "esc": "KEY_ESC",
    "escape": "KEY_ESC",
    "tab": "KEY_TAB",
    "space": "KEY_SPACE",
    "backspace": "KEY_BACKSPACE",
    "delete": "KEY_DELETE",
    "up": "KEY_UP",
    "down": "KEY_DOWN",
    "left": "KEY_LEFT",
    "right": "KEY_RIGHT",
    "home": "KEY_HOME",
    "end": "KEY_END",
    "pageup": "KEY_PAGEUP",
    "pagedown": "KEY_PAGEDOWN",
    "f1": "KEY_F1", "f2": "KEY_F2", "f3": "KEY_F3", "f4": "KEY_F4",
    "f5": "KEY_F5", "f6": "KEY_F6", "f7": "KEY_F7", "f8": "KEY_F8",
    "f9": "KEY_F9", "f10": "KEY_F10", "f11": "KEY_F11", "f12": "KEY_F12",
    "ctrl": "KEY_LEFTCTRL", "control": "KEY_LEFTCTRL",
    "alt": "KEY_LEFTALT",
    "shift": "KEY_LEFTSHIFT",
    "super": "KEY_LEFTMETA", "win": "KEY_LEFTMETA", "cmd": "KEY_LEFTMETA",
  };
  
  const ydotoolKey = keyMap[key.toLowerCase()] || key.toUpperCase();
  runYdotool(`key ${ydotoolKey}:1 ${ydotoolKey}:0`);
}

export function waylandKeyboardKeyDown(key: string): void {
  const keyMap: Record<string, string> = {
    "ctrl": "KEY_LEFTCTRL", "control": "KEY_LEFTCTRL",
    "alt": "KEY_LEFTALT",
    "shift": "KEY_LEFTSHIFT",
    "super": "KEY_LEFTMETA", "win": "KEY_LEFTMETA", "cmd": "KEY_LEFTMETA",
  };
  const ydotoolKey = keyMap[key.toLowerCase()] || key.toUpperCase();
  runYdotool(`key ${ydotoolKey}:1`);
}

export function waylandKeyboardKeyUp(key: string): void {
  const keyMap: Record<string, string> = {
    "ctrl": "KEY_LEFTCTRL", "control": "KEY_LEFTCTRL",
    "alt": "KEY_LEFTALT",
    "shift": "KEY_LEFTSHIFT",
    "super": "KEY_LEFTMETA", "win": "KEY_LEFTMETA", "cmd": "KEY_LEFTMETA",
  };
  const ydotoolKey = keyMap[key.toLowerCase()] || key.toUpperCase();
  runYdotool(`key ${ydotoolKey}:0`);
}

export function waylandKeyboardHotkey(...keys: string[]): void {
  const keyMap: Record<string, string> = {
    "ctrl": "KEY_LEFTCTRL", "control": "KEY_LEFTCTRL",
    "alt": "KEY_LEFTALT",
    "shift": "KEY_LEFTSHIFT",
    "super": "KEY_LEFTMETA", "win": "KEY_LEFTMETA", "cmd": "KEY_LEFTMETA",
    "enter": "KEY_ENTER", "esc": "KEY_ESC", "escape": "KEY_ESC",
    "tab": "KEY_TAB", "space": "KEY_SPACE",
  };
  
  const ydotoolKeys = keys.map(k => keyMap[k.toLowerCase()] || k.toUpperCase());
  
  // Press all down
  for (const key of ydotoolKeys) {
    runYdotool(`key ${key}:1`);
  }
  // Release all in reverse order
  for (const key of ydotoolKeys.reverse()) {
    runYdotool(`key ${key}:0`);
  }
}

// Window management - limited on Wayland, use wlrctl for wlroots
export function waylandWindowList(): Array<{ id: string; title: string; appId: string }> {
  try {
    // Try wlrctl for wlroots compositors (sway, hyprland, etc.)
    const output = execSync("wlrctl toplevel list 2>/dev/null", { encoding: "utf-8" });
    const windows: Array<{ id: string; title: string; appId: string }> = [];
    for (const line of output.split("\n")) {
      if (line.trim()) {
        const parts = line.split("\t");
        if (parts.length >= 3) {
          windows.push({ id: parts[0], appId: parts[1], title: parts[2] });
        }
      }
    }
    return windows;
  } catch {
    // Fallback: try to get from hyprctl if Hyprland
    try {
      const output = execSync("hyprctl clients -j 2>/dev/null", { encoding: "utf-8" });
      const clients = JSON.parse(output);
      return clients.map((c: any) => ({ id: c.address, title: c.title, appId: c.class }));
    } catch {
      return [];
    }
  }
}

export function waylandWindowFocus(windowId: string): void {
  try {
    execSync(`wlrctl toplevel focus ${windowId} 2>/dev/null`, { stdio: "ignore" });
  } catch {
    try {
      execSync(`hyprctl dispatch focuswindow address:${windowId} 2>/dev/null`, { stdio: "ignore" });
    } catch {}
  }
}

export function waylandWindowMove(windowId: string, x: number, y: number): void {
  try {
    execSync(`wlrctl toplevel move ${windowId} ${x} ${y} 2>/dev/null`, { stdio: "ignore" });
  } catch {
    try {
      execSync(`hyprctl dispatch movewindowpixel exact ${x} ${y},address:${windowId} 2>/dev/null`, { stdio: "ignore" });
    } catch {}
  }
}

export function waylandWindowResize(windowId: string, width: number, height: number): void {
  try {
    execSync(`wlrctl toplevel resize ${windowId} ${width} ${height} 2>/dev/null`, { stdio: "ignore" });
  } catch {
    try {
      execSync(`hyprctl dispatch resizewindowpixel exact ${width} ${height},address:${windowId} 2>/dev/null`, { stdio: "ignore" });
    } catch {}
  }
}

export function waylandWindowClose(windowId: string): void {
  try {
    execSync(`wlrctl toplevel close ${windowId} 2>/dev/null`, { stdio: "ignore" });
  } catch {
    try {
      execSync(`hyprctl dispatch closewindow address:${windowId} 2>/dev/null`, { stdio: "ignore" });
    } catch {}
  }
}

// Screen capture on Wayland
export function waylandScreenCapture(outputPath: string, region?: { x: number; y: number; width: number; height: number }): void {
  // Try grim (works on most Wayland compositors)
  try {
    let cmd = `grim`;
    if (region) {
      cmd += ` -g "${region.x},${region.y} ${region.width}x${region.height}"`;
    }
    cmd += ` "${outputPath}"`;
    execSync(cmd, { timeout: 10000 });
    return;
  } catch {}
  
  // Try wl-screenrec for recording (can capture single frame)
  try {
    execSync(`wl-screenrec -g "$(slurp)" "${outputPath}" 2>/dev/null & sleep 0.5 && pkill wl-screenrec`, { timeout: 5000, shell: "/bin/bash" });
    return;
  } catch {}
  
  throw new Error("No screen capture tool available (need grim or wl-screenrec+slurp)");
}

export function waylandIsYdotoolAvailable(): boolean {
  return commandExists(YDOTOOL) && isYdotoolRunning();
}

export function waylandIsWtypeAvailable(): boolean {
  return commandExists(WTYPE);
}

export function waylandGetAvailableTools(): string[] {
  const tools = [];
  if (commandExists(YDOTOOL)) tools.push("ydotool");
  if (commandExists(WTYPE)) tools.push("wtype");
  if (commandExists("wlrctl")) tools.push("wlrctl");
  if (commandExists("hyprctl")) tools.push("hyprctl");
  if (commandExists("grim")) tools.push("grim");
  if (commandExists("slurp")) tools.push("slurp");
  return tools;
}