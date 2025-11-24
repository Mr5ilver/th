import { app, BrowserWindow } from 'electron';
import path from 'path';
import iohook from 'iohook';
import { initializeOutput, getController } from './core/output-handler';
import { loadProfile, handleInputEvent } from './core/mapper-engine';

let mainWindow: BrowserWindow;

// This is a global variable to hold the path to the preload script
// It's a workaround for Webpack's behavior with __dirname
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;


const createWindow = () =>
{
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);
  mainWindow.webContents.openDevTools();
};

export function updateUiState() {
  const controller = getController();
  if (mainWindow && controller) {
    const state = {
      buttons: controller.state.buttons,
      axes: controller.state.axes,
    };
    mainWindow.webContents.send('controller-state-update', state);
  }
}

function startInputListener() {
  iohook.on('mousemove', (e) => { handleInputEvent(e); updateUiState(); });
  iohook.on('keydown', (e) => { handleInputEvent(e); updateUiState(); });
  iohook.on('keyup', (e) => { handleInputEvent(e); updateUiState(); });
  iohook.on('mousedown', (e) => { handleInputEvent(e); updateUiState(); });
  iohook.on('mouseup', (e) => { handleInputEvent(e); updateUiState(); });

  iohook.start();
  console.log('iohook listener started.');
}

function stopInputListener() {
  iohook.stop();
  console.log('iohook listener stopped.');
}

app.whenReady().then(() => {
  createWindow();
  loadProfile(path.join(app.getAppPath(), 'default-profile.json'));
  initializeOutput();
  startInputListener();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  stopInputListener();
});
