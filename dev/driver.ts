import { ARCPClient, WebSocketTransport } from '@agentruntimecontrolprotocol/sdk'
import { arcpWsUrl, env } from './lib/env.ts'

// ─── DEV CLIENT ──────────────────────────────────────────────────────────────
// A second ARCP *client* (the console is the first). It submits varied jobs on
// a loop so the console always shows a live mix of running / completed / failed
// — exactly what a user would generate by clicking "submit", but hands-off.

const PROMPTS = [
  'Summarize the ARCP handshake in two sentences.',
  'List three benefits of capability leases for agent runtimes.',
  'Explain idempotency keys to a new engineer in one short paragraph.',
  'What is the difference between a job and a session in ARCP?',
  'Give a one-line tagline for an agent runtime control protocol.',
  'Describe result streaming (result_chunk) in plain language.',
]

const INTERVAL_MS = Number(process.env.DRIVE_INTERVAL_MS ?? 4000)
// Serialize jobs by default — spruce's single-GPU 20b can't take concurrent
// requests (it 502s and jobs run long enough to miss heartbeats). Bump
// DRIVE_MAX_INFLIGHT if the backend can handle more.
const MAX_INFLIGHT = Number(process.env.DRIVE_MAX_INFLIGHT ?? 1)

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function main(): Promise<void> {
  const client = new ARCPClient({
    client: { name: 'console-dev-driver', version: '0.1.0' },
    capabilities: { encodings: ['json'] },
    authScheme: 'bearer',
    token: env.arcpToken,
  })

  await client.connect(await WebSocketTransport.connect(arcpWsUrl))

  // Smoke test: submit one chat job, wait for it, print the streamed result.
  if (process.env.DRIVE_ONCE) {
    const handle = await client.submit({
      agent: 'chat',
      input: { prompt: PROMPTS[0], maxTokens: 1024 },
      lease: { 'model.use': [env.litellmModel], 'cost.budget': ['USD:0.10'] },
    })
    process.stdout.write(`once → ${handle.jobId}\n`)
    const result = await handle.done
    const text = await handle.collectChunks().catch(() => '')
    process.stdout.write(`done · summary=${result.summary}\n--- result ---\n${String(text)}\n`)
    await client.close()
    process.exit(0)
  }

  process.stdout.write(`driver connected to ${arcpWsUrl}; submitting every ${INTERVAL_MS}ms\n`)

  let running = true
  const stop = (): void => {
    running = false
  }
  process.on('SIGINT', stop)
  process.on('SIGTERM', stop)

  let inflight = 0
  let n = 0
  while (running) {
    if (inflight >= MAX_INFLIGHT) {
      await sleep(500)
      continue
    }

    n += 1
    // ~1 in 6 jobs fails, for a realistic running/done/failed mix.
    const fail = n % 6 === 0
    const agent = fail ? 'flaky' : 'chat'
    const prompt = PROMPTS[n % PROMPTS.length]!
    const seq = n

    try {
      const handle = await client.submit({
        agent,
        input: agent === 'chat' ? { prompt, maxTokens: 1024 } : {},
        lease: { 'model.use': [env.litellmModel], 'cost.budget': ['USD:0.10'] },
      })
      inflight += 1
      process.stdout.write(`#${seq} → ${agent} ${handle.jobId} (inflight ${inflight})\n`)
      void handle.done.then(
        (result) => {
          inflight -= 1
          process.stdout.write(
            `#${seq} ✓ ${handle.jobId}: ${result.summary ?? result.final_status ?? 'ok'}\n`,
          )
        },
        (err) => {
          inflight -= 1
          process.stdout.write(
            `#${seq} ✗ ${handle.jobId}: ${err instanceof Error ? err.message : String(err)}\n`,
          )
        },
      )
    } catch (err) {
      process.stderr.write(
        `#${seq} submit error: ${err instanceof Error ? err.message : String(err)}\n`,
      )
    }

    await sleep(INTERVAL_MS)
  }

  await client.close()
  process.exit(0)
}

void main().catch((err) => {
  process.stderr.write(`${err instanceof Error ? err.stack : String(err)}\n`)
  process.exit(1)
})
