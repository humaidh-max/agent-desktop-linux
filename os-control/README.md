# OS Control Skill for OpenCode

A comprehensive OS-level automation skill for Linux (Ubuntu) that works on both **X11** and **Wayland** display servers. Control mouse, keyboard, windows, capture screens, and run shell commands.

## Features

- **Cross-display support**: Works on X11 (xdotool) and Wayland (ydotool, wtype)
- **Mouse control**: Move, click, drag, scroll
- **Keyboard control**: Type text, press keys, hotkey combinations
- **Window management**: List, focus, move, resize, close windows
- **Screen capture**: Full screen, window, or region captures
- **Shell execution**: Run any command
- **Display info**: Get resolution, screen layout, backend status

## Prerequisites

### Ubuntu (Wayland - default)
```bash
# Install ydotool (requires uinput kernel module and root for daemon)
sudo apt install ydotool

# Start ydotool daemon (required for ydotool to work)
sudo systemctl enable --now ydotoold
# OR manually: sudo ydotoold &

# Add your user to input group for uinput access
sudo usermod -aG input $USER
# Log out and back in for group changes to take effect

# Optional: wtype for better text input
sudo apt install wtype

# Optional: grim + slurp for screen capture
sudo apt install grim slurp

# Optional: wlrctl for window management (wlroots compositors like sway, hyprland)
sudo apt install wlrctl
```

### Ubuntu (X11)
```bash
sudo apt install xdotool imagemagick  # imagemagick for 'import' screen capture
```

## Installation

1. Copy this skill to your OpenCode skills directory:
   ```bash
   cp -r os-control ~/.opencode/skill/
   ```

2. Or if developing locally, it's already in `.opencode/skill/os-control/`

## Usage

The skill provides these tools to OpenCode:

### Mouse
- `mouse_move` - Move cursor to absolute coordinates
- `mouse_click` - Click at current position (left/middle/right, repeat)
- `mouse_drag` - Drag from start to end position
- `mouse_scroll` - Scroll wheel (up/down/left/right)

### Keyboard
- `keyboard_type` - Type text with configurable delay
- `keyboard_press` - Press a single key (enter, escape, f1-f12, arrows, etc.)
- `keyboard_hotkey` - Press key combinations (ctrl+c, alt+tab, super+d, etc.)

### Windows
- `window_list` - List all visible windows with IDs and titles
- `window_focus` - Focus/activate a window
- `window_move` - Move window to position
- `window_resize` - Resize window
- `window_close` - Close window

### Screen
- `screen_capture` - Capture screenshot (full screen, window, or region)
- `screen_resolution` - Get current screen resolution

### System
- `shell_exec` - Execute shell commands
- `display_info` - Get display server, resolution, and backend info

## Example Usage

```javascript
// Move mouse and click
await tools.os_control.mouse_move({ x: 500, y: 300 });
await tools.os_control.mouse_click({ button: "left" });

// Type text
await tools.os_control.keyboard_type({ text: "Hello, World!", delay: 10 });

// Hotkey combination
await tools.os_control.keyboard_hotkey({ keys: ["ctrl", "c"] });

// List windows
const { windows } = await tools.os_control.window_list({});

// Focus and move a window
await tools.os_control.window_focus({ windowId: windows[0].id });
await tools.os_control.window_move({ windowId: windows[0].id, x: 100, y: 100 });

// Take screenshot
const { path } = await tools.os_control.screen_capture({});

// Run command
const { stdout } = await tools.os_control.shell_exec({ command: "ls -la" });
```

## Wayland Notes

On Wayland, some features are limited due to security model:
- **ydotool** works at kernel level (uinput) - needs daemon running as root
- **wtype** only does text input, not key presses
- **Window management** only works on wlroots compositors (sway, hyprland, etc.) via wlrctl
- **Screen capture** needs grim (most compositors) or wl-screenrec+slurp

### Hyprland Users
```bash
# Hyprland has built-in hyprctl for window management
# No additional tools needed for window_list, window_focus, window_move, window_resize, window_close
```

### GNOME/KDE Wayland
- Window management: Limited (no standard protocol)
- Use `ydotool` for input, `grim` for screenshots
- Consider using XWayland apps with xdotool for window management

## Troubleshooting

### ydotool not working?
```bash
# Check if daemon is running
pgrep -x ydotoold

# Check uinput module
lsmod | grep uinput
# If missing: sudo modprobe uinput

# Check permissions
ls -la /dev/uinput
# Should be accessible by input group

# Test
ydotool mousemove -x 100 -y 100
```

### Permission denied on /dev/uinput
```bash
sudo usermod -aG input $USER
# Log out and back in
```

### No automation backend detected
Run `display_info` tool to see what's available:
```javascript
await tools.os_control.display_info({});
```

## Security Considerations

This skill provides **full control** over your desktop. Only use it in trusted environments. The skill:
- Runs with your user permissions
- Can simulate any input
- Can execute shell commands
- Can capture screen contents

## License

MIT