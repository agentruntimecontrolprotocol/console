<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const colorStates = reactive(
  Object.fromEntries(colors.map(c => [c, false])) as Record<string, boolean>
)
const sizeStates = reactive(
  Object.fromEntries(sizes.map(s => [s, true])) as Record<string, boolean>
)

const tracing = ref(true)
const liveReload = ref(false)
const autoRetry = ref(true)
const rateLimit = ref(false)
const debugMode = ref(false)

const loadingSwitch = ref(false)
const highlightSwitch = ref(true)
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Colors">
      <div class="flex flex-col gap-3">
        <USwitch
          v-for="c in colors"
          :key="c"
          v-model="colorStates[c]"
          :color="c"
          :label="c"
          class="capitalize"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-col gap-3">
        <USwitch
          v-for="s in sizes"
          :key="s"
          v-model="sizeStates[s]"
          :size="s"
          :label="s"
          class="capitalize"
        />
      </div>
    </GallerySection>

    <GallerySection title="With icons">
      <div class="flex flex-col gap-3">
        <USwitch
          v-model="tracing"
          color="primary"
          checked-icon="i-material-symbols-visibility-outline"
          unchecked-icon="i-material-symbols-visibility-off-outline"
          label="Trace capture"
          description="Record spans for all agent sessions."
        />
        <USwitch
          v-model="liveReload"
          color="info"
          checked-icon="i-material-symbols-sync"
          unchecked-icon="i-material-symbols-sync-disabled"
          label="Live reload"
          description="Reload runtime on config change."
        />
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex flex-col gap-3">
        <USwitch
          :model-value="true"
          disabled
          label="Disabled (on)"
          description="Cannot be toggled."
        />
        <USwitch
          :model-value="false"
          disabled
          label="Disabled (off)"
          description="Cannot be toggled."
        />
        <USwitch
          v-model="loadingSwitch"
          loading
          label="Loading"
          description="Runtime state is syncing…"
        />
        <USwitch
          v-model="highlightSwitch"
          highlight
          color="success"
          label="Highlighted"
          description="Ring shown like a focus state."
        />
      </div>
    </GallerySection>

    <GallerySection title="Runtime settings">
      <div class="w-full max-w-sm rounded-lg border border-[--ui-border] p-4 flex flex-col gap-4">
        <p class="text-sm font-semibold text-[--ui-text]">Agent Runtime Config</p>
        <USwitch
          v-model="tracing"
          color="primary"
          label="Distributed tracing"
          description="Emit OTLP spans to the collector."
          checked-icon="i-material-symbols-alt-route"
        />
        <USwitch
          v-model="autoRetry"
          color="success"
          label="Auto-retry failed jobs"
          description="Retry up to 3 times on transient errors."
          checked-icon="i-material-symbols-replay"
        />
        <USwitch
          v-model="rateLimit"
          color="warning"
          label="Rate limiting"
          description="Throttle agent invocations per lease window."
          checked-icon="i-material-symbols-timer-outline"
        />
        <USwitch
          v-model="debugMode"
          color="error"
          label="Debug mode"
          description="Verbose logging for all runtime events."
          checked-icon="i-material-symbols-bug-report-outline"
        />
      </div>
    </GallerySection>
  </div>
</template>
