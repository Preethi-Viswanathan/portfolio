import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Pinned so the dev URL is the same every run and the docs can name it.
  // strictPort: fail loudly on a clash rather than silently moving to 5200.
  server: { port: 5199, strictPort: true },
  preview: { port: 5199, strictPort: true },
});
