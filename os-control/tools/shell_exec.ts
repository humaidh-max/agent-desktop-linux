import { tool } from "opencode";
import { shellExec } from "../lib/automation.js";

export const shellExecTool = tool({
  name: "shell_exec",
  description: "Execute a shell command",
  parameters: {
    type: "object",
    properties: {
      command: { type: "string", description: "Command to execute" },
      cwd: { type: "string", description: "Working directory" },
      timeout: { type: "integer", minimum: 1000, maximum: 300000, description: "Timeout in milliseconds", default: 30000 }
    },
    required: ["command"],
    additionalProperties: false
  },
  async execute({ command, cwd, timeout = 30000 }) {
    const result = shellExec(command, { cwd, timeout });
    return { 
      success: result.exitCode === 0, 
      stdout: result.stdout, 
      stderr: result.stderr, 
      exitCode: result.exitCode 
    };
  }
});