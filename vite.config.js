import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base нужен для публикации на GitHub Pages: https://entitiwhole.github.io/Siteschool/
export default defineConfig({
  base: "/Siteschool/",
  plugins: [react()],
  build: {
    target: "es2020",
    cssCodeSplit: true,
    sourcemap: false,
  },
});
