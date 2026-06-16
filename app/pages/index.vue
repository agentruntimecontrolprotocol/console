<script setup lang="ts">
const { public: config } = useRuntimeConfig()

// Placeholder metrics — wire these to the ARCP server via
// @agentruntimecontrolprotocol/sdk once the console screens are designed.
const stats = [
  { label: 'Active jobs', value: '—', icon: 'i-material-symbols-bolt-outline', color: 'text-primary' },
  { label: 'Completed', value: '—', icon: 'i-material-symbols-check-circle-outline', color: 'text-success' },
  { label: 'Failed', value: '—', icon: 'i-material-symbols-error-outline', color: 'text-error' },
  { label: 'Agents', value: '—', icon: 'i-material-symbols-robot-2-outline', color: 'text-muted' },
]
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-6">
    <div>
      <h1 class="text-2xl font-semibold tracking-tight">Overview</h1>
      <p class="mt-1 text-sm text-muted">
        Submit, observe, and control long-running agent jobs on your ARCP server.
      </p>
    </div>

    <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <UCard v-for="stat in stats" :key="stat.label">
        <div class="flex items-center gap-3">
          <UIcon :name="stat.icon" :class="['size-8', stat.color]" />
          <div>
            <div class="text-2xl font-semibold">{{ stat.value }}</div>
            <div class="text-xs text-muted">{{ stat.label }}</div>
          </div>
        </div>
      </UCard>
    </div>

    <UCard>
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon name="i-material-symbols-cable" class="size-5 text-primary" />
          <h2 class="font-medium">Server connection</h2>
        </div>
      </template>

      <dl class="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt class="text-muted">Endpoint</dt>
          <dd class="font-mono">{{ config.arcpServerUrl }}</dd>
        </div>
        <div>
          <dt class="text-muted">SDK</dt>
          <dd class="font-mono">@agentruntimecontrolprotocol/sdk</dd>
        </div>
      </dl>

      <template #footer>
        <p class="text-xs text-muted">
          This is a starting scaffold. Build the jobs, agents, and settings
          screens here against the ARCP TypeScript SDK.
        </p>
      </template>
    </UCard>
  </div>
</template>
