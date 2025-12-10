import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "./src/index.js",
      name: "Forge",
      formats: ["es", "umd"],
      fileName: (format) => `forge.${format}.js`
    },
    rollupOptions: {
      external: [],
    }
  }
});
