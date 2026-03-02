// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["./app/assets/css/main.css"],
  vite: { plugins: [tailwindcss()] },
  modules: ["@pinia/nuxt"],
  runtimeConfig: {
    public: {
      apiBase: "http://localhost:3000/v1/api",
    },
  },
});
