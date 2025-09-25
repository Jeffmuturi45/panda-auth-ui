import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "./src/index.js",
      name: "PandaAuthUI",
      fileName: (format) => `panda-auth-ui.${format}.js`,
    },
    rollupOptions: {
      external: ["react", "react-dom"], // exclude react from bundle
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
