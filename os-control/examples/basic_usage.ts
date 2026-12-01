/**
 * Basic usage examples for os-control skill
 * These show how to use the tools in OpenCode
 */

// Example 1: Simple click at coordinates
async function clickExample() {
  // Move to position and click
  await tools.os_control.mouse_move({ x: 500, y: 300 });
  await tools.os_control.mouse_click({ button: "left" });
}

// Example 2: Type text into focused window
async function typeExample() {
  await tools.os_control.keyboard_type({ 
    text: "Hello, World!", 
    delay: 10 
  });
}

// Example 3: Keyboard shortcuts
async function hotkeyExamples() {
  // Copy
  await tools.os_control.keyboard_hotkey({ keys: ["ctrl", "c"] });
  
  // Paste
  await tools.os_control.keyboard_hotkey({ keys: ["ctrl", "v"] });
  
  // Alt+Tab (switch windows)
  await tools.os_control.keyboard_hotkey({ keys: ["alt", "tab"] });
  
  // Super+D (show desktop - GNOME/KDE)
  await tools.os_control.keyboard_hotkey({ keys: ["super", "d"] });
  
  // Ctrl+Shift+Esc (task manager)
  await tools.os_control.keyboard_hotkey({ keys: ["ctrl", "shift", "escape"] });
}

// Example 4: Window management
async function windowManagementExample() {
  // List all windows
  const { windows } = await tools.os_control.window_list({});
  
  // Find a specific window
  const terminal = windows.find(w => w.title.toLowerCase().includes("terminal"));
  if (terminal) {
    // Focus it
    await tools.os_control.window_focus({ windowId: terminal.id });
    
    // Move to top-left
    await tools.os_control.window_move({ windowId: terminal.id, x: 0, y: 0 });
    
    // Resize to half screen
    const { width, height } = await tools.os_control.screen_resolution({});
    await tools.os_control.window_resize({ 
      windowId: terminal.id, 
      width: width / 2, 
      height: height 
    });
  }
}

// Example 5: Drag and drop
async function dragDropExample() {
  // Drag from (100, 100) to (500, 500)
  await tools.os_control.mouse_drag({ 
    startX: 100, startY: 100, 
    endX: 500, endY: 500, 
    button: "left" 
  });
}

// Example 6: Scroll
async function scrollExample() {
  // Scroll down 5 steps
  await tools.os_control.mouse_scroll({ direction: "down", amount: 5 });
  
  // Scroll horizontally
  await tools.os_control.mouse_scroll({ direction: "right", amount: 3 });
}

// Example 7: Screenshot
async function screenshotExample() {
  // Full screen
  const { path: fullPath } = await tools.os_control.screen_capture({});
  console.log(`Full screenshot saved to: ${fullPath}`);
  
  // Region capture (Wayland only)
  const { path: regionPath } = await tools.os_control.screen_capture({ 
    region: { x: 0, y: 0, width: 800, height: 600 } 
  });
  console.log(`Region screenshot saved to: ${regionPath}`);
}

// Example 8: Run shell commands
async function shellExample() {
  // Simple command
  const { stdout } = await tools.os_control.shell_exec({ 
    command: "ls -la /home" 
  });
  console.log(stdout);
  
  // With working directory and timeout
  const result = await tools.os_control.shell_exec({ 
    command: "npm test", 
    cwd: "/home/user/project",
    timeout: 60000 
  });
  if (!result.success) {
    console.error(`Command failed: ${result.stderr}`);
  }
}

// Example 9: Get display info
async function displayInfoExample() {
  const info = await tools.os_control.display_info({});
  console.log(`Display server: ${info.display.server}`);
  console.log(`Resolution: ${info.display.resolution.width}x${info.display.resolution.height}`);
  console.log(`Backend: ${info.backend}`);
  console.log(`Available backend: ${info.availableBackend}`);
}

// Example 10: Automation workflow - open terminal and run command
async function automationWorkflow() {
  // Open terminal (Super+Enter on many systems, or Ctrl+Alt+T)
  await tools.os_control.keyboard_hotkey({ keys: ["ctrl", "alt", "t"] });
  
  // Wait for terminal to open
  await new Promise(r => setTimeout(r, 500));
  
  // Type command
  await tools.os_control.keyboard_type({ 
    text: "echo 'Automated from OpenCode!'", 
    delay: 20 
  });
  
  // Press Enter
  await tools.os_control.keyboard_press({ key: "enter" });
}

// Main - run examples
async function main() {
  console.log("OS Control Skill Examples");
  console.log("=========================");
  
  // Uncomment to run specific examples:
  // await clickExample();
  // await typeExample();
  // await hotkeyExamples();
  // await windowManagementExample();
  // await dragDropExample();
  // await scrollExample();
  // await screenshotExample();
  // await shellExample();
  // await displayInfoExample();
  // await automationWorkflow();
  
  console.log("Examples defined. Uncomment and run in OpenCode to test.");
}

main().catch(console.error);