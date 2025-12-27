import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import electron from "vite-plugin-electron";
import renderer from "vite-plugin-electron-renderer";
import path from "node:path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [
    react(),
    electron({
      entry: {
        main: "electron/main.ts",
        preload: "electron/preload.ts",
      },
      vite: {
        build: {
          outDir: "electron/out",
          sourcemap: mode === "development",
          target: "node18",
        },
      },
    }),
    renderer(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  server: { host: "::", port: 8080 },
}));