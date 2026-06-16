<script setup lang="ts">
import type { JobListEntry } from '@agentruntimecontrolprotocol/sdk'
import type { JobMeta } from '../composables/useArcpJobs'

const props = defineProps<{
  entry: JobListEntry | null
  meta?: JobMeta
  children: JobListEntry[]
}>()

const LEASE_ORDER = [
  'fs.read',
  'fs.write',
  'net.fetch',
  'tool.call',
  'agent.delegate',
  'model.use',
  'cost.budget',
]

const lease = computed<Record<string, readonly string[]>>(
  () => (props.entry?.lease as Record<string, readonly string[]>) ?? props.meta?.lease ?? {},
)

// Ordered known namespaces first, then any extras the lease carries.
const leaseRows = computed(() => {
  const keys = new Set([...LEASE_ORDER, ...Object.keys(lease.value)])
  return [...keys].map((ns) => ({ ns, patterns: lease.value[ns] ?? [] }))
})

// Budget: prefer the echoed initial counters, else parse cost.budget patterns.
const budget = computed<{ currency: string; amount: number }[]>(() => {
  if (props.meta?.budget) {
    return Object.entries(props.meta.budget).map(([currency, amount]) => ({ currency, amount }))
  }
  const pats = lease.value['cost.budget'] ?? []
  return pats
    .map((p) => {
      const [currency, amount] = p.split(':')
      return { currency: currency ?? '', amount: Number(amount) }
    })
    .filter((b) => b.currency && !Number.isNaN(b.amount))
})

// Live countdown to lease expiry.
const now = ref(Date.now())
let timer: ReturnType<typeof setInterval> | null = null
onMounted(() => {
  timer = setInterval(() => (now.value = Date.now()), 1000)
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

const expiry = computed(() => {
  const at = props.meta?.expiresAt
  if (!at) return null
  const ms = Date.parse(at) - now.value
  return { ms, expired: ms <= 0 }
})

function clockStr(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000))
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return `${h}:${m}:${ss}`
}

const credentials = computed(() => (props.meta?.credentials ?? []) as Array<Record<string, unknown>>)
const traceId = computed(() => props.entry?.trace_id ?? props.meta?.traceId ?? null)
</script>

<template>
  <UCard class="sticky top-6" :ui="{ body: 'space-y-0' }">
    <!-- Lease -->
    <section class="space-y-2.5">
      <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-dimmed">
        Lease — capability grants
      </p>
      <div class="divide-y divide-dashed divide-default">
        <div v-for="row in leaseRows" :key="row.ns" class="flex gap-2.5 py-1.5">
          <span class="w-24 shrink-0 pt-0.5 font-mono text-[11px] text-muted">{{ row.ns }}</span>
          <span v-if="row.patterns.length" class="flex flex-wrap gap-1">
            <UBadge
              v-for="p in row.patterns"
              :key="p"
              color="neutral"
              variant="soft"
              size="sm"
              class="font-mono"
              >{{ p }}</UBadge
            >
          </span>
          <span v-else class="pt-0.5 font-mono text-[11px] text-dimmed">(none)</span>
        </div>
      </div>
    </section>

    <!-- Budget -->
    <section class="mt-4 space-y-2.5 border-t border-default pt-4">
      <div class="flex items-center justify-between">
        <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-dimmed">
          Budget
        </p>
        <UBadge color="neutral" variant="soft" size="sm" class="font-mono">cost.budget</UBadge>
      </div>
      <div v-if="budget.length" class="space-y-2">
        <div v-for="b in budget" :key="b.currency">
          <div class="flex items-baseline justify-between font-mono text-sm">
            <span class="font-semibold text-default"
              >{{ b.amount.toFixed(2) }}<span class="ml-1 text-xs text-muted">{{ b.currency }}</span></span
            >
            <span class="text-xs text-muted">granted</span>
          </div>
          <div class="mt-1 h-2 overflow-hidden rounded-full border border-default bg-elevated">
            <span class="block h-full bg-success" style="width: 100%" />
          </div>
        </div>
      </div>
      <p v-else class="text-sm italic text-muted">No budget enforced.</p>
    </section>

    <!-- Expiry -->
    <section class="mt-4 space-y-2.5 border-t border-default pt-4">
      <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-dimmed">
        Lease expiration
      </p>
      <div v-if="expiry && !expiry.expired" class="flex items-baseline gap-2.5">
        <span
          :class="[
            'font-mono text-2xl font-semibold tabular-nums',
            expiry.ms < 5 * 60_000 ? 'text-warning' : 'text-default',
          ]"
          >{{ clockStr(expiry.ms) }}</span
        >
        <span class="text-xs text-muted">until lease expires</span>
      </div>
      <div v-else-if="expiry && expiry.expired" class="flex items-baseline gap-2.5">
        <span class="font-mono text-2xl font-semibold text-error">expired</span>
      </div>
      <p v-else class="text-sm italic text-muted">
        No expiration — authority ends with the job.
      </p>
    </section>

    <!-- Credentials -->
    <section class="mt-4 space-y-2.5 border-t border-default pt-4">
      <div class="flex items-center justify-between">
        <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-dimmed">
          Provisioned credentials
        </p>
        <UBadge color="neutral" variant="soft" size="sm" class="font-mono">{{
          credentials.length
        }}</UBadge>
      </div>
      <div v-if="credentials.length" class="space-y-2">
        <div
          v-for="(c, i) in credentials"
          :key="i"
          class="rounded-md border border-default bg-elevated/40 p-3"
        >
          <div class="mb-2 flex items-center gap-2">
            <span class="font-mono text-xs font-semibold">{{ c.id ?? c.profile ?? 'credential' }}</span>
            <UBadge v-if="c.scheme" color="neutral" variant="soft" size="sm">{{ c.scheme }}</UBadge>
          </div>
          <dl class="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-[11px]">
            <dt class="text-muted">value</dt>
            <dd class="flex items-center gap-1.5 text-muted">
              <UIcon name="i-material-symbols-lock-outline" class="size-3 text-warning" />
              <span class="tracking-[0.18em]">••••••••</span> redacted
            </dd>
            <dt class="text-muted">endpoint</dt>
            <dd class="break-all text-toned">{{ c.endpoint ?? '—' }}</dd>
          </dl>
        </div>
      </div>
      <p v-else class="text-sm italic text-muted">None issued for this job.</p>
    </section>

    <!-- Delegation -->
    <section class="mt-4 space-y-2.5 border-t border-default pt-4">
      <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-dimmed">
        Delegation
      </p>
      <div class="flex flex-col gap-1 font-mono text-xs">
        <NuxtLink
          v-if="entry?.parent_job_id"
          :to="`/jobs/${entry.parent_job_id}`"
          class="flex items-center gap-2 rounded px-2 py-1.5 text-muted hover:bg-elevated"
        >
          <span class="text-dimmed">↑</span>{{ entry.parent_job_id.replace(/^job_/, '').slice(0, 12) }}
        </NuxtLink>
        <div class="flex items-center gap-2 rounded border border-default bg-elevated/40 px-2 py-1.5">
          <span class="text-dimmed">●</span>
          <span class="font-semibold">{{ entry?.agent ?? 'this job' }}</span>
          <span class="text-muted">· this job</span>
        </div>
        <NuxtLink
          v-for="c in children"
          :key="c.job_id"
          :to="`/jobs/${c.job_id}`"
          class="ml-4 flex items-center gap-2 rounded px-2 py-1.5 text-primary hover:bg-elevated"
        >
          <span class="text-dimmed">└</span>{{ c.agent }}
        </NuxtLink>
        <p
          v-if="!entry?.parent_job_id && !children.length"
          class="px-2 text-sm italic text-muted"
        >
          No sub-agents delegated.
        </p>
      </div>
    </section>

    <!-- Trace -->
    <section class="mt-4 space-y-2.5 border-t border-default pt-4">
      <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-dimmed">
        Trace context
      </p>
      <div
        v-if="traceId"
        class="flex items-center gap-2 rounded-md border border-default bg-elevated/40 p-2.5"
      >
        <UIcon name="i-material-symbols-account-tree-outline" class="size-3.5 shrink-0 text-muted" />
        <code class="break-all font-mono text-[11px] text-toned">{{ traceId }}</code>
      </div>
      <p v-else class="text-sm italic text-muted">No trace id.</p>
      <p class="text-[11px] leading-snug text-muted">
        Propagated as W3C <span class="font-mono">traceparent</span> to tools and sub-agents (§11).
      </p>
    </section>
  </UCard>
</template>
