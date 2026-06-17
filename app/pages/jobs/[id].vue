<script setup lang="ts">
const route = useRoute()
const jobId = computed(() => String(route.params.id))

const { jobs, streams, jobMeta, status, connect, refresh, watchJob, unwatchJob, cancel, childrenOf } =
  useArcpJobs()

const entry = computed(() => jobs.value.find((j) => j.job_id === jobId.value) ?? null)
const stream = computed(() => streams[jobId.value] ?? null)
const meta = computed(() => jobMeta[jobId.value])
const children = computed(() => childrenOf(jobId.value))

const isLive = computed(
  () => entry.value?.status === 'running' || entry.value?.status === 'pending',
)

// Finished + evicted before we could subscribe: not in the list and no events.
const unavailable = computed(() => stream.value?.unavailable === true && !entry.value)

const nowTick = ref(Date.now())
let clock: ReturnType<typeof setInterval> | null = null
let poll: ReturnType<typeof setInterval> | null = null

onMounted(async () => {
  try {
    await connect()
    await refresh()
    await watchJob(jobId.value)
  } catch {
    // surfaced via status
  }
  clock = setInterval(() => (nowTick.value = Date.now()), 1000)
  poll = setInterval(() => void refresh().catch(() => {}), 3000)
})
onBeforeUnmount(() => {
  if (clock) clearInterval(clock)
  if (poll) clearInterval(poll)
  void unwatchJob(jobId.value)
})

watch(jobId, async (id) => {
  if (id) await watchJob(id)
})

const durationMs = computed(() => {
  const s = stream.value
  if (!s?.startedAt) return null
  return (s.endedAt ?? nowTick.value) - s.startedAt
})
function fmtDuration(ms: number): string {
  const s = Math.floor(ms / 1000)
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`
}
function fmtTime(iso?: string): string {
  if (!iso) return '—'
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleTimeString()
}

const inputText = computed(() => {
  const inp = meta.value?.input
  if (inp == null) return null
  if (typeof inp === 'string') return inp
  const p = (inp as { prompt?: unknown }).prompt
  return typeof p === 'string' ? p : JSON.stringify(inp)
})

const cancelling = ref(false)
async function onCancel(): Promise<void> {
  cancelling.value = true
  try {
    await cancel(jobId.value)
  } finally {
    cancelling.value = false
  }
}

// The result is exposed only as a downloadable artifact, available once the job
// has reached a terminal state.
const completed = computed(
  () => stream.value?.terminal != null || (entry.value != null && !isLive.value),
)

function fmtBytes(n: number): string {
  return n < 1024 ? `${n} B` : `${(n / 1024).toFixed(1)} KB`
}

const artifact = computed(() => {
  const text = stream.value?.resultText
  if (!text || !completed.value) return null
  const bytes = new TextEncoder().encode(text).length
  return { body: text, filename: `${jobId.value}.txt`, size: fmtBytes(bytes) }
})

function downloadArtifact(): void {
  const a = artifact.value
  if (!a) return
  const url = URL.createObjectURL(new Blob([a.body], { type: 'text/plain' }))
  const link = document.createElement('a')
  link.href = url
  link.download = a.filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

const copied = ref(false)
async function copyId(): Promise<void> {
  try {
    await navigator.clipboard.writeText(jobId.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    // clipboard unavailable
  }
}

function shortId(id: string): string {
  return id.replace(/^job_/, '').slice(0, 12)
}
</script>

<template>
  <div class="mx-auto flex max-w-6xl flex-col gap-5">
    <ULink to="/jobs" class="flex items-center gap-1.5 text-sm text-muted hover:text-default">
      <UIcon name="i-material-symbols-chevron-left" class="size-4" />
      Jobs
    </ULink>

    <ClientOnly>
      <UAlert
        v-if="status === 'error'"
        color="error"
        variant="soft"
        icon="i-material-symbols-cloud-off-outline"
        title="Can't reach the ARCP server"
        description="Is the dev runtime up? (pnpm dev:runtime)"
      />

      <!-- Job finished and was evicted before we could attach -->
      <div
        v-else-if="unavailable"
        class="flex flex-col items-center gap-3 rounded-lg border border-default py-16 text-center"
      >
        <UIcon name="i-material-symbols-history-toggle-off" class="size-10 text-muted" />
        <div>
          <p class="font-medium">This job is no longer available</p>
          <p class="mx-auto mt-1 max-w-md text-sm text-muted">
            It finished and the runtime evicted it from the job list, so its event stream can't be
            replayed. Open a job from the table while it's still running, or submit one to watch it
            live.
          </p>
        </div>
        <p class="font-mono text-xs text-dimmed">{{ jobId }}</p>
        <UButton
          to="/jobs"
          label="Back to jobs"
          color="neutral"
          variant="soft"
          size="sm"
          icon="i-material-symbols-arrow-back"
        />
      </div>

      <template v-else>
        <!-- Header -->
        <div>
          <div class="flex flex-wrap items-center gap-3">
            <h1 class="font-mono text-xl font-bold">
              {{ entry?.agent ?? 'job' }}
            </h1>
            <JobStatusBadge :status="stream?.terminal?.status ?? entry?.status ?? 'pending'" />
            <div class="ml-auto flex items-center gap-2">
              <UButton
                :icon="copied ? 'i-material-symbols-check' : 'i-material-symbols-content-copy-outline'"
                :label="copied ? 'Copied' : 'Copy id'"
                color="neutral"
                variant="ghost"
                size="sm"
                @click="copyId"
              />
              <UButton
                v-if="isLive"
                icon="i-material-symbols-stop-outline"
                label="Cancel job"
                color="error"
                variant="soft"
                size="sm"
                :loading="cancelling"
                @click="onCancel"
              />
              <UBadge v-else color="neutral" variant="soft" size="sm" class="font-mono">
                terminal · {{ stream?.terminal?.status ?? entry?.status }}
              </UBadge>
            </div>
          </div>

          <div class="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-muted">
            <span
              ><b class="font-semibold text-toned">{{ jobId }}</b></span
            >
            <span v-if="entry?.trace_id"
              >trace <b class="font-semibold text-toned">{{ shortId(entry.trace_id) }}</b></span
            >
            <span
              >started <b class="font-semibold text-toned">{{ fmtTime(entry?.created_at) }}</b></span
            >
            <span v-if="durationMs != null"
              >duration <b class="font-semibold text-toned">{{ fmtDuration(durationMs) }}</b></span
            >
            <span v-if="entry?.parent_job_id"
              >parent
              <b class="font-semibold text-toned">{{ shortId(entry.parent_job_id) }}</b></span
            >
          </div>

          <blockquote
            v-if="inputText"
            class="mt-3.5 border-l-2 border-primary pl-3.5 text-sm leading-relaxed text-toned"
          >
            {{ inputText }}
          </blockquote>
        </div>

        <!-- Split: thinking/log stream (main) | authority + artifact -->
        <div class="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <JobEventStream
            :events="stream?.events ?? []"
            :live="isLive"
            :terminal="stream?.terminal ?? null"
          />

          <div class="flex flex-col gap-5">
            <!-- Artifact — the result, downloadable once the job is complete -->
            <div v-if="artifact" class="rounded-lg border border-default bg-elevated/40 p-4">
              <div class="flex items-center gap-2">
                <UIcon name="i-material-symbols-deployed-code-outline" class="size-5 text-primary" />
                <h3 class="text-sm font-semibold">Artifact</h3>
              </div>
              <p class="mt-1.5 truncate font-mono text-xs text-muted">
                {{ artifact.filename }} · {{ artifact.size }}
              </p>
              <UButton
                icon="i-material-symbols-download-2-outline"
                label="Download"
                color="neutral"
                variant="soft"
                size="sm"
                block
                class="mt-3"
                @click="downloadArtifact"
              />
            </div>

            <JobAuthorityPanel :entry="entry" :meta="meta" :children="children" />
          </div>
        </div>
      </template>

      <template #fallback>
        <USkeleton class="h-96 w-full" />
      </template>
    </ClientOnly>
  </div>
</template>
