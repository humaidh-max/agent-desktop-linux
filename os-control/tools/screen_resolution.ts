import { tool } from "opencode";
import { getDisplay } from "../lib/automation.js";

export const screenResolutionTool = tool({
  name: "screen_resolution",
  description: "Get the current screen resolution",
  parameters: {
    type: "object",
    properties: {},
    required: [],
    additionalProperties: false
  },
  async execute() {
    const display = getDisplay();
    return { 
      success: true, 
      width: display.resolution.width, 
      height: display.resolution.height,
      screens: display.screens
    };
  }
});