import { tool } from "opencode";
import { windowClose } from "../lib/automation.js";

export const windowCloseTool = tool({
  name: "window_close",
  description: "Close a window",
  parameters: {
    type: "object",
    properties: {
      windowId: { type: "string", description: "Window ID to close" }
    },
    required: ["windowId"],
    additionalProperties: false
  },
  async execute({ windowId }) {
    windowClose(windowId);
    return { success: true, windowId };
  }
});