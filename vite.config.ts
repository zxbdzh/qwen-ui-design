import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  css: {
    devSourcemap: true,
  },
  server: {
    port: 5173,
    open: false,
  },
  build: {
    target: "es2020",
    outDir: "dist",
    assetsDir: "assets",
  },
});
