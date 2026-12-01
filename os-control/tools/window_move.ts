import { tool } from "opencode";
import { windowMove, getDisplay } from "../lib/automation.js";

export const windowMoveTool = tool({
  name: "window_move",
  description: "Move a window to a new position",
  parameters: {
    type: "object",
    properties: {
      windowId: { type: "string", description: "Window ID to move" },
      x: { type: "number", description: "New X position" },
      y: { type: "number", description: "New Y position" }
    },
    required: ["windowId", "x", "y"],
    additionalProperties: false
  },
  async execute({ windowId, x, y }) {
    const display = getDisplay();
    if (x < -display.resolution.width || x > display.resolution.width * 2 || y < -display.resolution.height || y > display.resolution.height * 2) {
      throw new Error(`Position (${x}, ${y}) seems out of reasonable bounds`);
    }
    windowMove(windowId, x, y);
    return { success: true, windowId, position: { x, y } };
  }
});