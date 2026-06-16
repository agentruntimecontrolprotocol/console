<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const variants = ['outline', 'soft', 'subtle', 'ghost', 'none'] as const
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const

const runtimeItems = [
  { label: 'prod-runtime-01', description: 'us-east-1 · healthy', icon: 'i-material-symbols-cloud-outline' },
  { label: 'prod-runtime-02', description: 'us-west-2 · healthy', icon: 'i-material-symbols-cloud-outline' },
  { label: 'staging-runtime', description: 'eu-central-1 · degraded', icon: 'i-material-symbols-cloud-alert-outline' },
  { label: 'dev-runtime', description: 'local · idle', icon: 'i-material-symbols-computer-outline' },
]

const agentItems = [
  { label: 'orchestrator-agent', icon: 'i-material-symbols-hub-outline' },
  { label: 'worker-agent-01', icon: 'i-material-symbols-smart-toy-outline' },
  { label: 'worker-agent-02', icon: 'i-material-symbols-smart-toy-outline' },
  { label: 'monitor-agent', icon: 'i-material-symbols-monitor-heart-outline' },
  { label: 'trace-collector', icon: 'i-material-symbols-timeline-outline' },
]

const statusItems = [
  { label: 'Pending', icon: 'i-material-symbols-schedule-outline', color: 'neutral' },
  { label: 'Running', icon: 'i-material-symbols-play-circle-outline', color: 'info' },
  { label: 'Succeeded', icon: 'i-material-symbols-check-circle-outline', color: 'success' },
  { label: 'Failed', icon: 'i-material-symbols-cancel-outline', color: 'error' },
  { label: 'Cancelled', icon: 'i-material-symbols-do-not-disturb-on-outline', color: 'warning' },
]

const singleValue = ref(runtimeItems[0])
const multiValue = ref([agentItems[0], agentItems[2]])
const statusValue = ref(null)
const sizeValues = ref<Record<string, any>>({})
const colorValues = ref<Record<string, any>>({})
const variantValues = ref<Record<string, any>>({})
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Single selection">
      <USelectMenu
        v-model="singleValue"
        :items="runtimeItems"
        placeholder="Select a runtime…"
        class="w-72"
      />
    </GallerySection>

    <GallerySection title="Multiple selection">
      <USelectMenu
        v-model="multiValue"
        :items="agentItems"
        multiple
        placeholder="Select agents…"
        class="w-72"
      />
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex flex-wrap gap-3">
        <USelectMenu
          v-for="c in colors"
          :key="c"
          v-model="colorValues[c]"
          :items="statusItems"
          :color="c"
          :placeholder="c"
          class="w-40"
        />
      </div>
    </GallerySection>

    <GallerySection title="Variants">
      <div class="flex flex-wrap gap-3">
        <USelectMenu
          v-for="v in variants"
          :key="v"
          v-model="variantValues[v]"
          :items="statusItems"
          :variant="v"
          :placeholder="v"
          class="w-40"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-wrap items-center gap-3">
        <USelectMenu
          v-for="s in sizes"
          :key="s"
          v-model="sizeValues[s]"
          :items="agentItems"
          :size="s"
          :placeholder="s"
          class="w-40"
        />
      </div>
    </GallerySection>

    <GallerySection title="States">
      <USelectMenu
        :items="runtimeItems"
        placeholder="Select a runtime…"
        class="w-60"
        disabled
      />
      <USelectMenu
        :items="runtimeItems"
        placeholder="Required"
        class="w-60"
        required
        highlight
      />
    </GallerySection>

    <GallerySection title="With icons & search">
      <USelectMenu
        v-model="statusValue"
        :items="statusItems"
        placeholder="Filter by job status…"
        icon="i-material-symbols-filter-list"
        class="w-72"
        :clear="true"
      />
    </GallerySection>

    <GallerySection title="With descriptions (realistic)">
      <USelectMenu
        v-model="singleValue"
        :items="runtimeItems"
        placeholder="Choose runtime target…"
        trailing-icon="i-material-symbols-expand-more"
        selected-icon="i-material-symbols-check"
        class="w-80"
        :search-input="{ placeholder: 'Search runtimes…' }"
      />
    </GallerySection>
  </div>
</template>
