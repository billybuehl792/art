import path from "path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isDev = mode === "development";
  const env = isDev
    ? loadEnv(mode, path.resolve(import.meta.dirname, ".."), "")
    : {};

  const backendProxyUrl = `http://localhost:${env.BE_PORT}`;
  const adminBackendProxyUrl = `http://localhost:${env.ADMIN_BE_PORT}`;

  return {
    plugins: [
      tanstackRouter({ target: "react", autoCodeSplitting: true }),
      react(),
    ],
    server: {
      port: 5174,
      strictPort: true,
      proxy: {
        "/api": { target: backendProxyUrl, changeOrigin: true },
        "/uploads": { target: backendProxyUrl, changeOrigin: true },
        "/admin/api": { target: adminBackendProxyUrl, changeOrigin: true },
      },
    },
    build: {
      sourcemap: true, // Source map generation must be turned on for Sentry
      chunkSizeWarningLimit: 1000,
      rolldownOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules") && !id.includes("sentry"))
              return id.split("node_modules/")[1].split("/")[0];
          },
        },
      },
    },
    resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  };
});
