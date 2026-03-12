import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd());
    return {
        plugins: [vue()],
        resolve: {
            alias: {
                "@": resolve(__dirname, "src"),
            },
        },
        base: env.VITE_BASE_PATH || "/",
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
    };
});
