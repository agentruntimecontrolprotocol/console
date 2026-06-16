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
      // 7893 matches the local dev runtime (8080 is commonly taken).
      arcpServerUrl: 'http://localhost:7893',
      // Bearer token presented on connect. Empty by default (no token);
      // set NUXT_PUBLIC_ARCP_TOKEN to match the server's accepted token
      // (the dev runtime accepts `dev-token`).
      arcpToken: '',
    },
  },
})
