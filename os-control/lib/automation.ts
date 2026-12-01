/**
 * Unified automation API - automatically uses X11 or Wayland backend
 */

import { detectDisplayServer, getDisplayInfo, getAutomationBackend, DisplayInfo } from "./display.js";
import * as x11 from "./x11.js";
import * as wayland from "./wayland.js";

export type Backend = "x11" | "wayland" | "none";

let currentBackend: Backend = "none";
let displayInfo: DisplayInfo | null = null;

/**
 * Initialize the automation system
 */
export function init(): { backend: Backend; display: DisplayInfo } {
  currentBackend = getAutomationBackend();
  displayInfo = getDisplayInfo();
  
  if (currentBackend === "none") {
    console.warn("No automation backend available. Install xdotool (X11) or ydotool/wtype (Wayland)");
  }
  
  return { backend: currentBackend, display: displayInfo };
}

/**
 * Get current backend
 */
export function getBackend(): Backend {
  if (currentBackend === "none") init();
  return currentBackend;
}

/**
 * Get display info
 */
export function getDisplay(): DisplayInfo {
  if (!displayInfo) init();
  return displayInfo!;
}

// Mouse functions
export function mouseMove(x: number, y: number): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11MouseMove(x, y);
  else if (backend === "wayland") wayland.waylandMouseMove(x, y);
  else throw new Error("No automation backend available");
}

export function mouseMoveRelative(dx: number, dy: number): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11MouseMoveRelative(dx, dy);
  else if (backend === "wayland") wayland.waylandMouseMoveRelative(dx, dy);
  else throw new Error("No automation backend available");
}

export function mouseClick(button: "left" | "middle" | "right" = "left", repeat = 1): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11MouseClick(button, repeat);
  else if (backend === "wayland") wayland.waylandMouseClick(button, repeat);
  else throw new Error("No automation backend available");
}

export function mouseDown(button: "left" | "middle" | "right" = "left"): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11MouseDown(button);
  else if (backend === "wayland") wayland.waylandMouseDown(button);
  else throw new Error("No automation backend available");
}

export function mouseUp(button: "left" | "middle" | "right" = "left"): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11MouseUp(button);
  else if (backend === "wayland") wayland.waylandMouseUp(button);
  else throw new Error("No automation backend available");
}

export function mouseDrag(startX: number, startY: number, endX: number, endY: number, button: "left" | "middle" | "right" = "left"): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11MouseDrag(startX, startY, endX, endY, button);
  else if (backend === "wayland") wayland.waylandMouseDrag(startX, startY, endX, endY, button);
  else throw new Error("No automation backend available");
}

export function mouseScroll(direction: "up" | "down" | "left" | "right", amount = 1): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11MouseScroll(direction, amount);
  else if (backend === "wayland") wayland.waylandMouseScroll(direction, amount);
  else throw new Error("No automation backend available");
}

export function getMouseLocation(): { x: number; y: number; screen: number; window: string } {
  const backend = getBackend();
  if (backend === "x11") return x11.x11GetMouseLocation();
  // Wayland doesn't have a standard way to get mouse position
  return { x: 0, y: 0, screen: 0, window: "" };
}

// Keyboard functions
export function keyboardType(text: string, delay = 12): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11KeyboardType(text, delay);
  else if (backend === "wayland") wayland.waylandKeyboardType(text, delay);
  else throw new Error("No automation backend available");
}

export function keyboardPress(key: string): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11KeyboardPress(key);
  else if (backend === "wayland") wayland.waylandKeyboardPress(key);
  else throw new Error("No automation backend available");
}

export function keyboardKeyDown(key: string): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11KeyboardKeyDown(key);
  else if (backend === "wayland") wayland.waylandKeyboardKeyDown(key);
  else throw new Error("No automation backend available");
}

export function keyboardKeyUp(key: string): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11KeyboardKeyUp(key);
  else if (backend === "wayland") wayland.waylandKeyboardKeyUp(key);
  else throw new Error("No automation backend available");
}

export function keyboardHotkey(...keys: string[]): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11KeyboardHotkey(...keys);
  else if (backend === "wayland") wayland.waylandKeyboardHotkey(...keys);
  else throw new Error("No automation backend available");
}

// Window functions
export interface WindowInfo {
  id: string;
  title: string;
  pid?: string;
  appId?: string;
}

export function windowList(): WindowInfo[] {
  const backend = getBackend();
  if (backend === "x11") return x11.x11WindowList();
  if (backend === "wayland") return wayland.waylandWindowList();
  return [];
}

export function windowFocus(windowId: string): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11WindowFocus(windowId);
  else if (backend === "wayland") wayland.waylandWindowFocus(windowId);
  else throw new Error("No automation backend available");
}

export function windowMove(windowId: string, x: number, y: number): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11WindowMove(windowId, x, y);
  else if (backend === "wayland") wayland.waylandWindowMove(windowId, x, y);
  else throw new Error("No automation backend available");
}

export function windowResize(windowId: string, width: number, height: number): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11WindowResize(windowId, width, height);
  else if (backend === "wayland") wayland.waylandWindowResize(windowId, width, height);
  else throw new Error("No automation backend available");
}

export function windowClose(windowId: string): void {
  const backend = getBackend();
  if (backend === "x11") x11.x11WindowClose(windowId);
  else if (backend === "wayland") wayland.waylandWindowClose(windowId);
  else throw new Error("No automation backend available");
}

export function windowGetGeometry(windowId: string): { x: number; y: number; width: number; height: number } {
  const backend = getBackend();
  if (backend === "x11") return x11.x11WindowGetGeometry(windowId);
  throw new Error("Window geometry not supported on Wayland");
}

// Screen capture
export function screenCapture(outputPath: string, options?: { windowId?: string; region?: { x: number; y: number; width: number; height: number } }): void {
  const backend = getBackend();
  if (backend === "x11") {
    x11.x11ScreenCapture(outputPath, options?.windowId);
  } else if (backend === "wayland") {
    wayland.waylandScreenCapture(outputPath, options?.region);
  } else {
    throw new Error("No automation backend available");
  }
}

// Shell execution
export function shellExec(command: string, options?: { cwd?: string; timeout?: number }): { stdout: string; stderr: string; exitCode: number } {
  try {
    const stdout = execSync(command, { 
      encoding: "utf-8", 
      cwd: options?.cwd, 
      timeout: options?.timeout || 30000,
      maxBuffer: 1024 * 1024 * 10 // 10MB
    });
    return { stdout, stderr: "", exitCode: 0 };
  } catch (e: any) {
    return { 
      stdout: e.stdout || "", 
      stderr: e.stderr || e.message, 
      exitCode: e.status || 1 
    };
  }
}

// Import execSync for shellExec
import { execSync } from "child_process";