import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tanstackStart({
      start: { entry: "start" },
    }),
    react(),
    tailwindcss(),
    nitro({ preset: "netlify" }),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    cssMinify: false,
  },
});
