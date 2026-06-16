<script setup lang="ts">
import type { JobListEntry } from '@agentruntimecontrolprotocol/sdk'

const { status, error, jobs, agents, connect, refresh } = useArcpJobs()

const columns = [
  { accessorKey: 'job_id', header: 'Job' },
  { accessorKey: 'agent', header: 'Agent' },
  { accessorKey: 'status', header: 'Status' },
  { accessorKey: 'budget', header: 'Budget' },
  { accessorKey: 'created_at', header: 'Created' },
  { accessorKey: 'trace_id', header: 'Trace' },
  { accessorKey: 'chevron', header: '' },
]

// Clickable-row affordance: cursor + hover tint on selectable rows only
// (header/footer rows don't carry data-selectable), plus a `group` hook so the
// trailing chevron lights up on hover.
const rowUi = {
  tr: 'group data-[selectable=true]:cursor-pointer data-[selectable=true]:transition-colors data-[selectable=true]:hover:bg-elevated',
}

// ── filters ───────────────────────────────────────────────────────────────
const STATUSES = ['running', 'pending', 'success', 'error', 'cancelled', 'timed_out'] as const
const STATUS_DOT: Record<string, string> = {
  running: 'bg-info',
  pending: 'bg-warning',
  success: 'bg-success',
  error: 'bg-error',
  cancelled: 'bg-muted',
  timed_out: 'bg-warning',
}
function statusLabel(s: string): string {
  return s === 'timed_out' ? 'timed out' : s
}

const statusFilter = ref(new Set<string>())
const agentFilter = ref('all')
const query = ref('')

function toggleStatus(s: string): void {
  const next = new Set(statusFilter.value)
  next.has(s) ? next.delete(s) : next.add(s)
  statusFilter.value = next
}

const agentOptions = computed(() => ['all', ...agents.value.map((a) => a.name)])

const filtered = computed(() =>
  jobs.value.filter((j) => {
    if (statusFilter.value.size && !statusFilter.value.has(j.status)) return false
    if (agentFilter.value !== 'all' && j.agent.split('@')[0] !== agentFilter.value) return false
    const q = query.value.trim().toLowerCase()
    if (q && !(j.job_id.toLowerCase().includes(q) || (j.trace_id ?? '').toLowerCase().includes(q)))
      return false
    return true
  }),
)

// ── per-row derived data ────────────────────────────────────────────────────
function budgetOf(entry: JobListEntry): { currency: string; amount: number } | null {
  for (const p of entry.lease?.['cost.budget'] ?? []) {
    const [currency, amount] = p.split(':')
    if (currency && amount && !Number.isNaN(Number(amount))) {
      return { currency, amount: Number(amount) }
    }
  }
  return null
}

// ── connection lifecycle ────────────────────────────────────────────────────
const showSubmit = ref(false)
function onSubmitted(jobId: string): void {
  showSubmit.value = false
  void refresh()
  navigateTo(`/jobs/${jobId}`)
}

let timer: ReturnType<typeof setInterval> | null = null
onMounted(async () => {
  try {
    await connect()
    await refresh()
  } catch {
    // surfaced via status / error
  }
  timer = setInterval(() => void refresh().catch(() => {}), 2500)
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

function onRowSelect(_e: Event, row: { original: JobListEntry }): void {
  navigateTo(`/jobs/${row.original.job_id}`)
}

const statusMeta = computed(() => {
  switch (status.value) {
    case 'connected':
      return { dot: 'bg-success', label: 'connected' }
    case 'connecting':
      return { dot: 'bg-warning animate-pulse', label: 'connecting…' }
    case 'error':
      return { dot: 'bg-error', label: 'disconnected' }
    default:
      return { dot: 'bg-muted', label: 'idle' }
  }
})

function fmtTime(iso: string): string {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleTimeString()
}
function shortId(id: string): string {
  return id.replace(/^job_/, '').slice(0, 12)
}
</script>

<template>
  <div class="mx-auto flex max-w-6xl flex-col gap-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">Jobs</h1>
        <ClientOnly>
          <p class="mt-1 flex items-center gap-2 text-sm text-muted">
            <span :class="['inline-block size-2 rounded-full', statusMeta.dot]" />
            {{ statusMeta.label }} · {{ jobs.length }} job{{ jobs.length === 1 ? '' : 's' }}
          </p>
          <template #fallback>
            <p class="mt-1 text-sm text-muted">connecting…</p>
          </template>
        </ClientOnly>
      </div>
      <div class="flex items-center gap-2">
        <UButton
          icon="i-material-symbols-refresh"
          color="neutral"
          variant="ghost"
          aria-label="Refresh"
          @click="refresh()"
        />
        <UButton icon="i-material-symbols-add" label="New job" @click="showSubmit = true" />
      </div>
    </div>

    <ClientOnly>
      <UAlert
        v-if="status === 'error'"
        color="error"
        variant="soft"
        icon="i-material-symbols-cloud-off-outline"
        title="Can't reach the ARCP server"
        :description="`${error ?? 'connection failed'} — is the dev runtime up? (pnpm dev:runtime)`"
      />

      <!-- Filters -->
      <div class="flex flex-wrap items-center gap-3">
        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="s in STATUSES"
            :key="s"
            :class="[
              'flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs transition-colors',
              statusFilter.has(s)
                ? 'border-default bg-elevated text-default'
                : 'border-default/60 text-muted hover:text-default',
            ]"
            @click="toggleStatus(s)"
          >
            <span :class="['inline-block size-1.5 rounded-full', STATUS_DOT[s]]" />{{
              statusLabel(s)
            }}
          </button>
        </div>
        <div class="ml-auto flex items-center gap-2">
          <USelect v-model="agentFilter" :items="agentOptions" class="w-40" />
          <UInput
            v-model="query"
            placeholder="job_id or trace…"
            icon="i-material-symbols-search"
            class="w-56"
          />
        </div>
      </div>

      <UCard :ui="{ body: 'p-0 sm:p-0' }">
        <div class="w-full overflow-x-auto">
          <UTable :data="filtered" :columns="columns" :ui="rowUi" @select="onRowSelect">
            <template #job_id-cell="{ row }">
              <div class="font-mono leading-tight">
                <div class="font-semibold text-highlighted">{{ shortId(row.original.job_id) }}</div>
                <div class="text-[11px] text-dimmed">
                  {{
                    row.original.parent_job_id
                      ? `↳ child of ${shortId(row.original.parent_job_id)}`
                      : 'root'
                  }}
                </div>
              </div>
            </template>
            <template #agent-cell="{ row }">
              <span class="font-mono text-highlighted">{{ row.original.agent }}</span>
            </template>
            <template #status-cell="{ row }">
              <JobStatusBadge :status="row.original.status" />
            </template>
            <template #budget-cell="{ row }">
              <div v-if="budgetOf(row.original)" class="flex min-w-[120px] items-center gap-2">
                <span
                  class="h-1.5 w-20 overflow-hidden rounded-full border border-default bg-elevated"
                >
                  <span class="block h-full bg-success" style="width: 100%" />
                </span>
                <span class="font-mono text-xs"
                  >{{ budgetOf(row.original)!.amount.toFixed(2) }}
                  {{ budgetOf(row.original)!.currency }}</span
                >
              </div>
              <span v-else class="font-mono text-xs text-dimmed">—</span>
            </template>
            <template #created_at-cell="{ row }">
              <span class="font-mono text-xs text-muted">{{ fmtTime(row.original.created_at) }}</span>
            </template>
            <template #trace_id-cell="{ row }">
              <span class="font-mono text-xs text-muted">{{
                row.original.trace_id ? row.original.trace_id.slice(0, 8) : '—'
              }}</span>
            </template>
            <template #chevron-cell>
              <UIcon
                name="i-material-symbols-chevron-right"
                class="size-4 text-dimmed transition-colors group-hover:text-primary"
              />
            </template>
            <template #empty>
              <div class="flex flex-col items-center gap-2 py-10 text-muted">
                <UIcon name="i-material-symbols-inbox-outline" class="size-8" />
                <p class="text-sm">
                  {{ jobs.length ? 'No jobs match these filters.' : 'No jobs yet.' }}
                </p>
                <p v-if="!jobs.length" class="text-xs">
                  Submit one, or run
                  <code class="rounded bg-elevated px-1 font-mono">pnpm dev:drive</code>
                  for ambient traffic.
                </p>
              </div>
            </template>
          </UTable>
        </div>
      </UCard>

      <p class="text-xs leading-relaxed text-muted">
        Showing {{ filtered.length }} of {{ jobs.length }} jobs · scope is the authenticated
        principal. Provisioned credentials are redacted from this surface for jobs you did not
        submit (§14).
      </p>

      <template #fallback>
        <div class="rounded-lg border border-default p-6">
          <USkeleton class="h-8 w-full" />
        </div>
      </template>
    </ClientOnly>

    <!-- Submit -->
    <USlideover
      v-model:open="showSubmit"
      title="New job"
      description="Submit a job to the ARCP runtime."
    >
      <template #body>
        <JobSubmitForm @submitted="onSubmitted" />
      </template>
    </USlideover>
  </div>
</template>
