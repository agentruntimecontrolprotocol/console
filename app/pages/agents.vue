<script setup lang="ts">
const { status, error, agents, jobs, runtime, connect, refresh } = useArcpJobs()

let timer: ReturnType<typeof setInterval> | null = null
onMounted(async () => {
  try {
    await connect()
    await refresh()
  } catch {
    // surfaced via status
  }
  timer = setInterval(() => void refresh().catch(() => {}), 3000)
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

const agentIcon: Record<string, string> = {
  chat: 'i-material-symbols-chat-outline',
  flaky: 'i-material-symbols-warning-outline',
}
function iconFor(name: string): string {
  return agentIcon[name] ?? 'i-material-symbols-robot-2-outline'
}

// Versions advertised by the runtime (§6.2). Falls back to the default, or
// "unversioned" when the runtime advertises a bare agent name.
function versionsOf(a: { versions?: string[]; default?: string }): string[] {
  if (a.versions?.length) return a.versions
  return a.default ? [a.default] : []
}

// Jobs targeting each agent (bare name), from the merged job list.
function countsFor(name: string): { running: number; total: number } {
  let running = 0
  let total = 0
  for (const j of jobs.value) {
    if (j.agent.split('@')[0] !== name) continue
    total += 1
    if (j.status === 'running' || j.status === 'pending') running += 1
  }
  return { running, total }
}
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-6">
    <div>
      <h1 class="text-2xl font-semibold tracking-tight">Agents</h1>
      <p class="mt-1 text-sm text-muted">
        Agents this runtime advertises{{ runtime ? ` — ${runtime.name}@${runtime.version}` : '' }}.
        Submit a job from <ULink to="/jobs" class="text-primary">Jobs</ULink> to target one.
      </p>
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

      <div v-else-if="agents.length" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <UCard v-for="a in agents" :key="a.name">
          <div class="flex items-center gap-3">
            <div class="flex size-10 items-center justify-center rounded-md bg-primary/10">
              <UIcon :name="iconFor(a.name)" class="size-5 text-primary" />
            </div>
            <div class="min-w-0">
              <div class="truncate font-mono font-semibold text-highlighted">{{ a.name }}</div>
              <div v-if="a.description" class="truncate text-xs text-muted">{{ a.description }}</div>
            </div>
          </div>

          <div class="mt-4 border-t border-default pt-3">
            <p class="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-dimmed">
              Versions
            </p>
            <div v-if="versionsOf(a).length" class="flex flex-wrap gap-1.5">
              <UBadge
                v-for="v in versionsOf(a)"
                :key="v"
                :color="v === a.default ? 'primary' : 'neutral'"
                :variant="v === a.default ? 'soft' : 'outline'"
                size="sm"
                class="font-mono"
              >
                {{ v }}<span v-if="v === a.default" class="ml-1 opacity-60">default</span>
              </UBadge>
            </div>
            <p v-else class="font-mono text-xs text-muted">unversioned</p>
          </div>

          <div class="mt-3 flex items-center justify-between border-t border-default pt-3 text-sm">
            <span class="text-muted">Jobs</span>
            <span class="font-mono">
              <span :class="countsFor(a.name).running ? 'text-primary' : 'text-muted'"
                >{{ countsFor(a.name).running }} running</span
              >
              <span class="text-dimmed"> · {{ countsFor(a.name).total }} total</span>
            </span>
          </div>
        </UCard>
      </div>

      <div
        v-else
        class="flex flex-col items-center gap-2 rounded-lg border border-default py-12 text-muted"
      >
        <UIcon name="i-material-symbols-robot-2-outline" class="size-8" />
        <p class="text-sm">No agents advertised{{ status === 'connected' ? '' : ' yet' }}.</p>
      </div>

      <template #fallback>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <USkeleton v-for="i in 3" :key="i" class="h-40 w-full" />
        </div>
      </template>
    </ClientOnly>
  </div>
</template>
