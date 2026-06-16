<script setup lang="ts">
import type { AgentInfo } from '../composables/useArcpJobs'

const { status, error, agents, runtime, connect } = useArcpJobs()

onMounted(async () => {
  try {
    await connect()
  } catch {
    // surfaced via status
  }
})

const submitFor = ref<AgentInfo | null>(null)
const submitOpen = computed({
  get: () => submitFor.value !== null,
  set: (open) => {
    if (!open) submitFor.value = null
  },
})

const agentIcon: Record<string, string> = {
  chat: 'i-material-symbols-chat-outline',
  flaky: 'i-material-symbols-warning-outline',
}
function iconFor(name: string): string {
  return agentIcon[name] ?? 'i-material-symbols-robot-2-outline'
}

function onSubmitted(): void {
  submitFor.value = null
  navigateTo('/jobs')
}
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-6">
    <div>
      <h1 class="text-2xl font-semibold tracking-tight">Agents</h1>
      <p class="mt-1 text-sm text-muted">
        Agents this runtime advertises{{ runtime ? ` — ${runtime.name}@${runtime.version}` : '' }}.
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
          <div class="flex flex-col gap-3">
            <div class="flex items-center gap-3">
              <div class="flex size-10 items-center justify-center rounded-md bg-primary/10">
                <UIcon :name="iconFor(a.name)" class="size-5 text-primary" />
              </div>
              <div class="min-w-0">
                <div class="truncate font-mono font-medium text-highlighted">{{ a.name }}</div>
                <div class="text-xs text-muted">{{ a.version ? `v${a.version}` : 'unversioned' }}</div>
              </div>
            </div>
            <p v-if="a.description" class="text-sm text-muted">{{ a.description }}</p>
            <div>
              <UButton
                label="Run"
                size="sm"
                icon="i-material-symbols-play-arrow"
                @click="submitFor = a"
              />
            </div>
          </div>
        </UCard>
      </div>

      <div v-else class="flex flex-col items-center gap-2 rounded-lg border border-default py-12 text-muted">
        <UIcon name="i-material-symbols-robot-2-outline" class="size-8" />
        <p class="text-sm">No agents advertised{{ status === 'connected' ? '' : ' yet' }}.</p>
      </div>

      <template #fallback>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <USkeleton v-for="i in 3" :key="i" class="h-32 w-full" />
        </div>
      </template>
    </ClientOnly>

    <USlideover
      v-model:open="submitOpen"
      :title="submitFor ? `Run ${submitFor.name}` : 'Run agent'"
      description="Submit a job to this agent."
    >
      <template #body>
        <JobSubmitForm
          v-if="submitFor"
          :default-agent="submitFor.name"
          @submitted="onSubmitted"
        />
      </template>
    </USlideover>
  </div>
</template>
