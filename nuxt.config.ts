// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-06-15',
  devtools: { enabled: true },

  modules: ['@nuxt/ui'],

  // Inter is loaded via @import in app/assets/css/main.css, so disable Nuxt UI's
  // @nuxt/fonts integration — its dev handler crashes under the Storybook-Nuxt
  // Vite middleware (h3 event has no `.res`).
  ui: {
    fonts: false,
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'ARCP Console',
      htmlAttrs: { lang: 'en' },
      meta: [
        {
          name: 'description',
          content:
            'Control and observe agent runs on an ARCP (Agent Runtime Control Protocol) server.',
        },
      ],
    },
  },

  runtimeConfig: {
    public: {
      // Base URL of the ARCP server this console talks to.
      // Override at runtime with NUXT_PUBLIC_ARCP_SERVER_URL.
      arcpServerUrl: 'http://localhost:8080',
    },
  },
})
