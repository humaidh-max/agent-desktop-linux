import { tool } from "opencode";
import { keyboardHotkey } from "../lib/automation.js";

export const keyboardHotkeyTool = tool({
  name: "keyboard_hotkey",
  description: "Press a keyboard hotkey combination (multiple keys at once)",
  parameters: {
    type: "object",
    properties: {
      keys: { type: "array", items: { type: "string" }, description: "Keys to press simultaneously (e.g., ['ctrl', 'c'], ['alt', 'tab'], ['super', 'd'])" }
    },
    required: ["keys"],
    additionalProperties: false
  },
  async execute({ keys }) {
    keyboardHotkey(...keys);
    return { success: true, keys };
  }
});