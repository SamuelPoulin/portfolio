// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  $test: { devtools: { enabled: false } },
  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/color-mode",
    "nuxt-graphql-client",
    "@nuxt/image",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@tresjs/nuxt",
    "@nuxt/eslint",
  ],
  runtimeConfig: {
    public: { GQL_HOST: "https://cms.samuelpoulin.ca/api/graphql" },
  },
  tailwindcss: {
    cssPath: "~/assets/css/tailwind.css",
    config: { darkMode: "class" },
  },
  colorMode: {
    preference: "light",
    fallback: "light",
    classSuffix: "",
  },
  image: {
    domains: ["cms.samuelpoulin.ca"],
  },
  fonts: {
    families: [{ name: "Inter", provider: "google" }],
    defaults: {
      weights: [400, 500, 700],
    },
  },
});
