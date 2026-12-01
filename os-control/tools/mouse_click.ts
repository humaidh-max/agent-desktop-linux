import { tool } from "opencode";
import { mouseClick } from "../lib/automation.js";

export const mouseClickTool = tool({
  name: "mouse_click",
  description: "Click the mouse at the current position",
  parameters: {
    type: "object",
    properties: {
      button: { type: "string", enum: ["left", "middle", "right"], description: "Mouse button to click", default: "left" },
      repeat: { type: "integer", minimum: 1, maximum: 10, description: "Number of clicks", default: 1 }
    },
    required: [],
    additionalProperties: false
  },
  async execute({ button = "left", repeat = 1 }) {
    mouseClick(button, repeat);
    return { success: true, button, repeat };
  }
});