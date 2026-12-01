import { tool } from "opencode";
import { mouseMove, getDisplay } from "../lib/automation.js";

export const mouseMoveTool = tool({
  name: "mouse_move",
  description: "Move the mouse cursor to absolute coordinates",
  parameters: {
    type: "object",
    properties: {
      x: { type: "number", description: "X coordinate" },
      y: { type: "number", description: "Y coordinate" }
    },
    required: ["x", "y"],
    additionalProperties: false
  },
  async execute({ x, y }) {
    const display = getDisplay();
    if (x < 0 || x >= display.resolution.width || y < 0 || y >= display.resolution.height) {
      throw new Error(`Coordinates (${x}, ${y}) out of bounds. Screen: ${display.resolution.width}x${display.resolution.height}`);
    }
    mouseMove(x, y);
    return { success: true, position: { x, y } };
  }
});