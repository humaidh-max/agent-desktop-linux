import { tool } from "opencode";
import { getDisplay, getBackend, getAutomationBackend, init } from "../lib/automation.js";

export const displayInfoTool = tool({
  name: "display_info",
  description: "Get detailed display and automation backend information",
  parameters: {
    type: "object",
    properties: {},
    required: [],
    additionalProperties: false
  },
  async execute() {
    const { backend, display } = init();
    const availableBackend = getAutomationBackend();
    
    return { 
      success: true,
      backend,
      availableBackend,
      display: {
        server: display.server,
        resolution: display.resolution,
        screens: display.screens
      }
    };
  }
});