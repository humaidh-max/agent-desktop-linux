/**
 * Display server detection and abstraction layer
 * Supports both X11 and Wayland on Linux
 */

import { execSync } from "child_process";

export type DisplayServer = "x11" | "wayland" | "unknown";

export interface DisplayInfo {
  server: DisplayServer;
  resolution: { width: number; height: number };
  screens: Array<{ name: string; width: number; height: number; x: number; y: number }>;
}

/**
 * Detect the current display server
 */
export function detectDisplayServer(): DisplayServer {
  // Check environment variables first
  if (process.env.WAYLAND_DISPLAY) return "wayland";
  if (process.env.DISPLAY) return "x11";
  
  // Check XDG_SESSION_TYPE
  const sessionType = process.env.XDG_SESSION_TYPE?.toLowerCase();
  if (sessionType === "wayland") return "wayland";
  if (sessionType === "x11") return "x11";
  
  // Try to detect via loginctl
  try {
    const session = execSync("loginctl show-session $(loginctl | grep $USER | head -1 | awk '{print $1}') -p Type --value", { encoding: "utf-8" }).trim();
    if (session === "wayland") return "wayland";
    if (session === "x11") return "x11";
  } catch {}
  
  return "unknown";
}

/**
 * Get display information (resolution, screens)
 */
export function getDisplayInfo(): DisplayInfo {
  const server = detectDisplayServer();
  
  if (server === "x11") {
    return getX11DisplayInfo();
  } else if (server === "wayland") {
    return getWaylandDisplayInfo();
  }
  
  // Fallback
  return {
    server: "unknown",
    resolution: { width: 1920, height: 1080 },
    screens: [{ name: "default", width: 1920, height: 1080, x: 0, y: 0 }]
  };
}

function getX11DisplayInfo(): DisplayInfo {
  try {
    // Use xrandr to get screen info
    const output = execSync("xrandr --current", { encoding: "utf-8" });
    const screens: DisplayInfo["screens"] = [];
    let primaryWidth = 0, primaryHeight = 0;
    
    const lines = output.split("\n");
    let currentScreen = "";
    
    for (const line of lines) {
      const connectedMatch = line.match(/^(\S+) connected (?:primary )?(\d+)x(\d+)\+(\d+)\+(\d+)/);
      if (connectedMatch) {
        const [, name, width, height, x, y] = connectedMatch;
        screens.push({ name, width: parseInt(width), height: parseInt(height), x: parseInt(x), y: parseInt(y) });
        if (line.includes("primary") || screens.length === 1) {
          primaryWidth = parseInt(width);
          primaryHeight = parseInt(height);
        }
      }
    }
    
    return {
      server: "x11",
      resolution: { width: primaryWidth || 1920, height: primaryHeight || 1080 },
      screens
    };
  } catch {
    return { server: "x11", resolution: { width: 1920, height: 1080 }, screens: [] };
  }
}

function getWaylandDisplayInfo(): DisplayInfo {
  try {
    // Try wlr-randr for wlroots compositors
    const output = execSync("wlr-randr 2>/dev/null || echo ''", { encoding: "utf-8" });
    if (output.trim()) {
      const screens: DisplayInfo["screens"] = [];
      let primaryWidth = 0, primaryHeight = 0;
      
      const lines = output.split("\n");
      let currentName = "";
      
      for (const line of lines) {
        const nameMatch = line.match(/^(\S+)$/);
        const resMatch = line.match(/^\s+(\d+)x(\d+)\s+([\d.]+)Hz/);
        const posMatch = line.match(/^\s+Position:\s+(\d+),(\d+)/);
        
        if (nameMatch && !line.startsWith(" ")) {
          currentName = nameMatch[1];
        } else if (resMatch && currentName) {
          const [, width, height] = resMatch;
          screens.push({ name: currentName, width: parseInt(width), height: parseInt(height), x: 0, y: 0 });
          if (screens.length === 1) {
            primaryWidth = parseInt(width);
            primaryHeight = parseInt(height);
          }
        } else if (posMatch && screens.length > 0) {
          screens[screens.length - 1].x = parseInt(posMatch[1]);
          screens[screens.length - 1].y = parseInt(posMatch[2]);
        }
      }
      
      if (screens.length > 0) {
        return { server: "wayland", resolution: { width: primaryWidth, height: primaryHeight }, screens };
      }
    }
  } catch {}
  
  // Fallback for Wayland - try to get from environment or assume
  return { server: "wayland", resolution: { width: 1920, height: 1080 }, screens: [] };
}

/**
 * Check if a command exists
 */
export function commandExists(cmd: string): boolean {
  try {
    execSync(`which ${cmd}`, { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

/**
 * Get the best available automation tool for the current display server
 */
export function getAutomationBackend(): "xdotool" | "ydotool" | "wtype" | "none" {
  const server = detectDisplayServer();
  
  if (server === "x11") {
    if (commandExists("xdotool")) return "xdotool";
  } else if (server === "wayland") {
    if (commandExists("ydotool")) return "ydotool";
    if (commandExists("wtype")) return "wtype";
  }
  
  return "none";
}