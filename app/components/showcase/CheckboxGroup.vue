<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const eventTypes = [
  { label: 'Job accepted', value: 'job.accepted', description: 'Emitted when a runtime accepts a queued job.' },
  { label: 'Job completed', value: 'job.completed', description: 'Emitted when a job finishes successfully.' },
  { label: 'Session created', value: 'session.created', description: 'Emitted when a new agent session opens.' },
  { label: 'Lease renewed', value: 'lease.renewed', description: 'Emitted when a job lease is extended.' },
]

const capabilityItems = [
  { label: 'Streaming', value: 'streaming' },
  { label: 'Tool calls', value: 'tool_calls' },
  { label: 'Multi-agent', value: 'multi_agent' },
  { label: 'Traces', value: 'traces' },
]

const selectedEvents = ref(['job.accepted', 'session.created'])
const selectedCapabilities = ref(['streaming'])
const selectedColors = ref(['primary'])
const selectedSizes = ref(['md'])
const selectedDisabled = ref(['job.accepted', 'session.created'])
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="flex flex-wrap gap-8">
        <div v-for="variant in ['list', 'card', 'table']" :key="variant" class="flex flex-col gap-2">
          <div class="text-sm text-muted capitalize mb-1">{{ variant }}</div>
          <UCheckboxGroup
            :variant="variant as any"
            :items="capabilityItems"
            :default-value="['streaming']"
            legend="Runtime capabilities"
            color="primary"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex flex-wrap gap-8">
        <UCheckboxGroup
          v-for="c in colors"
          :key="c"
          :color="c"
          v-model="selectedColors"
          :items="[{ label: c, value: c }]"
          class="capitalize"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-wrap gap-8">
        <UCheckboxGroup
          v-for="s in sizes"
          :key="s"
          :size="s"
          v-model="selectedSizes"
          :items="[{ label: s, value: s }]"
          color="primary"
          class="capitalize"
        />
      </div>
    </GallerySection>

    <GallerySection title="Orientation">
      <div class="flex flex-col gap-4">
        <div>
          <div class="text-sm text-muted mb-2">Vertical (default)</div>
          <UCheckboxGroup
            orientation="vertical"
            :items="capabilityItems"
            :default-value="['streaming', 'traces']"
            legend="Agent features"
            color="primary"
          />
        </div>
        <div>
          <div class="text-sm text-muted mb-2">Horizontal</div>
          <UCheckboxGroup
            orientation="horizontal"
            :items="capabilityItems"
            :default-value="['tool_calls']"
            legend="Agent features"
            color="primary"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex flex-wrap gap-8">
        <div>
          <div class="text-sm text-muted mb-2">Disabled group</div>
          <UCheckboxGroup
            disabled
            v-model="selectedDisabled"
            :items="capabilityItems"
            legend="Runtime capabilities"
            color="primary"
          />
        </div>
        <div>
          <div class="text-sm text-muted mb-2">Required</div>
          <UCheckboxGroup
            required
            :items="capabilityItems"
            :default-value="['streaming']"
            legend="Runtime capabilities"
            color="primary"
          />
        </div>
        <div>
          <div class="text-sm text-muted mb-2">Item disabled</div>
          <UCheckboxGroup
            :items="[
              { label: 'Streaming', value: 'streaming' },
              { label: 'Tool calls', value: 'tool_calls', disabled: true },
              { label: 'Multi-agent', value: 'multi_agent' },
            ]"
            :default-value="['streaming']"
            legend="Runtime capabilities"
            color="primary"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — Event subscriptions">
      <UCheckboxGroup
        v-model="selectedEvents"
        :items="eventTypes"
        legend="Subscribe to runtime events"
        color="primary"
        variant="card"
        icon="i-material-symbols-notifications-outline"
        class="w-full max-w-sm"
      />
      <div v-if="selectedEvents.length" class="mt-3 text-sm text-muted">
        Subscribed: {{ selectedEvents.join(', ') }}
      </div>
    </GallerySection>
  </div>
</template>
