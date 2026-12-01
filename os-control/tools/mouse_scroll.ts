import { tool } from "opencode";
import { mouseScroll } from "../lib/automation.js";

export const mouseScrollTool = tool({
  name: "mouse_scroll",
  description: "Scroll the mouse wheel",
  parameters: {
    type: "object",
    properties: {
      direction: { type: "string", enum: ["up", "down", "left", "right"], description: "Scroll direction" },
      amount: { type: "integer", minimum: 1, maximum: 100, description: "Number of scroll steps", default: 1 }
    },
    required: ["direction"],
    additionalProperties: false
  },
  async execute({ direction, amount = 1 }) {
    mouseScroll(direction, amount);
    return { success: true, direction, amount };
  }
});