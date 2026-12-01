import { tool } from "opencode";
import { mouseDrag, getDisplay } from "../lib/automation.js";

export const mouseDragTool = tool({
  name: "mouse_drag",
  description: "Drag the mouse from one position to another",
  parameters: {
    type: "object",
    properties: {
      startX: { type: "number", description: "Starting X coordinate" },
      startY: { type: "number", description: "Starting Y coordinate" },
      endX: { type: "number", description: "Ending X coordinate" },
      endY: { type: "number", description: "Ending Y coordinate" },
      button: { type: "string", enum: ["left", "middle", "right"], description: "Mouse button to drag with", default: "left" }
    },
    required: ["startX", "startY", "endX", "endY"],
    additionalProperties: false
  },
  async execute({ startX, startY, endX, endY, button = "left" }) {
    const display = getDisplay();
    for (const [coord, name] of [[startX, "startX"], [startY, "startY"], [endX, "endX"], [endY, "endY"]]) {
      if (coord < 0 || (name.includes("X") ? coord >= display.resolution.width : coord >= display.resolution.height)) {
        throw new Error(`${name}=${coord} out of bounds`);
      }
    }
    mouseDrag(startX, startY, endX, endY, button);
    return { success: true, start: { x: startX, y: startY }, end: { x: endX, y: endY }, button };
  }
});