// src/core/output-handler.ts

// This is a mock implementation of the ViGEmClient for development on non-Windows platforms.
// It logs controller actions to the console instead of controlling a virtual gamepad.

class MockDS4Controller {
  public state: any = {
      buttons: {},
      axes: {}
  };

  connect() {
    console.log('[MockDS4Controller] Virtual controller connected.');
    return null;
  }

  update() {
    // In a real scenario, this sends the state to the driver.
    // Here, we just log it. The state is sent to the UI separately.
  }

  get button() {
    const buttons = ['X', 'CIRCLE', 'SQUARE', 'TRIANGLE', 'L1', 'R1', 'L2', 'R2', 'SHARE', 'OPTIONS'];
    const buttonProxies: any = {};
    buttons.forEach(btn => {
        Object.defineProperty(buttonProxies, btn, {
            get: () => ({
                setValue: (isPressed: boolean) => {
                    this.state.buttons[btn] = isPressed;
                    console.log(`[MockDS4Controller] Button ${btn} pressed: ${isPressed}`);
                }
            })
        });
    });
    return buttonProxies;
  }

  get axis() {
      const axes = ['leftX', 'leftY', 'rightX', 'rightY'];
      const axisProxies: any = {};
      axes.forEach(ax => {
          Object.defineProperty(axisProxies, ax, {
              get: () => ({
                  setValue: (value: number) => {
                      this.state.axes[ax] = value;
                       console.log(`[MockDS4Controller] Axis ${ax} value: ${value}`);
                  }
              })
          });
      });
      return axisProxies;
  }
}

class MockViGEmClient {
  connect() {
    console.log('[MockViGEmClient] Connected to mock ViGEmBus.');
    return null;
  }

  createDS4Controller() {
    console.log('[MockViGEmClient] Creating mock DS4 controller.');
    return new MockDS4Controller();
  }
}

let ViGEmClient: any;

if (process.platform === 'win32') {
  try {
    ViGEmClient = require('vigemclient');
  } catch (error) {
    console.error('Failed to load real ViGEmClient on Windows, using mock instead.', error);
    ViGEmClient = MockViGEmClient;
  }
} else {
  ViGEmClient = MockViGEmClient;
}


let client: any;
let controller: any;

export function initializeOutput() {
  client = new ViGEmClient();
  const err = client.connect();
  if (err) {
    console.error('Failed to connect to ViGEmBus:', err);
    return;
  }

  controller = client.createDS4Controller();
  controller.connect();
}

export function getController() {
  if (!controller) {
    throw new Error('Output controller not initialized!');
  }
  return controller;
}
