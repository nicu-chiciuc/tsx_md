import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite-plus";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    tailwindcss(),
    tanstackStart({
      router: {
        quoteStyle: "double",
        semicolons: true,
        virtualRouteConfig: "./src/routes.ts",
      },
      prerender: {
        enabled: true,
        crawlLinks: true,
      },
      // The shell for paths without a prerendered page (src/worker.ts). Its own mask path keeps
      // "/" free for the home page.
      spa: {
        enabled: true,
        maskPath: "/?shell",
      },
    }),
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(currentDir, "./src"),
    },
  },
  preview: {
    host: "127.0.0.1",
    port: 3020,
  },
  server: {
    host: "127.0.0.1",
    port: 3020,
  },
});
