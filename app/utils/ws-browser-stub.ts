// Browser stub for the Node-only `ws` package.
//
// The SDK's core transport statically `import { WebSocket, WebSocketServer }
// from "ws"`, which pulls Node-only code (util.promisify, etc.) into the
// browser bundle and crashes at load. The console never uses that transport
// in the browser — it connects via `BrowserWebSocketTransport` (native
// WebSocket) — so this satisfies the import without bundling `ws`.
//
// Aliased in nuxt.config.ts (vite.resolve.alias `^ws$`).

export const WebSocket = (globalThis as unknown as { WebSocket?: unknown }).WebSocket

export class WebSocketServer {
  constructor() {
    throw new Error('ws WebSocketServer is not available in the browser')
  }
}

export default { WebSocket, WebSocketServer }
