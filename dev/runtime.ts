import {
  ARCPServer,
  StaticBearerVerifier,
  startWebSocketServer,
} from '@agentruntimecontrolprotocol/sdk'
import { chatAgent } from './agents/chat.ts'
import { flakyAgent } from './agents/flaky.ts'
import { env } from './lib/env.ts'

// ─── SERVER ──────────────────────────────────────────────────────────────────
// The ARCP runtime the console (and the driver) connect to. Hosts the agents
// and streams their events over WebSocket. This is the real SDK server path,
// just backed by the free tier-local model.
async function main(): Promise<void> {
  const server = new ARCPServer({
    runtime: { name: 'console-dev-runtime', version: '0.1.0' },
    capabilities: { encodings: ['json'], agents: ['chat', 'flaky'] },
    bearer: new StaticBearerVerifier(
      new Map([[env.arcpToken, { principal: 'console' }]]),
    ),
    // tier-local is a slow local 20b — widen the heartbeat window (default
    // 30s × 2) so long completions aren't killed mid-stream.
    heartbeatIntervalSeconds: 60,
  })

  server.registerAgent('chat', chatAgent)
  server.registerAgent('flaky', flakyAgent)

  const ws = await startWebSocketServer({
    host: env.arcpHost,
    port: env.arcpPort,
    onTransport: (transport) => {
      server.accept(transport)
    },
  })

  process.stdout.write(
    `console-dev-runtime listening on ${ws.url} · model=${env.litellmModel} · agents=[chat, flaky]\n`,
  )

  const shutdown = (): void => {
    void ws
      .close()
      .then(() => server.close())
      .then(() => process.exit(0))
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

void main().catch((err) => {
  process.stderr.write(`${err instanceof Error ? err.stack : String(err)}\n`)
  process.exit(1)
})
