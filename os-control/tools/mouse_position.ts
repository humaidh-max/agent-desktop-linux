import { tool } from "opencode";
import { getMouseLocation, getBackend } from "../lib/automation.js";

export const mousePositionTool = tool({
  name: "mouse_position",
  description: "Get the current mouse cursor position (X11 only)",
  parameters: {
    type: "object",
    properties: {},
    required: [],
    additionalProperties: false
  },
  async execute() {
    const backend = getBackend();
    if (backend !== "x11") {
      return { 
        success: false, 
        error: "Mouse position detection only available on X11. Wayland does not provide a standard way to query cursor position." 
      };
    }
    const pos = getMouseLocation();
    return { success: true, ...pos };
  }
});