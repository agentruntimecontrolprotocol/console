import type {
  ARCPClient,
  Envelope,
  JobHandle,
  JobListEntry,
  JobSubscription,
  SessionWelcomePayload,
  SubmitOptions,
} from '@agentruntimecontrolprotocol/sdk'

// NOTE: the SDK (and its `ws` transport) is Node/browser runtime code, not
// SSR-safe — import it lazily inside `connect()` (client-only) so it never
// enters the server bundle. Only `import type` is allowed at module top.

export type ArcpStatus = 'idle' | 'connecting' | 'connected' | 'error'

/** §6.2 agent inventory entry — a read-only advertisement, not a runnable. */
export interface AgentInfo {
  name: string
  versions?: string[]
  default?: string
  description?: string
}

function normalizeAgents(list: unknown): AgentInfo[] {
  if (!Array.isArray(list)) return []
  return list.map((a) => (typeof a === 'string' ? { name: a } : (a as AgentInfo)))
}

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
  startedAt: number | null
  endedAt: number | null
  /**
   * The job finished and was evicted from the runtime before we could observe
   * it — `job.subscribe` returned "not found" and we have no events. This is
   * NOT a job failure; the detail view shows an "unavailable" state.
   */
  unavailable: boolean
}

/** Per-job submit-time detail the runtime echoes (only for jobs we submit). */
export interface JobMeta {
  input?: unknown
  lease?: Record<string, readonly string[]> | undefined
  expiresAt?: string | undefined
  budget?: Readonly<Record<string, number>> | undefined
  credentials?: readonly unknown[] | undefined
  traceId?: string | undefined
}

// ── Browser-only singletons shared across the app ────────────────────────────
// One WebSocket session backs every screen; per-job event streams are routed
// into a reactive store by global handlers (client.on can't be unbound, so we
// bind once and key everything by job_id).
let client: ARCPClient | null = null
let connecting: Promise<ARCPClient> | null = null
// Effective connection target. Sourced from localStorage overrides (set via
// Settings) and otherwise the build-time runtime config; reactive so Settings
// can bind to them. `reconnect()` persists and re-dials.
const serverUrl = ref('http://localhost:7893')
const token = ref('')
let configInitialized = false
const subs = new Map<string, JobSubscription>()

const SERVER_KEY = 'arcp:serverUrl'
const TOKEN_KEY = 'arcp:token'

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

// Runtime identity + advertised agents/features, from `session.welcome`.
const welcome = ref<SessionWelcomePayload | null>(null)
const runtime = computed(() => welcome.value?.runtime ?? null)
const agents = computed<AgentInfo[]>(() => normalizeAgents(welcome.value?.capabilities?.agents))
const features = computed<string[]>(() => welcome.value?.capabilities?.features ?? [])

/** Counts by lifecycle bucket, for dashboards. */
const jobStats = computed(() => {
  const s = { active: 0, success: 0, failed: 0, total: 0 }
  for (const j of Object.values(jobsById)) {
    s.total += 1
    if (j.status === 'running' || j.status === 'pending') s.active += 1
    else if (j.status === 'success') s.success += 1
    else s.failed += 1
  }
  return s
})

const jobMeta = reactive<Record<string, JobMeta>>({})

function ensure(jobId: string): JobStream {
  return (streams[jobId] ??= {
    events: [],
    resultText: '',
    terminal: null,
    startedAt: null,
    endedAt: null,
    unavailable: false,
  })
}

/** Direct children (delegated sub-agents) of a job, from the merged list. */
function childrenOf(jobId: string): JobListEntry[] {
  return Object.values(jobsById).filter((j) => j.parent_job_id === jobId)
}

function routeEvent(env: Envelope): void {
  const e = env as unknown as {
    job_id?: string
    event_seq?: number
    payload?: { kind?: string; body?: unknown }
  }
  if (!e.job_id) return
  const s = ensure(e.job_id)
  if (s.startedAt === null) s.startedAt = Date.now()
  const kind = e.payload?.kind ?? 'event'
  s.events.push({ seq: e.event_seq ?? s.events.length, kind, body: e.payload?.body, at: Date.now() })
  // Bound memory for jobs we auto-subscribe to but never open.
  if (s.events.length > 500) s.events.splice(0, s.events.length - 500)
  if (kind === 'result_chunk') {
    const data = (e.payload?.body as { data?: string } | undefined)?.data
    if (typeof data === 'string') s.resultText += data
  }
}

function routeTerminal(env: Envelope, outcome: 'success' | 'error'): void {
  const e = env as unknown as { job_id?: string; payload?: Record<string, unknown> }
  if (!e.job_id) return
  const s = ensure(e.job_id)
  // "not found" means a subscribe to an evicted/unknown job — it's never a real
  // job failure. If we already observed the job, keep its real terminal; if we
  // never saw it at all, mark it unavailable (the detail view explains it).
  const msg = String(e.payload?.message ?? '')
  if (outcome === 'error' && /not found/i.test(msg)) {
    if (s.terminal || s.resultText || s.events.length > 0) return
    s.unavailable = true
    return
  }
  s.endedAt = Date.now()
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
  // Release the auto-subscription now that the job is done; its events are
  // already buffered in `streams` for the detail panel.
  void unwatchJob(e.job_id)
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
    const c = createArcpClient(token.value ? { token: token.value } : {})
    c.on('job.event', routeEvent)
    c.on('job.result', (env) => routeTerminal(env, 'success'))
    c.on('job.error', (env) => routeTerminal(env, 'error'))
    await c.connect(await BrowserWebSocketTransport.connect(arcpWsUrl(serverUrl.value)))
    client = c
    welcome.value = c.welcomePayload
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

async function subscribeJob(c: ARCPClient, jobId: string, history: boolean): Promise<void> {
  if (subs.has(jobId)) return
  ensure(jobId)
  try {
    subs.set(jobId, await c.subscribe(jobId, { history }))
  } catch {
    // already observable in-session, or transient — events still route in
  }
}

async function refresh(): Promise<void> {
  const c = await connect()
  const { jobs: list } = await c.listJobs(undefined, { limit: 100 })
  for (const entry of list) {
    jobsById[entry.job_id] = entry
    // Subscribe to active jobs so we learn their terminal status even after
    // listJobs evicts them — otherwise they'd stay "running" forever. Few are
    // active at once, so this stays bounded.
    if (entry.status === 'running' || entry.status === 'pending') {
      void subscribeJob(c, entry.job_id, false)
    }
  }
}

async function submit(opts: SubmitOptions): Promise<JobHandle> {
  const c = await connect()
  const handle = await c.submit(opts)
  jobMeta[handle.jobId] = {
    input: opts.input,
    lease: handle.lease,
    expiresAt: handle.leaseConstraints?.expires_at,
    budget: handle.budget,
    credentials: handle.credentials,
    traceId: handle.traceId,
  }
  void refresh().catch(() => {})
  return handle
}

async function cancel(jobId: string): Promise<void> {
  const c = await connect()
  await c.cancelJob(jobId)
  void refresh().catch(() => {})
}

async function watchJob(jobId: string): Promise<JobStream> {
  const c = await connect()
  const s = ensure(jobId)
  // Skip subscribing to a job that's already terminal or that we submitted
  // ourselves (its events stream in-session) — re-subscribing an evicted job
  // returns a spurious "not found".
  if (s.terminal || jobMeta[jobId]) return s
  await subscribeJob(c, jobId, true)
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

// Build-time defaults, captured once so `resetConfig` doesn't need Nuxt context.
let envServerUrl = 'http://localhost:7893'
let envToken = ''

function initConfig(cfg: { arcpServerUrl?: unknown; arcpToken?: unknown }): void {
  if (configInitialized) return
  configInitialized = true
  envServerUrl = (cfg.arcpServerUrl as string) || envServerUrl
  envToken = (cfg.arcpToken as string) || ''
  if (import.meta.client) {
    const savedUrl = localStorage.getItem(SERVER_KEY)
    const savedToken = localStorage.getItem(TOKEN_KEY)
    serverUrl.value = savedUrl !== null ? savedUrl : envServerUrl
    token.value = savedToken !== null ? savedToken : envToken
  } else {
    serverUrl.value = envServerUrl
    token.value = envToken
  }
}

/** Close the session and clear all per-session state. */
async function teardown(): Promise<void> {
  for (const id of [...subs.keys()]) await unwatchJob(id)
  try {
    await client?.close('reconnect')
  } catch {
    // ignore
  }
  client = null
  connecting = null
  for (const k of Object.keys(jobsById)) delete jobsById[k]
  for (const k of Object.keys(streams)) delete streams[k]
  for (const k of Object.keys(jobMeta)) delete jobMeta[k]
  welcome.value = null
  status.value = 'idle'
  error.value = null
}

/** Persist a new connection target and re-dial. */
async function reconnect(url: string, tok: string): Promise<void> {
  serverUrl.value = url.trim()
  token.value = tok.trim()
  if (import.meta.client) {
    localStorage.setItem(SERVER_KEY, serverUrl.value)
    localStorage.setItem(TOKEN_KEY, token.value)
  }
  await teardown()
  await connect()
}

/** Drop the localStorage overrides and re-dial the build-time defaults. */
async function resetConfig(): Promise<void> {
  if (import.meta.client) {
    localStorage.removeItem(SERVER_KEY)
    localStorage.removeItem(TOKEN_KEY)
  }
  serverUrl.value = envServerUrl
  token.value = envToken
  await teardown()
  await connect()
}

/** Whether the live connection target differs from the build-time default. */
const isOverridden = computed(
  () => serverUrl.value !== envServerUrl || token.value !== envToken,
)

/**
 * Shared ARCP session for the console: a live jobs list (poll `refresh`),
 * `submit`, and per-job event streaming via `watchJob` → reactive `streams`.
 */
export function useArcpJobs() {
  initConfig(useRuntimeConfig().public)
  return {
    status,
    error,
    jobs,
    jobStats,
    streams,
    jobMeta,
    runtime,
    agents,
    features,
    serverUrl,
    token,
    isOverridden,
    connect,
    refresh,
    submit,
    cancel,
    watchJob,
    unwatchJob,
    childrenOf,
    reconnect,
    resetConfig,
  }
}
