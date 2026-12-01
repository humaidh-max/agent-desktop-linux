import { tool } from "opencode";
import { windowResize, getDisplay } from "../lib/automation.js";

export const windowResizeTool = tool({
  name: "window_resize",
  description: "Resize a window",
  parameters: {
    type: "object",
    properties: {
      windowId: { type: "string", description: "Window ID to resize" },
      width: { type: "integer", minimum: 1, description: "New width" },
      height: { type: "integer", minimum: 1, description: "New height" }
    },
    required: ["windowId", "width", "height"],
    additionalProperties: false
  },
  async execute({ windowId, width, height }) {
    const display = getDisplay();
    if (width > display.resolution.width * 2 || height > display.resolution.height * 2) {
      throw new Error(`Size (${width}x${height}) exceeds reasonable bounds`);
    }
    windowResize(windowId, width, height);
    return { success: true, windowId, size: { width, height } };
  }
});