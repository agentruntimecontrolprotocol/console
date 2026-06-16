<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const

const basicItems = [
  { label: 'Console', icon: 'i-material-symbols-home-outline', to: '#' },
  { label: 'Runtimes', to: '#' },
  { label: 'prod-runtime-01' },
]

const agentItems = [
  { label: 'Console', icon: 'i-material-symbols-home-outline', to: '#' },
  { label: 'Agents', to: '#' },
  { label: 'Sessions', to: '#' },
  { label: 'sess_a3f9b2', to: '#' },
  { label: 'Events' },
]

const traceItems = [
  { label: 'Console', icon: 'i-material-symbols-home-outline', to: '#' },
  { label: 'Jobs', icon: 'i-material-symbols-work-outline', to: '#' },
  { label: 'job_7c1d4e', to: '#' },
  { label: 'Traces', icon: 'i-material-symbols-timeline', to: '#' },
  { label: 'trace_00f2' },
]

const separatorIcons = [
  { label: 'Chevron (default)', icon: 'i-material-symbols-chevron-right' },
  { label: 'Slash', icon: 'i-material-symbols-slash-forward' },
  { label: 'Arrow', icon: 'i-material-symbols-arrow-forward' },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic">
      <UBreadcrumb :items="basicItems" />
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex flex-col gap-4">
        <UBreadcrumb
          v-for="c in colors"
          :key="c"
          :color="c"
          :items="basicItems"
        />
      </div>
    </GallerySection>

    <GallerySection title="Separator icons">
      <div class="flex flex-col gap-4">
        <div v-for="sep in separatorIcons" :key="sep.label" class="flex flex-col gap-1">
          <span class="text-xs text-muted">{{ sep.label }}</span>
          <UBreadcrumb :items="basicItems" :separator-icon="sep.icon" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Deep navigation">
      <UBreadcrumb :items="agentItems" />
    </GallerySection>

    <GallerySection title="With icons on items">
      <UBreadcrumb :items="traceItems" />
    </GallerySection>

    <GallerySection title="Realistic — lease detail path">
      <UBreadcrumb
        color="primary"
        :items="[
          { label: 'Console', icon: 'i-material-symbols-home-outline', to: '#' },
          { label: 'Agents', icon: 'i-material-symbols-smart-toy-outline', to: '#' },
          { label: 'agent_b8e3c1', to: '#' },
          { label: 'Leases', to: '#' },
          { label: 'lease_99f0d7' },
        ]"
      />
    </GallerySection>
  </div>
</template>
