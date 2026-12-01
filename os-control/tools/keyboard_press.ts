import { tool } from "opencode";
import { keyboardPress } from "../lib/automation.js";

export const keyboardPressTool = tool({
  name: "keyboard_press",
  description: "Press a single key or key combination",
  parameters: {
    type: "object",
    properties: {
      key: { type: "string", description: "Key to press (e.g., 'enter', 'escape', 'tab', 'f1', 'ctrl+c')" }
    },
    required: ["key"],
    additionalProperties: false
  },
  async execute({ key }) {
    keyboardPress(key);
    return { success: true, key };
  }
});