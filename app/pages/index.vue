<script setup lang="ts">
const { status, jobStats, jobs, agents, runtime, features, connect, refresh } = useArcpJobs()
const { public: config } = useRuntimeConfig()

const cards = computed(() => [
  {
    label: 'Active',
    value: jobStats.value.active,
    icon: 'i-material-symbols-bolt-outline',
    color: 'text-primary',
  },
  {
    label: 'Completed',
    value: jobStats.value.success,
    icon: 'i-material-symbols-check-circle-outline',
    color: 'text-success',
  },
  {
    label: 'Failed',
    value: jobStats.value.failed,
    icon: 'i-material-symbols-error-outline',
    color: 'text-error',
  },
  {
    label: 'Agents',
    value: agents.value.length,
    icon: 'i-material-symbols-robot-2-outline',
    color: 'text-muted',
  },
])

const recent = computed(() => jobs.value.slice(0, 6))

let timer: ReturnType<typeof setInterval> | null = null
onMounted(async () => {
  try {
    await connect()
    await refresh()
  } catch {
    // surfaced via status
  }
  timer = setInterval(() => void refresh().catch(() => {}), 2500)
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

function shortId(id: string): string {
  return id.replace(/^job_/, '').slice(0, 12)
}
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-6">
    <div>
      <h1 class="text-2xl font-semibold tracking-tight">Overview</h1>
      <p class="mt-1 text-sm text-muted">
        Submit, observe, and control long-running agent jobs on your ARCP server.
      </p>
    </div>

    <ClientOnly>
      <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <UCard v-for="c in cards" :key="c.label">
          <div class="flex items-center gap-3">
            <UIcon :name="c.icon" :class="['size-8', c.color]" />
            <div>
              <div class="text-2xl font-semibold tabular-nums">{{ c.value }}</div>
              <div class="text-xs text-muted">{{ c.label }}</div>
            </div>
          </div>
        </UCard>
      </div>

      <template #fallback>
        <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <USkeleton v-for="i in 4" :key="i" class="h-20 w-full" />
        </div>
      </template>
    </ClientOnly>

    <div class="grid gap-6 lg:grid-cols-2">
      <!-- Runtime -->
      <UCard>
        <template #header>
          <div class="flex items-center gap-2">
            <UIcon name="i-material-symbols-cable" class="size-5 text-primary" />
            <h2 class="font-medium">Runtime</h2>
          </div>
        </template>

        <ClientOnly>
          <dl class="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt class="text-muted">Name</dt>
              <dd class="font-mono text-highlighted">
                {{ runtime ? `${runtime.name}@${runtime.version}` : '—' }}
              </dd>
            </div>
            <div>
              <dt class="text-muted">Status</dt>
              <dd class="font-mono">{{ status }}</dd>
            </div>
            <div class="sm:col-span-2">
              <dt class="text-muted">Endpoint</dt>
              <dd class="font-mono">{{ config.arcpServerUrl }}</dd>
            </div>
            <div v-if="features.length" class="sm:col-span-2">
              <dt class="mb-1 text-muted">Features</dt>
              <dd class="flex flex-wrap gap-1">
                <UBadge
                  v-for="f in features"
                  :key="f"
                  color="neutral"
                  variant="outline"
                  size="sm"
                  class="font-mono"
                  >{{ f }}</UBadge
                >
              </dd>
            </div>
          </dl>
          <template #fallback>
            <USkeleton class="h-24 w-full" />
          </template>
        </ClientOnly>
      </UCard>

      <!-- Recent jobs -->
      <UCard>
        <template #header>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <UIcon name="i-material-symbols-history" class="size-5 text-primary" />
              <h2 class="font-medium">Recent jobs</h2>
            </div>
            <UButton
              to="/jobs"
              label="View all"
              variant="link"
              color="neutral"
              trailing-icon="i-material-symbols-arrow-forward"
            />
          </div>
        </template>

        <ClientOnly>
          <ul v-if="recent.length" class="flex flex-col divide-y divide-default">
            <li
              v-for="j in recent"
              :key="j.job_id"
              class="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0"
            >
              <div class="flex min-w-0 items-center gap-2">
                <JobStatusBadge :status="j.status" />
                <span class="truncate font-mono text-sm text-muted">{{ j.agent }}</span>
              </div>
              <span class="shrink-0 font-mono text-xs text-muted">{{ shortId(j.job_id) }}</span>
            </li>
          </ul>
          <p v-else class="text-sm text-muted">No jobs yet.</p>
          <template #fallback>
            <USkeleton class="h-24 w-full" />
          </template>
        </ClientOnly>
      </UCard>
    </div>
  </div>
</template>
