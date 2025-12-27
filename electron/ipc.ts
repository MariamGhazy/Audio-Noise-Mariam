import { ipcMain } from "electron";

// Minimal IPC: only a demo 'ping' so preload can prove the bridge works.
// No filesystem handlers because you're using localStorage in the renderer.
export function registerIpc() {
  ipcMain.handle("ping", () => "pong");
}
