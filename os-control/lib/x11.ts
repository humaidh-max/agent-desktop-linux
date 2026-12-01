/**
 * X11 automation using xdotool
 */

import { execSync } from "child_process";
import { commandExists } from "./display.js";

const XDOTOOL = "xdotool";

function runXdotool(args: string): string {
  try {
    return execSync(`${XDOTOOL} ${args}`, { encoding: "utf-8", timeout: 5000 }).trim();
  } catch (e) {
    throw new Error(`xdotool failed: ${e}`);
  }
}

export function x11MouseMove(x: number, y: number, screen?: number): void {
  const screenArg = screen !== undefined ? `--screen ${screen}` : "";
  runXdotool(`mousemove ${screenArg} ${x} ${y}`);
}

export function x11MouseMoveRelative(dx: number, dy: number): void {
  runXdotool(`mousemove_relative -- ${dx} ${dy}`);
}

export function x11MouseClick(button: "left" | "middle" | "right" | number = "left", repeat = 1): void {
  const btn = typeof button === "number" ? button : button === "left" ? 1 : button === "middle" ? 2 : 3;
  runXdotool(`click --repeat ${repeat} ${btn}`);
}

export function x11MouseDown(button: "left" | "middle" | "right" | number = "left"): void {
  const btn = typeof button === "number" ? button : button === "left" ? 1 : button === "middle" ? 2 : 3;
  runXdotool(`mousedown ${btn}`);
}

export function x11MouseUp(button: "left" | "middle" | "right" | number = "left"): void {
  const btn = typeof button === "number" ? button : button === "left" ? 1 : button === "middle" ? 2 : 3;
  runXdotool(`mouseup ${btn}`);
}

export function x11MouseDrag(startX: number, startY: number, endX: number, endY: number, button: "left" | "middle" | "right" = "left"): void {
  const btn = button === "left" ? 1 : button === "middle" ? 2 : 3;
  runXdotool(`mousemove ${startX} ${startY} mousedown ${btn} mousemove ${endX} ${endY} mouseup ${btn}`);
}

export function x11MouseScroll(direction: "up" | "down" | "left" | "right", amount = 1): void {
  const btnMap = { up: 4, down: 5, left: 6, right: 7 };
  for (let i = 0; i < amount; i++) {
    runXdotool(`click ${btnMap[direction]}`);
  }
}

export function x11GetMouseLocation(): { x: number; y: number; screen: number; window: string } {
  const output = runXdotool("getmouselocation --shell");
  const result: Record<string, string> = {};
  for (const line of output.split("\n")) {
    const [key, value] = line.split("=");
    if (key && value) result[key] = value.replace(/"/g, "");
  }
  return {
    x: parseInt(result.X || "0"),
    y: parseInt(result.Y || "0"),
    screen: parseInt(result.SCREEN || "0"),
    window: result.WINDOW || ""
  };
}

export function x11KeyboardType(text: string, delay = 12): void {
  // Escape special characters for xdotool
  const escaped = text.replace(/["$`\\]/g, "\\$&");
  runXdotool(`type --delay ${delay} "${escaped}"`);
}

export function x11KeyboardPress(key: string): void {
  runXdotool(`key ${key}`);
}

export function x11KeyboardKeyDown(key: string): void {
  runXdotool(`keydown ${key}`);
}

export function x11KeyboardKeyUp(key: string): void {
  runXdotool(`keyup ${key}`);
}

export function x11KeyboardHotkey(...keys: string[]): void {
  runXdotool(`key ${keys.join("+")}`);
}

export function x11WindowList(): Array<{ id: string; title: string; pid: string }> {
  try {
    const output = runXdotool("search --onlyvisible --name '' getwindowname getwindowpid");
    const windows: Array<{ id: string; title: string; pid: string }> = [];
    const lines = output.split("\n");
    for (let i = 0; i < lines.length; i += 3) {
      if (lines[i] && lines[i+1] && lines[i+2]) {
        windows.push({ id: lines[i], title: lines[i+1], pid: lines[i+2] });
      }
    }
    return windows;
  } catch {
    return [];
  }
}

export function x11WindowFocus(windowId: string): void {
  runXdotool(`windowactivate ${windowId}`);
}

export function x11WindowMove(windowId: string, x: number, y: number): void {
  runXdotool(`windowmove ${windowId} ${x} ${y}`);
}

export function x11WindowResize(windowId: string, width: number, height: number): void {
  runXdotool(`windowsize ${windowId} ${width} ${height}`);
}

export function x11WindowClose(windowId: string): void {
  runXdotool(`windowclose ${windowId}`);
}

export function x11WindowGetGeometry(windowId: string): { x: number; y: number; width: number; height: number } {
  const output = runXdotool(`getwindowgeometry --shell ${windowId}`);
  const result: Record<string, string> = {};
  for (const line of output.split("\n")) {
    const [key, value] = line.split("=");
    if (key && value) result[key] = value.replace(/"/g, "");
  }
  return {
    x: parseInt(result.X || "0"),
    y: parseInt(result.Y || "0"),
    width: parseInt(result.WIDTH || "0"),
    height: parseInt(result.HEIGHT || "0")
  };
}

export function x11ScreenCapture(outputPath: string, windowId?: string): void {
  if (windowId) {
    runXdotool(`windowactivate ${windowId}`);
    // Use import (ImageMagick) for window capture
    execSync(`import -window ${windowId} "${outputPath}"`, { timeout: 10000 });
  } else {
    // Full screen capture
    execSync(`import -window root "${outputPath}"`, { timeout: 10000 });
  }
}

export function x11IsAvailable(): boolean {
  return commandExists(XDOTOOL);
}