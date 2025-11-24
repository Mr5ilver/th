// src/renderer.d.ts
export interface IElectronAPI {
  onControllerStateUpdate: (callback: (event: any, state: any) => void) => void;
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}
