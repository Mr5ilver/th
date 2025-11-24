// src/core/mapper-engine.ts
import fs from 'fs';
import path from 'path';
import { getController } from './output-handler';

let profile: any;
let controllerState: any = {
    buttons: {},
    axes: {
        leftX: 0,
        leftY: 0,
    }
};

// Map iohook keycodes to strings for the profile
const keycodeMap: { [key: number]: string } = {
  32: 'Space',
  17: 'LeftCtrl',
  16: 'LeftShift',
  69: 'E',
  81: 'Q',
  82: 'R',
  68: 'D',
  65: 'A',
  87: 'W',
  83: 'S',
  38: 'ArrowUp',
  40: 'ArrowDown',
  37: 'ArrowLeft',
  39: 'ArrowRight',
  112: 'F1',
  113: 'F2',
};


export function loadProfile(profilePath: string) {
  const fullPath = path.resolve(profilePath);
  try {
    const data = fs.readFileSync(fullPath, 'utf8');
    profile = JSON.parse(data);
    console.log(`Profile "${profile.profile_name}" loaded.`);
  } catch (error) {
    console.error('Failed to load profile:', error);
    process.exit(1);
  }
}

export function handleInputEvent(event: any) {
  if (!profile) return;

  const controller = getController();

  // Handle button presses from keyboard
  if (event.type === 'keydown' || event.type === 'keyup') {
    const isPressed = event.type === 'keydown';
    const key = keycodeMap[event.keycode];
    if (key) {
        for (const button in profile.mappings.buttons) {
            const mapping = profile.mappings.buttons[button];
            if (mapping.type === 'key' && mapping.key === key) {
                controller.button[button].setValue(isPressed);
            }
        }
    }
  }

  // Handle button presses from mouse
  if (event.type === 'mousedown' || event.type === 'mouseup') {
      const isPressed = event.type === 'mousedown';
      for (const button in profile.mappings.buttons) {
          const mapping = profile.mappings.buttons[button];
          if (mapping.type === 'mouse' && mapping.button == event.button) {
              controller.button[button].setValue(isPressed);
          }
      }
  }

  // Handle keyboard to left stick mapping
  if (event.type === 'keydown' || event.type === 'keyup') {
    const isPressed = event.type === 'keydown';
    const key = keycodeMap[event.keycode];
    const mapping = profile.mappings.left_stick;

    if (key === mapping.positive_x) controllerState.axes.leftX = isPressed ? 1.0 : 0;
    if (key === mapping.negative_x) controllerState.axes.leftX = isPressed ? -1.0 : 0;
    if (key === mapping.positive_y) controllerState.axes.leftY = isPressed ? 1.0 : 0;
    if (key === mapping.negative_y) controllerState.axes.leftY = isPressed ? -1.0 : 0;

    controller.axis.leftX.setValue(controllerState.axes.leftX);
    controller.axis.leftY.setValue(controllerState.axes.leftY);
  }

  // Handle mouse movement to right stick
  if (event.type === 'mousemove') {
    // Note: Raw mouse movement (dx, dy) is needed for proper stick emulation.
    // iohook provides absolute coordinates (x, y), so this implementation is a simplification.
    // A proper implementation would require a native module for raw mouse input.
    const { sensitivity, invert_y } = profile.mappings.right_stick;
    // For now, this is just a placeholder logic.
    // We would need to calculate deltaX and deltaY from previous mouse position.
    // controller.axis.rightX.setValue(deltaX * sensitivity);
    // controller.axis.rightY.setValue(deltaY * sensitivity * (invert_y ? -1 : 1));
  }
}
