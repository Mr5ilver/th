// src/preload.ts
import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  onControllerStateUpdate: (callback: (event: any, state: any) => void) =>
    ipcRenderer.on('controller-state-update', callback)
});
