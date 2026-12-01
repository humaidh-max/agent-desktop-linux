import { tool } from "opencode";
import { windowFocus } from "../lib/automation.js";

export const windowFocusTool = tool({
  name: "window_focus",
  description: "Focus/activate a window by its ID",
  parameters: {
    type: "object",
    properties: {
      windowId: { type: "string", description: "Window ID to focus" }
    },
    required: ["windowId"],
    additionalProperties: false
  },
  async execute({ windowId }) {
    windowFocus(windowId);
    return { success: true, windowId };
  }
});