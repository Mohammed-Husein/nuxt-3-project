export default defineNuxtConfig({
  devtools: { enabled: true },
  ssr: true,
  typescript: {
    shim: false,
    strict: false,
  },
  css: [
    "~/assets/css/bootstrap.css",
    "~/assets/css/main.css",
    "~/assets/css/phone-input.css",
    "vue-tel-input/vue-tel-input.css",
    "@vuepic/vue-datepicker/dist/main.css",
  ],
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
        dir: "ltr",
      },
      title: "Developer Test",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "Developer Test - Your trusted destination for electronics, jewelry, and fashion" },
        { name: "keywords", content: "electronics, jewelry, men clothing, women clothing, online shopping" },
        { property: "og:title", content: "Developer Test" },
        { property: "og:description", content: "Developer Test - Your trusted destination for electronics, jewelry, and fashion" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      link: [
        { rel: "icon", type: "image/png", href: "/icons/app-icons/DEVELOPER TEST - Logo.png" },
      ],
    },
  },
  features: {
    inlineStyles: false,
  },
  modules: [
    "@pinia/nuxt",
    "vuetify-nuxt-module",
    "@nuxtjs/tailwindcss",
    "@nuxtjs/google-fonts",
  ],
  googleFonts: {
    families: {
      Alexandria: [400, 500, 600, 700],
    },
    display: "swap",
  },
  vuetify: {
    moduleOptions: {
      /* module specific options */
    },
    vuetifyOptions: {
      rtl: false,
      theme: {
        defaultTheme: "light",
        themes: {
          light: {
            colors: {
              primary: "#214192",
              secondary: "#F9DE24",
              brand: "#214192",
              background: "#ffffff",
            },
          },
        },
      },
    },
  },
});
