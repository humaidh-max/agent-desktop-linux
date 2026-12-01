import { tool } from "opencode";
import { keyboardType } from "../lib/automation.js";

export const keyboardTypeTool = tool({
  name: "keyboard_type",
  description: "Type text on the keyboard",
  parameters: {
    type: "object",
    properties: {
      text: { type: "string", description: "Text to type" },
      delay: { type: "integer", minimum: 0, maximum: 1000, description: "Delay between keystrokes in ms", default: 12 }
    },
    required: ["text"],
    additionalProperties: false
  },
  async execute({ text, delay = 12 }) {
    keyboardType(text, delay);
    return { success: true, length: text.length };
  }
});