<script setup lang="ts">
import type { JobListEntry } from '@agentruntimecontrolprotocol/sdk'

const { status, error, jobs, connect, refresh, unwatchJob } = useArcpJobs()

const columns = [
  { accessorKey: 'status', header: 'Status' },
  { accessorKey: 'agent', header: 'Agent' },
  { accessorKey: 'job_id', header: 'Job' },
  { accessorKey: 'created_at', header: 'Created' },
  { accessorKey: 'last_event_seq', header: 'Events' },
]

const showSubmit = ref(false)
const selected = ref<JobListEntry | null>(null)
const detailOpen = computed({
  get: () => selected.value !== null,
  set: (open) => {
    if (!open) closeDetail()
  },
})

function openJob(entry: JobListEntry): void {
  selected.value = entry
}

function closeDetail(): void {
  const id = selected.value?.job_id
  selected.value = null
  if (id) void unwatchJob(id)
}

function onSubmitted(): void {
  showSubmit.value = false
  void refresh()
}

let timer: ReturnType<typeof setInterval> | null = null
onMounted(async () => {
  try {
    await connect()
    await refresh()
  } catch {
    // surfaced via `status` / `error`
  }
  timer = setInterval(() => void refresh().catch(() => {}), 2500)
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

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
  <div class="mx-auto flex max-w-5xl flex-col gap-6">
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
        class="mb-6"
      />

      <UCard :ui="{ body: 'p-0 sm:p-0' }">
      <div class="w-full overflow-x-auto">
        <UTable :data="jobs" :columns="columns">
          <template #status-cell="{ row }">
            <JobStatusBadge :status="row.original.status" />
          </template>
          <template #agent-cell="{ row }">
            <span class="font-mono text-highlighted">{{ row.original.agent }}</span>
          </template>
          <template #job_id-cell="{ row }">
            <UButton
              :label="shortId(row.original.job_id)"
              color="neutral"
              variant="link"
              class="px-0 font-mono"
              @click="openJob(row.original)"
            />
          </template>
          <template #created_at-cell="{ row }">
            <span class="text-muted">{{ fmtTime(row.original.created_at) }}</span>
          </template>
          <template #last_event_seq-cell="{ row }">
            <span class="font-mono text-muted">{{ row.original.last_event_seq }}</span>
          </template>
          <template #empty>
            <div class="flex flex-col items-center gap-2 py-10 text-muted">
              <UIcon name="i-material-symbols-inbox-outline" class="size-8" />
              <p class="text-sm">No jobs yet.</p>
              <p class="text-xs">
                Submit one, or run
                <code class="rounded bg-elevated px-1 font-mono">pnpm dev:drive</code>
                for ambient traffic.
              </p>
            </div>
          </template>
        </UTable>
      </div>
      </UCard>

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

    <!-- Detail -->
    <USlideover
      v-model:open="detailOpen"
      :title="selected ? `Job ${shortId(selected.job_id)}` : 'Job'"
      description="Live events and result stream."
    >
      <template #body>
        <JobDetailPanel v-if="selected" :job-id="selected.job_id" :entry="selected" />
      </template>
    </USlideover>
  </div>
</template>
