// Import the client package (not the SDK root): the root barrel drags in the
// Node-only runtime (better-sqlite3 store, ws transport, node:url/fs/crypto).
// In the browser this resolves to just `dist/client.js` via the Vite alias in
// nuxt.config.ts, which only uses browser-safe core subpaths.
import { ARCPClient, type ARCPClientOptions } from '@agentruntimecontrolprotocol/client'

/** Identity this console advertises to the ARCP runtime in `session.hello`. */
export const ARCP_CONSOLE_IDENTITY = {
  name: 'arcp-console',
  version: '0.1.0',
} satisfies ARCPClientOptions['client']

export interface CreateArcpClientOptions {
  /** Bearer token for the `bearer` auth scheme (ARCP v1.x). */
  token?: string
  /** Override or extend the advertised client identity. */
  identity?: Partial<ARCPClientOptions['client']>
  /** Handshake timeout in ms (default 5000 in the SDK). */
  handshakeTimeoutMs?: number
}

/**
 * Build a configured (but not-yet-connected) {@link ARCPClient}. Call
 * `client.connect(transport)` to open the session — see `useArcpClient`
 * for the browser/WebSocket path, or pair it with an in-memory transport
 * in tests.
 */
export function createArcpClient(opts: CreateArcpClientOptions = {}): ARCPClient {
  const options: ARCPClientOptions = {
    client: { ...ARCP_CONSOLE_IDENTITY, ...opts.identity },
    authScheme: 'bearer',
    ...(opts.token ? { token: opts.token } : {}),
    ...(opts.handshakeTimeoutMs ? { handshakeTimeoutMs: opts.handshakeTimeoutMs } : {}),
  }
  return new ARCPClient(options)
}

/**
 * Map the console's configured `http(s)` server URL to the `ws(s)` URL the
 * ARCP WebSocket transport connects to. Pass-through for URLs that are
 * already `ws(s)`; bare hosts default to `ws://`.
 */
export function arcpWsUrl(serverUrl: string): string {
  const trimmed = serverUrl.trim().replace(/\/+$/, '')
  if (trimmed.startsWith('https://')) return `wss://${trimmed.slice('https://'.length)}`
  if (trimmed.startsWith('http://')) return `ws://${trimmed.slice('http://'.length)}`
  if (trimmed.startsWith('ws://') || trimmed.startsWith('wss://')) return trimmed
  return `ws://${trimmed}`
}
