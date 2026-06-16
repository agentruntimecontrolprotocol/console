<script setup lang="ts">
import type { JobListEntry } from '@agentruntimecontrolprotocol/sdk'
import type { JobStreamEvent } from '../composables/useArcpJobs'

const props = defineProps<{ jobId: string; entry?: JobListEntry | null }>()

const { streams, watchJob } = useArcpJobs()

const stream = computed(
  () => streams[props.jobId] ?? { events: [], resultText: '', terminal: null },
)

// Reasoning / status / progress / log timeline — result_chunk is folded into
// the assembled result block instead of listed chunk-by-chunk.
const timeline = computed(() => stream.value.events.filter((e) => e.kind !== 'result_chunk'))

watch(
  () => props.jobId,
  (id) => {
    if (id) void watchJob(id)
  },
  { immediate: true },
)

const kindMeta: Record<string, { icon: string; color: string }> = {
  status: { icon: 'i-material-symbols-info-outline', color: 'text-info' },
  thought: { icon: 'i-material-symbols-cognition-outline', color: 'text-muted' },
  progress: { icon: 'i-material-symbols-pace-outline', color: 'text-primary' },
  log: { icon: 'i-material-symbols-terminal', color: 'text-muted' },
  metric: { icon: 'i-material-symbols-monitoring-outline', color: 'text-muted' },
}

function metaFor(kind: string): { icon: string; color: string } {
  return kindMeta[kind] ?? { icon: 'i-material-symbols-bolt-outline', color: 'text-muted' }
}

function describe(ev: JobStreamEvent): string {
  const b = ev.body as Record<string, unknown> | undefined
  switch (ev.kind) {
    case 'status':
      return `${b?.phase ?? ''}${b?.message ? ` — ${b.message}` : ''}`
    case 'thought':
      return String(b?.text ?? '')
    case 'progress':
      return `${b?.current ?? ''}${b?.units ? ` ${b.units}` : ''}${b?.message ? ` — ${b.message}` : ''}`
    case 'log':
      return `[${b?.level ?? 'info'}] ${b?.message ?? ''}`
    default:
      return typeof ev.body === 'string' ? ev.body : JSON.stringify(ev.body)
  }
}

const leasePills = computed(() =>
  Object.entries(props.entry?.lease ?? {}).map(([k, v]) => `${k}: ${(v as string[]).join(', ')}`),
)
</script>

<template>
  <div class="flex flex-col gap-5 text-sm">
    <!-- Meta -->
    <dl class="grid grid-cols-2 gap-x-4 gap-y-3">
      <div class="col-span-2 flex items-center justify-between">
        <dt class="text-muted">Status</dt>
        <dd>
          <JobStatusBadge :status="stream.terminal?.status ?? entry?.status ?? 'pending'" />
        </dd>
      </div>
      <div>
        <dt class="text-muted">Agent</dt>
        <dd class="font-mono text-highlighted">{{ entry?.agent ?? '—' }}</dd>
      </div>
      <div>
        <dt class="text-muted">Events</dt>
        <dd class="font-mono">{{ entry?.last_event_seq ?? stream.events.length }}</dd>
      </div>
      <div class="col-span-2">
        <dt class="text-muted">Job ID</dt>
        <dd class="break-all font-mono text-xs">{{ jobId }}</dd>
      </div>
    </dl>

    <div v-if="leasePills.length" class="flex flex-wrap gap-1.5">
      <UBadge
        v-for="pill in leasePills"
        :key="pill"
        color="neutral"
        variant="outline"
        size="sm"
        class="font-mono"
      >
        {{ pill }}
      </UBadge>
    </div>

    <!-- Assembled result -->
    <div v-if="stream.resultText" class="flex flex-col gap-1.5">
      <div class="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted">
        <UIcon name="i-material-symbols-data-object" class="size-4" />
        Result
      </div>
      <pre
        class="max-h-72 overflow-auto whitespace-pre-wrap rounded-md border border-default bg-elevated/40 p-3 font-mono text-xs leading-relaxed"
        >{{ stream.resultText }}</pre
      >
    </div>

    <div
      v-if="stream.terminal?.status === 'error'"
      class="rounded-md border border-error/30 bg-error/5 p-3 text-error"
    >
      <UIcon name="i-material-symbols-error-outline" class="mr-1 inline size-4 align-text-bottom" />
      {{ stream.terminal.message }}
    </div>

    <!-- Live event timeline -->
    <div class="flex flex-col gap-1.5">
      <div class="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted">
        <UIcon name="i-material-symbols-timeline-outline" class="size-4" />
        Events
      </div>

      <div v-if="!timeline.length" class="text-muted">
        No events yet — streaming as the job runs.
      </div>

      <ol v-else class="flex flex-col gap-2">
        <li v-for="(ev, i) in timeline" :key="`${ev.seq}-${i}`" class="flex gap-2.5">
          <UIcon :name="metaFor(ev.kind).icon" :class="['mt-0.5 size-4 shrink-0', metaFor(ev.kind).color]" />
          <div class="min-w-0">
            <div class="font-mono text-xs text-muted">{{ ev.kind }} · seq {{ ev.seq }}</div>
            <div class="whitespace-pre-wrap break-words">{{ describe(ev) }}</div>
          </div>
        </li>
      </ol>
    </div>
  </div>
</template>
