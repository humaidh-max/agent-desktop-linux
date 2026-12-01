/**
 * Test script for os-control skill
 * Run with: npx tsx test_skill.ts
 * Or compile and run with node
 */

import { 
  init, getBackend, getDisplay,
  mouseMove, mouseClick, mouseDrag, mouseScroll,
  keyboardType, keyboardPress, keyboardHotkey,
  windowList, windowFocus, windowMove, windowResize, windowClose,
  screenCapture, screenResolution,
  shellExec, displayInfo
} from "./lib/automation.js";

async function runTests() {
  console.log("=== OS Control Skill Test ===\n");
  
  // Initialize
  const { backend, display } = init();
  console.log(`Backend: ${backend}`);
  console.log(`Display: ${display.server} - ${display.resolution.width}x${display.resolution.height}`);
  console.log(`Screens: ${display.screens.length}`);
  
  // Test display info
  console.log("\n--- Display Info ---");
  const info = displayInfo();
  console.log(JSON.stringify(info, null, 2));
  
  // Test screen resolution
  console.log("\n--- Screen Resolution ---");
  const res = screenResolution();
  console.log(`${res.width}x${res.height}`);
  
  // Test shell exec
  console.log("\n--- Shell Exec ---");
  const shellResult = shellExec("echo 'Hello from shell'");
  console.log(`Exit: ${shellResult.exitCode}, Stdout: ${shellResult.stdout.trim()}`);
  
  // Test window list
  console.log("\n--- Window List ---");
  const windows = windowList();
  console.log(`Found ${windows.length} windows`);
  if (windows.length > 0) {
    console.log(`First: ${windows[0].title} (${windows[0].id})`);
  }
  
  // Test mouse position (X11 only)
  if (backend === "x11") {
    console.log("\n--- Mouse Position ---");
    // Note: getMouseLocation is not exported, would need to add it
  }
  
  console.log("\n=== Basic Tests Complete ===");
  console.log("Interactive tests (mouse/keyboard) require manual verification");
  
  return { backend, display, windows };
}

// Run if executed directly
runTests().catch(console.error);