import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: "serve"
    },
    plugins: [
        tanstackRouter({
            target: "react",
            autoCodeSplitting: true
        }),
        react(),
        tailwindcss(),
        cloudflare()
    ],
    resolve: {
        tsconfigPaths: true
    }
});
