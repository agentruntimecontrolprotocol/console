<script setup lang="ts">
import type { JobStreamEvent } from '../composables/useArcpJobs'

const props = defineProps<{
  events: JobStreamEvent[]
  live?: boolean
  terminal?: { status: 'success' | 'error'; summary?: string; message?: string } | null
}>()

const scroller = ref<HTMLElement | null>(null)

function body<T = Record<string, unknown>>(ev: JobStreamEvent): T {
  return (ev.body ?? {}) as T
}

const seqRange = computed(() => {
  const seqs = props.events.map((e) => e.seq).filter((n) => typeof n === 'number')
  return seqs.length ? `seq ${Math.min(...seqs)}–${Math.max(...seqs)}` : ''
})

function logColor(level: string): string {
  return level === 'error'
    ? 'text-error'
    : level === 'warn' || level === 'warning'
      ? 'text-warning'
      : 'text-muted'
}

// Autoscroll only when already pinned near the bottom.
watch(
  () => props.events.length,
  async () => {
    const el = scroller.value
    if (!el) return
    const pinned = el.scrollHeight - el.scrollTop - el.clientHeight < 140
    await nextTick()
    if (pinned) el.scrollTop = el.scrollHeight
  },
)
</script>

<template>
  <div class="overflow-hidden rounded-lg border border-default bg-elevated/40">
    <div class="flex items-center gap-3 border-b border-default px-4 py-2.5">
      <h3 class="text-sm font-semibold">Event stream</h3>
      <span v-if="live" class="flex items-center gap-1.5 font-mono text-xs text-primary">
        <span class="inline-block size-1.5 animate-pulse rounded-full bg-primary" />live
      </span>
      <span class="ml-auto font-mono text-xs text-muted">{{ seqRange }}</span>
    </div>

    <div
      ref="scroller"
      class="max-h-[62vh] overflow-y-auto bg-default/40 py-2 font-mono text-xs leading-relaxed"
    >
      <div
        v-for="(ev, i) in events"
        :key="`${ev.seq}-${i}`"
        class="group"
      >
        <!-- status → section break -->
        <div v-if="ev.kind === 'status'" class="flex items-center gap-3 px-4 py-2 text-muted">
          <span class="h-px flex-1 bg-default" />
          <span class="font-mono text-[10px] uppercase tracking-[0.18em]">
            {{ String(body(ev).phase ?? '').replace(/_/g, ' ')
            }}{{ body(ev).message ? ` · ${body(ev).message}` : '' }}
          </span>
          <span class="h-px flex-1 bg-default" />
        </div>

        <!-- everything else: seq gutter + body -->
        <div v-else class="grid grid-cols-[3.25rem_1fr] hover:bg-elevated/50">
          <div
            class="border-r border-default py-0.5 pr-3 text-right text-[11px] tabular-nums text-muted/70 select-none"
          >
            {{ ev.seq }}
          </div>
          <div class="min-w-0 break-words py-0.5 pl-3.5">
            <!-- thought -->
            <template v-if="ev.kind === 'thought'">
              <span class="mr-2 text-muted">thought</span>
              <span class="font-sans text-[13px] italic text-toned">{{ body(ev).text }}</span>
            </template>

            <!-- log -->
            <template v-else-if="ev.kind === 'log'">
              <span class="mr-2 text-muted">log</span>
              <span :class="['mr-2 font-semibold uppercase', logColor(String(body(ev).level))]">{{
                body(ev).level ?? 'info'
              }}</span>
              <span class="text-toned">{{ body(ev).message }}</span>
            </template>

            <!-- progress -->
            <template v-else-if="ev.kind === 'progress'">
              <span class="mr-2 text-muted">progress</span>
              <span class="inline-flex items-center gap-2 align-middle">
                <span
                  v-if="body(ev).total"
                  class="inline-block h-1.5 w-40 overflow-hidden rounded-full bg-default"
                >
                  <span
                    class="block h-full bg-primary"
                    :style="{ width: `${Math.round((Number(body(ev).current) / Number(body(ev).total)) * 100)}%` }"
                  />
                </span>
                <span class="text-toned"
                  >{{ body(ev).current
                  }}{{ body(ev).total ? ` / ${body(ev).total}` : '' }} {{ body(ev).units }}</span
                >
                <span v-if="body(ev).message" class="text-muted">· {{ body(ev).message }}</span>
              </span>
            </template>

            <!-- result_chunk → show the streamed text -->
            <template v-else-if="ev.kind === 'result_chunk'">
              <span class="mr-2 text-muted">result</span>
              <span class="text-default">{{ body(ev).data }}</span>
            </template>

            <!-- tool_call -->
            <template v-else-if="ev.kind === 'tool_call'">
              <span class="mr-2 text-primary">tool_call</span>
              <span class="font-semibold text-default">{{ body(ev).tool ?? body(ev).name }}</span>
              <span class="text-muted">({{ JSON.stringify(body(ev).args ?? body(ev).arguments ?? {}) }})</span>
            </template>

            <!-- tool_result -->
            <template v-else-if="ev.kind === 'tool_result'">
              <span class="mr-2 text-primary">tool_result</span>
              <span :class="body(ev).error ? 'font-bold text-error' : 'font-bold text-success'">{{
                body(ev).error ? '✕' : '✓'
              }}</span>
              <span class="ml-1 text-toned">{{
                body(ev).error ?? (typeof body(ev).result === 'string' ? body(ev).result : '')
              }}</span>
            </template>

            <!-- metric -->
            <template v-else-if="ev.kind === 'metric'">
              <span class="mr-2 text-info">metric</span>
              <span class="text-toned">{{ body(ev).name }}</span>
              <span class="ml-1 font-semibold text-default">{{ body(ev).value }}</span>
              <span class="ml-1 text-muted">{{ body(ev).unit }}</span>
            </template>

            <!-- delegate -->
            <template v-else-if="ev.kind === 'delegate'">
              <span class="mr-2 text-muted">delegate</span>
              <span class="text-muted">└▸</span>
              <span class="ml-1 font-semibold text-primary">{{ body(ev).child ?? body(ev).agent }}</span>
              <span class="ml-1 text-muted">{{ body(ev).child_job ?? body(ev).job_id }}</span>
            </template>

            <!-- fallback -->
            <template v-else>
              <span class="mr-2 text-muted">{{ ev.kind }}</span>
              <span class="text-toned">{{
                typeof ev.body === 'string' ? ev.body : JSON.stringify(ev.body)
              }}</span>
            </template>
          </div>
        </div>
      </div>

      <!-- terminal banner -->
      <div v-if="terminal" class="px-4 py-3">
        <div
          :class="[
            'flex items-center gap-3 rounded-md border p-3',
            terminal.status === 'success'
              ? 'border-success/40 bg-success/5'
              : 'border-error/40 bg-error/5',
          ]"
        >
          <UIcon
            :name="
              terminal.status === 'success'
                ? 'i-material-symbols-check-circle-outline'
                : 'i-material-symbols-error-outline'
            "
            :class="['size-6 shrink-0', terminal.status === 'success' ? 'text-success' : 'text-error']"
          />
          <div class="min-w-0">
            <div class="font-sans text-sm font-medium text-default">
              job.{{ terminal.status === 'success' ? 'result · success' : 'error' }}
            </div>
            <div class="truncate text-xs text-muted">
              {{ terminal.summary ?? terminal.message ?? '' }}
            </div>
          </div>
        </div>
      </div>

      <div v-if="!events.length && !terminal" class="px-4 py-8 text-center text-muted">
        Waiting for events…
      </div>
    </div>
  </div>
</template>
