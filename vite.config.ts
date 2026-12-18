import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import svgr from "vite-plugin-svgr";
import path from "path";
import svgLoader from "vite-svg-loader";

export default defineConfig({
  plugins: [
    vue(),
    !process.env.VITEST && vueDevTools(),
    svgr(),
    svgLoader({
      svgoConfig: {
        plugins: [
          {
            name: "preset-default",
            params: {
              overrides: {
                removeViewBox: false,
              },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@src": path.resolve(import.meta.dirname, "src"),
      "@styles": path.resolve(import.meta.dirname, "./src/app/styles"),
    },
  },
});
