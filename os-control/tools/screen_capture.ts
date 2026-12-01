import { tool } from "opencode";
import { screenCapture, getDisplay } from "../lib/automation.js";
import { writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";

export const screenCaptureTool = tool({
  name: "screen_capture",
  description: "Capture a screenshot of the screen or a specific window/region",
  parameters: {
    type: "object",
    properties: {
      outputPath: { type: "string", description: "Path to save the screenshot (optional, will use temp file if not provided)" },
      windowId: { type: "string", description: "Window ID to capture (X11 only)" },
      region: {
        type: "object",
        properties: {
          x: { type: "number" },
          y: { type: "number" },
          width: { type: "number" },
          height: { type: "number" }
        },
        required: ["x", "y", "width", "height"],
        description: "Region to capture (Wayland only)"
      }
    },
    required: [],
    additionalProperties: false
  },
  async execute({ outputPath, windowId, region }) {
    const display = getDisplay();
    const finalPath = outputPath || join(tmpdir(), `screenshot-${Date.now()}.png`);
    
    screenCapture(finalPath, { windowId, region });
    
    return { success: true, path: finalPath, display: display.resolution };
  }
});