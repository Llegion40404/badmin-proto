import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vuetify from "vite-plugin-vuetify";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vuetify({ autoImport: true })],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        primevue: resolve(__dirname, "primevue.html"),
        naiveui: resolve(__dirname, "naiveui.html"),
        vuetify: resolve(__dirname, "vuetify.html"),
      },
    },
  },
});
