import type {
  ARCPClient,
  Envelope,
  JobHandle,
  JobListEntry,
  JobSubscription,
  SubmitOptions,
} from '@agentruntimecontrolprotocol/sdk'

// NOTE: the SDK (and its `ws` transport) is Node/browser runtime code, not
// SSR-safe — import it lazily inside `connect()` (client-only) so it never
// enters the server bundle. Only `import type` is allowed at module top.

export type ArcpStatus = 'idle' | 'connecting' | 'connected' | 'error'

export interface JobStreamEvent {
  seq: number
  kind: string
  body: unknown
  at: number
}

export interface JobStream {
  events: JobStreamEvent[]
  /** Assembled text from §8.4 result_chunk events (or an inline result). */
  resultText: string
  terminal: { status: 'success' | 'error'; summary?: string; message?: string } | null
}

// ── Browser-only singletons shared across the app ────────────────────────────
// One WebSocket session backs every screen; per-job event streams are routed
// into a reactive store by global handlers (client.on can't be unbound, so we
// bind once and key everything by job_id).
let client: ARCPClient | null = null
let connecting: Promise<ARCPClient> | null = null
let serverUrl = 'http://localhost:7893'
let token: string | undefined
const subs = new Map<string, JobSubscription>()

const status = ref<ArcpStatus>('idle')
const error = ref<string | null>(null)
// Keyed by job_id and merged across polls — the runtime's session-scoped
// listJobs drops terminal jobs, so we keep what we've seen and update status
// from terminal events. Newest first.
const jobsById = reactive<Record<string, JobListEntry>>({})
const jobs = computed(() =>
  Object.values(jobsById).sort((a, b) => b.created_at.localeCompare(a.created_at)),
)
const streams = reactive<Record<string, JobStream>>({})

function ensure(jobId: string): JobStream {
  return (streams[jobId] ??= { events: [], resultText: '', terminal: null })
}

function routeEvent(env: Envelope): void {
  const e = env as unknown as {
    job_id?: string
    event_seq?: number
    payload?: { kind?: string; body?: unknown }
  }
  if (!e.job_id) return
  const s = ensure(e.job_id)
  const kind = e.payload?.kind ?? 'event'
  s.events.push({ seq: e.event_seq ?? s.events.length, kind, body: e.payload?.body, at: Date.now() })
  if (kind === 'result_chunk') {
    const data = (e.payload?.body as { data?: string } | undefined)?.data
    if (typeof data === 'string') s.resultText += data
  }
}

function routeTerminal(env: Envelope, outcome: 'success' | 'error'): void {
  const e = env as unknown as { job_id?: string; payload?: Record<string, unknown> }
  if (!e.job_id) return
  const s = ensure(e.job_id)
  if (outcome === 'success') {
    const summary = typeof e.payload?.summary === 'string' ? e.payload.summary : undefined
    s.terminal = { status: 'success', ...(summary ? { summary } : {}) }
    if (!s.resultText && typeof e.payload?.result === 'string') s.resultText = e.payload.result
  } else {
    const message =
      (typeof e.payload?.message === 'string' && e.payload.message) ||
      (typeof e.payload?.code === 'string' && e.payload.code) ||
      'error'
    s.terminal = { status: 'error', message }
  }
  // Reflect the terminal state on the table row even if listJobs has already
  // dropped the job from its (session-scoped) results.
  const row = jobsById[e.job_id]
  if (row) jobsById[e.job_id] = { ...row, status: outcome }
  void refresh().catch(() => {})
}

async function connect(): Promise<ARCPClient> {
  if (client) return client
  if (connecting) return connecting
  if (!import.meta.client) throw new Error('ARCP connects in the browser only')
  status.value = 'connecting'
  error.value = null
  connecting = (async () => {
    const [{ createArcpClient, arcpWsUrl }, { BrowserWebSocketTransport }] = await Promise.all([
      import('../utils/arcp-client'),
      import('../utils/browser-transport'),
    ])
    const c = createArcpClient(token ? { token } : {})
    c.on('job.event', routeEvent)
    c.on('job.result', (env) => routeTerminal(env, 'success'))
    c.on('job.error', (env) => routeTerminal(env, 'error'))
    await c.connect(await BrowserWebSocketTransport.connect(arcpWsUrl(serverUrl)))
    client = c
    status.value = 'connected'
    return c
  })()
  try {
    return await connecting
  } catch (err) {
    status.value = 'error'
    error.value = err instanceof Error ? err.message : String(err)
    connecting = null
    throw err
  }
}

async function refresh(): Promise<void> {
  const c = await connect()
  const { jobs: list } = await c.listJobs(undefined, { limit: 100 })
  for (const entry of list) jobsById[entry.job_id] = entry
}

async function submit(opts: SubmitOptions): Promise<JobHandle> {
  const c = await connect()
  const handle = await c.submit(opts)
  void refresh().catch(() => {})
  return handle
}

async function watchJob(jobId: string): Promise<JobStream> {
  const c = await connect()
  const s = ensure(jobId)
  if (!subs.has(jobId)) {
    try {
      subs.set(jobId, await c.subscribe(jobId, { history: true }))
    } catch {
      // already observable in-session, or transient — events still route in
    }
  }
  return s
}

async function unwatchJob(jobId: string): Promise<void> {
  const sub = subs.get(jobId)
  if (!sub) return
  subs.delete(jobId)
  try {
    await sub.unsubscribe()
  } catch {
    // ignore
  }
}

/**
 * Shared ARCP session for the console: a live jobs list (poll `refresh`),
 * `submit`, and per-job event streaming via `watchJob` → reactive `streams`.
 */
export function useArcpJobs() {
  const cfg = useRuntimeConfig().public
  serverUrl = cfg.arcpServerUrl as string
  token = (cfg.arcpToken as string) || undefined
  return { status, error, jobs, streams, connect, refresh, submit, watchJob, unwatchJob }
}
