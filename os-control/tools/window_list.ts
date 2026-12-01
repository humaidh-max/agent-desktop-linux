import { tool } from "opencode";
import { windowList } from "../lib/automation.js";

export const windowListTool = tool({
  name: "window_list",
  description: "List all visible windows",
  parameters: {
    type: "object",
    properties: {},
    required: [],
    additionalProperties: false
  },
  async execute() {
    const windows = windowList();
    return { success: true, windows, count: windows.length };
  }
});