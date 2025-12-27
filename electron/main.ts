// electron/main.ts
import { app, BrowserWindow, shell } from "electron";
import { join } from "node:path";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

function resolveIndexHtml(): string {
  // When packaged, code runs from ...\resources\app.asar\electron\out\
  // In that case dist is at ...\resources\app.asar\dist\index.html
  const inAsar = join(__dirname, "../../dist/index.html");
  if (existsSync(inAsar)) return inAsar;

  // Some setups place dist next to app.asar -> ...\resources\dist\index.html
  const inResources = join(process.resourcesPath, "dist/index.html");
  if (existsSync(inResources)) return inResources;

  // Fallback for preview runs (electron .)
  return join(process.cwd(), "dist/index.html");
}

async function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 760,
    webPreferences: {
      preload: join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  const devUrl =
    process.env.VITE_DEV_SERVER_URL ||
    process.env.ELECTRON_RENDERER_URL; // set by plugins in dev

  if (devUrl) {
    await win.loadURL(devUrl);
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    const indexPath = resolveIndexHtml();
    console.log("[main] Loading:", indexPath);
    await win.loadFile(indexPath);

    // TEMP: open DevTools in packaged app to see console errors
    // win.webContents.openDevTools({ mode: "detach" });
  }

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  win.webContents.on("did-fail-load", (_e, code, desc, url) => {
    console.error("did-fail-load", { code, desc, url });
  });
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
