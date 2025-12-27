import { contextBridge, ipcRenderer } from "electron";

// Expose only what you need. Since storage is localStorage, no file APIs here.
contextBridge.exposeInMainWorld("electronAPI", {
  ping: () => ipcRenderer.invoke("ping"),
});
