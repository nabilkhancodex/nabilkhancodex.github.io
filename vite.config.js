import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" makes the build work on GitHub Pages under any repo name
// (e.g. https://username.github.io/Portfolio/) as well as at a domain root.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
