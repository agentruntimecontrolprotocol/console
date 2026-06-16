import { fileURLToPath } from 'node:url'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-06-15',
  devtools: { enabled: true },

  modules: ['@nuxt/ui'],

  // The ARCP SDK's core transport statically imports the Node-only `ws`
  // package, which breaks the browser bundle. The console connects with a
  // native-WebSocket transport instead, so alias `ws` to a harmless stub.
  // NOTE: a string alias (not regex) — Vite's esbuild dep pre-bundler only
  // honors string aliases, and the SDK is pre-bundled.
  vite: {
    resolve: {
      alias: {
        // Load only the narrow ARCPClient module, bypassing the client barrel
        // (which re-exports the Effect layer → core root → Node-only runtime).
        '@agentruntimecontrolprotocol/client': fileURLToPath(
          new URL(
            './node_modules/@agentruntimecontrolprotocol/client/dist/client.js',
            import.meta.url,
          ),
        ),
        // Belt-and-suspenders stubs for the Node-only deps, in case any path
        // still reaches them in the browser bundle.
        ws: fileURLToPath(new URL('./app/utils/ws-browser-stub.ts', import.meta.url)),
        'better-sqlite3': fileURLToPath(
          new URL('./app/utils/better-sqlite3-browser-stub.ts', import.meta.url),
        ),
        pino: fileURLToPath(new URL('./app/utils/pino-browser-stub.ts', import.meta.url)),
        // ulid resolves to its Node build (node:crypto) by default; force the
        // browser build, which uses Web Crypto's getRandomValues.
        ulid: fileURLToPath(
          new URL('./node_modules/ulid/dist/browser/index.js', import.meta.url),
        ),
        // Catch-all: route node:crypto to a Web Crypto shim (works in browser
        // and Node 20+), so any remaining randomBytes/randomUUID call works.
        'node:crypto': fileURLToPath(
          new URL('./app/utils/node-crypto-browser-shim.ts', import.meta.url),
        ),
      },
    },
    optimizeDeps: {
      // Keep these out of the esbuild pre-bundle so the aliases above resolve
      // through Vite's normal pipeline (esbuild pre-bundling bypasses them).
      exclude: [
        'ws',
        'better-sqlite3',
        'pino',
        'ulid',
        '@agentruntimecontrolprotocol/client',
        '@agentruntimecontrolprotocol/core',
      ],
    },
  },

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
