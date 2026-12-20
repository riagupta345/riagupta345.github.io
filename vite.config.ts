import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// User site (riagupta345.github.io) is served from the domain root.
export default defineConfig({
  plugins: [react()],
  base: "/",
});
