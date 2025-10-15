import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  output: "static",
  integrations: [
    tailwind({
      applyBaseStyles: true,
    }),
  ],
  vite: {
    server: {
      proxy: {
        "/api": "http://localhost:3000",
      },
    },
  },
});
